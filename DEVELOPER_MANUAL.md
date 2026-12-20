# Green Roots Remote Sensing App Developer Manual

## 1. Project Overview
At the moment, the application only connects to Supabase for plant records and uses the Open-Meteo API for weather data. But, the main feature will be live data from TDS, water temperature, and pH sensors. 

So the next feature in development after cleaning up the codebase would be to add database(s) for data from the sensors. 

## 2. Prerequisites

Install the following before running the application:

- **Node.js**
- **npm** (included with Node.js)

Retrieve from webmaster

- Access to a Supabase project

## 3. Install the Application

Clone the repository and enter the project directory:

```bash
git clone <repository-url>
cd inst377-final-project-ttruong2-umd
```

The dependencies include Express, Body Parser, Supabase, dotenv, Nodemon.

### Configure environment variables

```dotenv
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-api-key
```

In Supabase, create a `plants` table that supports the fields returned and inserted by the application:

- `plant_species`
- `plant_order`
- `plant_location`

The exact additional Supabase-generated fields may vary depending on the table schema.

## 4. Test the Application Locally

Start the development server with Nodemon:

```bash
npm start
```

The server listens on port `3000`. Open:

- Website: `http://localhost:3000`
- Admin page: `http://localhost:3000/admin`
- Contact page: `http://localhost:3000/contact`

Nodemon restarts the server automatically when JavaScript files change.
To stop the server, press `Ctrl+C` in the terminal.

## 5. Deploy the Application

The repository includes `vercel.json`, configured to run `index.js` as a Vercel Node.js function and route requests to it.

### Deploy with Vercel

This project is already hosted on Vercel at https://green-roots-umd.vercel.app/

### To Redeploy the Website with Vercel

1. Import the Git repository into Vercel.
2. Set `SUPABASE_URL` and `SUPABASE_KEY` in the Vercel project environment variables.
3. Apply the variables to the environments that will use them (for example, Production and Preview).
4. Deploy the project.
5. Verify the deployment's `/hello` route and `/plants` route.

The deployed application must use the Vercel project's environment variables rather than a local `.env` file.

Basic testing can be done by entering the URLs in the browser as well as API testers (Insomnia) for the GET endpoints.

* http://localhost:3000/
* http://localhost:3000/admin
* http://localhost:3000/temperature
* http://localhost:3000/precipitation
* http://localhost:3000/humidity
* http://localhost:3000/plants (POST as well)

[Open Meteo API Docs](https://open-meteo.com/en/docs?hourly=relative_humidity_2m)

## 7. Server API

All API requests and responses use JSON unless a route serves HTML or a static file.

### `GET /`

Serves `public/index.html`.

- Success: `200 OK`
- Response: HTML

### `GET /admin`

Serves `public/admin.html`.

- Success: `200 OK`
- Response: HTML

### `GET /contact`

Serves `public/contact.html`.

- Success: `200 OK`
- Response: HTML

### `GET /temperature`

Returns hourly 2-meter temperature data from Open-Meteo for the application's fixed UMD-area coordinates.

Example response:

```json
{
  "time": ["..."],
  "temperature_2m": [1]
}
```


### `GET /precipitation`

Returns hourly precipitation data from Open-Meteo for the application's fixed UMD-area coordinates.
### `GET /humidity`

Returns hourly 2-meter relative humidity data from Open-Meteo for the application's fixed UMD-area coordinates.
### `GET /plants`

Retrieves all records from the Supabase `plants` table.

### `POST /plants`

Adds a plant record to the Supabase `plants` table.

Request body:

```json
{
  "plant_species": "Example Species",
  "plant_order": "Example Order",
  "plant_location": "Greenhouse Bed 1-1"
}
```


## 8. Known Bugs and Limitations

### Current known issues

- No or limited validation on inputs
- Exception handling needed
- **Weather endpoints use fixed coordinates.** They do not accept latitude or longitude query parameters.
- **No authentication is implemented** for the plant POST endpoint.
- Inconsistent code and css styling (Place to look for standards maybe: https://designsystem.digital.gov/website-standards/)
- Page is not designed for mobile

## 9. Development Roadmap

1. Clean Code and implement styling standards
2. Add validation for `/plants`
3. Correct precipitation and humidity error messages
4. Define branching strategies and ownership
5. Add Remote Sensor Data Application Features (Displaying and storing live data)
6. Build out plant database and verify species with existing botanical APIs 


