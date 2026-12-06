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
import jakarta.ws.rs.QueryParam;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import tn.pharmasim.model.Pharmacy;
import tn.pharmasim.service.PharmacyService;

@Path("pharmacies")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class PharmacyResource {

    private final PharmacyService service = new PharmacyService();

    @GET
    public List<Pharmacy> list(@QueryParam("city") String city) {
        return service.findAll(city);
    }

    @GET
    @Path("{id}")
    public Pharmacy get(@PathParam("id") String id) {
        return service.findById(id);
    }

    @POST
    public Response create(Pharmacy pharmacy, @Context UriInfo uriInfo) {
        Pharmacy created = service.create(pharmacy);
        URI location = uriInfo.getAbsolutePathBuilder().path(created.getId()).build();
        return Response.created(location).entity(created).build();
    }

    @PUT
    @Path("{id}")
    public Pharmacy update(@PathParam("id") String id, Pharmacy pharmacy) {
        return service.update(id, pharmacy);
    }

    @DELETE
    @Path("{id}")
    public Response delete(@PathParam("id") String id) {
        service.delete(id);
        return Response.noContent().build();
    }
}