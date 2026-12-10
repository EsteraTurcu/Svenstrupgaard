

// Indexing current month into number of months since year 0 month 0
const MIN_INDEX = today.getFullYear() * 12 + today.getMonth();
const MAX_INDEX = MIN_INDEX + 36;

const MONTH_NAMES = ["Januar","Februar","Marts","April","Maj","Juni",
    "Juli","August","September","Oktober","November","December"];
const WEEKDAYS = ["Man","Tir","Ons","Tor","Fre","Lør","Søn"];


const navigationState = {
    viewYear: today.getFullYear(),
    viewMonth: today.getMonth() // 0-based: 11 = december
};

// Render =================================

export function createCalendar({
                                   grid,
                                   title,
                                   monthSelect,
                                   yearSelect,
                                   previousButton,
                                   nextButton,
                                   weekdaysContainer,
                                   renderDay,
                                   onDayClick
                               }) {
    const today = new Date();

    const { viewYear, viewMonth } = navigationState;
    const viewIndex = viewYear * 12 + viewMonth;

    // Writes the title
    title.textContent = `${MONTH_NAMES[viewMonth]} ${viewYear}`;

    // Disables navigation arrows if they pass previous or 3 year limit
    previousButton.disabled = viewIndex <= MIN_INDEX;
    nextButton.disabled = viewIndex >= MAX_INDEX;

    // Adds the available years and months to the year and month picker
    fillPicker(); //TODO

    // Draws the weekday names
    weekdaysContainer.innerHTML = "";
    WEEKDAYS.forEach(name => {

        const el = document.createElement("div");
        el.textContent = name;
        weekdaysContainer.appendChild(el);
    });


    // Clears grid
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

        // Css classes
        if (date.getMonth() !== viewMonth) card.classList.add("other-month");

        if (typeof onDayClick === "function") {

            card.addEventListener("click", () => {
                onDayClick(date, iso, card);
            });
        }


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


// Eventlisteners ==============================
    previousButton.addEventListener("click", () => changeMonth(-1));
    nextButton.addEventListener("click", () => changeMonth(1));

    title.addEventListener("click", () => {
        const picker = document.getElementById("kalender-vaelger");
        picker.hidden = !picker.hidden;
    });

    monthSelect.addEventListener("change", onPickerChange);
    yearSelect.addEventListener("change", onPickerChange);

    grid.addEventListener("click", (e) => {
        const card = e.target.closest(".day");
        if (!card || card.disabled || !card.dataset.date) return;
        handleDayClick(card.dataset.date);
    });

}