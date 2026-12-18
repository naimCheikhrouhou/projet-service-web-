package tn.pharmasim;

import static org.junit.jupiter.api.Assertions.*;
import jakarta.ws.rs.client.Entity;
import jakarta.ws.rs.core.Application;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.jackson.JacksonFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.test.JerseyTest;
import org.junit.jupiter.api.Test;
import tn.pharmasim.exception.ApiExceptionMapper;
import tn.pharmasim.resource.CustomerResource;
import tn.pharmasim.resource.MedicineResource;

class ApiValidationTest extends JerseyTest {
    @Override
    protected Application configure() {
        return new ResourceConfig()
                .register(JacksonFeature.class)
                .register(ApiExceptionMapper.class)
                .register(CustomerResource.class)
                .register(MedicineResource.class);
    }

    @Test
    void createCustomerWithMissingNameReturns400() {
        String json = """
                {"cin":"12345678","phone":"12345678","address":"Sfax"}
                """;
        try (Response response = target("customers").request()
                .post(Entity.json(json))) {
            assertEquals(400, response.getStatus());
            String body = response.readEntity(String.class);
            assertTrue(body.contains("VALIDATION_ERROR"), body);
            assertTrue(body.contains("name est obligatoire"), body);
        }
    }

    @Test
    void createCustomerWithInvalidCinReturns400() {
        String json = """
                {"name":"Test Client","cin":"123","phone":"12345678"}
                """;
        try (Response response = target("customers").request()
                .post(Entity.json(json))) {
            assertEquals(400, response.getStatus());
            String body = response.readEntity(String.class);
            assertTrue(body.contains("cin doit contenir 8 chiffres"), body);
        }
    }

    @Test
    void createMedicineWithInvalidPriceReturns400() {
        String json = """
                {"name":"Paracetamol","category":"Painkiller","price":0,
                 "form":"tablet","barcode":"12345678","lab_id":"LAB-1"}
                """;
        try (Response response = target("medicines").request()
                .post(Entity.json(json))) {
            assertEquals(400, response.getStatus());
            String body = response.readEntity(String.class);
            assertTrue(body.contains("price doit être supérieur à 0"), body);
        }
    }
}
