
import { getDaysInMonth } from "./CalendarCore.js";

const MONTH_NAMES = [
    "Januar",
    "Februar",
    "Marts",
    "April",
    "Maj",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "December"
];

const WEEKDAYS = [
    "Man",
    "Tir",
    "Ons",
    "Tor",
    "Fre",
    "Lør",
    "Søn"
];

/**
 * Opretter en kalender.
 *
 * @param {Object} elements DOM-elementer til kalenderen
 * @param {Function} renderDay Callback til custom rendering af en dag
 * @param {Function} onDayClick Callback når en dag klikkes
 */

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

    let currentDate = new Date();


    function renderWeekdays() {

        if (!weekdaysContainer) {
            return;
        }

        weekdaysContainer.innerHTML = "";

        WEEKDAYS.forEach(day => {

            const weekdayElement = document.createElement("div");

            weekdayElement.classList.add("kalender-ugedag");
            weekdayElement.textContent = day;

            weekdaysContainer.appendChild(weekdayElement);
        });
    }

    function renderTitle() {

        if (!title) {
            return;
        }

        title.textContent =
            `${MONTH_NAMES[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }

    function renderMonthSelect() {

        if (!monthSelect) {
            return;
        }

        monthSelect.innerHTML = "";

        MONTH_NAMES.forEach((month, index) => {

            const option = document.createElement("option");

            option.value = index;
            option.textContent = month;

            if (index === currentDate.getMonth()) {
                option.selected = true;
            }

            monthSelect.appendChild(option);
        });
    }

    function renderYearSelect() {

        if (!yearSelect) {
            return;
        }

        yearSelect.innerHTML = "";

        const currentYear = new Date().getFullYear();

        for (let year = currentYear - 2; year <= currentYear + 5; year++) {

            const option = document.createElement("option");

            option.value = year;
            option.textContent = year;

            if (year === currentDate.getFullYear()) {
                option.selected = true;
            }

            yearSelect.appendChild(option);
        }
    }


    function createEmptyCell() {

        const cell = document.createElement("div");

        cell.classList.add("kalender-dag", "kalender-dag-tom");

        return cell;
    }


    function createDayCell(date) {

        const isoDate = date.toISOString().split("T")[0];

        let cell;

        if (typeof renderDay === "function") {

            cell = renderDay(date, isoDate);

        } else {

            cell = document.createElement("button");

            cell.type = "button";
            cell.textContent = date.getDate();

            cell.classList.add("kalender-dag");
        }

        if (!cell) {
            cell = document.createElement("div");
        }

        cell.dataset.date = isoDate;

        if (typeof onDayClick === "function") {

            cell.addEventListener("click", () => {
                onDayClick(date, isoDate, cell);
            });
        }

        return cell;
    }


    function renderCalendar() {

        grid.innerHTML = "";

        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const daysInMonth = getDaysInMonth(year, month);


        const firstWeekday = new Date(year, month, 1).getDay();

        const offset = (firstWeekday + 6) % 7;

        // Tomme celler før månedens første dag
        for (let i = 0; i < offset; i++) {
            grid.appendChild(createEmptyCell());
        }

        // Kalenderens dage
        for (let day = 1; day <= daysInMonth; day++) {

            const date = new Date(year, month, day);

            const cell = createDayCell(date);

            grid.appendChild(cell);
        }

        renderTitle();
        renderMonthSelect();
        renderYearSelect();
    }


    function changeMonth(amount) {

        currentDate.setDate(1);
        currentDate.setMonth(currentDate.getMonth() + amount);

        renderCalendar();
    }

    /**
     * Skifter til en bestemt måned.
     */
    function setMonth(month) {

        currentDate.setDate(1);
        currentDate.setMonth(Number(month));

        renderCalendar();
    }

    /**
     * Skifter til et bestemt år.
     */
    function setYear(year) {

        currentDate.setDate(1);
        currentDate.setFullYear(Number(year));

        renderCalendar();
    }

    /**
     * Skifter til en bestemt måned og år.
     */
    function setDate(year, month) {

        currentDate = new Date(Number(year), Number(month), 1);

        renderCalendar();
    }

    /**
     * Returnerer den aktuelle dato i kalenderen.
     */
    function getCurrentDate() {
        return new Date(currentDate);
    }

    // Event listeners
    if (previousButton) {
        previousButton.addEventListener("click", () => {
            changeMonth(-1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            changeMonth(1);
        });
    }

    if (monthSelect) {
        monthSelect.addEventListener("change", () => {
            setMonth(monthSelect.value);
        });
    }

    if (yearSelect) {
        yearSelect.addEventListener("change", () => {
            setYear(yearSelect.value);
        });
    }

    // Initialisering
    renderWeekdays();
    renderCalendar();

    return {
        renderCalendar,
        changeMonth,
        setMonth,
        setYear,
        setDate,
        getCurrentDate
    };
}
