package ek.eksamen.svenstrupgaard.booking;

import ek.eksamen.svenstrupgaard.tempKalender.OptagedeDatoer;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/bookinger")
public class BookingController {

    private final BookingApi bookingApi;
    private final BookingService service;

    BookingController(BookingApi bookingApi, BookingService service) {
        this.bookingApi = bookingApi;
        this.service = service;
    }

    @GetMapping("/optagede-datoer")
    public OptagedeDatoer getOptagedeDatoer() {
        return  bookingApi.getOptagedeDatoer();
    }

    @PostMapping
    public ResponseEntity<OpretBookingResponse> opretBooking(
            @Valid @RequestBody OpretBookingRequest request) {

        OpretBookingResponse response = bookingApi.opretBooking(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/bookinger")
    List<BookingResponse> getBookinger() {

        return service.findBookings();
    }

}
