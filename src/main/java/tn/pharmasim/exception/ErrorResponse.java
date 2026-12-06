package tn.pharmasim.exception;

public record ErrorResponse(String timestamp, int status, int errorCode,
                            String error, String message, String path) { }