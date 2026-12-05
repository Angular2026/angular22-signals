V1.0.XXX__AER_07272NEXT-3005_add_bnpp_position_country_of_risk_facility_characteristics.sql
    
ALTER TABLE facility_characteristics ADD COLUMN IF NOT EXISTS bnpp_position VARCHAR(10) NULL;
ALTER TABLE facility_characteristics ADD COLUMN IF NOT EXISTS bnpp_position_comment TEXT NULL;
ALTER TABLE facility_characteristics ADD COLUMN IF NOT EXISTS override_country_of_risk_code VARCHAR(3) NULL;



public enum BnppPosition {
    SENIOR,
    JUNIOR
}


@Enumerated(EnumType.STRING)
@Column(name = "bnpp_position")
private BnppPosition bnppPosition;

@Column(name = "bnpp_position_comment")
private String bnppPositionComment;

@Column(name = "override_country_of_risk_code")
private String overrideCountryOfRiskCode;



bnppPosition = facilityCharacteristics.bnppPosition;
bnppPositionComment = facilityCharacteristics.bnppPositionComment;
overrideCountryOfRiskCode = facilityCharacteristics.overrideCountryOfRiskCode;




bnppPosition = builder.bnppPosition;
bnppPositionComment = builder.bnppPositionComment;
overrideCountryOfRiskCode = builder.overrideCountryOfRiskCode;





private BnppPosition bnppPosition;
private String bnppPositionComment;
private String overrideCountryOfRiskCode;

public Builder bnppPosition(BnppPosition v) { this.bnppPosition = v; return this; }
public Builder bnppPositionComment(String v) { this.bnppPositionComment = v; return this; }
public Builder overrideCountryOfRiskCode(String v) { this.overrideCountryOfRiskCode = v; return this; }





private BnppPosition bnppPosition;
private String bnppPositionComment;
private String overrideFacilityCountryOfRiskCode;   // save: sent by the front
private CountryDTO overrideFacilityCountryOfRisk;   // load: returned to the front as { code, name }



public record CountryDTO(String code, String name) {}





        // ...existing components,
        BnppPosition bnppPosition,
        String bnppPositionComment,
        String overrideFacilityCountryOfRiskCode
) {
}



.bnppPosition(characteristics.bnppPosition())
.bnppPositionComment(characteristics.bnppPositionComment())
.overrideCountryOfRiskCode(characteristics.overrideFacilityCountryOfRiskCode())



.bnppPosition(characteristics.bnppPosition())
.bnppPositionComment(characteristics.bnppPositionComment())
.overrideCountryOfRiskCode(characteristics.overrideFacilityCountryOfRiskCode())




@Mapping(target = "overrideFacilityCountryOfRiskCode", source = "overrideCountryOfRiskCode")
@Mapping(target = "overrideFacilityCountryOfRisk",
         expression = "java(toCountryDTO(entity.getOverrideCountryOfRiskCode()))")
FacilityCharacteristicsDTO toDTO(FacilityCharacteristics entity);

default CountryDTO toCountryDTO(String code) {
    if (code == null || code.isBlank()) {
        return null;
    }
    // Same lookup as overrideCountryOfBusiness (Asset Finance)
    Country country = dataSyncCache.getCountryFromCache(code);
    return country == null ? null : new CountryDTO(country.getCode(), country.getName());
}


