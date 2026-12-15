let bookings=[];

async  function fetchBookinger(){
    const  response= await fetch("/api/bookinger/bookinger");
    bookings= await response.json();
    visBookinger(bookings);
}

function visBookinger(list){
    const bookingList=document.getElementById("booking-list");
    bookingList.innerHTML="";
    list.forEach(booking=>{
        const li=document.createElement("li");
        li.textContent=booking.kundeNavn+" | "+formatTekst(booking.status)+" | "
            +formatTekst(booking.anledning)+" | "+ booking.aftaltPris+ " | "
            +booking.antalGaester + " | "+ formatDato(booking.datoStart) + " | "+booking.kundeEmail;

        bookingList.appendChild(li);
    });
}

function filterBookinger(){
    const anledning=document.getElementById("filter-anledning").value.toLowerCase();
    const navn=document.getElementById("filter-navn").value.toLowerCase();
    const status=document.getElementById("filter-status").value.toLowerCase();
    const dato=document.getElementById("filter-dato").value;
    const service=document.getElementById("filter-service").value.toLowerCase();

    const filtred=bookings.filter(booking=>{
        const matchAnledning=!anledning||(booking.anledning &&
            booking.anledning.toLowerCase().includes(anledning));
        const  matchNavn=!navn||(booking.kundeNavn &&
            booking.kundeNavn.toLowerCase().includes(navn));
        const matchStatus=!status||(booking.status &&
            booking.status.toLowerCase() ===status);
        const bookingDato=(booking.datoStart||booking.startSate||"").
            substring(0,10);
        const matchDato=!dato||booking.datoStart==dato;
        const matchService =!service ||(booking.service &&
            booking.service.toLowerCase().includes(service));

        return matchAnledning&&matchNavn&&matchStatus&&matchDato&&matchService;
    });
    visBookinger(filtred);
}

function formatDato(isoDato){
    if(!isoDato)return "";
    const[aar, maaned, dag]=isoDato.split("-");
    return `${dag}/${maaned}/${aar}`;
}

function formatTekst(tekst){
    if(!tekst) return "";
    const renTekst=tekst.toLowerCase().replace("_","");
    return renTekst.charAt(0).toUpperCase() + renTekst.slice(1);
}

document.getElementById("filter-anledning").addEventListener("click", filterBookinger);
document.getElementById("filter-navn").addEventListener("input", filterBookinger);
document.getElementById("filter-status").addEventListener("change", filterBookinger);
document.getElementById("filter-dato").addEventListener("change", filterBookinger);
document.getElementById("filter-service").addEventListener("input", filterBookinger);

fetchBookinger();