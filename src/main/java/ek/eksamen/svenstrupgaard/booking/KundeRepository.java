package ek.eksamen.svenstrupgaard.booking;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

interface KundeRepository extends JpaRepository<Kunde, Integer> {
    Optional<Kunde> findByEmail(String email);
}
