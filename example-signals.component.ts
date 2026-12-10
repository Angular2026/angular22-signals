intializeFormValues(): void {
  const c = (name: string) => this.facilityGrrForm().get(`characteristics.${name}`);
  const p = () => this.facilityParams(); // facility name (or functional ID) for the messages

  c('facilityName')?.addValidators(Validators.required);

  // BR06 + BR07 (PGNNR): strictly positive
  c('amount')?.addValidators(
    this.isPgnnrModel
      ? [requiredWith(p), withParams(positiveStrictValidator('strictlyPositive'), p)]
      : [requiredWith(p), Validators.min(1)],
  );
  c('unit')?.addValidators(requiredWith(p));
  c('currency')?.addValidators(requiredWith(p));

  c('commitmentCode')?.addValidators(Validators.required);
  c('implementationDate')?.addValidators(Validators.required);
  c('maturityDate')?.addValidators(Validators.required);
  c('isSubLimit')?.addValidators(Validators.required);

  this.facilityGrrForm()
    .get('characteristics')
    ?.setValidators(Validators.compose([validUtilizationAmountValidator()]));

  this.applyModelSpecificValidators();
}
