package ek.eksamen.svenstrupgaard.booking;

import ek.eksamen.svenstrupgaard.tempKalender.OptagedeDatoer;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/bookinger")
class BookingController {

    private final BookingApi bookingApi;
    private final BookingService service;

    BookingController(BookingApi bookingApi, BookingService service) {
        this.bookingApi = bookingApi;
        this.service = service;
    }

    @GetMapping("/optagede-datoer")
    OptagedeDatoer getOptagedeDatoer() {
        return bookingApi.getOptagedeDatoer();
    }

    @GetMapping("/bookinger")
    List<BookingResponse> getBookinger() {

        return service.findBookings();
    }
}
