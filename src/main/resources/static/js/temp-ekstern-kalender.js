import { render, toIso, toDanish } from "./kalender.js";

const today = new Date();

// State stores the relevant data, so that it doesn't have to be stored on the cards
// Stores the selected dates
const state = {
    viewYear: today.getFullYear(),
    viewMonth: today.getMonth(), // 0-based: 11 = december
    startDate: null, // "2026-12-03"
    endDate: null,
    occupied: new Set() // Filled by load occupied
};

// Limits for the calendar
const TODAY_ISO = toIso(today.getFullYear(), today.getMonth(), today.getDate());
const MAX_ISO = toIso(today.getFullYear() + 3, today.getMonth(), today.getDate());

function renderDay(date, iso) {
    // Creates card
    const card = document.createElement("button");
    card.type = "button";
    card.className = "day";
    card.textContent = date.getDate();
    card.dataset.date = iso;

    // Css classes
    if (date.getMonth() !== viewMonth) card.classList.add("other-month");

    if (iso < TODAY_ISO || iso > MAX_ISO) {
        card.classList.add("unavailable");
        card.disabled = true;

    } else if (state.occupied.has(iso)) {
        card.classList.add("occupied");
        card.disabled = true;
    }

    if (iso === state.startDate) card.classList.add("start");
    if (iso === state.endDate) card.classList.add("end");
    if (state.startDate && state.endDate &&
        iso > state.startDate && iso < state.endDate) {
        card.classList.add("in-range");
    }

    return card;
}

// Displaying selected dates with danish formatting
document.getElementById("start-text").textContent = toDanish(state.startDate);
document.getElementById("slut-text").textContent = toDanish(state.endDate);


const data = loadOccupied().then();
state.occupied = new Set(data.optagedeDatoer);

render({renderDay, onDayClick})


