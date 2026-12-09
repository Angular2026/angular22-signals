getModelUsed() {
  const policyCtrl = this.facilityGrrForm().get('borrower.overideGrrRatingPolicy');
  if (!policyCtrl) return;

  combineLatest([
    this.workflowService.facilityGrrTypeValue$,
    policyCtrl.valueChanges.pipe(startWith(policyCtrl.value), distinctUntilChanged()),
  ])
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(([facilityGrrType, policy]) => {
      const overrideCode = getRatingModelFromGrrPolicy(policy);
      const newModel = overrideCode
        ? RatingModelDescription[overrideCode]
        : this.getDefaultModelUsed(facilityGrrType);

      // Reset only when the USER switches model (not on load / programmatic patch)
      const modelChanged = !!this.modelUsed && this.modelUsed !== newModel;
      this.modelUsed = newModel;

      if (modelChanged && policyCtrl.dirty) {
        this.resetCharacteristics();
      }
      this.applyModelSpecificValidators();
      this.applyPgnnrCharacteristicsRules();
    });
}



/** Model switched by the user: clear the characteristics section (except the generated functional ID). */
private resetCharacteristics(): void {
  const group = this.facilityGrrForm().get('characteristics') as FormGroup;
  const functionalId = group.get('functionalId')?.value;

  group.reset({ functionalId }, { emitEvent: false });
  group.markAsPristine();
  group.markAsUntouched();

  // Component state tied to the cleared fields
  this.commitmentCodeSaved = null;
  this.currencyItemSelected = null;
  this.overrideCountryOfRisk = null;
  this.countriesList = [];
}

