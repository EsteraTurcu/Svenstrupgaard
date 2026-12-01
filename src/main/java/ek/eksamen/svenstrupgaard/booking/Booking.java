package ek.eksamen.svenstrupgaard.booking;


import jakarta.persistence.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "booking")
class Booking {

    // Mangler:
    // KundeID

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer bookingID;

    @Column(nullable = false)
    private LocalDate datoStart;

    @Column(nullable = false)
    private LocalDate datoSlut;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BookingStatus status = BookingStatus.ULAEST;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Anledning anledning;

    @Column(nullable = false)
    private Integer antalGaester;

    @Column(length = 1000)
    private String kundeBesked;

    private Integer antalVaerelser;

    private Integer aftaltPris;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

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

    public Integer getAftaltPris() {
        return aftaltPris;
    }

    public void setAftaltPris(Integer aftaltPris) {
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
}
