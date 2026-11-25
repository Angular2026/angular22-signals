get isGrrPolicyDifferentFromSrp(): boolean {
  const override = this.facilityGrrForm().get('borrower.overideGrrRatingPolicy')?.value;
  if (!override) return false;

  const overrideModel = getRatingModelFromGrrPolicy(override);
  const srpModel = DESCRIPTION_TO_KEY_MAP[this.specificRatingPolicy] as RatingModelCode;
  return overrideModel !== srpModel;
}
