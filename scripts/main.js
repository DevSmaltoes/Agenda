let body = document.getElementById('bodi');
let titulo = document.getElementsByClassName('main-text')[0];

setInterval(() => {
    const horario = Hour();
    titulo.textContent = horario;
}, 1000);

function Hour() {
    let data = new Date;
    let hora = data.getHours();
    let min = data.getMinutes();
    let seconds = data.getSeconds();
    if (seconds < 10) {
        seconds = `0${seconds}`;
    }

    if (hora < 10) {
        hora = `0${seconds}`;
    }

    if (min < 10) {
        min = `0${min}`;
    }
    return `${hora}:${min}:${seconds}`;
}
