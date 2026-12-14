//Fetches occupied dates from the backend

export async function loadOccupied() {
    try {
        const response = await fetch("/api/bookinger/optagede-datoer");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        return await response.json();

    } catch (error) {
        console.error("kunne ikke hente optagede datoer:", error);
        document.getElementById("kalender-besked").textContent =
            "Kunne ikke hente optagede datoer. Prøv igen senere.";
    }
}