package tn.pharmasim.exception;

import java.time.Instant;

import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriInfo;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Provider
public class ApiExceptionMapper implements ExceptionMapper<ApiException> {

    @Context
    private UriInfo uriInfo;

    @Override
    public Response toResponse(ApiException e) {
        ErrorCode c = e.getErrorCode();
        ErrorResponse body = new ErrorResponse(Instant.now().toString(), c.getHttpStatus(),
                c.getCode(), c.name(), e.getMessage(), uriInfo.getRequestUri().getPath());
        return Response.status(c.getHttpStatus()).entity(body).type(MediaType.APPLICATION_JSON).build();
    }
}