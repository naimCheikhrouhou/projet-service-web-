package tn.pharmasim;

import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;
import tn.pharmasim.util.IdGenerator;

class IdGeneratorTest {
    @Test
    void generatesIdWithExpectedPrefixAndFormat() {
        String id = IdGenerator.next("C");
        assertTrue(id.matches("C-[A-F0-9]{8}"), id);
    }

    @Test
    void generatesDifferentIds() {
        assertNotEquals(IdGenerator.next("M"), IdGenerator.next("M"));
    }
}
