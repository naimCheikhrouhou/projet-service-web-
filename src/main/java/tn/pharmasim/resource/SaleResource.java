package tn.pharmasim.resource;

import java.net.URI;
import java.util.List;
import java.util.Map;

import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import tn.pharmasim.model.Sale;
import tn.pharmasim.service.SaleService;

@Path("sales")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class SaleResource {

    private final SaleService service = new SaleService();

    @GET
    public List<Sale> list(@QueryParam("customer_id") String customerId,
                           @QueryParam("pharmacy_id") String pharmacyId) {
        return service.findAll(customerId, pharmacyId);
    }

    @GET
    @Path("{id}")
    public Sale get(@PathParam("id") String id) {
        return service.findById(id);
    }

    @POST
    public Response create(Sale sale, @Context UriInfo uriInfo) {
        Sale created = service.create(sale);
        URI location = uriInfo.getAbsolutePathBuilder().path(created.getId()).build();
        return Response.created(location).entity(created).build();
    }

    @PUT
    @Path("{id}/payment-method")
    public Sale updatePaymentMethod(@PathParam("id") String id, Map<String, String> body) {
        return service.updatePaymentMethod(id, body == null ? null : body.get("payment_method"));
    }

    @DELETE
    @Path("{id}")
    public Response cancel(@PathParam("id") String id) {
        service.cancel(id);
        return Response.noContent().build();
    }
}
