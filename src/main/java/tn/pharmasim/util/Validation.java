package tn.pharmasim.util;

import tn.pharmasim.exception.ApiException;
import tn.pharmasim.exception.ErrorCode;

public final class Validation {

    private Validation() { }

    public static void require(boolean condition, String message) {
        if (!condition) {
            throw new ApiException(ErrorCode.VALIDATION_ERROR, message);
        }
    }

    public static boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}