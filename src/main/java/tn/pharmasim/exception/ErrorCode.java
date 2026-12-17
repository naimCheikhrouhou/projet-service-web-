package tn.pharmasim.exception;

public enum ErrorCode {
    VALIDATION_ERROR(1001, 400, "Données invalides"),
    INVALID_REFERENCE(1003, 422, "Référence vers une ressource inexistante"),
    CUSTOMER_NOT_FOUND(2001, 404, "Client introuvable"),
    MEDICINE_NOT_FOUND(2002, 404, "Médicament introuvable"),
    PHARMACY_NOT_FOUND(2003, 404, "Pharmacie introuvable"),
    SALE_NOT_FOUND(2004, 404, "Vente introuvable"),
    DUPLICATE_ID(3001, 409, "Identifiant déjà utilisé"),
    DUPLICATE_CIN(3002, 409, "CIN déjà utilisé"),
    DUPLICATE_BARCODE(3003, 409, "Code-barres déjà utilisé"),
    HAS_DEPENDENCIES(3004, 409, "Suppression impossible : ressource encore référencée"),
    INSUFFICIENT_STOCK(4001, 409, "Stock insuffisant"),
    MEDICINE_NOT_IN_STOCK(4002, 409, "Médicament absent du stock de la pharmacie"),
    PRESCRIPTION_REQUIRED(4003, 403, "Ordonnance obligatoire"),
    TRANSACTION_FAILED(4004, 500, "La transaction a échoué"),
    INTERNAL_ERROR(9000, 500, "Erreur interne du serveur");

    private final int code;
    private final int httpStatus;
    private final String message;

    ErrorCode(int code, int httpStatus, String message) {
        this.code = code;
        this.httpStatus = httpStatus;
        this.message = message;
    }

    public int getCode() { return code; }
    public int getHttpStatus() { return httpStatus; }
    public String getMessage() { return message; }
}
