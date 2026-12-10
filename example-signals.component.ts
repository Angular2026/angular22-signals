// amount, unit, currency use requiredWith (custom message) → check the behaviour, not the reference
['amount', 'unit', 'currency'].forEach(name => {
  const ctrl = component.facilityGrrForm().get(`characteristics.${name}`);
  ctrl.setValue(null);
  expect(ctrl.errors?.['required']).toBeTruthy();
});
