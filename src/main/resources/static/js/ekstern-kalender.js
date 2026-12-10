import { createCalendar } from "./KalenderViser.js";
import * as KalenderKerne from "./KalenderKerne.js";

// Constants and limits ====================

// Limits for the calender
const TODAY = new Date();
const TODAY_ISO = toIso(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate());
const MAX_ISO = toIso(TODAY.getFullYear() + 3, TODAY.getMonth(), TODAY.getDate());

// Indexing current month into number of months since year 0 month 0
const MIN_INDEX = TODAY.getFullYear() * 12 + TODAY.getMonth();
const MAX_INDEX = MIN_INDEX + 36;


const startText = document.getElementById("start-text");
const endText = document.getElementById("slut-text");
const message = document.getElementById("kalender-besked");

const title = document.getElementById("kalender-titel");
const picker = document.getElementById("kalender-vaelger");

const monthSelect = document.getElementById("vaelg-maaned");
const yearSelect = document.getElementById("vaelg-aar");

// State stores the relevant data, so that it doesnt have to be stored on the cards
// Stores the selected dates
const state = {
    viewYear: TODAY.getFullYear(), //TODO
    viewMonth: TODAY.getMonth(), // 0-based: 11 = december
    startDate: null, // "2026-12-03"
    endDate: null,
    occupied: new Set() // Filled by load occupied
};

// Initialisering af fælles kalender
const calendar = createCalendar({
    grid: document.getElementById("kalender-grid"),
    title,
    monthSelect,
    yearSelect,
    previousButton: document.getElementById("kalender-forrige"),
    nextButton: document.getElementById("kalender-naeste"),
    weekdaysContainer: document.getElementById("kalender-ugedage"),
    renderDay,
    onDayClick: handleDayClick
});

// Render =================================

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
    startText.textContent = toDanish(state.startDate);
    endText.textContent = toDanish(state.endDate);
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
function handleDayClick(iso) {
    const message = document.getElementById("kalender-besked");
    message.textContent = "";

    // One day is selected (start = end), so the user can still extend it
    const oneDaySelected = state.startDate && state.startDate === state.endDate;

    if (oneDaySelected && iso > state.startDate) {
        if (rangeHasOccupied(state.startDate, iso)) {
            message.textContent = "Perioden indeholder en optaget dag. Vælg en anden periode.";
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
    render();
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
        document.getElementById("kalender-besked").textContent =
            "Kunne ikke hente optagede datoer. Prøv igen senere.";
    }
    calendar.renderCalendar();
}


// Initial render ===========================

render();
loadOccupied();