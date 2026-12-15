package ek.eksamen.svenstrupgaard.booking;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

import static org.hamcrest.Matchers.hasItem;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.MOCK,
        properties = {
                "spring.profiles.active=test",
                "spring.datasource.url=jdbc:h2:mem:booking-integration;DB_CLOSE_DELAY=-1",
                "spring.datasource.username=sa",
                "spring.datasource.password=",
                "spring.datasource.driver-class-name=org.h2.Driver",
                "spring.jpa.hibernate.ddl-auto=create-drop",
                "spring.sql.init.mode=never"
        }
)
@AutoConfigureMockMvc
@Transactional
class BookingIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private KundeRepository kundeRepository;

    @Test
    void postBookingOpretterOgGetHenterBookingenFraDatabasen() throws Exception {
        OpretBookingRequest request = request(
                "integration@example.com",
                LocalDate.now().plusDays(10),
                LocalDate.now().plusDays(11)
        );

        // Sender bookingdata som JSON og kontrollerer HTTP-svaret og bookingens status.
        mockMvc.perform(post("/api/bookinger")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("ULAEST"));

        // Henter bookinglisten og kontrollerer, at den nyoprettede booking findes.
        mockMvc.perform(get("/api/bookinger/bookinger"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].kundeEmail", hasItem("integration@example.com")));
    }

    @Test
    void postBookingReturnererBadRequestVedUgyldigEmail() throws Exception {
        OpretBookingRequest request = request(
                "ikke-en-email",
                LocalDate.now().plusDays(10),
                LocalDate.now().plusDays(11)
        );

        mockMvc.perform(post("/api/bookinger")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(request)))
                .andExpect(status().isBadRequest());
    }

    @Test
    void postBookingReturnererConflictVedOverlapMedBetaltBooking() throws Exception {
        LocalDate startdato = LocalDate.now().plusDays(10);
        LocalDate slutdato = startdato.plusDays(1);
        Kunde kunde = new Kunde();
        kunde.setNavn("Eksisterende Kunde");
        kunde.setEmail("eksisterende@example.com");
        kunde.setTelefonNr("12345678");
        kundeRepository.save(kunde);

        Booking eksisterendeBooking = new Booking();
        eksisterendeBooking.setKunde(kunde);
        eksisterendeBooking.setDatoStart(startdato);
        eksisterendeBooking.setDatoSlut(slutdato);
        eksisterendeBooking.setStatus(BookingStatus.DEPOSITUM_MODTAGET);
        eksisterendeBooking.setAnledning(Anledning.BRYLLUP);
        eksisterendeBooking.setAntalGaester(20);
        bookingRepository.saveAndFlush(eksisterendeBooking);

        OpretBookingRequest request = request(
                "ny-kunde@example.com",
                startdato,
                slutdato
        );

        mockMvc.perform(post("/api/bookinger")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(request)))
                .andExpect(status().isConflict());
    }

    private String json(OpretBookingRequest request) {
        return """
                {
                  "kundeNavn": "%s",
                  "kundeEmail": "%s",
                  "kundeTelefon": "%s",
                  "datoStart": "%s",
                  "datoSlut": "%s",
                  "anledning": "%s",
                  "antalGaester": %d,
                  "kundeBesked": "%s",
                  "antalVaerelser": %d,
                  "ekstraYdelser": null
                }
                """.formatted(
                request.kundeNavn(),
                request.kundeEmail(),
                request.kundeTelefon(),
                request.datoStart(),
                request.datoSlut(),
                request.anledning(),
                request.antalGaester(),
                request.kundeBesked(),
                request.antalVaerelser()
        );
    }

    private OpretBookingRequest request(String email, LocalDate startdato, LocalDate slutdato) {
        return new OpretBookingRequest(
                "Test Kunde",
                email,
                "12345678",
                startdato,
                slutdato,
                Anledning.BRYLLUP,
                20,
                "Integrationstest",
                5,
                null
        );
    }
}
