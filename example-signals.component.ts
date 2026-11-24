import { effect, untracked } from '@angular/core';

// Re-run validators when the functional ID is received from the characteristics component
private readonly revalidateOnFunctionalId = effect(() => {
  const id = this.facilitiesService.functionalId(); // tracked: re-runs on each update
  if (!id || !this.borrower) return;                // wait for a real value
  untracked(() => this.updatePgnnrValidators());    // don't track signals read inside
});


const names = () => ({
  facilityName:
    this.facilityGrrForm().get('characteristics.facilityName')?.value ||
    this.facilitiesService.functionalId(),
  borrowerName: this.borrower.get('rmpmid')?.value,
});

// shared service (or parent)
readonly facilityLabel = signal<string | null>(null);

  this.shared.facilityLabel.set(this.characteristicsForm.get('facilityName')?.value || id);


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

private requiredText(key: string, errors: Record<string, any>): string | undefined {
  const raw = errors['required'];
  // function (requiredWith) → resolve now; object → use as is; true (Validators.required) → no params
  const params = typeof raw === 'function' ? raw() : typeof raw === 'object' ? raw : {};
  return resolveMsg(customErrorMessages[key]?.['required'], params);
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



import { requiredWith } from '.../validators/required-with.validator';

updatePgnnrValidators(): void {
  const cr = this.borrower.get('adjustedCounterpartyRating');
  const su = this.borrower.get('adjustedSuGrrPercentage');
  const comment = this.borrower.get('adjustedDataComment');
  const archivedCr = this.borrower.get('archivedCounterpartyRating')?.value;
  const archivedSu = this.borrower.get('archivedSuGrrPercentage')?.value;

  // Params for the error messages (fallback to functional ID when no facility name)
  const names = () => ({
    facilityName: this.borrower.get('facilityName')?.value || this.borrower.get('functionalId')?.value,
    borrowerName: this.borrower.get('borrowerName')?.value, // TODO: adapt to the real control name
  });

  // BR07: override mandatory when archived counterparty rating is empty
  cr.setValidators(archivedCr ? null : requiredWith(names));

  // BR08: override mandatory when archived SUGRR is empty
  su.setValidators(
    archivedSu != null
      ? [numberRangeValidator(0, 100)]
      : [requiredWith(names), numberRangeValidator(0, 100)],
  );

  comment.setValidators(
    this.hasPgnnrOverride()
      ? [Validators.required, Validators.maxLength(this.maxChars())]
      : [Validators.maxLength(this.maxChars())],
  );
  [cr, su, comment].forEach(c => c.updateValueAndValidity({ emitEvent: false }));
}


/**
 * Same as Validators.required, but the error carries a params resolver
 * for the message: { required: () => ({ ...params }) }.
 * Params are resolved when the alert is built, not when validation runs,
 * so values patched later (e.g. by a sibling component or an HTTP call) are taken into account.
 * @param params function returning the message params
 * @param when   optional condition: if false, the field is not required
 */
export function requiredWith(
  params: () => Record<string, unknown>,
  when: () => boolean = () => true,
): ValidatorFn {
  return (c) => {
    if (!when() || Validators.required(c) === null) return null;
    return { required: params };
  };
}

private requiredText(key: string, errors: Record<string, any>): string | undefined {
  const raw = errors['required'];
  // function (requiredWith) → resolve now; object → use as is; true (Validators.required) → no params
  const params = typeof raw === 'function' ? raw() : typeof raw === 'object' ? raw : {};
  return resolveMsg(customErrorMessages[key]?.['required'], params);
}
