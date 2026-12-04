package ek.eksamen.svenstrupgaard;

import ek.eksamen.svenstrupgaard.booking.BookingApi;
import ek.eksamen.svenstrupgaard.tempKalender.OptagedeDatoer;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ManualTesting implements CommandLineRunner {

    private final BookingApi bookingApi;

    ManualTesting(BookingApi bookingApi) {
        this.bookingApi = bookingApi;
    }

    @Override
    public void run(String... args) {

        /*// test af BookingAPI
        OptagedeDatoer result = bookingApi.getOptagedeDatoer();

        System.out.println(result);*/
    }
}