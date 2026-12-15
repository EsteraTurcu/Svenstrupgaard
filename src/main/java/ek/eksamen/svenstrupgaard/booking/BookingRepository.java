package ek.eksamen.svenstrupgaard.booking;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

interface BookingRepository extends JpaRepository<Booking, Integer> {

    List<BookingDatoProjection> findByStatusAndDatoSlutGreaterThanEqual(
            BookingStatus status,
            LocalDate date
    );

    @Query("""
            select count(b) > 0
            from Booking b
            where b.status = :status
              and b.datoStart <= :datoSlut
              and b.datoSlut >= :datoStart
            """)
    boolean existsOverlap(
            @Param("status") BookingStatus status,
            @Param("datoStart") LocalDate datoStart,
            @Param("datoSlut") LocalDate datoSlut
    );


    @Query("""
        select count(b) > 0 from Booking b
        where b.status = :status
          and b.bookingID <> :id
          and b.datoStart <= :slut
          and b.datoSlut >= :start
        """)
    boolean existsOverlapExcluding(@Param("status") BookingStatus status,
                                   @Param("id") Integer id,
                                   @Param("start") LocalDate start,
                                   @Param("slut") LocalDate slut);
}
