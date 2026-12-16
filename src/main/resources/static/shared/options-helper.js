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

export function createOptions(options, selectElement){

    options.forEach(optionEnum => {
        const optionElem = document.createElement("option");
        optionElem.value = optionEnum;
        optionElem.textContent = formatEnumToText(optionEnum);

        selectElement.appendChild(optionElem);
    })
}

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