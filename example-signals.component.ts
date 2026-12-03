import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { combineLatest, startWith, distinctUntilChanged } from 'rxjs';

private readonly destroyRef = inject(DestroyRef);

getModelUsed() {
  const policyCtrl = this.facilityGrrForm().get('borrower.overideGrrRatingPolicy');
  if (!policyCtrl) return;

  combineLatest([
    this.workflowService.facilityGrrTypeValue$,
    policyCtrl.valueChanges.pipe(startWith(policyCtrl.value), distinctUntilChanged()),
  ])
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(([facilityGrrType, policy]) => {
      const overrideCode = getRatingModelFromGrrPolicy(policy);
      this.modelUsed = overrideCode
        ? RatingModelDescription[overrideCode]
        : this.getDefaultModelUsed(facilityGrrType);
      console.log('this.modelUsed', this.modelUsed);
    });
}

private getDefaultModelUsed(facilityGrrType: string): string {
  if (facilityGrrType !== 'Standard') return RatingModelDescription[RatingModelCode.PD_ASSET_FINANCE];
  if (this.isProjectFinance())       return RatingModelDescription[RatingModelCode.PD_PROJECT_FINANCE];
  if (this.isPgnnr())                return RatingModelDescription[RatingModelCode.GLOBAL_NON_RETAIL_RATING];
  return RatingModelDescription[RatingModelCode.PD_LARGE_CORPORATE];
}