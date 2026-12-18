package tn.pharmasim;

import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;
import tn.pharmasim.exception.ApiException;
import tn.pharmasim.exception.ErrorCode;
import tn.pharmasim.util.Validation;

class ValidationTest {
    @Test
    void requireDoesNotThrowWhenConditionIsTrue() {
        assertDoesNotThrow(() -> Validation.require(true, "message"));
    }

    @Test
    void requireThrowsValidationErrorWhenConditionIsFalse() {
        ApiException ex = assertThrows(ApiException.class,
                () -> Validation.require(false, "champ obligatoire"));
        assertEquals(ErrorCode.VALIDATION_ERROR, ex.getErrorCode());
        assertEquals("champ obligatoire", ex.getMessage());
    }

    @Test
    void isBlankRecognizesNullEmptyAndWhitespace() {
        assertTrue(Validation.isBlank(null));
        assertTrue(Validation.isBlank(""));
        assertTrue(Validation.isBlank("   "));
        assertFalse(Validation.isBlank("PharmaSim"));
    }
}
