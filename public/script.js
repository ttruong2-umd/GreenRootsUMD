

// import Chart from 'chart.js/auto'
// const openMeteo = require("openMeteo");

// const { response } = require("express");



function startup() {
    if (document.getElementById('home') != null) {
        var map = L.map('map').setView([51.505, -0.09], 13);
                var latit = 38.98582939;
        var longit = -76.937329584;
        map.setView([latit, longit], 13);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);
    }    
}

function genChart(xData,yData) {
  const ctx = document.getElementById('chart1');
  if(Chart.getChart("chart1")) {
    Chart.getChart("chart1")?.destroy()
  } 
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: xData,
        datasets: [{
            label: 'Precipitation (mm)',
            data: yData,
            borderWidth: 1
      }],
      },
        options: {
        scales: {
            y: {
            beginAtZero: true
            }
        }
        }
    });
}

async function getPlants(){
    return fetch('/plants', {
        method: "GET"
    }).then((res) => res.json())
    .then((data) => {
        return data
    });
}

async function getTemperature(){
    return fetch("/temperature", {
        method: "GET",
    }).then((res) => res.json())
    .then((data) => {
        const responseOutput = document.getElementById('tempOutput');
        // responseOutput.innerHTML = JSON.stringify(data);
        return data;
    });

}
 
async function getPrecipitation(){
    return fetch("/precipitation", {
        method: "GET",
    }).then((res) => res.json())
    .then((data) => {
        const responseOutput = document.getElementById('tempOutput');
        // responseOutput.innerHTML = JSON.stringify(data);
        return data;
    });
}
async function getHumidity(){
    return fetch("/humidity", {
        method: "GET",
    }).then((res) => res.json())
    .then((data) => {
        const responseOutput = document.getElementById('tempOutput');
        // responseOutput.innerHTML = JSON.stringify(data);
        return data;
    });
}

// const form = document.getElementById('addPlant');
// form.addEventListener('submit', async (event) => {
//     event.preventDefault();
//     console.log("Adding Plant...")

//     const formData = new FormData(form);
//     const plant = Object.fromEntries(formData.entries());
//     try {
//         const response = await fetch('/plants', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(plant),
//         });

//         const result = await response.json();

//         if (!response.ok) {
//         throw new Error(result.message || 'Could not save the plant');
//         }

//         console.log('Saved plant:', result);
//         form.reset();
//     } catch (error) {
//         console.error(error);
//         // Show an error message in the page if desired.
//     }
// });

async function addPlant(event){
    event.preventDefault();

    const form = document.getElementById('addPlant');
    const plant = Object.fromEntries(new FormData(form).entries());

    console.log("Adding Plant...");
    try {
        const response = await fetch('/plants', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(plant),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        console.log('Saved plant:', result);
        form.reset();

        const data = await getPlants();
        populateDBTable('plantTable', data);
    } catch (error) {
        console.error(error);
    }
}


async function displayTemperature() {
    const tData = await getTemperature();
        const xList = tData.time;
        const yList = tData.temperature_2m;
        console.log(`x: ${xList.length}`);
        console.log(`y: ${yList.length}`);
        genChart(xList,yList);
}
async function displayPrecipitation() {
    const tData = await getPrecipitation();
        const xList = tData.time;
        const yList = tData.precipitation;
        console.log(`x: ${xList.length}`);
        console.log(`y: ${yList.length}`);
        genChart(xList,yList);
}
async function displayHumidity() {
    const tData = await getHumidity();
        const xList = tData.time;
        const yList = tData.relative_humidity_2m;
        console.log(`x: ${xList.length}`);
        console.log(`y: ${yList.length}`);
        genChart(xList,yList);
}

function populateDBTable(id, data) {
    const table = document.getElementById(id);
    const keys = Object.keys(data[0]);

    table.innerHTML =
    "<tr>" + keys.map(key => `<th>${key}</th>`).join("") + "</tr>" +
    data.map(row =>
        "<tr>" + keys.map(key => `<td>${row[key]}</td>`).join("") + "</tr>"
      ).join("");
}



// TO DO: Display openMeteo data with chartjs and finish node lecture
async function init(){
    console.log("Initializing");
    console.log(getPlants())
    startup();

    const plantForm = document.getElementById('addPlant');
    if (plantForm != null) {
        plantForm.addEventListener('submit', addPlant);
    }

    if (document.getElementById('plantTable') != null) {
        const data = await getPlants();
        populateDBTable('plantTable', data);
    }
    if (document.getElementById('chart1') != null){
        await displayTemperature()
    }
}





window.onload = init;