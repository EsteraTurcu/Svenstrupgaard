// Constants and limits ====================

// Limits for the calender
const today = new Date();
const TODAY_ISO = toIso(today.getFullYear(), today.getMonth(), today.getDate());
const MAX_ISO = toIso(today.getFullYear() + 3, today.getMonth(), today.getDate());

// Indexing current month into number of months since year 0 month 0
const MIN_INDEX = today.getFullYear() * 12 + today.getMonth();
const MAX_INDEX = MIN_INDEX + 36;

const MONTH_NAMES = ["Januar","Februar","Marts","April","Maj","Juni",
    "Juli","August","September","Oktober","November","December"];
const WEEKDAYS = ["Man","Tir","Ons","Tor","Fre","Lør","Søn"];

// Selected year and month for kalender navigation (Current view)
const monthSelect = document.getElementById("vaelg-maaned");
const yearSelect = document.getElementById("vaelg-aar");

// State stores the relevant data, so that it doesnt have to be stored on the cards
// Stores the selected dates
const state = {
    viewYear: today.getFullYear(),
    viewMonth: today.getMonth(), // 0-based: 11 = december
    startDate: null, // "2026-12-03"
    endDate: null,
    occupied: new Set() // Filled by load occupied
};

// Date helpers =========================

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

// Returns 0 if monday and 6 if sunday
function firstWeekdayOfMonth(year, month) {
    return (new Date(year, month, 1).getDay() + 6) % 7;
}

// Render =================================

function render() {
    const { viewYear, viewMonth } = state;
    const viewIndex = viewYear * 12 + viewMonth;

    // Writes the title
    document.getElementById("kalender-titel").textContent =
        `${MONTH_NAMES[viewMonth]} ${viewYear}`;

    // Disables navigation arrows if they pass previous or 3 year limit
    document.getElementById("kalender-forrige").disabled = viewIndex <= MIN_INDEX;
    document.getElementById("kalender-naeste").disabled = viewIndex >= MAX_INDEX;

    // Adds the available years and months to the year and month picker
    fillPicker();

    // Draws the weekday names
    const weekdays = document.getElementById("kalender-ugedage");
    weekdays.innerHTML = "";
    WEEKDAYS.forEach(name => {
        const el = document.createElement("div");
        el.textContent = name;
        weekdays.appendChild(el);
    });

    // Clears grid
    const grid = document.getElementById("kalender-grid");
    grid.innerHTML = "";

    // Number of cells before the 1st, and total cells so the last week is full
    const leading = firstWeekdayOfMonth(viewYear, viewMonth);
    const totalCells = Math.ceil((leading + daysInMonth(viewYear, viewMonth)) / 7) * 7;

    // Loops over each cell
    for (let i = 0; i < totalCells; i++) {
        // Day 1 minus the leading cells gives the first cell. Day 0 or below rolls
        // back into the previous month, and a day past the final day of the month into the next.
        const date = new Date(viewYear, viewMonth, 1 - leading + i);
        const iso = toIso(date.getFullYear(), date.getMonth(), date.getDate());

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

        // Add to the end of the grid item
        grid.appendChild(card);
    }

    // Displaying selected dates with danish formatting
    document.getElementById("start-text").textContent = toDanish(state.startDate);
    document.getElementById("slut-text").textContent = toDanish(state.endDate);
}

// Month navigation =========================

// Builds year and month dropdown, but restricts months outside limits
function fillPicker() {
    yearSelect.innerHTML = "";
    for (let y = Math.floor(MIN_INDEX / 12); y <= Math.floor(MAX_INDEX / 12); y++) {
        yearSelect.add(new Option(y, y));
    }
    yearSelect.value = state.viewYear;

    monthSelect.innerHTML = "";
    MONTH_NAMES.forEach((name, m) => {
        const option = new Option(name, m);
        const index = state.viewYear * 12 + m;
        option.disabled = index < MIN_INDEX || index > MAX_INDEX;
        monthSelect.add(option);
    });
    monthSelect.value = state.viewMonth;
}

// Checks to see if month is within limits and updates state and renders
function goToMonth(year, month) {
    const index = year * 12 + month;
    if (index < MIN_INDEX || index > MAX_INDEX) return; // Outside the limits
    state.viewYear = year;
    state.viewMonth = month;
    render();
}

// Makes month displayed change by +-1 triggered by eventlisteners on nav arrows
function changeMonth(delta) {
    const index = state.viewYear * 12 + state.viewMonth + delta;
    goToMonth(Math.floor(index / 12), index % 12);
}

// If user presses an available year but month is currently outside limit
// it forces month or year selection to nearest month
function onPickerChange() {
    let index = Number(yearSelect.value) * 12 + Number(monthSelect.value);
    // If the year changes and the month is no longer allowed, move to the nearest allowed one
    index = Math.min(Math.max(index, MIN_INDEX), MAX_INDEX);
    goToMonth(Math.floor(index / 12), index % 12);
}

// Date selection ===============================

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
    render();
}

// Eventlisteners ==============================

document.getElementById("kalender-forrige").addEventListener("click", () => changeMonth(-1));
document.getElementById("kalender-naeste").addEventListener("click", () => changeMonth(1));

document.getElementById("kalender-titel").addEventListener("click", () => {
    const picker = document.getElementById("kalender-vaelger");
    picker.hidden = !picker.hidden;
});

monthSelect.addEventListener("change", onPickerChange);
yearSelect.addEventListener("change", onPickerChange);

document.getElementById("kalender-grid").addEventListener("click", (e) => {
    const card = e.target.closest(".day");
    if (!card || card.disabled || !card.dataset.date) return;
    handleDayClick(card.dataset.date);
});



// Initial render ===========================

render();
loadOccupied();