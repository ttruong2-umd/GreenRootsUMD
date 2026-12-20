
const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
// const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');


const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());

app.use(express.static(__dirname + '/public'));
// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

// app.get('/index.html', (req,res) =>  {
//   res.json(output);
// })


app.get('/hello', (req,res) =>  {
  const output = {
    phrase: "hello world"
  };
  console.log('Attempt get call to hello endpoint'); //server console log
  res.json(output);
})

app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});


app.get('/admin', (req, res) => {
  res.sendFile('public/admin.html', { root: __dirname });
});

app.get('/contact', (req, res) => {
  res.sendFile('public/contact.html', {root: __dirname});
});
const latitude = 38.98582939;
const longitude = -76.937329584;


app.get('/temperature', async (req, res) => {
  
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return res.status(response.status).json({
        message: 'Could not retrieve temperature data',
      });
    }

    const result = await response.json();
    res.json(result.hourly);
    
  } catch (error) {
    console.error('Error retrieving temperature data:', error);
    res.status(502).json({
      message: 'Could not retrieve temperature data',
    });
  }
});





app.get('/precipitation', async (req, res) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=precipitation`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return res.status(response.status).json({
        message: 'Could not retrieve temperature data',
      });
    }
    const result = await response.json();
    res.json(result.hourly);
  } catch (error) {
    console.error('Error retrieving temperature data:', error);
    res.status(502).json({
      message: 'Could not retrieve temperature data',
    });
  }
});

app.get('/humidity', async (req, res) => {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=relative_humidity_2m`;
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return res.status(response.status).json({
        message: 'Could not retrieve temperature data',
      });
    }
    const result = await response.json();
    res.json(result.hourly);
  } catch (error) {
    console.error('Error retrieving temperature data:', error);
    res.status(502).json({
      message: 'Could not retrieve temperature data',
    });
  }
});

app.post('/contact', (req,res) => {
  console.log("attempting contact");
  const output = {
    id: Math.random().toString(36).substring(2,9),
    timeSubmitted: Date.now(),
    status: 'SUCCESS',
  };
  res.json(output);
});


app.get('/plants', async  (req, res) => {
  console.log('Attempting to get all plants');

  const { data, error } = await supabase.from('plants').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to retrieve your data',
    });
  } else {
    console.log(`Recieved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});



app.post('/plants', async (req, res) => {
  console.log('Attempting to add plants');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const plantSpecies = req.body.plant_species;
  const plantOrder = req.body.plant_order;
  const plantLocation = req.body.plant_location;
  


  const { data, error } = await supabase
    .from('plants')
    .insert([
      {
        plant_species: plantSpecies,
        plant_order: plantOrder,
        plant_location: plantLocation,
      },
    ])
    .select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attempting to save your data',
    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});



//must be after all other function definitions
//Issue 404.html is not loading
app.use((req, res) => {
  res.status(404).sendFile('public/404.html', { root: __dirname });  

});


app.listen(port, () => {
  const time = Date.UTC.toString;
  console.log(`App is available on port: ${port}`);
});




