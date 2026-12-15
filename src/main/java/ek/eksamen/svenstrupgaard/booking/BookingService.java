package ek.eksamen.svenstrupgaard.booking;

import ek.eksamen.svenstrupgaard.tempKalender.OptagedeDatoer;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;
import java.util.HashSet;


@Service
@Transactional
class BookingService implements BookingApi {

    private final BookingRepository repository;
    private final KundeRepository kundeRepository;

    BookingService(BookingRepository bookingRepository, KundeRepository kundeRepository) {
        this.repository = bookingRepository;
        this.kundeRepository = kundeRepository;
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

    @Transactional(readOnly = true)
    BookingDetaljerDTO findBooking(Integer id) {
        Booking booking = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Booking findes ikke"));

        return BookingDetaljerDTO.fromEntity(booking);
    }

    BookingDetaljerDTO opdaterBooking(Integer id, RedigerBookingRequest request) {
        Booking booking = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Booking findes ikke"));

        if (request.datoSlut().isBefore(request.datoStart())) {
            throw new IllegalArgumentException("Slutdatoen må ikke være før startdatoen.");
        }

        if (request.status() == BookingStatus.DEPOSITUM_MODTAGET
                && repository.existsOverlapExcluding(
                BookingStatus.DEPOSITUM_MODTAGET, id, request.datoStart(), request.datoSlut())) {
            throw new BookingConflictException(
                    "Den valgte periode overlapper en optaget booking.");
        }

        booking.setDatoStart(request.datoStart());
        booking.setDatoSlut(request.datoSlut());
        booking.setStatus(request.status());
        booking.setAnledning(request.anledning());
        booking.setAntalGaester(request.antalGaester());
        booking.setAntalVaerelser(request.antalVaerelser());
        booking.setEkstraYdelser(request.ekstraYdelser() == null
                ? new HashSet<>()
                : new HashSet<>(request.ekstraYdelser()));
        booking.setAftaltPris(request.aftaltPris());
        booking.setKundeBesked(request.kundeBesked());

        // saveAndFlush writes to the database right now, so @PreUpdate has set updatedAt
        // before we build the response
        Booking gemt = repository.saveAndFlush(booking);

        return BookingDetaljerDTO.fromEntity(gemt);
    }

    @Override
    public OpretBookingResponse opretBooking(OpretBookingRequest request) {
        LocalDate today = LocalDate.now();

        if (request.datoStart().isBefore(today)) {
            throw new IllegalArgumentException("Startdatoen må ikke være før i dag.");
        }

        if (request.datoSlut().isBefore(request.datoStart())) {
            throw new IllegalArgumentException("Slutdatoen må ikke være før startdatoen.");
        }

        boolean periodenErOptaget = repository.existsOverlap(
                BookingStatus.DEPOSITUM_MODTAGET,
                request.datoStart(),
                request.datoSlut()
        );

        if (periodenErOptaget) {
            throw new BookingConflictException(
                    "Den valgte periode overlapper en optaget booking."
            );
        }

        Kunde kunde = kundeRepository.findByEmail(request.kundeEmail())
                .orElseGet(() -> {
                    Kunde nyKunde = new Kunde();
                    nyKunde.setNavn(request.kundeNavn());
                    nyKunde.setEmail(request.kundeEmail());
                    nyKunde.setTelefonNr(request.kundeTelefon());
                    return kundeRepository.save(nyKunde);
                });

        Booking booking = new Booking();
        booking.setKunde(kunde);
        booking.setDatoStart(request.datoStart());
        booking.setDatoSlut(request.datoSlut());
        booking.setStatus(BookingStatus.ULAEST);
        booking.setAnledning(request.anledning());
        booking.setAntalGaester(request.antalGaester());
        booking.setKundeBesked(request.kundeBesked());
        booking.setAntalVaerelser(request.antalVaerelser());
        booking.setEkstraYdelser(request.ekstraYdelser() == null
                ? new HashSet<>()
                : new HashSet<>(request.ekstraYdelser()));

        Booking gemtBooking = repository.save(booking);

        return new OpretBookingResponse(
                gemtBooking.getBookingID(),
                gemtBooking.getStatus(),
                gemtBooking.getDatoStart(),
                gemtBooking.getDatoSlut()
        );
    }
}
