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