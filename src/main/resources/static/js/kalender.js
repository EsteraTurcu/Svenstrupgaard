const today = new Date();

// Indexing current month into number of months since year 0 month 0
const MIN_INDEX = today.getFullYear() * 12 + today.getMonth();
const MAX_INDEX = MIN_INDEX + 36;

const MONTH_NAMES = ["Januar","Februar","Marts","April","Maj","Juni",
    "Juli","August","September","Oktober","November","December"];
const WEEKDAYS = ["Man","Tir","Ons","Tor","Fre","Lør","Søn"];

// Selected year and month for kalender navigation (Current view)
const monthSelect = document.getElementById("vaelg-maaned");
const yearSelect = document.getElementById("vaelg-aar");

const navigationState = {
    viewYear: today.getFullYear(),
    viewMonth: today.getMonth() // 0-based: 11 = december
};

// Date helpers =========================

// padStart er en funktion som sætter en minimums længde på
// en string, og fylder den med "" i starten hvis den ikke er lang nok
function pad(n) {return String(n).padStart(2, "0");}

// "YYYY-MM-DD" (month 0-based)
export function toIso(year, month, day) {
    return `${year}-${pad(month + 1)}-${pad(day)}`;
}

// Laver ISO dato format til dansk daglig brugs format
export function toDanish(iso) {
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

export function render({renderDay, onDayClick}) {
    const { viewYear, viewMonth } = navigationState;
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

        let card;

        if (typeof renderDay === "function") {

            card = renderDay(date, iso);

        } else {

            card = document.createElement("button");
            card.type = "button";
            card.textContent = date.getDate();
            card.className = "day";
            card.classList.add("kalender-dag");
        }

        if (!card) {
            card = document.createElement("div");
        }

        card.dataset.date = iso;

       /* if (typeof onDayClick === "function") {

            card.addEventListener("click", () => {
                onDayClick(date, iso, card);
            });
        }*/


        // Add to the end of the grid item
        grid.appendChild(card);
    }

    // Month navigation =========================

    // Builds year and month dropdown, but restricts months outside limits
    function fillPicker() {
        yearSelect.innerHTML = "";
        for (let y = Math.floor(MIN_INDEX / 12); y <= Math.floor(MAX_INDEX / 12); y++) {
            yearSelect.add(new Option(y, y));
        }
        yearSelect.value = navigationState.viewYear;

        monthSelect.innerHTML = "";
        MONTH_NAMES.forEach((name, m) => {
            const option = new Option(name, m);
            const index = navigationState.viewYear * 12 + m;
            option.disabled = index < MIN_INDEX || index > MAX_INDEX;
            monthSelect.add(option);
        });
        monthSelect.value = navigationState.viewMonth;
    }

// Checks to see if month is within limits and updates navigationState and renders
    function goToMonth(year, month) {
        const index = year * 12 + month;
        if (index < MIN_INDEX || index > MAX_INDEX) return; // Outside the limits
        navigationState.viewYear = year;
        navigationState.viewMonth = month;
        render();
    }

// Makes month displayed change by +-1 triggered by eventlisteners on nav arrows
    function changeMonth(delta) {
        const index = navigationState.viewYear * 12 + navigationState.viewMonth + delta;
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
}