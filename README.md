# Svenstrupgård – bookingsystem

Svenstrupgård er et websystem til Svenstrupgård, som både er en informativ hjemmeside med mulighed for at booke en begivenhed og et administrativt system, hvor bookingerne bliver håndteret.

Projektet er lavet som eksamensprojekt i softwareudvikling for kunden Svenstrupgård. Systemet er på nuværende tidspunkt færdigt som MVP (minimum viable product).

## Indhold

- [Funktioner](#funktioner)
- [Sider](#sider)
- [Bookingstatus](#bookingstatus)
- [Teknologi](#teknologi)
- [Kom i gang](#kom-i-gang)
- [Database](#database)
- [API](#api)
- [Projektstruktur](#projektstruktur)
- [Tests](#tests)
- [Videre udvikling](#videre-udvikling)
- [Udviklingsteam](#udviklingsteam)

## Run it

You need:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- Docker Compose

Run the following commands from the project's root directory:

```bash
docker compose up -d --build
```

This builds the application image using the Dockerfile and starts the application together with its MySQL database.

Open the application at **http://localhost:8090**.

| Action | Command |
|---|---|
| Start the application | `docker compose up -d --build` |
| Stop the application | `docker compose down` |
| Start again | `docker compose up -d` |
| View logs | `docker compose logs -f` |
| Stop and delete containers and database volume | `docker compose down -v` |

**Note:** The `-v` option deletes the database volume and all stored database data.

## Funktioner

### Brugersiden (gæster)

- Hjemmeside med den relevante information om Svenstrupgård.
- Knappen **Book** fører til en kalender, hvor gæsten vælger en startdato og en slutdato. En enkelt dag kan også vælges. Man kan ikke vælge datoer før i dag eller mere end 3 år frem.
- Kalenderen viser, hvilke datoer der er optaget. Optagede datoer kan ikke vælges, og man kan ikke vælge en periode, der indeholder en optaget dag.
- Efter datovalget udfylder gæsten en formular med navn, e-mail, telefon, anledning, antal gæster, antal værelser, besked og ekstra ydelser, og sender en bookingforespørgsel.
- Systemet afviser en periode, der overlapper en bekræftet booking (status `DEPOSITUM_MODTAGET`), også hvis frontenden omgås.

### Administrationssiden

- **Kalender** med alle bookinger (3 år tilbage og 3 år frem). Hver booking vises som en markering med kundens fornavn på de dage, den dækker. Farven viser status: grøn er en ny forespørgsel, rød er depositum modtaget, og blå er alle øvrige statusser. Holder man musen over en markering, vises en oversigt over bookingen.
- **Bookingside:** et klik på en booking i kalenderen åbner en side med al information om bookingen. Her kan administratoren redigere datoer, status, aftalt pris, anledning, antal gæster, antal værelser, ekstra ydelser og kundens besked og gemme ændringerne i databasen. Kundens oplysninger (navn, e-mail og telefon) vises, men kan ikke rettes herfra.
- **Bookingliste** over alle bookinger uanset status med navn, status, anledning, aftalt pris, antal gæster, startdato og e-mail. Listen kan filtreres på navn, anledning, status og dato.
- Bookinger håndteres ved at skifte status, så man kan se, hvor de er i arbejdsprocessen.

> **Bemærk:** Administrationssiderne har endnu ingen login. De kan åbnes direkte via adressen (se [Videre udvikling](#videre-udvikling)).

## Sider

Alle sider ligger i `src/main/resources/static`.

| Side | Adresse | Beskrivelse |
|---|---|---|
| Forside | `/index.html` | Information om Svenstrupgård |
| Vælg datoer | `/ekstern-kalender.html` | Gæstens kalender med optagede datoer |
| Bookingformular | `/opretBooking.html` | Formular til bookingforespørgslen |
| Kalender (admin) | `/intern-kalender.html` | Alle bookinger som markeringer i en kalender |
| Bookingside (admin) | `/booking-template.html?id=<nummer>` | Al information om én booking, med redigering. Åbnes ved at klikke på en booking i kalenderen |
| Bookingoverblik (admin) | `/bookinger.html` | Liste over alle bookinger med filtre |

## Bookingstatus

| Status | Betydning |
|---|---|
| `ULAEST` | Ny forespørgsel |
| `DIALOG` | Dialog med kunden |
| `AFVENTER_DEPOSITUM` | Afventer depositum |
| `DEPOSITUM_MODTAGET` | Depositum modtaget – datoerne er optaget |
| `AFVIST` | Afvist |
| `ANNULLERET` | Kunden har annulleret |

Det er kun bookinger med status `DEPOSITUM_MODTAGET`, der blokerer datoer og vises som optaget for eksterne brugere.

## Teknologi

| Område | Teknologi |
|---|---|
| Backend | Java 21, Spring Boot 4.0.0, Spring MVC (REST), Spring Data JPA, Bean Validation |
| Database | MySQL |
| Frontend | HTML, CSS og JavaScript (ES-moduler), ingen frameworks |
| Build | Maven |

## Kom i gang

### Forudsætninger

- JDK 21
- MySQL kørende lokalt (eller adgang til en MySQL-server)
- IntelliJ IDEA (anbefalet)

### 1. Hent projektet

```bash
git clone <repository-url>
cd <projektmappen>
```

### 2. Opret databasen

Programmet opretter tabellerne selv, men selve databasen skal findes på forhånd. Navnet herunder er et eksempel:

```bash
mysql -u root -p -e "CREATE DATABASE svenstrupgaard;"
```

### 3. Sæt miljøvariabler

Forbindelsen til databasen læses fra tre miljøvariabler, så der ikke ligger adgangskoder i koden:

| Variabel | Eksempel |
|---|---|
| `DB_URL` | `jdbc:mysql://localhost:3306/svenstrupgaard` |
| `DB_USERNAME` | `root` |
| `DB_PASSWORD` | din adgangskode |

I IntelliJ sættes de her:

1. Vælg **Run → Edit Configurations…**
2. Vælg programmets Spring Boot-konfiguration.
3. Klik **Modify options** og slå **Environment variables** til.
4. Skriv variablerne adskilt med semikolon:
   `DB_URL=jdbc:mysql://localhost:3306/svenstrupgaard;DB_USERNAME=root;DB_PASSWORD=din-adgangskode`

### 4. Start programmet

**I IntelliJ:** åbn klassen `SvenstrupgaardApplication` og tryk på den grønne **Run**-knap.

**Alternativt fra terminalen (bash):**

```bash
export DB_URL=jdbc:mysql://localhost:3306/svenstrupgaard
export DB_USERNAME=root
export DB_PASSWORD=din-adgangskode
./mvnw spring-boot:run
```

Åbn derefter <http://localhost:8080> i browseren.

> **Vigtigt:** `spring.jpa.hibernate.ddl-auto=create` betyder, at alle tabeller slettes og oprettes igen hver gang programmet starter. Derefter fylder `data.sql` databasen med mock-data. Data, der er oprettet under kørslen, går altså tabt ved genstart.

## Database

Databasen er lavet ud fra nedenstående ER-diagram. Den nuværende version indeholder ikke alle tabeller, fordi nogle er set som senere funktioner. Nogle af de tilhørende data er derfor hardkodet i stedet.

![ER-diagram](docs/er-diagram.png)

**Implementeret nu:**

- `kunde`
- `booking`
- `booking_ekstra_ydelser`: bookingens ekstra ydelser, som i øjeblikket kommer fra enummet `ExtraYdelse` (oppyntning, borddækning, blomster og rengøring) i stedet for tabellerne `SERVICE` og `BOOKING_SERVICE`.

**Fra ER-diagrammet, men endnu ikke med:** `SERVICE`, `BOOKING_SERVICE`, `INDBETALING`, `BOOKING_NOTE` og `ADMIN`.

Mock-data indlæses fra `data.sql` ved hver opstart.

## API

Alle endpoints ligger under `/api/bookinger`.

| Metode | Sti | Beskrivelse |
|---|---|---|
| `GET` | `/api/bookinger/optagede-datoer` | Datoer fra bekræftede bookinger, der ikke er afsluttet endnu (bruges af den eksterne kalender) |
| `POST` | `/api/bookinger` | Opretter en ny bookingforespørgsel (`201 Created`) |
| `GET` | `/api/bookinger/bookinger` | Alle bookinger, sorteret efter startdato |
| `GET` | `/api/bookinger/{id}` | Alle oplysninger om én booking |
| `PUT` | `/api/bookinger/{id}` | Opdaterer en booking |

Fejl returneres med disse statuskoder:

| Kode | Hvornår |
|---|---|
| `400` | Ugyldige data, fx slutdato før startdato eller startdato før i dag (ved oprettelse) |
| `404` | Bookingen findes ikke |
| `409` | Perioden overlapper en bekræftet booking |

## Projektstruktur

```
src/main/java/ek/eksamen/svenstrupgaard/
├── SvenstrupgaardApplication         programmets startpunkt (main)
├── ManualTesting                     hjælpeklasse til manuel afprøvning
├── booking/                          Booking-modulet
│   ├── Booking, Kunde                    entiteter
│   ├── BookingStatus, Anledning,
│   │   ExtraYdelse                       enums
│   ├── BookingApi                        modulets offentlige grænseflade
│   ├── BookingController                 REST-endpoints
│   ├── BookingService                    forretningslogik
│   ├── BookingRepository,
│   │   KundeRepository,
│   │   BookingDatoProjection             adgang til databasen
│   ├── BookingMapper                     entitet → svar
│   ├── BookingResponse, BookingDetaljerDTO,
│   │   OpretBookingRequest, OpretBookingResponse,
│   │   RedigerBookingRequest             data til og fra frontenden
│   └── BookingExceptionHandler,
│       BookingConflictException          fejlhåndtering
└── tempKalender/                     svar til den eksterne kalender (OptagedeDatoer)

src/main/resources/
├── static/                              frontend
│   ├── index.html                       forsiden
│   │
│   ├── ekstern/                         eksterne sider
│   │   ├── ekstern-kalender (.html .js)
│   │   ├── opret-booking (.html .js)
│   │
│   ├── intern/                          interne administrationssider
│   │   ├── intern-kalender (.html .js .css)
│   │   ├── booking-overblik (.html .js .css)
│   │   ├── booking-template (.html .js .css)
│   │
│   └── shared/                         fælles ressourcer
│       ├── css/                         fælles CSS
│       ├── date-helpers.js               dato-hjælpefunktioner
│       ├── kalender-viser.js             fælles kalenderfunktionalitet
│       └── text-formater.js         hjælpefunktioner til rendering af kalenderdage
├── application.properties
└── data.sql                          mock-data
```

Controlleren kalder servicen, og servicen bruger repositories til at tale med databasen. `BookingApi` er den del af modulet, som andre dele af systemet må bruge. Den interne administration bruger servicen direkte.

## Tests

Kør alle tests fra projektets rodmappe (bash):

```bash
./mvnw test
```

## Videre udvikling

Ikke med i MVP'en, men planlagt eller oplagt som næste skridt:

- Administratorer og login (`ADMIN`), så administrationssiderne bliver beskyttet
- Noter på bookinger (`BOOKING_NOTE`)
- Indbetalinger (`INDBETALING`)
- Ekstra ydelser som egen tabel (`SERVICE`) i stedet for et enum
- Mulighed for at rette kundens oplysninger fra bookingsiden
- Filtrering af bookinglisten på e-mail og telefonnummer

## Udviklingsteam

- EsteraTurcu
- SHother
- Natayoun
- AquaticBlue

Lavet til kunden Svenstrupgård i forbindelse med et eksamensprojekt i softwareudvikling.
