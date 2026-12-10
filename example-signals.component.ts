<!-- messages.fr.xlf -->
<trans-unit id="facilityAmountStrictlyPositive" datatype="html">
  <source><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/> : Le montant de la facilité doit être strictement positive</source>
  <target state="new"><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/> : Le montant de la facilité doit être strictement positive</target>
</trans-unit>

<!-- messages.en.xlf -->
<trans-unit id="facilityAmountStrictlyPositive" datatype="html">
  <source><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/> : Le montant de la facilité doit être strictement positive</source>
  <target state="new"><x id="facilityName" equiv-text="p['facilityName'] ?? ''"/>: Facility Amount must be strictly positive</target>
</trans-unit>


amount: {
  // ...existing required message
  strictlyPositive: p => $localize`:@@facilityAmountStrictlyPositive:${p['facilityName'] ?? ''}:facilityName: : Le montant de la facilité doit être strictement positive`,
},

private readonly MODEL_SPECIFIC_FIELDS = [
  'amount',
  'isJunior',
  'facilityUtilizationAmount',
  'isEligibleToSubstitutionProcess',
  'isFacilityContractuallySubordinated',
];

private applyModelSpecificValidators(): void {
  const get = (name: string) => this.facilityGrrForm().get(`characteristics.${name}`);
  this.MODEL_SPECIFIC_FIELDS.forEach(name => get(name)?.clearValidators());

  const isPgnnr = this.modelUsed === RatingModelDescription[RatingModelCode.GLOBAL_NON_RETAIL_RATING];

  // BR07 (PGNNR): strictly positive with facility name in the message; other models unchanged
  get('amount')?.setValidators(
    isPgnnr
      ? [Validators.required, withParams(strictlyPositiveValidator(), () => this.facilityParams())]
      : [Validators.required, Validators.min(1)],
  );

  switch (this.modelUsed) {
    // ... cases unchanged
  }

  this.MODEL_SPECIFIC_FIELDS.forEach(name => get(name)?.updateValueAndValidity({ emitEvent: false }));
}


import { ValidatorFn } from '@angular/forms';

/** BR07: value must be > 0. Empty values are left to `required`. */
export function strictlyPositiveValidator(): ValidatorFn {
  return control => {
    const value = control.value;
    if (value === null || value === undefined || value === '') return null;
    return Number(value) > 0 ? null : { strictlyPositive: true };
  };
}
