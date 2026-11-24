import { ValidatorFn, Validators } from '@angular/forms';

/**
 * Same as Validators.required, but the error carries parameters
 * for the message: { required: { ...params } }.
 * @param params function evaluated on each validation (values are always up to date)
 * @param when   optional condition: if false, the field is not required
 */
export function requiredWith(
  params: () => Record<string, unknown>,
  when: () => boolean = () => true,
): ValidatorFn {
  return (c) => {
    if (!when() || Validators.required(c) === null) return null;
    return { required: params() };
  };
}

monControle: { required: (p) => $localize`:@@monMsgId:Texte ${p['monParam']}:monParam:` },


const names = () => ({
  facilityName: this.borrower.get('facilityName')?.value || this.borrower.get('functionalId')?.value,
  borrowerName: this.borrower.get('borrowerName')?.value,
});

cr.setValidators(archivedCr ? null : requiredWith(names));
su.setValidators(archivedSu != null
  ? [numberRangeValidator(0, 100)]
  : [requiredWith(names), numberRangeValidator(0, 100)]);
