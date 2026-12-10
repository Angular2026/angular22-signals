case RatingModelDescription[RatingModelCode.GLOBAL_NON_RETAIL_RATING]:
  get('isFacilityContractuallySubordinated')?.setValue(null, { emitEvent: false });
  // BR07: strictly positive, message with facility name
  get('amount')?.setValidators([
    Validators.required,
    withParams(positiveStrictValidator('strictlyPositive'), () => this.facilityParams()),
  ]);
  break;

get('amount')?.updateValueAndValidity({ emitEvent: false });
