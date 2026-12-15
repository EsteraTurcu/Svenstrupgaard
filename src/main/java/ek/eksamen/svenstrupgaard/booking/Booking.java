package ek.eksamen.svenstrupgaard.booking;


import jakarta.persistence.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.List;
import java.util.stream.Stream;

@Entity
@Table(name = "booking")
class Booking {

    // Mangler:
    // Bookings Noter

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer bookingID;

    @ManyToOne
    @JoinColumn(name = "kunde_id", nullable = false)
    @NotNull
    @Valid
    private Kunde kunde;

    @Column(nullable = false)
    @NotNull
    private LocalDate datoStart;

    @Column(nullable = false)
    @NotNull
    private LocalDate datoSlut;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @NotNull
    private BookingStatus status = BookingStatus.ULAEST;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @NotNull
    private Anledning anledning;

    @Column(nullable = false)
    @NotNull
    @Min(1)
    private Integer antalGaester;

    @Column(length = 1000)
    private String kundeBesked;

    @Min(0)
    private Integer antalVaerelser;

    @ElementCollection
    @CollectionTable(name = "booking_ekstra_ydelser", joinColumns = @JoinColumn(name = "booking_id"))
    @Enumerated(EnumType.STRING)
    @Column(name = "ekstra_ydelse", nullable = false)
    private Set<ExtraYdelse> ekstraYdelser = new HashSet<>();

    @DecimalMin("0.0")
    private BigDecimal aftaltPris;

    @Column(nullable = false, updatable = false)
    @NotNull
    private LocalDateTime createdAt;

    @NotNull
    private LocalDateTime updatedAt;



    protected Booking() {
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }


    // finds the dates the events land on
    List<LocalDate> getAllDays() {
        return Stream.iterate(
                        this.getDatoStart(),
                        date -> !date.isAfter(this.getDatoSlut()),
                        date -> date.plusDays(1)
                )
                .toList();
    }

    // getters and setter

    public Kunde getKunde() {
        return kunde;
    }

    public void setKunde(Kunde kunde) {
        this.kunde = kunde;
    }

    public Integer getBookingID() {
        return bookingID;
    }

    public void setBookingID(Integer bookingID) {
        this.bookingID = bookingID;
    }

    public LocalDate getDatoStart() {
        return datoStart;
    }

    public void setDatoStart(LocalDate datoStart) {
        this.datoStart = datoStart;
    }

    public LocalDate getDatoSlut() {
        return datoSlut;
    }

    public void setDatoSlut(LocalDate datoSlut) {
        this.datoSlut = datoSlut;
    }

    public BookingStatus getStatus() {
        return status;
    }

    public void setStatus(BookingStatus status) {
        this.status = status;
    }

    public Anledning getAnledning() {
        return anledning;
    }

    public void setAnledning(Anledning anledning) {
        this.anledning = anledning;
    }

    public Integer getAntalGaester() {
        return antalGaester;
    }

    public void setAntalGaester(Integer antalGaester) {
        this.antalGaester = antalGaester;
    }

    public String getKundeBesked() {
        return kundeBesked;
    }

    public void setKundeBesked(String kundeBesked) {
        this.kundeBesked = kundeBesked;
    }

    public Integer getAntalVaerelser() {
        return antalVaerelser;
    }

    public void setAntalVaerelser(Integer antalVaerelser) {
        this.antalVaerelser = antalVaerelser;
    }

    public void setEkstraYdelser(Set<ExtraYdelse> ekstraYdelser) {
        this.ekstraYdelser = ekstraYdelser;
    }

    public BigDecimal getAftaltPris() {
        return aftaltPris;
    }

    public void setAftaltPris(BigDecimal aftaltPris) {
        this.aftaltPris = aftaltPris;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public Set<ExtraYdelse> getEkstraYdelser() {
        return ekstraYdelser;
    }
}
