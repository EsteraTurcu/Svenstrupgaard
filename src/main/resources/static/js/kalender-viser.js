import * as dateHelpers from "./date-helpers.js";

const MONTH_NAMES = ["Januar","Februar","Marts","April","Maj","Juni",
    "Juli","August","September","Oktober","November","December"];
const WEEKDAYS = ["Man","Tir","Ons","Tor","Fre","Lør","Søn"];


export function createCalendar({
                                   grid,
                                   title,
                                   monthSelect,
                                   yearSelect,
                                   picker,
                                   previousButton,
                                   nextButton,
                                   weekdaysContainer,
                                   renderDay,
                                   onDayClick,
                                   MIN_INDEX,
                                   MAX_INDEX
                               }) {
    const today = new Date();

    const navigationState = {
        viewYear: today.getFullYear(),
        viewMonth: today.getMonth() // 0-based: 11 = december
    };

    // Writes the title
    function renderTitle() {
        title.textContent = `${MONTH_NAMES[navigationState.viewMonth]} ${navigationState.viewYear}`;
    }


    function renderWeekdays(){
        // Draws the weekday names
        weekdaysContainer.innerHTML = "";
        WEEKDAYS.forEach(name => {

            const el = document.createElement("div");
            el.textContent = name;
            weekdaysContainer.appendChild(el);
        });
    }


    function createDayCell(date, isoDate){
        let card;

        if (typeof renderDay === "function") {

            card = renderDay(date, isoDate);

        } else {

            card = document.createElement("button");
            card.type = "button";
            card.textContent = date.getDate();
            card.className = "day";
            card.classList.add("kalender-dag");
        }

        card.dataset.date = isoDate;

        // Css classes
        if (date.getMonth() !== navigationState.viewMonth) card.classList.add("other-month");

        return card;
    }


    function renderCalendar() {
        // Clears grid
        grid.innerHTML = "";

        // Number of cells before the 1st, and total cells so the last week is full
        const leading = firstWeekdayOfMonth(navigationState.viewYear, navigationState.viewMonth);
        const totalCells = Math.ceil((leading + daysInMonth(navigationState.viewYear, navigationState.viewMonth)) / 7) * 7;

        // Loops over each cell
        for (let i = 0; i < totalCells; i++) {

            // Day 1 minus the leading cells gives the first cell. Day 0 or below rolls
            // back into the previous month, and a day past the final day of the month into the next.
            const date = new Date(navigationState.viewYear, navigationState.viewMonth, 1 - leading + i);
            const isoDate = dateHelpers.toIso(date.getFullYear(), date.getMonth(), date.getDate());

            const card = createDayCell(date, isoDate)

            // Add to the end of the grid item
            grid.appendChild(card);
        }

        const viewIndex = navigationState.viewYear * 12 + navigationState.viewMonth;

        // Disables navigation arrows if they pass previous or 3 year limit
        previousButton.disabled = viewIndex <= MIN_INDEX;
        nextButton.disabled = viewIndex >= MAX_INDEX;

        // Adds the available years and months to the year and month picker
        renderTitle()
        fillPicker();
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
        renderCalendar();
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

    // Returns 0 if monday and 6 if sunday
    function firstWeekdayOfMonth(year, month) {
        return (new Date(year, month, 1).getDay() + 6) % 7;
    }

    function daysInMonth(year, month) {
        return new Date(year, month + 1, 0).getDate();
    }


    // Eventlisteners ==============================
    previousButton.addEventListener("click", () => changeMonth(-1));
    nextButton.addEventListener("click", () => changeMonth(1));

    title.addEventListener("click", () => {
        picker.hidden = !picker.hidden;
    });

    monthSelect.addEventListener("change", onPickerChange);
    yearSelect.addEventListener("change", onPickerChange);

    // Lytter efter clicks på grid. Hvad der bliver klikket på bliver håndteret af hvem der kalder
    grid.addEventListener("click", (e) => {
        onDayClick(e);
    });

    // opstart
    renderWeekdays();
    renderCalendar();

    return {
        renderCalendar
    }
}