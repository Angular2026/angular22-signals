/** Same conditions as the @if of the template. */
private syncDisplayedFields(): void {
  // BR05: amount block (PD Large: after "contractually subordinated")
  const showAmount =
    !!this.facilityGrrForm().get('characteristics.commitmentCode')?.value &&
    (!this.isPdLargeCorpModel ||
      this.facilityGrrForm().get('characteristics.isFacilityContractuallySubordinated')?.value != null);

  // BR08: implementation date once the amount block is complete
  const showImplementationDate =
    showAmount &&
    this.facilityGrrForm().get('characteristics.amount')?.value != null &&
    !!this.facilityGrrForm().get('characteristics.unit')?.value &&
    !!this.facilityGrrForm().get('characteristics.currency')?.value;

  // BR10: maturity date once the implementation date is filled
  const showMaturityDate =
    showImplementationDate && !!this.facilityGrrForm().get('characteristics.implementationDate')?.value;

  this.toggleField('amount', showAmount);
  this.toggleField('unit', showAmount);
  this.toggleField('currency', showAmount);
  this.toggleField('implementationDate', showImplementationDate);
  this.toggleField('maturityDate', showMaturityDate);
}


this.facilityGrrForm().get('characteristics')!.valueChanges
  .pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe(() => this.syncDisplayedFields());
this.syncDisplayedFields();


/** Hidden field → cleared and disabled (no validation); shown field → re-enabled. */
private toggleField(name: string, visible: boolean): void {
  const ctrl = this.facilityGrrForm().get(`characteristics.${name}`);
  if (!ctrl) return;
  if (visible) {
    ctrl.enable({ emitEvent: false });
  } else {
    ctrl.reset(null, { emitEvent: false });
    ctrl.disable({ emitEvent: false });
  }
}

/** Same conditions as the @if of the template. */
private syncDisplayedFields(): void {
  const v = this.facilityGrrForm().get('characteristics')!.getRawValue();

  // BR05: amount block (PD Large: after "contractually subordinated")
  const showAmount = !!v.commitmentCode
    && (!this.isPdLargeCorpModel || v.isFacilityContractuallySubordinated != null);
  // BR08: implementation date once the amount block is complete
  const showImplementationDate = showAmount && v.amount != null && !!v.unit && !!v.currency;
  // BR10: maturity date once the implementation date is filled
  const showMaturityDate = showImplementationDate && !!v.implementationDate;

  this.toggleField('amount', showAmount);
  this.toggleField('unit', showAmount);
  this.toggleField('currency', showAmount);
  this.toggleField('implementationDate', showImplementationDate);
  this.toggleField('maturityDate', showMaturityDate);
}
