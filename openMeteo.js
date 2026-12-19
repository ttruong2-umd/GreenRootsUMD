const longitude = -76.9369;
const latitude = 38.9807;

async function getPrecipitationProb(longitude, latitude)
{
    const url =`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=precipitation_probability,precipitation,rain&timezone=auto`;
    const response = await fetch(url);
    var result = await response.json();
    var data = {
        "units": {
            "precipitation": result.hourly_units.precipitation,
            // "p_probability":  result.hourly_units.prescipitation_probability,
            "time": result.hourly_units.precipitation,
            "rain": result.hourly_units.rain
        },
            
        "hourly": result.hourly.time,
        "precipitation": result.precipitation_probability
    };
    return data;   
}


async function getHumidity(longitude,latitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=relative_humidity_2m`; 
  const response = await fetch(url);
  const result = await response.json();
  return result;
}

function populateCara(result){
    const wrapper = document.querySelector('.swiper-wrapper');
  
  for (const imageUrl of result.message) {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';

    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = 'Random dog';
    image.loading = 'lazy';
    slide.appendChild(image);
    wrapper.appendChild(slide);
  }

  new Swiper('.swiper', {
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
}
function titleCase(s) {
    return s.toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
}

async function genDogBtn(results){
  //   // code i spent way too long on
  // var breedList = []
  // for (const element of results.message){
  //   var breed = element.substring(30);
  //   breed = breed.substring(0,breed.indexOf('/'));
  //   breedList.push(breed);
  //   const button = document.createElement("button");
  //   // button.textContent = titleCase(breed.replace("-", " "));
  //   // if( breed.includes(" ")){
  //   //   var t1 = breed.substring(0,breed.indexOf(" "));
  //   //   t1.trim();
  //   //   var t2 = breed.substring(breed.indexOf(" "))
  //   //   t2.trim();
  //   //   breed = t1 +" "+ t2;
  //   // }
  //   // button.className = "button-4";
  //   // button.addEventListener("click", dogDetail(breed));
  //   // dDetails = document.getElementById("dDetails");
  //   dDetails.appendChild(button);
  // }
  // return breedList;

  const response = await fetch("https://dogapi.dog/api/v2/breeds?page[number]=1");
  const result = await response.json();
  const data = result.data;
  console.log(data[0].attributes);
  
  for (var i = 0; i<10; i++){
    const button = document.createElement("button");
    button.textContent = data[i].attributes.name;
    button.id = data[i].attributes.name;
    console.log(data[i].attributes);
    button.className = "button-4";
    
    button.value = 
    `
    ${data[i].attributes.name}
    
    Description
    ${data[i].attributes.description}
    Max Life: ${data[i].attributes.life.max}
    Min Life: ${data[i].attributes.life.min}
    `
    ;
    button.addEventListener("click", (event) => {
      dogDetail(event.currentTarget);
    });
    dDetails = document.getElementById("dDetails");
    dDetails.appendChild(button);
  }
}

async function dogDetail(btn){
  // console.log(btn.value);
  document.getElementById('dogText').innerText = btn.value;
}

async function stockSubmit() {
  var tick = document.getElementById("tickerInput").value;
  tick = tick.toUpperCase();
  var range = document.getElementById("timeRange").value;
  var data = await getStocks(tick,range);
  // console.log("stock submit: ", data);
  var cList = [];
  var dateList = [];
  data.forEach(datum => {
    cList.push(datum.c);
    dateList.push(new Date(datum.t).toLocaleDateString())
  });


  genChart(tick, range, cList, dateList);
}

async function stockSubmit(ticker) {
  var tick = ticker;
  tick = tick.toUpperCase();
  var range = 30;
  var data = await getStocks(tick,range);
  // console.log("stock submit: ", data);
  var cList = [];
  var dateList = [];
  data.forEach(datum => {
    cList.push(datum.c);
    dateList.push(new Date(datum.t).toLocaleDateString())
  });
  
  genChart(tick, range, cList, dateList);
}


function genChart(tick, days, data, labelData) {
  const ctx = document.getElementById('tickChart');
  if(Chart.getChart("tickChart")) {
    Chart.getChart("tickChart")?.destroy()
  } 
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: labelData,
        datasets: [{
            label: 'Close Price',
            data: data,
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


function subDays(date, days) {
    const newDate = new Date(date);
    newDate.setDate(date.getDate() - days);
    return newDate;
}


//ticker must be all cap
async function getStocks(ticker, days) {
  const apiKey = "JIN62FOJpiFnU7_KbuGfiDREemw0SkfN";
  console.log(ticker);

  const todayDate = new Date();
  const startDate = subDays(todayDate, days);
  const sD = startDate.toISOString().substring(0,10);
  const tD = todayDate.toISOString().substring(0,10);
  console.log(sD, " ", tD);
  const url = `https://api.massive.com/v2/aggs/ticker/${ticker}/range/1/day/${sD}/${tD}?adjusted=true&sort=asc&limit=120&apiKey=${apiKey}`
  // const url = "https://api.massive.com/v2/aggs/ticker/MSFT/range/1/day/2026-11-05/2026-12-05?adjusted=true&sort=asc&limit=120&apiKey=JIN62FOJpiFnU7_KbuGfiDREemw0SkfN"; //known good request
  // console.log(url);
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log('Response:', data);

    return data.results;
  } catch (e) {
    console.error('An error happened:', e);
  }
}

// 
async function getTopGainers() {
  const url = 'https://apewisdom.io/api/v1.0/filter/all-stocks/page/1'
    try {
    const response = await fetch(url);
    const data = await response.json();
    console.log('Response:', data);
    var top10 = [];
    for (let i = 0; i < 10; i++) {
      top10.push(data.results[i]);
    }
    return top10;
  } catch (e) {
    console.error('An error happened:', e);
  }
}


async function init() {
  if (document.getElementById('dogsPage') != null) {
    const dogData = await getDogs()
    populateCara(dogData);
    genDogBtn(dogData);


  } else if(document.getElementById('stocksPage') != null) {
    var data = await getTopGainers();
    var table = document.getElementById("gainersTable");
    for (var i=0; i < 10; i++){
      var tr = document.createElement('tr');

      var td1 = document.createElement('td');
      var td2 = document.createElement('td');
      var td3 = document.createElement('td');

      var text1 = document.createTextNode(data[i].ticker);
      var text2 = document.createTextNode(data[i].mentions);
      
      if (data[i].upvotes > 1){
        var text3 = document.createTextNode("🐂") //not ai. "windows + ." just too lazy to put image ref
      } else {
        var text3 = document.createTextNode("🐻")
      }
      
      td1.appendChild(text1);
      td2.appendChild(text2);
      td3.appendChild(text3);
      tr.appendChild(td1);
      tr.appendChild(td2);
      tr.appendChild(td3);

      table.appendChild(tr);

    } 
    
  } else if(document.getElementById('homePage') != null) {
    const quote = getQuote();
    console.log(getQuote())
    document.getElementById("quote").textContent= quote;  
  }
}

window.addEventListener('load', init);