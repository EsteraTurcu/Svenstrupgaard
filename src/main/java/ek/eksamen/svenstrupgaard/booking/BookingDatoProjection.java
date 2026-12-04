package ek.eksamen.svenstrupgaard.booking;

import java.time.LocalDate;

interface BookingDatoProjection {
    LocalDate getDatoStart();
    LocalDate getDatoSlut();
}
