import { formatEnumToText } from "../shared/text-formater.js";
import { getStatusOptions, getAnledningsOptions, createOptions } from "../shared/options-helper.js";

let bookings=[];

const filterAnledning = document.getElementById("filter-anledning");
const filterStatus = document.getElementById("filter-status");

async  function fetchBookinger(){
    const  response= await fetch("/api/bookinger/bookinger");
    bookings= await response.json();
    visBookinger(bookings);
}

function initializePage(){

    createOptions(getAnledningsOptions(), filterAnledning)

    createOptions(getStatusOptions(), filterStatus)
}

function visBookinger(list){
    const bookingList=document.getElementById("booking-list");
    bookingList.innerHTML="";
    list.forEach(booking=>{
        const li=document.createElement("li");
        li.className="booking-grid booking-row";

        const values=[
            ["Navn", booking.kundeNavn],
            ["Status", formatEnumToText(booking.status)],
            ["Anledning", formatEnumToText(booking.anledning)],
            ["Aftalt pris", booking.aftaltPris],
            ["Gæster", booking.antalGaester],
            ["Dato", formatDato(booking.datoStart)],
            ["Email", booking.kundeEmail]
        ];

        values.forEach(([label, value])=>{
            const cell=document.createElement("span");
            cell.dataset.label=label;
            cell.textContent=value == null ? "" : value;
            if(label==="Status") cell.className="booking-status";
            li.appendChild(cell);
        });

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

        return matchAnledning && matchNavn && matchStatus && matchDato && matchService;
    });
    visBookinger(filtred);
}

function formatDato(isoDato){
    if(!isoDato)return "";
    const[aar, maaned, dag]=isoDato.split("-");
    return `${dag}/${maaned}/${aar}`;
}


document.getElementById("filter-anledning").addEventListener("click", filterBookinger);
document.getElementById("filter-navn").addEventListener("input", filterBookinger);
document.getElementById("filter-status").addEventListener("change", filterBookinger);
document.getElementById("filter-dato").addEventListener("change", filterBookinger);
document.getElementById("filter-service").addEventListener("input", filterBookinger);

fetchBookinger();
initializePage();