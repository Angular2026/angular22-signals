it('should initialize the form on ngOnInit', () => {
  const fetchSalesForRmpmIdSpy = jest.spyOn(component, 'fetchSalesForRmpmId');
  const getItemsListSpy = jest.spyOn(component, 'getItemsList');
  const initializeFormValuesSpy = jest.spyOn(component, 'patchCounterpartyDerivedFields');

  component.ngOnInit();

  expect(fetchSalesForRmpmIdSpy).toHaveBeenCalledWith('123');
  expect(getItemsListSpy).toHaveBeenCalled();
  expect(initializeFormValuesSpy).toHaveBeenCalled();
});

it('should make comment required when GRR rating policy is overridden', () => {
  component.defaultGrrRatingPolicy = 'DEFAULT_POLICY';
  const form = component.facilityGrrForm();

  form.get('borrower.overideGrrRatingPolicy')!.setValue('NEW_POLICY');

  const comment = form.get('borrower.comment')!;
  comment.setValue(null);
  // requiredWith is used instead of Validators.required → check the error, not the validator reference
  expect(comment.hasError('required')).toBe(true);
  expect(form.get('borrower.grrRatingPolicy')!.value).toBe('NEW_POLICY');
});

it('should clear comment validators when GRR rating policy is back to default', () => {
  component.defaultGrrRatingPolicy = 'DEFAULT_POLICY';
  const form = component.facilityGrrForm();

  form.get('borrower.overideGrrRatingPolicy')!.setValue('NEW_POLICY');
  form.get('borrower.overideGrrRatingPolicy')!.setValue('DEFAULT_POLICY');

  const comment = form.get('borrower.comment')!;
  expect(comment.value).toBeNull();
  expect(comment.hasError('required')).toBe(false);
});
