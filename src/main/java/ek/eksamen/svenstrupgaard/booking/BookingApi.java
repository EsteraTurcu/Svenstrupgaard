package ek.eksamen.svenstrupgaard.booking;

import ek.eksamen.svenstrupgaard.tempKalender.OptagedeDatoer;

public interface BookingApi {

    // returns a Record that holdes a list of future dates that have a booking with the status DEPOSITUM_MODTAGET.
    // bruges til den eksterne kalender
    OptagedeDatoer getOptagedeDatoer();

    OpretBookingResponse opretBooking(OpretBookingRequest request);

}
