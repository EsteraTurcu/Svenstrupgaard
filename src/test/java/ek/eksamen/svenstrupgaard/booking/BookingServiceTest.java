package ek.eksamen.svenstrupgaard.booking;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BookingServiceTest {

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private KundeRepository kundeRepository;

    @InjectMocks
    private BookingService bookingService;

    @Test
    void opretBookingAfviserStartdatoFoerIDag() {
        OpretBookingRequest request = request(LocalDate.now().minusDays(1), LocalDate.now());

        assertThrows(IllegalArgumentException.class, () -> bookingService.opretBooking(request));

        verifyNoInteractions(bookingRepository, kundeRepository);
    }

    @Test
    void opretBookingAfviserSlutdatoFoerStartdato() {
        LocalDate startdato = LocalDate.now().plusDays(2);
        OpretBookingRequest request = request(startdato, startdato.minusDays(1));

        assertThrows(IllegalArgumentException.class, () -> bookingService.opretBooking(request));

        verifyNoInteractions(bookingRepository, kundeRepository);
    }

    @Test
    void opretBookingAfviserPeriodeDerOverlapperEksisterendeBooking() {
        LocalDate startdato = LocalDate.now().plusDays(2);
        LocalDate slutdato = startdato.plusDays(2);
        OpretBookingRequest request = request(startdato, slutdato);
        when(bookingRepository.existsOverlap(BookingStatus.DEPOSITUM_MODTAGET, startdato, slutdato))
                .thenReturn(true);

        assertThrows(BookingConflictException.class, () -> bookingService.opretBooking(request));

        verifyNoInteractions(kundeRepository);
    }

    @Test
    void opretBookingGemmerBookingForEksisterendeKunde() {
        LocalDate startdato = LocalDate.now().plusDays(2);
        LocalDate slutdato = startdato.plusDays(2);
        OpretBookingRequest request = request(startdato, slutdato);
        Kunde kunde = new Kunde();
        kunde.setEmail(request.kundeEmail());
        when(bookingRepository.existsOverlap(BookingStatus.DEPOSITUM_MODTAGET, startdato, slutdato))
                .thenReturn(false);
        when(kundeRepository.findByEmail(request.kundeEmail())).thenReturn(Optional.of(kunde));
        when(bookingRepository.save(any(Booking.class))).thenAnswer(invocation -> {
            Booking booking = invocation.getArgument(0);
            booking.setBookingID(42);
            return booking;
        });

        OpretBookingResponse response = bookingService.opretBooking(request);

        assertEquals(42, response.bookingID());
        assertEquals(BookingStatus.ULAEST, response.status());
        assertEquals(startdato, response.datoStart());
        assertEquals(slutdato, response.datoSlut());

        ArgumentCaptor<Booking> bookingCaptor = ArgumentCaptor.forClass(Booking.class);
        verify(bookingRepository).save(bookingCaptor.capture());
        assertEquals(kunde, bookingCaptor.getValue().getKunde());
        assertEquals(BookingStatus.ULAEST, bookingCaptor.getValue().getStatus());
        verify(kundeRepository).findByEmail(request.kundeEmail());
    }

    private OpretBookingRequest request(LocalDate startdato, LocalDate slutdato) {
        return new OpretBookingRequest(
                "Test Kunde",
                "test@example.com",
                "12345678",
                startdato,
                slutdato,
                Anledning.BRYLLUP,
                20,
                "Test booking",
                5,
                null
        );
    }
}
