package ek.eksamen.svenstrupgaard.booking;

import ek.eksamen.svenstrupgaard.tempKalender.OptagedeDatoer;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;


@Service
@Transactional
class BookingService implements BookingApi {

    private final BookingRepository repository;

    BookingService(BookingRepository bookingRepository) {
        this.repository = bookingRepository;
    }


    // Bruges til ekstern kalender
    @Override
    @Transactional(readOnly = true)
    public OptagedeDatoer getOptagedeDatoer() {

        //Får kun en "projection" af bookinger, hvor SlutDato er senere end dags dato OG Status er DEPOSITUM_MODTAGET
        // Projection'en giver kun Start og Slut datoerne

        List<BookingDatoProjection> datoer =
                repository.findByStatusAndDatoSlutGreaterThanEqual(
                    BookingStatus.DEPOSITUM_MODTAGET,
                    LocalDate.now()
        );

        List<LocalDate> optagedeDatoer = datoer.stream()
                .flatMap(booking ->
                        booking.getDatoStart()
                                .datesUntil(booking.getDatoSlut().plusDays(1))
                )
                .distinct()
                .sorted()
                .toList();

        /*
        //Gør det samme som streamen undtagen at dette ikke tjekke for unique, så den samme dato kan være der flere gange
        List<LocalDate> optagedeDatoer = new ArrayList<>();

        for (BookingDatoProjection booking : datoer) {
            LocalDate date = booking.getDatoStart();

            while (!date.isAfter(booking.getDatoSlut())) {
                optagedeDatoer.add(date);
                date = date.plusDays(1);
            }
        }
        */

        return new OptagedeDatoer(optagedeDatoer);
    }

    @Transactional(readOnly = true)
    List<BookingResponse> findBookings() {
        List<BookingResponse> responses = new ArrayList<>();

        for (Booking booking : repository.findAll(Sort.by("datoStart"))) {
            responses.add(BookingMapper.toResponse(booking));
        }

        return responses;
    }


    static List<LocalDate> getAllDays(Booking booking) {
        return Stream.iterate(
                        booking.getDatoStart(),
                        date -> !date.isAfter(booking.getDatoSlut()),
                        date -> date.plusDays(1)
                )
                .toList();
    }
}
