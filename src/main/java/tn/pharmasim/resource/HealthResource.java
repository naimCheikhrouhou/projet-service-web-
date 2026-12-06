package tn.pharmasim.resource;

import java.util.Map;

import org.bson.Document;

import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import tn.pharmasim.config.MongoConfig;

@Path("health")
public class HealthResource {

    @GET
    @Produces(MediaType.APPLICATION_JSON)
    public Response health() {
        try {
            MongoConfig.database().runCommand(new Document("ping", 1));
            return Response.ok(Map.of("status", "UP",
                    "database", MongoConfig.get("mongo.database"))).build();
        } catch (Exception e) {
            return Response.status(Response.Status.SERVICE_UNAVAILABLE)
                    .entity(Map.of("status", "DOWN", "error", String.valueOf(e.getMessage()))).build();
        }
    }
}