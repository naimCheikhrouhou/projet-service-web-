package tn.pharmasim.resource;

import java.net.URI;
import java.util.List;

import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import tn.pharmasim.model.Customer;
import tn.pharmasim.service.CustomerService;

@Path("customers")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class CustomerResource {

    private final CustomerService service = new CustomerService();

    @GET
    public List<Customer> list() {
        return service.findAll();
    }

    @GET
    @Path("{id}")
    public Customer get(@PathParam("id") String id) {
        return service.findById(id);
    }

    @POST
    public Response create(Customer customer, @Context UriInfo uriInfo) {
        Customer created = service.create(customer);
        URI location = uriInfo.getAbsolutePathBuilder().path(created.getId()).build();
        return Response.created(location).entity(created).build();
    }

    @PUT
    @Path("{id}")
    public Customer update(@PathParam("id") String id, Customer customer) {
        return service.update(id, customer);
    }

    @DELETE
    @Path("{id}")
    public Response delete(@PathParam("id") String id) {
        service.delete(id);
        return Response.noContent().build();
    }
}