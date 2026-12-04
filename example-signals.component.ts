import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { combineLatest, startWith, distinctUntilChanged } from 'rxjs';

private readonly destroyRef = inject(DestroyRef);

getModelUsed() {
  const policyCtrl = this.facilityGrrForm().get('borrower.overideGrrRatingPolicy');
  if (!policyCtrl) return;

  combineLatest([
    this.workflowService.facilityGrrTypeValue$,
    policyCtrl.valueChanges.pipe(startWith(policyCtrl.value), distinctUntilChanged()),
  ])
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(([facilityGrrType, policy]) => {
      const overrideCode = getRatingModelFromGrrPolicy(policy);
      this.modelUsed = overrideCode
        ? RatingModelDescription[overrideCode]
        : this.getDefaultModelUsed(facilityGrrType);
      console.log('this.modelUsed', this.modelUsed);
    });
}

private getDefaultModelUsed(facilityGrrType: string): string {
  if (facilityGrrType !== 'Standard') return RatingModelDescription[RatingModelCode.PD_ASSET_FINANCE];
  if (this.isProjectFinance())       return RatingModelDescription[RatingModelCode.PD_PROJECT_FINANCE];
  if (this.isPgnnr())                return RatingModelDescription[RatingModelCode.GLOBAL_NON_RETAIL_RATING];
  return RatingModelDescription[RatingModelCode.PD_LARGE_CORPORATE];
}



export enum BnppPosition {
  SENIOR = 'SENIOR',
  JUNIOR = 'JUNIOR',
}




readonly bnppPositionOptions: ISelectionOption[] = [
  { label: $localize`:@@bnppPositionSenior:Senior`, value: BnppPosition.SENIOR },
  { label: $localize`:@@bnppPositionJunior:Junior`, value: BnppPosition.JUNIOR },
];

readonly bnppCommentPlaceholder =
  $localize`:@@bnppPositionCommentPlaceholder:Ajoutez un commentaire pour justifier la position de BNPP`;

/** Facility country of risk from RMPM (counterparty country of business). */
readonly rmpmCountryOfRisk = computed(() =>
  this.workflowDTO()?.counterPartyRating?.countryOfBusiness ?? null, // ← à adapter à ta source
);

overrideCountryOfRisk: IItemList | null = null;

private get characteristics() {
  return this.facilityGrrForm().get('characteristics')!;
}

/** Facility label for error messages: facility name if filled, otherwise the functional ID. */
private facilityParams() {
  return {
    facilityName:
      this.characteristics.get('facilityName')?.value ||
      this.facilitiesService.functionalId(),
  };
}

isJunior(): boolean {
  return this.characteristics.get('bnppPosition')?.value === BnppPosition.JUNIOR;
}

/** BR16–BR18: comment and country of risk only exist (and are required) when BNPP position is Junior. */
private applyBnppPositionRules(): void {
  const comment = this.characteristics.get('bnppPositionComment')!;
  const country = this.characteristics.get('overrideFacilityCountryOfRiskCode')!;
  const required = requiredWith(() => this.facilityParams());

  if (this.isPgnnr() && this.isJunior()) {
    comment.setValidators([required, Validators.maxLength(this.maxChars())]);
    // BR18: required only if RMPM gives no country
    country.setValidators(this.rmpmCountryOfRisk() ? null : required);
  } else {
    comment.reset(null, { emitEvent: false });
    country.reset(null, { emitEvent: false });
    this.overrideCountryOfRisk = null;
    comment.clearValidators();
    country.clearValidators();
  }
  comment.updateValueAndValidity({ emitEvent: false });
  country.updateValueAndValidity({ emitEvent: false });
}

onCountryOfRiskOverridden(country: IItemList | null): void {
  this.overrideCountryOfRisk = country; // keep the chip in sync (initialValue is one-shot)
  this.characteristics.get('overrideFacilityCountryOfRiskCode')?.setValue(country?.value ?? null);
}

this.characteristics.get('bnppPosition')?.valueChanges
  .pipe(distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
  .subscribe(() => this.applyBnppPositionRules());


if (model === RatingModelCode.GLOBAL_NON_RETAIL_RATING) {
  commonRequired.forEach(required);   // facilityName, commitmentCode, amount… (BR02–BR13)
  required('bnppPosition');           // BR15
  this.applyBnppPositionRules();      // BR16–BR18
} else { /* … existant … */ }



@if (isPgnnr() && characteristics.get('isSubLimit')?.value != null) {
  <!-- BR14 : Position de BNPP -->
  <div class="row-item fade-in">
    <div class="row-label" i18n="@@bnppPositionLabel">Position de BNPP</div>
    <div class="row-content">
      <!-- même composant / mêmes inputs que isSubLimit -->
      <bnpp-workflow-selection
        [options]="bnppPositionOptions"
        [control]="$any(characteristics.get('bnppPosition'))">
      </bnpp-workflow-selection>
    </div>
  </div>

  @if (isJunior()) {
    <!-- BR16/BR17 : Commentaire -->
    <div class="row-item fade-in">
      <div class="row-label" i18n="@@CommonComment">Commentaire</div>
      <div class="row-content"><div class="w-100">
        <bnpp-workflow-comment
          [placeholder]="bnppCommentPlaceholder"
          [commentFormcontrol]="$any(characteristics.get('bnppPositionComment'))"
          [maxChars]="maxChars()">
        </bnpp-workflow-comment>
      </div></div>
    </div>
    @if (characteristics.get('bnppPositionComment')?.touched &&
         characteristics.get('bnppPositionComment')?.errors?.['required']) {
      <div class="field-error-container">
        <mat-error i18n="@@requiredFieldLabel">This field is required</mat-error>
      </div>
    }

    <!-- BR16/BR18 : Pays de risque -->
    <div class="row-item fade-in">
      <div class="row-label" i18n="@@facilityCountryOfRiskLabel">Pays de risque de la facilité</div>
      <div class="row-content">
        <span>{{ rmpmCountryOfRisk() }}</span>
        <bnpp-workflow-autocomplete
          [autocompleteControl]="$any(characteristics.get('overrideFacilityCountryOfRiskCode'))"
          [initialValue]="overrideCountryOfRisk"
          (selectionChange)="onCountryOfRiskOverridden($event)">
        </bnpp-workflow-autocomplete>
      </div>
    </div>
    @if (characteristics.get('overrideFacilityCountryOfRiskCode')?.touched &&
         characteristics.get('overrideFacilityCountryOfRiskCode')?.errors?.['required']) {
      <div class="field-error-container">
        <mat-error i18n="@@requiredFieldLabel">This field is required</mat-error>
      </div>
    }
  }
}


bnppPosition: {
  required: p => $localize`:@@bnppPositionRequired:${p['facilityName'] ?? ''}:facilityName: : Saisissez une valeur pour le champ "Position de BNPP"`,
},
bnppPositionComment: {
  required: p => $localize`:@@bnppPositionCommentRequired:${p['facilityName'] ?? ''}:facilityName: : Ajoutez un commentaire pour justifier la position de BNPP`,
},
overrideFacilityCountryOfRiskCode: {
  required: p => $localize`:@@facilityCountryOfRiskRequired:${p['facilityName'] ?? ''}:facilityName: : Saisissez une valeur pour le champ "Pays de risque de la facilité"`,
},



<div class="row-item fade-in">
  <div class="row-label" i18n="@@facilityCountryOfRiskLabel">Pays de risque de la facilité</div>
  <div class="row-content">
    <div class="reference-currency-column">
      <div class="reference-currency-row">
        <div class="reference-currency-item">
          <bnpp-workflow-display-data-item
            [textContent]="rmpmCountryOfRiskLabel()"
            [selected]="!facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode')?.value"
            [readOnly]="true"
            [colorTheme]="'FACILITY_THEME'"
          ></bnpp-workflow-display-data-item>
        </div>
        <div class="reference-currency-item">
          <bnpp-workflow-select-list
            [placeholder]="countryOfRiskOverridePlaceholder"
            [itemsList]="countryList"
            [colorTheme]="colorTheme"
            [selectControl]="$any(facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode'))"
            (itemSelectedEvent)="onCountryOfRiskOverrideSelect()"
          ></bnpp-workflow-select-list>
        </div>
      </div>
    </div>
  </div>
</div>
@if (
  facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode')?.touched &&
  facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode')?.errors?.['required']
) {
  <div class="field-error-container">
    <mat-error i18n="@@requiredFieldLabel">This field is required</mat-error>
  </div>
}



  countryList: IItemList[] = [];

readonly countryOfRiskOverridePlaceholder =
  $localize`:@@facilityCountryOfRiskOverridePlaceholder:Choisir un autre pays de risque de la facilité`;

/** RMPM country of risk (counterparty country of business). */
readonly rmpmCountryOfRisk = computed(() =>
  this.workflowDTO()?.counterPartyRating?.countryOfBusiness ?? null, // ← adapt to your source
);

readonly rmpmCountryOfRiskLabel = computed(() => this.rmpmCountryOfRisk()?.label ?? '-');

fetchCountries(): void {
  this.counterpartyReadService.fetchAllCountries() // ← same service as fetchAllCurrency
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(response => {
      if (Array.isArray(response)) {
        this.countryList = response.map(country => ({
          label: country.displayValue,
          value: country.value,
        }));
      }
    });
}

onCountryOfRiskOverrideSelect(): void {
  const ctrl = this.facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode');
  ctrl?.markAsTouched();
  ctrl?.updateValueAndValidity({ emitEvent: false });
}
