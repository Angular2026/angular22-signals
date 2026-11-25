/**
 * Model-specific data type → rating model used as SRP.
 * Order matters: the first match wins if several models are found.
 */
private static final Map<Class<? extends ModelSpecificData>, RatingModel> SRP_BY_MODEL_DATA;
static {
    Map<Class<? extends ModelSpecificData>, RatingModel> map = new LinkedHashMap<>();
    map.put(PdProjectFinanceRating.class, RatingModel.PPRFM010);
    map.put(PgnnrRating.class, RatingModel.LGALM031); // TODO: real PGNNR class and enum value
    SRP_BY_MODEL_DATA = Collections.unmodifiableMap(map);
}

public String getCurrentSrpUsed(String rmpmId) {
    // Load once, not once per model
    Optional<ModelSpecificData> inProgress = counterPartyRatingRepository
            .findRatingInProgressByRmpmid(rmpmId)
            .map(CounterPartyRating::getModelSpecificData);
    WorkflowArchive proposed = workflowArchiveRepository.findLatestProposedArchive(rmpmId);
    WorkflowArchive approved = workflowArchiveRepository.findLastApprovedArchive(rmpmId);

    return SRP_BY_MODEL_DATA.entrySet().stream()
            .filter(e -> inProgress.filter(e.getKey()::isInstance).isPresent()
                    || archiveHasType(proposed, e.getKey())
                    || archiveHasType(approved, e.getKey()))
            .findFirst()
            .map(e -> e.getValue().getDisplayValue() + " - " + e.getValue().name())
            .orElse(null);
}
