import {
    getEkstraYdelserOptions,
    getAnledningsOptions,
    createOptions,
    createCheckboxes
} from "../shared/options-helper.js";

const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-besked");
const submitButton = bookingForm.querySelector('button[type="submit"]');

const anledningsSelectElement = document.getElementById("booking-anlednings");
const ekstraYdelserField = document.getElementById("booking-ekstra-ydelser");

function initializePage(){
    createOptions(getAnledningsOptions(), anledningsSelectElement)
    createCheckboxes(getEkstraYdelserOptions(), ekstraYdelserField, "ekstraYdelser")
}

initializePage()

bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    bookingMessage.className = "";
    bookingMessage.textContent = "";

    const savedDates = sessionStorage.getItem("bookingDates");

    const { startDate, endDate } = savedDates
        ? JSON.parse(savedDates)
        : { startDate: null, endDate: null };

    if (!startDate || !endDate) {
        bookingMessage.className = "fejl";
        bookingMessage.textContent = "Vælg start- og slutdato i kalenderen først.";
        return;
    }

    const formData = new FormData(bookingForm);
    const vaerelser = formData.get("antalVaerelser");
    const payload = {
        kundeNavn: formData.get("kundeNavn").trim(),
        kundeEmail: formData.get("kundeEmail").trim(),
        kundeTelefon: formData.get("kundeTelefon").trim(),
        datoStart: startDate,
        datoSlut: endDate,
        anledning: formData.get("anledning"),
        antalGaester: Number(formData.get("antalGaester")),
        kundeBesked: formData.get("kundeBesked").trim() || null,
        antalVaerelser: vaerelser === "" ? null : Number(vaerelser),
        ekstraYdelser: formData.getAll("ekstraYdelser")
    };

    submitButton.disabled = true;
    submitButton.textContent = "Sender...";

    try {
        const response = await fetch("/api/bookinger", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const details = (await response.text()).trim();
            throw new Error(details || `Booking kunne ikke oprettes (HTTP ${response.status}).`);
        }

        const booking = await response.json();
        // window.addBookedDates(startDate, endDate); // Vi skal ikke gøre datoen optaget endnu
        bookingMessage.className = "succes";
        bookingMessage.textContent =
            `Tak! Din forespørgsel er sendt. Vi kontakter på dig snarest.`;
        //bookingMessage.textContent =
        //    `Tak! Din bookingforespørgsel nr. ${booking.bookingID} er sendt. Vi kontakter dig snarest.`;
        bookingForm.reset();
    } catch (error) {
        console.error("Kunne ikke oprette booking:", error);
        bookingMessage.className = "fejl";
        bookingMessage.textContent = error.message || "Der opstod en fejl. Prøv igen senere.";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send bookingforespørgsel";
    }
});
