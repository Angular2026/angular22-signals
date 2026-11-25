public String getCurrentSrpUsed(String rmpmId) {
    // Project Finance first: keeps the current behaviour
    if (isModelUsed(rmpmId, PdProjectFinanceRating.class)) {
        return formatSrp(RatingModel.PPRFM010);
    }
    if (isModelUsed(rmpmId, PgnnrRating.class)) {
        return formatSrp(RatingModel.LGALM031);
    }
    return null;
}

/** True if the model is used in the rating in progress, the latest proposed or the last approved archive. */
private boolean isModelUsed(String rmpmId, Class<? extends ModelSpecificData> modelType) {
    boolean inProgress = counterPartyRatingRepository
            .findRatingInProgressByRmpmid(rmpmId)
            .map(CounterPartyRating::getModelSpecificData)
            .filter(modelType::isInstance)
            .isPresent();

    return inProgress
            || archiveHasType(workflowArchiveRepository.findLatestProposedArchive(rmpmId), modelType)
            || archiveHasType(workflowArchiveRepository.findLastApprovedArchive(rmpmId), modelType);
}

private String formatSrp(RatingModel model) {
    return model.getDisplayValue() + " - " + model.name();
}
