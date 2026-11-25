// Re-run validators when the functional ID is received from the characteristics component
private readonly revalidateOnFunctionalId = effect(() => {
  const id = this.facilitiesService.functionalId(); // tracked
  console.log('[borrower effect] functionalId =', id);
  if (!id) return;
  untracked(() => {
    if (!this.borrower) return;
    this.updatePgnnrValidators();
    this.updateCommentValidators(this.facilityGrrForm().get('borrower.overideGrrRatingPolicy')?.value);
  });
});

next: response => {
  if (response === this.defaultGrrRatingPolicy) {
    this.facilityGrrForm().get('borrower.comment')?.reset(null);
  }
  this.updateCommentValidators(response);
  this.facilityGrrForm().get('borrower.grrRatingPolicy')?.patchValue(response);
},


  /** Sets the comment validators depending on the GRR rating policy (overridden → mandatory). */
private updateCommentValidators(policy: unknown): void {
  const comment = this.facilityGrrForm().get('borrower.comment');
  if (!comment) return;
  comment.setValidators(
    policy != null && policy !== this.defaultGrrRatingPolicy
      ? [requiredWith(() => this.facilityParams()), Validators.maxLength(this.maxChars())]
      : null,
  );
  comment.updateValueAndValidity({ emitEvent: false });
}
