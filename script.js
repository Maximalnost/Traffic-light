const trafficLight = document.querySelector('.traffic-box');
const crossbar = document.querySelector('.crossbar');
const redlight = document.querySelector('.red');
const yellowlight = document.querySelector('.yellow');
const greenlight = document.querySelector('.green');

const crossbarColors = {
    red: '#604E4C',
    yellow: '#605641',
    green: '#545947'
}

function toggleLight(element) {
  element.classList.toggle('glowing');
}

function crossbarColorSwitch (color) {
  if (redlight.classList.contains('.glowing')) {
  crossbar.style.borderBottomColor = `${crossbarColors[color]}`;
  console.log('hehe')
  } else {
    crossbar.style.borderBottomColor = `#53534C`;
  }
}

trafficLight.addEventListener('click', function (e) {
    e.preventDefault()
    if (e.target.matches('.red')) {
        toggleLight(redlight, 'red');
        crossbarColorSwitch('red');
    } else if (e.target.matches('.yellow')) {
        toggleLight(yellowlight, 'yellow');
    } else if (e.target.matches('.green')) {
        toggleLight(greenlight, 'green');
    }

  
})

