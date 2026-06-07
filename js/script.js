function updateClock(){
    let now = new Date();

    document.getElementById("clock").innerText =
    now.toLocaleString();
}

setInterval(updateClock,1000);
updateClock();


