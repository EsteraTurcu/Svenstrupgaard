// ================================================= RenderDay helpers =================================================
export function formatEnumToText(text){

    if(!text) return "";

    const renTekst= text.toLowerCase()
        .replace("_"," ")
        .replace("aa","å")
        .replace("oe","ø")
        .replace("ae","æ");
    return renTekst.charAt(0).toUpperCase() + renTekst.slice(1);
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