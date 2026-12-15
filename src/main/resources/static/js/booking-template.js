import { toDanish } from "./date-helpers.js";
import { getReadableStatus, getReadableAnledning, formatPrice } from "./render-day-helpers.js";

const title = document.getElementById("booking-titel");
const message = document.getElementById("booking-besked");
const details = document.getElementById("booking-detaljer");
const fieldList = document.getElementById("felter");

const editButton = document.getElementById("rediger-knap");
const saveButton = document.getElementById("gem-knap");
const cancelButton = document.getElementById("annuller-knap");

// State stores the data and which mode the page is in
const state = {
    booking: null,
    mode: "view" // "view" or "edit"
};

// The choices in the dropdowns and checkboxes. They must match the Java enums exactly.
const STATUS_OPTIONS = ["ULAEST", "DIALOG", "AFVENTER_DEPOSITUM", "DEPOSITUM_MODTAGET", "AFVIST", "ANNULLERET"];
const ANLEDNING_OPTIONS = ["ANDET", "BRYLLUP", "FIRMAFEST", "FAMILIEFEST", "POLTERABEND", "KONFIRMATION", "KONFERENCE", "FØDSELSDAG"];
// TODO: replace with the constants of your ExtraYdelse enum
const EXTRA_YDELSE_OPTIONS = ["EKSEMPEL_1", "EKSEMPEL_2"];

// One entry per field. "group" decides which block of the page the field is in,
// and "edit" is only there for fields that can be edited.
const FIELDS = [
    { group: "kunde",       key: "kundeNavn",      label: "Kunde",           format: showText },
    { group: "kunde",       key: "kundeEmail",     label: "Email",           format: showText },
    { group: "kunde",       key: "kundeTelefon",   label: "Telefon",         format: showText },

    { group: "periode",     key: "datoStart",      label: "Startdato",       format: toDanish, edit: { type: "date" } },
    { group: "periode",     key: "datoSlut",       label: "Slutdato",        format: toDanish, edit: { type: "date" } },
    { group: "periode",     key: "status",         label: "Status",          format: getReadableStatus, edit: { type: "select", options: STATUS_OPTIONS } },
    { group: "periode",     key: "aftaltPris",     label: "Aftalt pris",     format: formatPrice, edit: { type: "number", min: 0, step: "0.01" } },

    { group: "arrangement", key: "anledning",      label: "Anledning",       format: getReadableAnledning, edit: { type: "select", options: ANLEDNING_OPTIONS } },
    { group: "arrangement", key: "antalGaester",   label: "Antal gæster",    format: showText, edit: { type: "number", min: 1 } },
    { group: "arrangement", key: "antalVaerelser", label: "Antal værelser",  format: showText, edit: { type: "number", min: 0 } },
    { group: "arrangement", key: "ekstraYdelser",  label: "Ekstra ydelser",  format: showList, edit: { type: "checkboxes", options: EXTRA_YDELSE_OPTIONS } },

    { group: "besked",      key: "kundeBesked",    label: "Kundens besked",  format: showText, edit: { type: "textarea" } },

    { group: "system",      key: "createdAt",      label: "Oprettet",        format: showDateTime },
    { group: "system",      key: "updatedAt",      label: "Sidst opdateret", format: showDateTime }
];

// The order the groups appear on the page
const GROUPS = ["kunde", "periode", "arrangement", "besked", "system"];

// ================================================= Formatters =================================================

function showText(value) {
    return value ?? "-";
}

function showList(list) {
    if (!list || list.length === 0) return "-";
    return list.map(item => item.replaceAll("_", " ")).join(", ");
}

// "2026-12-15T10:30:12.123" -> "15-12-2026 10:30"
function showDateTime(isoDateTime) {
    if (!isoDateTime) return "-";
    const [date, time] = isoDateTime.split("T");
    return `${toDanish(date)} ${time.slice(0, 5)}`;
}

// ================================================= Rendering =================================================

function renderBooking(booking) {
    title.textContent = `Booking #${booking.bookingID} – ${booking.kundeNavn}`;

    fieldList.innerHTML = "";

    // One block per group, with the fields that belong to it
    GROUPS.forEach(groupName => {
        const group = document.createElement("dl");
        group.className = `gruppe gruppe-${groupName}`;

        FIELDS.filter(field => field.group === groupName).forEach(field => {
            const row = document.createElement("div");
            row.className = "felt";
            row.dataset.felt = field.key;

            const label = document.createElement("dt");
            label.textContent = field.label;

            const value = document.createElement("dd");
            value.className = "felt-vaerdi";

            // In edit mode, editable fields get an input. Everything else is still just text.
            if (state.mode === "edit" && field.edit) {
                value.appendChild(createEditor(field, booking[field.key]));
            } else {
                value.textContent = field.format(booking[field.key]);
            }

            row.append(label, value);
            group.appendChild(row);
        });

        fieldList.appendChild(group);
    });

    details.hidden = false;
}

// Builds the right kind of input for a field
function createEditor(field, value) {
    const edit = field.edit;

    if (edit.type === "select") {
        const select = document.createElement("select");
        edit.options.forEach(option => {
            select.add(new Option(field.format(option), option));
        });
        select.value = value;
        return select;
    }

    if (edit.type === "checkboxes") {
        const group = document.createElement("div");
        group.className = "afkrydsning-gruppe";

        edit.options.forEach(option => {
            const label = document.createElement("label");
            const box = document.createElement("input");
            box.type = "checkbox";
            box.value = option;
            box.checked = (value ?? []).includes(option);

            label.append(box, " " + option.replaceAll("_", " "));
            group.appendChild(label);
        });
        return group;
    }

    if (edit.type === "textarea") {
        const area = document.createElement("textarea");
        area.rows = 8;
        area.maxLength = 1000;
        area.value = value ?? "";
        return area;
    }

    // "date" and "number" are both normal <input> elements, just with different type
    const input = document.createElement("input");
    input.type = edit.type;
    if (edit.min !== undefined) input.min = edit.min;
    if (edit.step) input.step = edit.step;
    input.value = value ?? "";
    return input;
}

// Switches between view and edit mode and updates the buttons
function setMode(mode) {
    state.mode = mode;
    const editing = mode === "edit";

    editButton.hidden = editing;
    saveButton.hidden = !editing;
    cancelButton.hidden = !editing;

    renderBooking(state.booking);
}

function showMessage(text, isError = false) {
    message.textContent = text;
    message.className = isError ? "besked besked-fejl" : "besked";
}

// ================================================= Reading the form =================================================

// Collects the values from the inputs into an object with the same keys the backend expects
function readForm() {
    const data = {};

    FIELDS.filter(field => field.edit).forEach(field => {
        const row = fieldList.querySelector(`[data-felt="${field.key}"]`);

        switch (field.edit.type) {
            case "checkboxes":
                data[field.key] = [...row.querySelectorAll("input:checked")].map(box => box.value);
                break;

            case "number": {
                const raw = row.querySelector("input").value;
                data[field.key] = raw === "" ? null : Number(raw);
                break;
            }

            case "textarea":
                data[field.key] = row.querySelector("textarea").value.trim() || null;
                break;

            default: // date and select
                data[field.key] = row.querySelector("input, select").value;
        }
    });

    return data;
}

// ================================================= Loading and saving =================================================

async function loadBooking(id) {
    try {
        const response = await fetch(`/api/bookinger/${id}`);

        if (response.status === 404) {
            showMessage("Bookingen findes ikke.", true);
            return;
        }
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        state.booking = await response.json();
        setMode("view");

    } catch (error) {
        console.error("kunne ikke hente booking:", error);
        showMessage("Kunne ikke hente bookingen.", true);
    }
}

async function saveBooking() {
    const data = readForm();

    // Quick checks before sending. "YYYY-MM-DD" strings can be compared directly.
    if (!data.datoStart || !data.datoSlut) {
        showMessage("Start- og slutdato skal udfyldes.", true);
        return;
    }
    if (data.datoSlut < data.datoStart) {
        showMessage("Slutdatoen må ikke være før startdatoen.", true);
        return;
    }
    if (!data.antalGaester || data.antalGaester < 1) {
        showMessage("Antal gæster skal være mindst 1.", true);
        return;
    }

    saveButton.disabled = true;

    try {
        const response = await fetch(`/api/bookinger/${state.booking.bookingID}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            // Tries to read the error text from the backend, otherwise shows the status code
            const error = await response.json().catch(() => null);
            showMessage(error?.message ?? error?.detail ?? `Kunne ikke gemme (HTTP ${response.status})`, true);
            return;
        }

        state.booking = await response.json();
        setMode("view");
        showMessage("Ændringerne er gemt.");

    } catch (error) {
        console.error("kunne ikke gemme booking:", error);
        showMessage("Kunne ikke gemme bookingen.", true);

    } finally {
        saveButton.disabled = false;
    }
}

// ================================================= Start =================================================

document.getElementById("tilbage-knap").addEventListener("click", () => history.back());

editButton.addEventListener("click", () => {
    showMessage("");
    setMode("edit");
});

cancelButton.addEventListener("click", () => {
    showMessage("");
    setMode("view"); // draws from state.booking again, so unsaved edits disappear
});

saveButton.addEventListener("click", saveBooking);

// Reads ?id=5 from the address bar
const bookingId = new URLSearchParams(window.location.search).get("id");

if (bookingId) {
    loadBooking(bookingId);
} else {
    showMessage("Ingen booking valgt.", true);
}