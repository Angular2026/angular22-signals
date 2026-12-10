intializeFormValues(): void {
  this.facilityGrrForm().get('characteristics.facilityName')?.addValidators(Validators.required);
  this.facilityGrrForm()
    .get('characteristics.amount')
    .addValidators(
      this.isPgnnrModel
        ? [requiredWith(() => this.facilityParams()), withParams(positiveStrictValidator('strictlyPositive'), () => this.facilityParams())]
        : [requiredWith(() => this.facilityParams()), Validators.min(1)],
    );
  this.facilityGrrForm().get('characteristics.unit').addValidators(requiredWith(() => this.facilityParams()));
  this.facilityGrrForm().get('characteristics.hasEligibleCreditProtection');
  this.facilityGrrForm().get('characteristics.currency').addValidators(requiredWith(() => this.facilityParams()));
  this.facilityGrrForm().get('characteristics.commitmentCode').addValidators(Validators.required);
  this.facilityGrrForm().get('characteristics.implementationDate').addValidators(Validators.required);
  this.facilityGrrForm().get('characteristics.maturityDate').addValidators(Validators.required);
  this.facilityGrrForm().get('characteristics.isSubLimit').addValidators(Validators.required);

  this.facilityGrrForm()
    .get('characteristics')
    .setValidators(Validators.compose([validUtilizationAmountValidator()]));

  this.applyModelSpecificValidators();
}
