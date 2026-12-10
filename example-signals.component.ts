// amount, unit, currency use requiredWith (custom message) → check the behaviour, not the reference
['amount', 'unit', 'currency'].forEach(name => {
  const ctrl = component.facilityGrrForm().get(`characteristics.${name}`);
  ctrl.setValue(null);
  expect(ctrl.errors?.['required']).toBeTruthy();
});


it('should require a strictly positive amount in PGNNR (BR07)', () => {
  // same setup as 'should initialize form values'
  component.isPgnnrModel = true;
  component.intializeFormValues();

  const amount = component.facilityGrrForm().get('characteristics.amount');
  amount.setValue(0);
  expect(amount.errors?.['strictlyPositive']).toBeTruthy();
  amount.setValue(0.5);
  expect(amount.errors).toBeNull();
});
