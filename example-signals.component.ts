/**
 * Wraps any validator: when it fails, a params resolver is attached to each error
 * (e.g. { numberRange: { min, max, actual, params } }) so the alert message can use them.
 * Params are resolved when the alert is built, not when validation runs.
 */
export function withParams(validator: ValidatorFn, params: () => Record<string, unknown>): ValidatorFn {
  return (c) => {
    const errors = validator(c);
    if (!errors) return null;
    return Object.fromEntries(
      Object.entries(errors).map(([key, value]) => [
        key,
        { ...(typeof value === 'object' && value !== null ? value : {}), params },
      ]),
    );
  };
}


import { requiredWith, withParams } from '.../validators/required-with.validator';

// ...
const range = withParams(numberRangeValidator(0, 100), () => this.facilityParams());

cr.setValidators(archivedCr ? null : requiredWith(names));
su.setValidators(archivedSu != null ? [range] : [requiredWith(names), range]);



/**
 * Returns the custom message for a control + validator, if any.
 * Params come from the error itself merged with the params resolver
 * attached by requiredWith (function) or withParams ({ params }).
 */
private customText(key: string, validatorKey: string, errors: Record<string, any>): string | undefined {
  const raw = errors[validatorKey];
  const resolver = typeof raw === 'function' ? raw : raw?.params;
  const params = {
    ...(typeof raw === 'object' && raw !== null ? raw : {}),
    ...(typeof resolver === 'function' ? resolver() : {}),
  };
  return resolveMsg(customErrorMessages[key]?.[validatorKey], params);
}


// generic case where we have a dedicated message
if (key in this.alertsMessages) {
  // use the custom message of the failing validator (required first), if any
  const validatorKey = errors['required'] ? 'required' : Object.keys(errors)[0];
  const custom = this.customText(key, validatorKey, errors);
  if (custom) {
    return { anchorId: key, fragmentId, alertTextId: custom };
  }
  // otherwise the alert id is simply the field name
  return { anchorId: key, fragmentId, alertTextId: key };
}

alertTextId: this.customText(key, 'required', errors) ?? 'requiredField',


  private handleOtherError(key: string, errors: { [k: string]: any }, fragmentId: string): IAlert {
  const firstErrorKey = Object.keys(errors)[0];

  // custom message (with params) for this control + validator, if any
  const custom = this.customText(key, firstErrorKey, errors);
  if (custom) {
    return { anchorId: key, fragmentId, alertTextId: custom };
  }

  let alertTextId = firstErrorKey;
  // ...existing maxlength logic unchanged

adjustedSuGrrPercentage: {
  required: p => $localize`:@@noSugrrErrorMsg:...`, // unchanged
  numberRange: p => $localize`:@@suGrrRangeErrorMsg:${p['facilityName']}:facilityName: : Le SU GRR proposé ne peut pas être inférieur à 0 % ou supérieur ou égal à 100 %. Merci de corriger cette valeur.`,
},

    <trans-unit id="suGrrRangeErrorMsg" datatype="html">
  <source><x id="facilityName" equiv-text="p['facilityName']"/> : Le SU GRR proposé ne peut pas être inférieur à 0 % ou supérieur ou égal à 100 %. Merci de corriger cette valeur.</source>
  <target state="new"><x id="facilityName" equiv-text="p['facilityName']"/> : Le SU GRR proposé ne peut pas être inférieur à 0 % ou supérieur ou égal à 100 %. Merci de corriger cette valeur.</target>
</trans-unit>
