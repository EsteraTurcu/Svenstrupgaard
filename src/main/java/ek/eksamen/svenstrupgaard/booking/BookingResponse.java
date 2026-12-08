package ek.eksamen.svenstrupgaard.booking;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

record BookingResponse(
        Integer bookingID,
        LocalDate datoStart,
        LocalDate datoSlut,
        BookingStatus status,
        Anledning anledning,
        Integer antalGaester,
        String kundeBesked,
        Integer antalVaerelser,
        BigDecimal aftaltPris,

        List<LocalDate> bookingDatoer,

        String kundeNavn,
        String kundeEmail,
        String kundeTelefonNr
)
{}
