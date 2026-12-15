// ================================================= RenderDay helpers =================================================

export function getReadableStatus(status){
    switch (status) {
        case "ULAEST":
            return "Ny forespørgsel";

        case "DIALOG":
            return "Dialog";

        case "AFVENTER_DEPOSITUM":
            return "Afventer depositum";

        case "DEPOSITUM_MODTAGET":
            return "Depositum modtaget";

        case "AFVIST":
            return "Afvist";

        case "ANNULLERET":
            return "Kunde annulleret";

        default:
            return status;
    }
}

export function getReadableAnledning(anledning) {
    switch (anledning) {
        case "ANDET":
            return "Andet";
        case "BRYLLUP":
            return "Bryllup";
        case "FIRMAFEST":
            return "Firmafest";
        case "FAMILIEFEST":
            return "Familiefest";
        case "POLTERABEND":
            return "Polterabend";
        case "KONFIRMATION":
            return "Konfirmation";
        case "KONFERENCE":
            return "Konference";
        case "FØDSELSDAG":
            return "Fødselsdag";
        default:
            return anledning;
    }
}

export function formatPrice(price) {
    if (price == null) {
        return "-";
    }

    return new Intl.NumberFormat("da-DK", {
        style: "currency",
        currency: "DKK",
        maximumFractionDigits: 0
    }).format(price);
}