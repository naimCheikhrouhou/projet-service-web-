
package tn.pharmasim;

import jakarta.ws.rs.client.Entity;
import jakarta.ws.rs.core.Application;
import jakarta.ws.rs.core.Response;

import org.glassfish.jersey.jackson.JacksonFeature;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.test.JerseyTest;
import org.junit.jupiter.api.Test;

import tn.pharmasim.resource.PharmacyResource;
import tn.pharmasim.resource.SaleResource;
import tn.pharmasim.exception.ApiExceptionMapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ExtendedApiValidationTest extends JerseyTest {

    @Override
    protected Application configure() {
        return new ResourceConfig()
                .register(PharmacyResource.class)
                .register(SaleResource.class)
                .register(ApiExceptionMapper.class)
                .register(JacksonFeature.class);
    }

    @Test
    void createPharmacyWithoutCityReturns400() {
        String json = """
                {
                    "name": "Pharmacy Test",
                    "address": "Sfax",
                    "phone": "12345678"
                }
                """;

        try (Response response = target("pharmacies")
                .request().post(Entity.json(json))) {
            assertEquals(400, response.getStatus());
            String body = response.readEntity(String.class);
            assertTrue(body.contains("\"status\":400"), body);
            assertTrue(body.contains("\"path\":\"/pharmacies\""), body);
        }
    }

    @Test
    void createPharmacyWithInvalidPhoneReturns400() {
        String json = """
                {
                    "name": "Pharmacy Test",
                    "address": "Sfax",
                    "city": "Sfax",
                    "phone": "ABC"
                }
                """;

        try (Response response = target("pharmacies")
                .request().post(Entity.json(json))) {
            assertEquals(400, response.getStatus());
        }
    }

    @Test
    void createSaleWithoutCustomerReturns400() {
        String json = """
                {
                    "pharmacy_id": "P-1",
                    "payment_method": "CASH",
                    "items": [
                        {"medicine_id": "M-1", "quantity": 2}
                    ]
                }
                """;

        try (Response response = target("sales")
                .request().post(Entity.json(json))) {
            assertEquals(400, response.getStatus());
        }
    }

    @Test
    void createSaleWithUnsupportedPaymentMethodReturns400() {
        String json = """
                {
                    "customer_id": "C-1",
                    "pharmacy_id": "P-1",
                    "payment_method": "BITCOIN",
                    "items": [
                        {"medicine_id": "M-1", "quantity": 2}
                    ]
                }
                """;

        try (Response response = target("sales")
                .request().post(Entity.json(json))) {
            assertEquals(400, response.getStatus());
            String body = response.readEntity(String.class);
            assertTrue(body.contains("payment_method doit être parmi"), body);
        }
    }

    
@Test
void createSaleWithEmptyItemsReturns400() {
    String json = """
            {
                "customer_id": "C-1",
                "pharmacy_id": "P-1",
                "payment_method": "cash",
                "items": []
            }
            """;

    try (Response response = target("sales")
            .request().post(Entity.json(json))) {

        assertEquals(400, response.getStatus());

        String body = response.readEntity(String.class);
        assertTrue(body.contains("items ne peut pas être vide"), body);
    }
}


    @Test
    void updateSaleWithUnsupportedPaymentMethodReturns400() {
        try (Response response = target("sales/SALE-1/payment-method")
                .request()
                .put(Entity.json("""
                        {"payment_method":"BITCOIN"}
                        """))) {
            assertEquals(400, response.getStatus());
            String body = response.readEntity(String.class);
            assertTrue(body.contains("payment_method doit être parmi"), body);
        }
    }
}
