package tn.pharmasim.util;

import com.mongodb.ErrorCategory;
import com.mongodb.MongoWriteException;

import tn.pharmasim.exception.ApiException;
import tn.pharmasim.exception.ErrorCode;

public final class MongoErrors {

    private MongoErrors() { }

    /** Transforme une violation d'index unique en ApiException ; relance toute autre erreur. */
    public static void rethrow(MongoWriteException e, ErrorCode uniqueFieldCode) {
        if (e.getError().getCategory() == ErrorCategory.DUPLICATE_KEY) {
            boolean onId = e.getError().getMessage().contains("_id_");
            throw new ApiException(onId ? ErrorCode.DUPLICATE_ID : uniqueFieldCode);
        }
        throw e;
    }
}