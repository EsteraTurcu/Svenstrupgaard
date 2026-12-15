package ek.eksamen.svenstrupgaard.booking;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record BookingDetaljerDTO(
        Integer bookingID,
        String kundeNavn,
        String kundeEmail,
        String kundeTelefon,
        LocalDate datoStart,
        LocalDate datoSlut,
        BookingStatus status,
        Anledning anledning,
        Integer antalGaester,
        Integer antalVaerelser,
        List<ExtraYdelse> ekstraYdelser,
        BigDecimal aftaltPris,
        String kundeBesked,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {
    static BookingDetaljerDTO fromEntity(Booking b) {
        return new BookingDetaljerDTO(
                b.getBookingID(),
                b.getKunde().getNavn(),
                b.getKunde().getEmail(),
                b.getKunde().getTelefonNr(),
                b.getDatoStart(),
                b.getDatoSlut(),
                b.getStatus(),
                b.getAnledning(),
                b.getAntalGaester(),
                b.getAntalVaerelser(),
                List.copyOf(b.getEkstraYdelser()),
                b.getAftaltPris(),
                b.getKundeBesked(),
                b.getCreatedAt(),
                b.getUpdatedAt()
        );
    }
}