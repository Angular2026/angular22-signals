/** Progressive display: a field exists only once the previous step is filled (same rules as the template). */
private readonly DISPLAY_CHAIN: { fields: string[]; isVisible: () => boolean }[] = [
  {
    // BR05: amount block appears when the commitment code is filled
    // (PD Large: after "contractually subordinated" is answered)
    fields: ['amount', 'unit', 'currency'],
    isVisible: () =>
      !!this.val('commitmentCode') &&
      (!this.isPdLargeCorpModel || this.val('isFacilityContractuallySubordinated') != null),
  },
  {
    // BR08: implementation date appears when the amount block is complete
    fields: ['implementationDate'],
    isVisible: () => this.val('amount') != null && !!this.val('unit') && !!this.val('currency'),
  },
  {
    // BR10: maturity date appears when the implementation date is filled
    fields: ['maturityDate'],
    isVisible: () => !!this.val('implementationDate'),
  },
];

private val(name: string) {
  return this.facilityGrrForm().get(`characteristics.${name}`)?.value;
}

/** Hidden fields are disabled (no validation, no error) and cleared; shown fields are re-enabled. */
private syncDisplayedFields(): void {
  let parentVisible = true;
  for (const step of this.DISPLAY_CHAIN) {
    const visible = parentVisible && step.isVisible();
    step.fields.forEach(name => {
      const ctrl = this.facilityGrrForm().get(`characteristics.${name}`);
      if (!ctrl) return;
      if (visible && ctrl.disabled) {
        ctrl.enable({ emitEvent: false });
      } else if (!visible && ctrl.enabled) {
        ctrl.reset(null, { emitEvent: false });
        ctrl.disable({ emitEvent: false });
      }
    });
    parentVisible = visible; // a step can only be visible if the previous one is
  }
}
