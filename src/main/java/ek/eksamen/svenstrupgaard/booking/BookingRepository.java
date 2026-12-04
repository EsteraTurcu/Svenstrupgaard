package ek.eksamen.svenstrupgaard.booking;

import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

interface BookingRepository extends JpaRepository<Booking, Long> {

    List<BookingDatoProjection> findByStatusAndDatoSlutGreaterThanEqual(
            BookingStatus status,
            LocalDate date
    );

}
