this.applyPgnnrCharacteristicsRules();
this.listenCountrySearch();

this.facilityGrrForm().get('characteristics.bnppPosition')?.valueChanges
  .pipe(distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
  .subscribe(() => this.applyBnppPositionRules());

if (changes['isPgnnrModel'] && !changes['isPgnnrModel'].firstChange) {
  this.applyPgnnrCharacteristicsRules();
}

isJunior(): boolean {
  return this.facilityGrrForm().get('characteristics.bnppPosition')?.value === BnppPosition.JUNIOR;
}

/** Facility label for error messages: facility name if filled, otherwise the functional ID. */
private facilityParams() {
  return {
    facilityName:
      this.facilityGrrForm().get('characteristics.facilityName')?.value ||
      this.facilitiesService.functionalId(),
  };
}

/** PGNNR only: BNPP Position is required (BR15), then Junior-dependent rules (BR16–BR18). */
private applyPgnnrCharacteristicsRules(): void {
  const position = this.facilityGrrForm().get('characteristics.bnppPosition');
  if (!position) return;

  if (this.isPgnnrModel) {
    position.setValidators(requiredWith(() => this.facilityParams()));
  } else {
    position.clearValidators();
  }
  position.updateValueAndValidity({ emitEvent: false });

  this.applyBnppPositionRules();
}

/** BR16–BR18: comment and country of risk only exist (and are required) when BNPP position is Junior. */
private applyBnppPositionRules(): void {
  const comment = this.facilityGrrForm().get('characteristics.bnppPositionComment');
  const country = this.facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode');
  if (!comment || !country) return;

  const required = requiredWith(() => this.facilityParams());

  if (this.isPgnnrModel && this.isJunior()) {
    comment.setValidators([required, Validators.maxLength(this.maxChars())]); // BR17
    country.setValidators(this.rmpmCountryOfRisk() ? null : required);       // BR18
  } else {
    comment.reset(null, { emitEvent: false });
    country.reset(null, { emitEvent: false });
    this.overrideCountryOfRisk = null;
    this.countriesList = [];
    comment.clearValidators();
    country.clearValidators();
  }
  comment.updateValueAndValidity({ emitEvent: false });
  country.updateValueAndValidity({ emitEvent: false });
}

/** Country suggestions for the override (same API as country-data). */
private listenCountrySearch(): void {
  this.countrySearchTerm$
    .pipe(
      debounceTime(300),
      switchMap(term => this.workflowService.suggestCountry(term)),
      takeUntilDestroyed(this.destroyRef),
    )
    .subscribe((results: CounterPartyFieldSuggestResult[]) => {
      this.countriesList = (results ?? []).map(item => ({ label: item.name, value: item.code }));
    });
}

onSearchCountryOfRisk(value: string): void {
  if (value?.trim().length > 2) {
    this.countrySearchTerm$.next(value);
  } else {
    this.countriesList = [];
  }
}

onCountryOfRiskOverridden(country: IItemList | null): void {
  const ctrl = this.facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode');
  this.overrideCountryOfRisk = country; // keep the chip in sync (initialValue is one-shot)
  ctrl?.setValue(country?.value ?? null);
  ctrl?.markAsTouched();
  ctrl?.updateValueAndValidity({ emitEvent: false });
  if (!country) this.countriesList = [];
}


initializeFormValuesFromUpdate (facility existante) : à ajouter à la fin

const ch = item.characteristics;
this.facilityGrrForm().get('characteristics')?.patchValue({
  bnppPosition: ch?.bnppPosition ?? BnppPosition.SENIOR,
  bnppPositionComment: ch?.bnppPositionComment ?? null,
  overrideFacilityCountryOfRiskCode: ch?.overrideFacilityCountryOfRisk?.code ?? null,
}, { emitEvent: false });

const ov = ch?.overrideFacilityCountryOfRisk; // { code, name } from backend
this.overrideCountryOfRisk = ov?.code ? { label: ov.name, value: ov.code, selected: true } : null;

this.applyPgnnrCharacteristicsRules();





html:
@if (
  (facilityGrrForm().get('characteristics.isSubLimit')?.value ||
   facilityGrrForm().get('characteristics.isSubLimit')?.value === false) &&
  isPgnnrModel
) {
  <!-- BR14 : Position de BNPP -->
  <div class="row-item">
    <div class="row-label" i18n="@@bnppPositionLabel">Position de BNPP</div>
    <div class="d-flex flex-column w-100 column-container">
      <div class="row-content">
        <div class="w-100">
          <bnpp-workflow-selection
            class="w-100"
            [options]="bnppPositionOptions"
            [selectionControl]="$any(facilityGrrForm().get('characteristics.bnppPosition'))"
            [colorTheme]="'FACILITY_THEME'"
          ></bnpp-workflow-selection>
        </div>
      </div>
    </div>
  </div>
  @if (
    facilityGrrForm().get('characteristics.bnppPosition')?.touched &&
    facilityGrrForm().get('characteristics.bnppPosition')?.errors?.['required']
  ) {
    <div class="field-error-container">
      <mat-error i18n="@@requiredFieldLabel">This field is required</mat-error>
    </div>
  }

  @if (isJunior()) {
    <!-- BR16 / BR17 : Commentaire -->
    <div class="row-item fade-in">
      <div class="row-label" i18n="@@CommonComment">Commentaire</div>
      <div class="row-content">
        <div class="w-100">
          <bnpp-workflow-comment
            [placeholder]="bnppCommentPlaceholder"
            [commentFormcontrol]="$any(facilityGrrForm().get('characteristics.bnppPositionComment'))"
            [maxChars]="maxChars()"
          ></bnpp-workflow-comment>
        </div>
      </div>
    </div>
    @if (
      facilityGrrForm().get('characteristics.bnppPositionComment')?.touched &&
      facilityGrrForm().get('characteristics.bnppPositionComment')?.errors?.['required']
    ) {
      <div class="field-error-container">
        <mat-error i18n="@@requiredFieldLabel">This field is required</mat-error>
      </div>
    }

    <!-- BR16 / BR18 : Pays de risque de la facilité -->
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
              <!-- inputs/outputs : reprendre les noms exacts de country-data.component.html -->
              <bnpp-workflow-autocomplete
                [placeholder]="countryOfRiskOverridePlaceholder"
                [itemsList]="countriesList"
                [initialValue]="overrideCountryOfRisk"
                [autocompleteControl]="$any(facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode'))"
                (searchEvent)="onSearchCountryOfRisk($event)"
                (selectedItemEvent)="onCountryOfRiskOverridden($event)"
              ></bnpp-workflow-autocomplete>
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
  }
}



const flattenedFacilityCharacteristics = {
  ...facilityCharacteristics,
  ...(facilityCharacteristics['facilityAmount'] && {
    amount: facilityCharacteristics['facilityAmount'].amount,
    unit: String(facilityCharacteristics['facilityAmount']?.unit || '').toLowerCase(),
    currency: facilityCharacteristics['facilityAmount']?.currency?.isoValorization,
  }),
  ...(facilityCharacteristics['commitmentCode'] && {
    commitmentCode: facilityCharacteristics['commitmentCode'].code,
  }),
  // Older facilities have no BNPP position → default Senior (otherwise the spread patches null)
  bnppPosition: facilityCharacteristics?.bnppPosition ?? BnppPosition.SENIOR,
};
delete flattenedFacilityCharacteristics['facilityAmount'];
this.facilityGrrForm().get('characteristics').patchValue(flattenedFacilityCharacteristics);

// Country of risk chip: the autocomplete needs { label, value } (initialValue is one-shot)
const ov = facilityCharacteristics?.overrideFacilityCountryOfRisk; // { code, name } from backend
this.overrideCountryOfRisk = ov?.code ? { label: ov.name, value: ov.code, selected: true } : null;

// Re-apply Junior rules (comment / country required) with the loaded values
this.applyPgnnrCharacteristicsRules();

this.selectedCommitmentCode.emit(facilityCharacteristics['commitmentCode']);
// ... the rest stays unchanged
