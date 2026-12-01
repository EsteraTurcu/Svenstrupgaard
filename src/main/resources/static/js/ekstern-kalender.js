// State stores the relevant data, so that it doesnt have to be stored on the cards
// Stores the selected dates
const state = {
    viewYear: 2026,
    viewMonth: 11, // 0-based: 11 = december
    startDate: null, //"2026-12-03"
    endDate: null,
    occupied: new Set(["2026-12-10", "2026-12-11", "2026-12-24"]) //Mock for nu
};

const MONTH_NAMES = ["Januar","Februar","Marts","April","Maj","Juni",
    "Juli","August","September","Oktober","November","December"];
const WEEKDAYS = ["Man","Tir","Ons","Tor","Fre","Lør","Søn"];

// padStart er en funktion som sætter en minimums længde på
// en string, og fylder den med "" i starten hvis den ikke er lang nok
function pad(n) {return String(n).padStart(2, "0");}

// "YYYY-MM-DD" (month 0-based)
function toIso(year, month, day) {
    return `${year}-${pad(month + 1)}-${pad(day)}`;
}

// Laver ISO dato format til dansk daglig brugs format
function toDanish(iso) {
    if (!iso) return "-";
    const [y, m, d] = iso.split("-");
    return `${d}-${m}-${y}`;
}

function daysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
}

// Sets Monday = 0 ... Sunday = 6
function firstWeekdayOfMonth(year, month) {
    return (new Date(year, month, 1).getDay() + 6) % 7;
}

function render() {
    const {viewYear, viewMonth} = state;

    // Display the month and year
    document.getElementById("kalender-titel").textContent =
        `${MONTH_NAMES[viewMonth]} ${viewYear}`;

    // Display weekdays
    const weekdays = document.getElementById("kalender-ugedage");
    weekdays.innerHTML = "";
    WEEKDAYS.forEach(name => {
        const el = document.createElement("div");
        el.textContent = name;
        weekdays.appendChild(el);
    });

    const grid = document.getElementById("kalender-grid");
    grid.innerHTML = "";

    // Make the cells that are before the 1st of the month empty
    for (let i = 0; i < firstWeekdayOfMonth(viewYear, viewMonth); i++) {
        const empty = document.createElement("div");
        empty.className = "day empty";
        grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth(viewYear, viewMonth); day++) {

        // The date we are looping formatted
        const iso = toIso(viewYear, viewMonth, day);

        // Creating the card
        const card = document.createElement("button");
        card.type = "button";
        card.className = "day";
        card.textContent = day;
        card.dataset.date = iso;

        // Adds css class if the date is occupied
        if (state.occupied.has(iso)) {
            card.classList.add("occupied");
            card.disabled = true;
        }

        // Adds the css class for selected dates if they match
        if (iso === state.startDate) card.classList.add("start");
        if (iso === state.endDate) card.classList.add("end");
        if (state.startDate && state.endDate &&
            iso > state.startDate && iso < state.endDate) {
            card.classList.add("in-range");
        }

        grid.appendChild(card);
    }

    document.getElementById("start-text").textContent = toDanish(state.startDate);
    document.getElementById("slut-text").textContent = toDanish(state.endDate);
}

function rangeHasOccupied(start, end) {
    for (const iso of state.occupied) {
        if (iso > start && iso < end) return true;
    }
    return false;
}

function handleDayClick(iso) {
    const message = document.getElementById("kalender-besked");
    message.textContent = "";

    // Nothing selected, or a full range exists -> start over
    if (!state.startDate || state.endDate) {
        state.startDate = iso;
        state.endDate = null;
    }

    // Start exists, no end yet
    else if (iso <= state.startDate) {
        state.startDate = iso; // Before (or same as) start: new start
    }

    else if (rangeHasOccupied(state.startDate, iso)) {
        message.textContent = "Perioden indeholder en optaget dag. Vælg en anden periode.";
        state.startDate = iso;
        state.endDate = null;
    }
    else {
        state.endDate = iso;
    }

    render();
}

document.getElementById("kalender-grid").addEventListener("click", (e) => {
    const card = e.target.closest(".day");
    if (!card || card.disabled || !card.dataset.date) return;
    handleDayClick(card.dataset.date);
});

// Denne returnerer dataet til formularen
function getSelection() {
    if (!state.startDate || !state.endDate) {
        return {startDate: null, endDate: null};
    }
    return {startDate: state.startDate, endDate: state.endDate};
}


render();
