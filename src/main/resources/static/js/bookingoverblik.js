async  function fetchBookinger(){
    const  response= await fetch("/api/bookinger/bookinger");
    const bookings= await response.json();
    const bookingList=document.getElementById("booking-list");

    bookings.forEach(booking=>{
        const li=document.createElement("li");
        li.textContent=booking.kundeNavn + " | "+ booking.status+ " | " +booking.anledning+" | "+
            booking.status + " | "+ booking.aftaltPris+ " | "+ booking.antalGaester + " | "+
            booking.datoStart + " | "+ booking.kundeEmai;

        bookingList.appendChild(li);
    })
}
fetchBookinger();