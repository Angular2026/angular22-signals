this.facilityGrrForm()
  .get('characteristics.amount')
  .addValidators([Validators.required, Validators.min(1)]);


private readonly MODEL_SPECIFIC_FIELDS = [
  'amount',
  'isJunior',
  'facilityUtilizationAmount',
  'isEligibleToSubstitutionProcess',
  'isFacilityContractuallySubordinated',
];


/** Characteristics validators that depend on the rating model used. */
private applyModelSpecificValidators(): void {
  const get = (name: string) => this.facilityGrrForm().get(`characteristics.${name}`);

  // 1. Reset: remove validators left by the previous model
  this.MODEL_SPECIFIC_FIELDS.forEach(name => get(name)?.clearValidators());

  const isPgnnr = this.modelUsed === RatingModelDescription[RatingModelCode.GLOBAL_NON_RETAIL_RATING];

  // 2. Facility amount — BR07 (PGNNR): strictly positive, message with facility name
  get('amount')?.setValidators(
    isPgnnr
      ? [Validators.required, withParams(positiveStrictValidator('strictlyPositive'), () => this.facilityParams())]
      : [Validators.required, Validators.min(1)],
  );

  // 3. Model-specific fields
  switch (this.modelUsed) {
    case RatingModelDescription[RatingModelCode.PD_ASSET_FINANCE]:
      get('isJunior')?.setValidators(Validators.required);
      get('facilityUtilizationAmount')?.setValidators(Validators.required);
      break;
    case RatingModelDescription[RatingModelCode.PD_PROJECT_FINANCE]:
      get('isFacilityContractuallySubordinated')?.setValue(null, { emitEvent: false });
      get('isEligibleToSubstitutionProcess')?.setValidators(Validators.required);
      break;
    case RatingModelDescription[RatingModelCode.GLOBAL_NON_RETAIL_RATING]:
      // PGNNR: no "contractually subordinated" question
      get('isFacilityContractuallySubordinated')?.setValue(null, { emitEvent: false });
      break;
    default: // PD Large Corporate
      get('isEligibleToSubstitutionProcess')?.setValidators(Validators.required);
      get('isFacilityContractuallySubordinated')?.setValidators(Validators.required);
  }

  // 4. Recompute validity without triggering valueChanges
  this.MODEL_SPECIFIC_FIELDS.forEach(name => get(name)?.updateValueAndValidity({ emitEvent: false }));
}


@if (isPdLargeCorpModel && facilityGrrForm().get('characteristics.commitmentCode')?.value) {




  @if (
  (isPgnnrModel && facilityGrrForm().get('characteristics.commitmentCode')?.value) ||
  facilityGrrForm().get('characteristics.isFacilityContractuallySubordinated')?.value ||
  facilityGrrForm().get('characteristics.isFacilityContractuallySubordinated')?.value === false
) {



    amount: {
  // ...existing required message, if any
  strictlyPositive: p => $localize`:@@facilityAmountStrictlyPositive:${p['facilityName'] ?? ''}:facilityName: : Le montant de la facilité doit être strictement positive`,
},



    <trans-unit id="facilityAmountStrictlyPositive" datatype="html">
  <source><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/> : Le montant de la facilité doit être strictement positive</source>
  <target state="new"><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/> : Le montant de la facilité doit être strictement positive</target>
</trans-unit>




      <trans-unit id="facilityAmountStrictlyPositive" datatype="html">
  <source><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/> : Le montant de la facilité doit être strictement positive</source>
  <target state="new"><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/>: Facility Amount must be strictly positive</target>
</trans-unit>

@if (isPdLargeCorpModel && facilityGrrForm().get('characteristics.commitmentCode')?.value) {
