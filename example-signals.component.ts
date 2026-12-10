private customText(key: string, validatorKey: string, errors: Record<string, any>, fragmentId?: string): string | undefined {
  const raw = errors[validatorKey];
  const resolver = typeof raw === 'function' ? raw : raw?.params;
  const params = {
    ...(typeof raw === 'object' && raw !== null ? raw : {}),
    ...(typeof resolver === 'function' ? resolver() : {}),
  };
  // section-specific message first (e.g. 'facilityCharacteristics.unit'), then the global one
  const messages = (fragmentId && customErrorMessages[`${fragmentId}.${key}`]) || customErrorMessages[key];
  return resolveMsg(messages?.[validatorKey], params);
}


const custom = this.customText(key, validatorKey, errors, fragmentId);

alertTextId: this.customText(key, 'required', errors, fragmentId) ?? 'requiredField',

  const custom = this.customText(key, firstErrorKey, errors, fragmentId);



'facilityCharacteristics.amount': {
  required: p => $localize`:@@facilityAmountRequired:${p['facilityName'] ?? ''}:facilityName: : Saisissez une valeur pour le champ "Montant"`,
  strictlyPositive: p => $localize`:@@facilityAmountStrictlyPositive:${p['facilityName'] ?? ''}:facilityName: : Le montant de la facilité doit être strictement positive`,
},
'facilityCharacteristics.unit': {
  required: p => $localize`:@@facilityUnitRequired:${p['facilityName'] ?? ''}:facilityName: : Saisissez une valeur pour le champ "Unité"`,
},
'facilityCharacteristics.currency': {
  required: p => $localize`:@@facilityCurrencyRequired:${p['facilityName'] ?? ''}:facilityName: : Saisissez une valeur pour le champ "Devise"`,
},

    const p = () => this.facilityParams();
c('unit')?.addValidators(requiredWith(p));
c('currency')?.addValidators(requiredWith(p));
c('amount')?.addValidators([
  requiredWith(p),
  withParams(positiveStrictValidator('strictlyPositive'), p),
]);
