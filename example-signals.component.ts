// BR06 + BR07 (PGNNR): strictly positive, message with facility name
this.facilityGrrForm()
  .get('characteristics.amount')
  .addValidators(
    this.isPgnnrModel
      ? [Validators.required, withParams(positiveStrictValidator('strictlyPositive'), () => this.facilityParams())]
      : [Validators.required, Validators.min(1)],
  );
