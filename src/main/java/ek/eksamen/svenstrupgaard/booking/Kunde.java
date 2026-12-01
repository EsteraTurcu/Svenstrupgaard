package ek.eksamen.svenstrupgaard.booking;

import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "kunde")
public class Kunde {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer kundeID;

    @Column(nullable = false)
    private String navn;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String telefon;
}
