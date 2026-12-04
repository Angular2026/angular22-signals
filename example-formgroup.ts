// Add to the existing list
CHARACTERISTICS_FIELDS = [
  /* ...existing fields... */
  'bnppPosition',
  'bnppPositionComment',
  'overrideFacilityCountryOfRiskCode',
];

// --- BNPP Position (BR14–BR16) ---
readonly bnppPositionOptions: ISelectionOption[] = [
  { label: $localize`:@@bnppPositionSenior:Senior`, value: BnppPosition.SENIOR },
  { label: $localize`:@@bnppPositionJunior:Junior`, value: BnppPosition.JUNIOR },
];

readonly bnppCommentPlaceholder =
  $localize`:@@bnppPositionCommentPlaceholder:Ajoutez un commentaire pour justifier la position de BNPP`;

// --- Facility Country of Risk (BR16, BR18) ---
readonly countryOfRiskOverridePlaceholder =
  $localize`:@@facilityCountryOfRiskOverridePlaceholder:Choisir un autre pays de risque de la facilité`;

private readonly countrySearchTerm$ = new Subject<string>();
countriesList: IItemList[] = [];

ngOnInit(): void {
  // ...
  this.listenCountrySearch();
}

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

overrideCountryOfRisk: IItemList | null = null;

/** RMPM country of risk = counterparty country of business. */
readonly rmpmCountryOfRisk = computed(
  () => this.workflowDTO()?.counterPartyRating?.countryOfBusiness ?? null, // ← adapt to your source
);
readonly rmpmCountryOfRiskLabel = computed(() => this.rmpmCountryOfRisk()?.name ?? '-');








this.facilityGrrForm().get('characteristics.bnppPosition')?.valueChanges
  .pipe(distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
  .subscribe(() => this.applyBnppPositionRules());






if (model === RatingModelCode.GLOBAL_NON_RETAIL_RATING) {
  ['facilityName', 'unit', 'currency', 'commitmentCode',
   'implementationDate', 'maturityDate', 'isSubLimit'].forEach(required); // BR02–BR13
  c.get('amount')?.setValidators([Validators.required, Validators.min(1)]);  // BR06–BR07
  required('bnppPosition');                                                  // BR15
  this.CHARACTERISTICS_FIELDS.forEach(name => c.get(name)?.updateValueAndValidity({ emitEvent: false }));
  this.applyBnppPositionRules();                                             // BR16–BR18
  return;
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
    this.countrySearchTerm.set('');
    comment.clearValidators();
    country.clearValidators();
  }
  comment.updateValueAndValidity({ emitEvent: false });
  country.updateValueAndValidity({ emitEvent: false });
}

onSearchCountryOfRisk(value: string): void {
  this.countrySearchTerm.set(value ?? '');
}

onCountryOfRiskOverridden(country: IItemList | null): void {
  const ctrl = this.facilityGrrForm().get('characteristics.overrideFacilityCountryOfRiskCode');
  this.overrideCountryOfRisk = country; // keep the chip in sync (initialValue is one-shot)
  ctrl?.setValue(country?.value ?? null);
  ctrl?.markAsTouched();
  ctrl?.updateValueAndValidity({ emitEvent: false });
  if (!country) this.countrySearchTerm.set('');
}  


const ch = item.characteristics;
this.facilityGrrForm().get('characteristics')?.patchValue({
  bnppPosition: ch?.bnppPosition ?? BnppPosition.SENIOR,
  bnppPositionComment: ch?.bnppPositionComment ?? null,
  overrideFacilityCountryOfRiskCode: ch?.overrideFacilityCountryOfRisk?.code ?? null,
}, { emitEvent: false });

const ov = ch?.overrideFacilityCountryOfRisk; // { code, name } from backend
this.overrideCountryOfRisk = ov?.code ? { label: ov.name, value: ov.code, selected: true } : null;

this.applyBnppPositionRules();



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
                [itemsList]="countriesList()"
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


bnppPosition: {
  required: p => $localize`:@@bnppPositionRequired:${p['facilityName'] ?? ''}:facilityName: : Saisissez une valeur pour le champ "Position de BNPP"`,
},
bnppPositionComment: {
  required: p => $localize`:@@bnppPositionCommentRequired:${p['facilityName'] ?? ''}:facilityName: : Ajoutez un commentaire pour justifier la position de BNPP`,
},
overrideFacilityCountryOfRiskCode: {
  required: p => $localize`:@@facilityCountryOfRiskRequired:${p['facilityName'] ?? ''}:facilityName: : Saisissez une valeur pour le champ "Pays de risque de la facilité"`,
},
