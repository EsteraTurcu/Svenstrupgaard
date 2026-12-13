package ek.eksamen.svenstrupgaard.booking;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.List;

public record OpretBookingRequest(
        @NotBlank String kundeNavn,
        @NotBlank @Email String kundeEmail,
        @NotBlank String kundeTelefon,
        @NotNull LocalDate datoStart,
        @NotNull LocalDate datoSlut,
        @NotNull Anledning anledning,
        @NotNull @Min(1) Integer antalGaester,
        String kundeBesked,
        Integer antalVaerelser,
        List<ExtraYdelse> ekstraYdelser
) {
}
