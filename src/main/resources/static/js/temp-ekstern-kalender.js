import { createCalendar } from "./KalenderViser.js";
import * as KalenderKerne from "./KalenderKerne.js";

const calendar = test;

createCalendar({
    grid: document.getElementById("kalender-grid"),
    title: document.getElementById("kalender-titel"),
    monthSelect: document.getElementById("vaelg-maaned"),
    yearSelect: document.getElementById("vaelg-aar"),
    previousButton: document.getElementById("kalender-forrige"),
    nextButton: document.getElementById("kalender-naeste"),
    weekdaysContainer: document.getElementById("kalender-ugedage"),

    renderDay(date, isoDate) {
        const button = document.createElement("button");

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


        return button;
    },

    onDayClick(date, isoDate, cell) {
        console.log("Valgt dato:", isoDate);

        // Ekstern kalender-specifik logik
        // Fx valg af start- og slutdato
    }
});