package tn.pharmasim.config;

import org.glassfish.jersey.jackson.JacksonFeature;
import org.glassfish.jersey.server.ResourceConfig;

import tn.pharmasim.exception.ApiExceptionMapper;
import tn.pharmasim.resource.CustomerResource;
import tn.pharmasim.resource.HealthResource;
import tn.pharmasim.resource.MedicineResource;
import tn.pharmasim.resource.PharmacyResource;

public class AppConfig extends ResourceConfig {
    public AppConfig() {
        register(JacksonFeature.class);
        register(ApiExceptionMapper.class);
        register(HealthResource.class);
        register(CustomerResource.class);
        register(MedicineResource.class);
        register(PharmacyResource.class);
    }
}