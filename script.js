function maakKaart(controle) {

    // Resultaten container
    const resultaten = document.getElementById("resultaten");

    // Nieuwe kaart maken
    const kaart = document.createElement("div");

    kaart.classList.add("resultaat-kaart");

    // Status kleur
    if (controle.status === "Verkoopklaar") {

        kaart.classList.add("groen");

    }
    else if (controle.status === "Kleine herstelling nodig") {

        kaart.classList.add("oranje");

    }
    else {

        kaart.classList.add("rood");

    }

    // ID toevoegen
    kaart.dataset.id = controle.id;

    // HTML inhoud
    kaart.innerHTML = `

        <h2>${controle.model}</h2>

        <p><strong>Nummerplaat:</strong> ${controle.nummerplaat}</p>

        <p><strong>Kilometerstand:</strong> ${controle.km} km</p>

        <img src="${controle.foto}" class="preview-foto">

        <hr>

        <h3>Controlepunten</h3>

        <p><strong>Buitenkant:</strong> ${controle.buitenkant}</p>

        <p><strong>Ramen / Deuren / Dichtingen:</strong> ${controle.ramen}</p>

        <p><strong>Banden:</strong> ${controle.banden}</p>

        <p><strong>Binnenkant:</strong> ${controle.binnenkant}</p>

        <p><strong>Watersysteem:</strong> ${controle.water}</p>

        <p><strong>Toestellen:</strong> ${controle.toestellen}</p>

        <p><strong>Motorolie:</strong> ${controle.olie}</p>

        <p><strong>Koelvloeistof:</strong> ${controle.koelvloeistof}</p>

        <p><strong>Riemen:</strong> ${controle.riemen}</p>

        <p><strong>OBD:</strong> ${controle.obd}</p>

        <p><strong>Alternator:</strong> ${controle.alternator}</p>

        <p><strong>Batterij:</strong> ${controle.batterij}</p>

        <p><strong>Zonnepanelen:</strong> ${controle.zonnepanelen}</p>

        <p><strong>Batterijtype:</strong> ${controle.batterijtype}</p>

        <p><strong>Koelkast:</strong> ${controle.koelkast}</p>

        <p><strong>Verwarming:</strong> ${controle.verwarming}</p>

        <p><strong>Gaslektest:</strong> ${controle.gas}</p>

        <p><strong>Ophanging:</strong> ${controle.ophanging}</p>

        <p><strong>Remmen:</strong> ${controle.remmen}</p>

        <p><strong>Testrit:</strong> ${controle.testrit}</p>

        <p><strong>Onderhoud:</strong> ${controle.onderhoud}</p>

        <p><strong>Status:</strong> ${controle.status}</p>

        <p><strong>Notities:</strong> ${controle.notities}</p>

        <button class="delete-btn">
            Verwijderen
        </button>

    `;

    // Delete knop zoeken
    const deleteBtn = kaart.querySelector(".delete-btn");

    // Delete event
    deleteBtn.addEventListener("click", function() {

        const id = Number(kaart.dataset.id);

        let controles = JSON.parse(localStorage.getItem("controles")) || [];

        controles = controles.filter(controle => controle.id !== id);

        localStorage.setItem("controles", JSON.stringify(controles));

        kaart.remove();

    });

    // Kaart toevoegen aan pagina
    resultaten.appendChild(kaart);

}
function opslaan() {

    console.log("OPSLAAN WERKT");
    // Algemene info
    const model = document.getElementById("model").value;
    const nummerplaat = document.getElementById("nummerplaat").value;
    const km = document.getElementById("km").value;

    // Controlepunten
    const buitenkant = document.getElementById("buitenkant").value;
    const ramen = document.getElementById("ramen").value;
    const banden = document.getElementById("banden").value;
    const binnenkant = document.getElementById("binnenkant").value;
    const water = document.getElementById("water").value;
    const toestellen = document.getElementById("toestellen").value;
    const olie = document.getElementById("olie").value;
    const koelvloeistof = document.getElementById("koelvloeistof").value;
    const riemen = document.getElementById("riemen").value;
    const obd = document.getElementById("obd").value;
    const alternator = document.getElementById("alternator").value;
    const batterij = document.getElementById("batterij").value;
    const zonnepanelen = document.getElementById("zonnepanelen").value;
    const batterijtype = document.getElementById("batterijtype").value;
    const koelkast = document.getElementById("koelkast").value;
    const verwarming = document.getElementById("verwarming").value;
    const gas = document.getElementById("gas").value;
    const ophanging = document.getElementById("ophanging").value;
    const remmen = document.getElementById("remmen").value;
    const testrit = document.getElementById("testrit").value;
    const onderhoud = document.getElementById("onderhoud").value;

const fotoInput = document.getElementById("foto");

const file = fotoInput.files[0];
    const status = document.getElementById("status").value;
    
    let statusKleur = "";

if (status === "Verkoopklaar") {
    statusKleur = "groen";
}
else if (status === "Kleine herstelling nodig") {
    statusKleur = "oranje";
}
else {
    statusKleur = "rood";
}

    const notities = document.getElementById("notities").value;


    // Data object maken
if (file) {

    const reader = new FileReader();

    reader.onload = function(e) {

        const controle = {

            id: Date.now(),

            model,
            nummerplaat,
            km,
            buitenkant,
            ramen,
            banden,
            binnenkant,
            water,
            toestellen,
            olie,
            koelvloeistof,
            riemen,
            obd,
            alternator,
            batterij,
            zonnepanelen,
            batterijtype,
            koelkast,
            verwarming,
            gas,
            ophanging,
            remmen,
            testrit,
            onderhoud,

            foto: e.target.result,

            status,
            notities

        };

        let controles = JSON.parse(localStorage.getItem("controles")) || [];

        controles.push(controle);

        localStorage.setItem("controles", JSON.stringify(controles));

        maakKaart(controle);

    };

    reader.readAsDataURL(file);

}

}

toonGegevens();


function toonGegevens() {

   // Gegevens ophalen uit localStorage
    const controles = JSON.parse(localStorage.getItem("controles")) || [];

    // Resultaten container ophalen
    const resultaten = document.getElementById("resultaten");

    // Alles leegmaken
    resultaten.innerHTML = "";

    // Voor elke controle een kaart maken
    controles.forEach(controle => {

        maakKaart(controle);

    });

}

toonGegevens();

