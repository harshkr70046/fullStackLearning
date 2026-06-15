let h = document.getElementById("hours");
let m = document.getElementById("minutes");
let s = document.getElementById("seconds");
let d = document.getElementById("dateString");

setInterval(() => {
    let date = new Date();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();
    let dateString = date.toDateString();

    h.textContent = hours < 10 ? "0" + hours : hours;
    m.textContent = minutes < 10 ? "0" + minutes : minutes;
    s.textContent = seconds < 10 ? "0" + seconds : seconds;
    d.textContent = dateString;
}, 100);
