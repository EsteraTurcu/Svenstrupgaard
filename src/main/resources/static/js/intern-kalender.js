import { createCalendar } from "./kalender-viser.js";
import {toIso} from "./date-helpers.js";

const TODAY = new Date();

// Limits for the calender
// Indexing current month into number of months since year 0 month 0
const MIN_INDEX = TODAY.getFullYear() * 12 + TODAY.getMonth() - 36;
const MAX_INDEX = MIN_INDEX + 72;

const message = document.getElementById("kalender-besked");

// State stores the relevant data, so that it doesnt have to be stored on the cards
const state = {
    bookings: [],
    bookingsByDate: new Map()
};

// Initialisering af fælles kalender
const calendar = createCalendar({
    grid: document.getElementById("kalender-grid"),
    title: document.getElementById("kalender-titel"),
    monthSelect: document.getElementById("vaelg-maaned"),
    yearSelect: document.getElementById("vaelg-aar"),
    picker: document.getElementById("kalender-vaelger"),
    previousButton: document.getElementById("kalender-forrige"),
    nextButton: document.getElementById("kalender-naeste"),
    weekdaysContainer: document.getElementById("kalender-ugedage"),
    renderDay,
    onDayClick: handleDayClick,
    MIN_INDEX: MIN_INDEX,
    MAX_INDEX: MAX_INDEX
});

function renderDay(date, isoDate) {

    // Creates card
    const card = document.createElement("button");
    card.type = "button";
    card.className = "day";


    const dayHeader = document.createElement("div");
    dayHeader.className = "day-header";

    if (isoDate === toIso(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate())) {
        const dot = document.createElement("span");
        dot.className = "today-dot";
        dayHeader.appendChild(dot);
    }

    const dayNumber = document.createElement("span");
    dayNumber.className = "day-number";
    dayNumber.textContent = date.getDate();

    dayHeader.appendChild(dayNumber);



    card.appendChild(dayHeader);

    // Finder bookinger for dagen. Hvis der ikke er nogen, giver den en tom liste i stedet for null
    const bookings = state.bookingsByDate.get(isoDate) ?? [];

    bookings.forEach(booking => {
        const customer = document.createElement("span");

        customer.className = "booking";
        customer.classList.add(getBookingCssClass(booking.status));

        customer.textContent = getFirstName(booking.kundeNavn);
        customer.title = getBookingTitle(booking);

        customer.dataset.bookingID = booking.bookingID;

        card.appendChild(customer);
    })

    return card;
}

// ================================================= RenderDay helpers =================================================

function getBookingCssClass(status) {
    switch (status) {
        case "ULAEST":
            return "booking-new";

        case "DEPOSITUM_MODTAGET":
            return "booking-confirmed";

        default:
            return "booking-pending";
    }
}

function getFirstName(name){
    return name.split(" ")[0];
}

// Kan rettes til så vores Hover på en booking viser bedre info
function getBookingTitle(booking) {
    return `${getFirstName(booking.kundeNavn)}, ${getReadableAnledning(booking.anledning)}, ${getReadableStatus(booking.status)}
Gæster: ${booking.antalGaester}, Værelser: ${booking.antalVaerelser ?? "-"}, Pris: ${formatPrice(booking.aftaltPris)}`;
}

function getReadableStatus(status){
    switch (status) {
        case "ULAEST":
            return "Ny forespørgsel";

        case "DIALOG":
            return "Dialog";

        case "AFVENTER_DEPOSITUM":
            return "Afventer depositum";

        case "DEPOSITUM_MODTAGET":
            return "Depositum modtaget";

        case "AFVIST":
            return "Afvist";

        case "ANNULLERET":
            return "Kunde annulleret";

        default:
            return status;
    }
}

function getReadableAnledning(anledning) {
    switch (anledning) {
        case "ANDET":
            return "Andet";
        case "BRYLLUP":
            return "Bryllup";
        case "FIRMAFEST":
            return "Firmafest";
        case "FAMILIEFEST":
            return "Familiefest";
        case "POLTERABEND":
            return "Polterabend";
        case "KONFIRMATION":
            return "Konfirmation";
        case "KONFERENCE":
            return "Konference";
        case "FØDSELSDAG":
            return "Fødselsdag";
        default:
            return anledning;
    }
}

function formatPrice(price) {
    if (price == null) {
        return "-";
    }

    return new Intl.NumberFormat("da-DK", {
        style: "currency",
        currency: "DKK",
        maximumFractionDigits: 0
    }).format(price);
}


// ================================================= On click =================================================
// Selection possibilities, always renders after a selection
function handleDayClick(element) {
    //TODO Tilføj logik til hvad der skal ske når man trykker på en booking
    //aka "gå til specifik booking"

    const bookingSpan = element.target.closest(".booking");

    if (bookingSpan) {
        const bookingID = bookingSpan.dataset.bookingID;

        console.log("BookingID");
        console.log(bookingID);

        return
    }


    const dayCard = element.target.closest(".day");

    if (dayCard) {
        const date = dayCard.dataset.date;
        console.log("day");
        console.log(date);
    }

}

async function loadBookings() {
    try {
        const response = await fetch("/api/bookinger/bookinger");

        if (!response.ok)
            throw new Error(`HTTP ${response.status}`);

        const data = await response.json();

        state.bookings = data
        state.bookingsByDate = createBookingsByDate(data);

    } catch (error) {
        console.error("kunne ikke hente bookinger:", error);
        showMessage("Kunne ikke hente bookinger.")
    }

    calendar.renderCalendar();
}


// Laver et samlet map af alle datoer hvor der er bookinger og for hver dato, holder de bookinger der er på den dag.
//     En booking er derfor i mappet samme antal gange, som bookingen er lang ...
function createBookingsByDate(bookings) {
    const bookingsByDate = new Map();

    bookings.forEach(booking => {
        booking.bookingDatoer.forEach(date => {

            if (!bookingsByDate.has(date)) {
                bookingsByDate.set(date, []);
            }

            bookingsByDate.get(date).push(booking);
        });
    });
    return bookingsByDate;
}



function showMessage(text) {
    message.textContent = text;
}

function clearMessage() {
    message.textContent = "";
}

loadBookings();