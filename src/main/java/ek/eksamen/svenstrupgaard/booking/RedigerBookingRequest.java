package ek.eksamen.svenstrupgaard.booking;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record RedigerBookingRequest(
        @NotNull LocalDate datoStart,
        @NotNull LocalDate datoSlut,
        @NotNull BookingStatus status,
        @NotNull Anledning anledning,
        @NotNull @Min(1) Integer antalGaester,
        @Min(0) Integer antalVaerelser,
        List<ExtraYdelse> ekstraYdelser,
        @DecimalMin("0.0") BigDecimal aftaltPris,
        @Size(max = 1000) String kundeBesked
) {}