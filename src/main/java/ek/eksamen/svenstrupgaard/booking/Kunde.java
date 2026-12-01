package ek.eksamen.svenstrupgaard.booking;

import jakarta.persistence.*;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "kunde")
public class Kunde {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer kundeID;

    @Column(nullable = false, length = 100)
    @NotBlank
    private String navn;

    @Column(nullable = false, unique = true, length = 254)
    @NotBlank
    @Email //Laver en sammenligning med hvordan den tænker en email skal se ud. Man kan vist skrive en message="forkert format", så den giver en "fejlbesked", hvis det ikke matcher
    private String email;

    @Column(nullable = false, length = 20)
    @NotBlank
    private String telefonNr;

    @OneToMany(mappedBy = "kunde")
    private List<Booking> bookings = new ArrayList<>();

    protected Kunde() {
    }

    public Integer getKundeID() {
        return kundeID;
    }

    public void setKundeID(Integer kundeID) {
        this.kundeID = kundeID;
    }

    public String getNavn() {
        return navn;
    }

    public void setNavn(String navn) {
        this.navn = navn;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getTelefonNr() {
        return telefonNr;
    }

    public void setTelefonNr(String telefonNr) {
        this.telefonNr = telefonNr;
    }
}
