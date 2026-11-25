// Facility label for error messages: facility name if filled, otherwise the functional ID
private readonly facilityParams = () => ({
  facilityName:
    this.facilityGrrForm().get('characteristics.facilityName')?.value ||
    this.facilitiesService.functionalId(),
});

if (response !== this.defaultGrrRatingPolicy) {
  const comment = this.facilityGrrForm().get('borrower.comment');
  comment?.setValidators([requiredWith(this.facilityParams), Validators.maxLength(this.maxChars())]);
  comment?.updateValueAndValidity();
  this.facilityGrrForm().get('borrower.grrRatingPolicy')?.patchValue(response);
} else {
  // ...unchanged
}

comment.setValidators(this.hasPgnnrOverride()
  ? [requiredWith(this.facilityParams), Validators.maxLength(this.maxChars())]
  : [Validators.maxLength(this.maxChars())]);

cr.setValidators(archivedCr ? null : requiredWith(this.facilityParams));
