package ek.eksamen.svenstrupgaard.booking;


final class BookingMapper {

    private BookingMapper() {}

    static BookingResponse toResponse(Booking booking) {
        return new BookingResponse(
                booking.getBookingID(),
                booking.getDatoStart(),
                booking.getDatoSlut(),
                booking.getStatus(),
                booking.getAnledning(),
                booking.getAntalGaester(),
                booking.getKundeBesked(),
                booking.getAntalVaerelser(),
                booking.getAftaltPris(),
                booking.getAllDays(),

                booking.getKunde().getNavn(),
                booking.getKunde().getEmail(),
                booking.getKunde().getTelefonNr()
        );
    }

}
