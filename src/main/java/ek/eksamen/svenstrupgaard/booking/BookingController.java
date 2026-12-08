package ek.eksamen.svenstrupgaard.booking;

import ek.eksamen.svenstrupgaard.tempKalender.OptagedeDatoer;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/bookinger")
public class BookingController {

    private final BookingApi bookingApi;

    BookingController(BookingApi bookingApi) {
        this.bookingApi = bookingApi;
    }

    @GetMapping("/optagede-datoer")
    public OptagedeDatoer getOptagedeDatoer() {
        return  bookingApi.getOptagedeDatoer();
    }

}
