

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




// TO DO: Display openMeteo data with chartjs and finish node lecture
async function init(){
    console.log("Initializing");
    
    startup();
    
    if (document.getElementById('chart1') != null){
        await displayTemperature()
    }
}



window.onload = init;