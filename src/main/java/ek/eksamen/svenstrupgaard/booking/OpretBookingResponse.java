package ek.eksamen.svenstrupgaard.booking;

import java.time.LocalDate;

public record OpretBookingResponse(
        Integer bookingID,
        BookingStatus status,
        LocalDate datoStart,
        LocalDate datoSlut
) {
}
