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
import tn.pharmasim.model.Medicine;
import tn.pharmasim.service.MedicineService;

@Path("medicines")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class MedicineResource {

    private final MedicineService service = new MedicineService();

    @GET
    public List<Medicine> list(@QueryParam("category") String category) {
        return service.findAll(category);
    }

    @GET
    @Path("{id}")
    public Medicine get(@PathParam("id") String id) {
        return service.findById(id);
    }

    @POST
    public Response create(Medicine medicine, @Context UriInfo uriInfo) {
        Medicine created = service.create(medicine);
        URI location = uriInfo.getAbsolutePathBuilder().path(created.getId()).build();
        return Response.created(location).entity(created).build();
    }

    @PUT
    @Path("{id}")
    public Medicine update(@PathParam("id") String id, Medicine medicine) {
        return service.update(id, medicine);
    }

    @DELETE
    @Path("{id}")
    public Response delete(@PathParam("id") String id) {
        service.delete(id);
        return Response.noContent().build();
    }
}