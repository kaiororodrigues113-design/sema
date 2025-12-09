const img = document.getElementById('img');
const buttons = document.getElementById('buttons');

let colorIndex = 0;
let intervalId = null;

const trafficLight = (event) => {
    const id = event.target.id;

    if (!turnOn[id]) return; // ignora cliques fora dos botões

    stopAutomatic();
    turnOn[id]();
};

const nextIndex = () => colorIndex = colorIndex < 2 ? colorIndex + 1 : 0;

const changeColor = () => {
    const colors = ['red', 'yellow', 'green'];
    const color = colors[colorIndex];

    turnOn[color]();
    nextIndex();
};

const stopAutomatic = () => {
    clearInterval(intervalId);
};

const turnOn = {
    red: () => img.src = 'vermelho.png',

    yellow: () => img.src = 'amarelo.png',

    green: () => img.src = 'verde.png',

    automatic: () => {
        intervalId = setInterval(changeColor, 1000);
        document.getElementById('automatic').id = 'stop';
    },

    stop: () => {
        stopAutomatic();
        document.getElementById('stop').id = 'automatic';
    }
};

buttons.addEventListener('click', trafficLight);
