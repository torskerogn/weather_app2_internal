import './style.css'

const container =document.querySelector("#svg-container")

fetch("/weather icons FINAL3.svg")
  .then(res => res.text())
  .then(svgData => {
    container.innerHTML = svgData

    const groups = container.querySelectorAll("g[id]")
    const buttons = document.querySelectorAll("[data-icon]")

    groups.forEach(g => (g.style.display = "none"))

    const defaultLayer = container.querySelector("#NEUTRAL")
    if (defaultLayer) defaultLayer.style.display = "block"

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const iconName = btn.dataset.icon

        groups.forEach(g => (g.style.display = "none"))

        const selected = container.querySelector(`#${CSS.escape(iconName)}`)
        if (selected) selected.style.display = "block"
      })
    })
  })

//WEATHER API//
const API_KEY = "16c44dea2715e097d4e7c843eedb9655"
const input = document.querySelector("#input")
const placeDiv = document.querySelector("#place")
const tempDiv = document.querySelector("#temp")
const typeDiv = document.querySelector("#type")

function getIconName(weatherCondition) {
  const mapping = {
    'Clear': 'SUN',
    'Clouds': 'DARK',
    'Rain': 'RAIN',
    'Snow': 'SNOW',
    'Thunderstorm': 'LIGHTNING',
    'Drizzle': 'RAIN',
    'Mist': 'DARK',
    'Fog': 'DARK_PLUS'
  }
  return mapping[weatherCondition] || 'NEUTRAL'
}

async function fetchWeather(cityName) {
  try {
    const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric&lang=da`
    )
    
    if (!response.ok) {
      throw new Error("City not found . . .")
    }

    const data = await response.json()

    const place = data.name
    const temp = Math.round(data.main.temp)
    const weatherCondition = data.weather[0].main
    const weatherDescription = data.weather[0].description

    placeDiv.textContent = place
    tempDiv.textContent = `${temp}°`
    typeDiv.textContent = weatherDescription

    const iconName = getIconName(weatherCondition)
    const groups = container.querySelectorAll("g[id]")
    groups.forEach(g => (g.style.display = "none"))
    const selected = container.querySelector(`#${CSS.escape(iconName)}`)
    if (selected) selected.style.display = "block"
  
  } catch (error) {
    alert(`Error: ${error.message}`)
  } 
}

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = e.target.value.trim()
    if (city) {
      fetchWeather(city)
    }
  }
})


// knapper forbliver mørke når de er klikket!!!!
const buttons = document.querySelectorAll('#button-container .button');

function setActiveIcon(iconId) {
  const icons = document.querySelectorAll('#weather-svg .icon');
  icons.forEach(icon => icon.classList.remove('icon--active'));

  const activeIcon = document.getElementById(iconId);
  if (activeIcon) {
    activeIcon.classList.add('icon--active');
  }
}

let activeButton = null;

buttons.forEach((button) => {
  button.addEventListener('click', () => {

    if (activeButton) {
      activeButton.classList.remove('is-active');
    }


    button.classList.add('is-active');
    activeButton = button;


    const iconId = button.dataset.icon; 
  });
});