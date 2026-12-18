
const flights = [
    {
        number: "SP102",
        airline: "Air SFTH",
        destination: "??",
        time: "10:30",
        terminal: "T1",
        status: "Pünktlich",
        class: "on-time"
    },
    {
        number: "Byird",
        airline: "Air Arrabiatta ",
        destination: "??",
        time: "11:15 g",
        terminal: "T2",
        status: "Boarding",
        class: "boarding"
    },
  
];

const flightList = document.getElementById("flight-list");

function displayFlights() {

    flightList.innerHTML = "";

    flights.forEach(flight => {

        const row = document.createElement("div");

        row.className = "flight-row";

        const values = [
            flight.number,
            flight.airline,
            flight.destination,
            flight.time,
            flight.terminal
        ];

        values.forEach(value => {
            const cell = document.createElement("span");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const status = document.createElement("span");

        status.className = `status ${flight.class}`;
        status.textContent = flight.status;

        row.appendChild(status);

        flightList.appendChild(row);
    });
}

displayFlights();
