function contact(){
    console.log("Contact")      
    fetch('/contact', {
        method: 'POST',
    })
    .then((res) => res.json())
    .then((res) => {
        const responseOutput = document.getElementById('responseOutput');
        responseOutput.innerHTML = JSON.stringify(res);
    });
}
