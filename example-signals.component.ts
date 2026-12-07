/** Model-specific characteristics fields: validators reset then re-applied on each model change. */
private readonly MODEL_SPECIFIC_FIELDS = [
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

  // 2. Apply the current model's rules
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
      get('isFacilityContractuallySubordinated')?.setValidators(Validators.required);
      break;
    default: // PD Large Corporate
      get('isEligibleToSubstitutionProcess')?.setValidators(Validators.required);
      get('isFacilityContractuallySubordinated')?.setValidators(Validators.required);
  }

  // 3. Recompute validity without triggering valueChanges (avoids loops)
  this.MODEL_SPECIFIC_FIELDS.forEach(name => get(name)?.updateValueAndValidity({ emitEvent: false }));
}
