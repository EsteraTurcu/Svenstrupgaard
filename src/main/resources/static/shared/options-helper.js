import {formatEnumToText} from "./text-formater.js";

export function getStatusOptions(){
    const STATUS_FALLBACK = ["ULAEST", "DIALOG", "AFVENTER_DEPOSITUM", "DEPOSITUM_MODTAGET", "AFVIST", "ANNULLERET"];
    //TODO hent det rigtigte data..

    return STATUS_FALLBACK;
}

export function getAnledningsOptions(){
    const ANLEDNING_FALLBACK = ["ANDET", "BRYLLUP", "FIRMAFEST", "FAMILIEFEST", "POLTERABEND", "KONFIRMATION", "KONFERENCE", "FØDSELSDAG"];
    //TODO hent det rigtigte data..

    return ANLEDNING_FALLBACK;
}

export function getEkstraYdelserOptions(){
    const EKSTRA_FALLBACK = ["OPPYNTNING", "BORDDAEKNING", "BLOMSTER", "RENGOERING"];
    //TODO hent det rigtigte data..

    return EKSTRA_FALLBACK;
}

// create options for a dropdown menu.
//       options: List of the options needed to be shown
//       selectElement: the DOM select element that should hold the new options
export function createOptions(options, selectElement){

    options.forEach(optionEnum => {
        const optionElem = document.createElement("option");
        optionElem.value = optionEnum;
        optionElem.textContent = formatEnumToText(optionEnum);

        selectElement.appendChild(optionElem);
    })
}

//creates checkboxes - used for Ekstra Ydelser
//       options: List of the options needed to be shown
//       fieldsetElement: the DOM fieldset element that should hold the new boxes
//       name: if used for a form to gather the data
export function createCheckboxes(options, fieldsetElement, name){
    options.forEach(option => {
        const label = document.createElement("label");
        const labelText = document.createTextNode(" " + formatEnumToText(option));

        const inputElem = document.createElement("input");
        inputElem.type = "checkbox";
        inputElem.name = name;
        inputElem.value = option;

        label.appendChild(inputElem);
        label.appendChild(labelText);

        fieldsetElement.appendChild(label);
    })
}

// prob shouldn't be here
export function getBookingCssClass(status) {
    switch (status) {
        case "ULAEST":
            return "booking-new";

        case "DEPOSITUM_MODTAGET":
            return "booking-confirmed";

        default:
            return "booking-pending";
    }
}