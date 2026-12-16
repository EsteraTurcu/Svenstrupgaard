import { createCalendar } from "../shared/kalender-viser.js";
import * as dateHelpers from "../shared/date-helpers.js";

// Constants and limits ====================

// Limits for the calender
const TODAY = new Date();
const TODAY_ISO = dateHelpers.toIso(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
const MAX_ISO = dateHelpers.toIso(TODAY.getFullYear() + 3, TODAY.getMonth(), TODAY.getDate());

// Indexing current month into number of months since year 0 month 0
const MIN_INDEX = TODAY.getFullYear() * 12 + TODAY.getMonth();
const MAX_INDEX = MIN_INDEX + 36;


const startText = document.getElementById("start-text");
const endText = document.getElementById("slut-text");
const message = document.getElementById("kalender-besked");

// State stores the relevant data, so that it doesnt have to be stored on the cards
const state = {
    startDate: null, // "2026-12-03"
    endDate: null,
    occupied: new Set() // Filled by load occupied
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

// Laver dayCards med logik der kun passer til den eksterne kalender

function renderDay(date, isoDate) {

    // Creates card
    const card = document.createElement("button");
    card.type = "button";
    card.className = "day";
    card.textContent = date.getDate();


    if (isoDate < TODAY_ISO || isoDate > MAX_ISO) {
        card.classList.add("unavailable");
        card.disabled = true;

    } else if (state.occupied.has(isoDate)) {
        card.classList.add("occupied");
        card.disabled = true;
    }

    if (isoDate === state.startDate) card.classList.add("start");
    if (isoDate === state.endDate) card.classList.add("end");
    if (state.startDate && state.endDate &&
        isoDate > state.startDate && isoDate < state.endDate) {
        card.classList.add("in-range");
    }

    return card;

}

// Date selection ===============================

// Displaying selected dates with danish formatting
function updateSelectionText() {
    startText.textContent = dateHelpers.toDanish(state.startDate);
    endText.textContent = dateHelpers.toDanish(state.endDate);
}

// resets the selected dates - if we ever need it
function resetSelection() {
    state.startDate = null;
    state.endDate = null;

    updateSelectionText();
}

// Loops through occupied dates and checks to see if any lie between selection dates
function rangeHasOccupied(start, end) {
    for (const iso of state.occupied) {
        if (iso > start && iso < end) return true;
    }
    return false;
}

// Selection possibilities, always renders after a selection
function handleDayClick(element) {
    //Choose what element should be pressed in the grid
    const card = element.target.closest(".day");

    if (card){

        const iso = card.dataset.date

        if (!card || card.disabled || !card.dataset.date) return;

        clearMessage();

        // One day is selected (start = end), so the user can still extend it
        const oneDaySelected = state.startDate && state.startDate === state.endDate;

        if (oneDaySelected && iso > state.startDate) {
            if (rangeHasOccupied(state.startDate, iso)) {
                showMessage("Perioden indeholder en optaget dag. Vælg en anden periode.");
                state.startDate = iso;   // the clicked day becomes a new one-day selection
                state.endDate = iso;
            } else {
                state.endDate = iso;     // extend to a range
            }
        } else {
            // Nothing selected, a full range exists, or the click is on/before the start:
            // the clicked day becomes a new one-day selection
            state.startDate = iso;
            state.endDate = iso;
        }

        updateSelectionText();
        calendar.renderCalendar();
    }
}

// Returns selected dates
function getSelection() {
    if (!state.startDate || !state.endDate) {
        return {startDate: null, endDate: null};
    }
    return {startDate: state.startDate, endDate: state.endDate};
}

// Fetching data ==========================

//Fetches occupied dates from the backend and re-renders
async function loadOccupied() {
    try {
        const response = await fetch("/api/bookinger/optagede-datoer");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        state.occupied = new Set(data.optagedeDatoer);

    } catch (error) {
        console.error("kunne ikke hente optagede datoer:", error);
        showMessage("Kunne ikke hente optagede datoer. Prøv igen senere.")
    }

    console.log(state.occupied)
    calendar.renderCalendar();
}

function showMessage(text) {
    message.textContent = text;
}

function clearMessage() {
    message.textContent = "";
}

document.getElementById("fortsaet-booking").addEventListener("click", () => {
    const selection = getSelection();

    if (!selection.startDate || !selection.endDate) {
        showMessage("Vælg dato for anledningen først.");
        return;
    }

    sessionStorage.setItem("bookingDates", JSON.stringify(selection));
    console.log(sessionStorage.getItem("bookingDates"))
    window.location.href = "opret-booking.html";
});


// Opstart ===========================

updateSelectionText();
loadOccupied();