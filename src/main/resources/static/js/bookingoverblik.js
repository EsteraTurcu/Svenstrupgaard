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
        li.textContent=booking.kundeNavn + " | "+ booking.status+ " | "+booking.anledning+" | "+
            booking.status + " | "+ booking.aftaltPris+ " | "+ booking.antalGaester + " | "+
            booking.datoStart + " | "+ booking.kundeEmai;

        bookingList.appendChild(li);
    });
}

function filterBookinger(){
    const anledning=document.getElementById("filter-anledning").value.toLowerCase();
    const navn=document.getElementById("filter-navn").value.toLowerCase();
    const dato=document.getElementById("filter-dato").value.toLowerCase();
    const service=document.getElementById("filter-service").value.toLowerCase();

    const filtred=bookings.filter(booking=>{
        const matchAnledning=!anledning||(booking.anledning &&
            booking.anledning.toLowerCase().includes(anledning));
        const  matchNavn=!navn||(booking.kundeNavn &&
            booking.kundeNavn.toLowerCase().includes(navn));
        const matchDato=!dato||booking.startDate==dato;
        const matchService =!service ||(booking.service &&
            booking.service.toLowerCase().includes(service));

        return matchAnledning && matchNavn&& matchDato && matchService;
    });
    visBookinger(filtred);
}

document.getElementById("filter-anledning").addEventListener("click", filterBookinger);
document.getElementById("filter-navn").addEventListener("input", filterBookinger);
document.getElementById("filter-dato").addEventListener("change", filterBookinger);
document.getElementById("filter-service").addEventListener("input", filterBookinger);



fetchBookinger();