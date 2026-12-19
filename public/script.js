/*
Async (Asynchronous) operation: allow for multiple processes to happen at the same time

AJAX is like a JS function to allow for async operations (retired but good to learn idea of async)
AJAX Flow: browser -> internet -> server 
            browser <- internet <- server


CRON Job:

Blocking Code: sequential and code execution is dependent on the previous line of code being executed
process 1 (4s) -> process 2 (4s) -> process 3 (2s) 
total wait time: 10s


Non Blocking Code: async
process 1 (4s) 
process 2 (4s)
process 3 (2s) 
total wait tim e: 4s


Promises (Callback is legacy)
Computer saying 'I will do it later when I can'

//Fetch is inherently async
 */

import Chart from 'chart.js/auto'

const openMeteo = require("openMeteo");



const sbClient = '';
const sbKey = '';
const supabase = null;

//to read/destructure objects
// const {data,error} = await supabase
// .from('plant')
// .select();

// //to insert data
// const {data,error}= await supabase
// .from('plant')
// .insert([
//     {'plant_species': plantSpecies, 'plant_order': plantOrder, 'plant_'}
// ])
// .select();

var textInput ='';


// TO DO: Display openMeteo data with chartjs and finish node lecture
async function init(){
    // document.getElementById("loadText").style.visibility = "hidden";
    console.log("Initializing");

    if (document.getElementById('projectFA26') != null) {
        new Chart(
            document.getElementById('graph1'),
            {
            type: 'bar',
            data: {
                labels: data.map(row => row.year),
                datasets: [
                {
                    label: 'Acquisitions by year',
                    data: data.map(row => row.count)
                }
                ]       
            }
        }
    )
}


    function submit(){
        
    }


    function formatQuery(query){
        return query.replaceAll(" ", "+");
    }

    

    // To use an asyn function (to do smthn w promise) you need an await
    async function search(query){
        console.log("searching");
        console.log(`https://openlibrary.org/search.json?title=${query}`);
        
        const result =  fetch(`https://openlibrary.org/search.json?title=${query}`) 
        .then((result)=> result.json());
        
        const books = result.slice(0, 10);   

        const resultTable = document.getElementById('resultTable');

        books.forEach((book) => {
            const tableRow = document.createElement('tr');

            const bookTitle = document.createElement('td');
            const bookAuthor = document.createElement('td');

            tableRow.appendChild(bookTitle);
            tableRow.appendChild(bookAuthor);

            bookTitle.innerHTML = book['title'];
            bookAuthor.innerHTML = book['author'];
            resultTable.appendChild(tableRow);
        });
    }

    

}



window.onload = init;