const apiKey = "e61f640a0984489a65f156e2a3c5de47";

function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

async function getWeatherData(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("City not found");
  return res.json();
}

function setAnimation(condition) {
  const anim = document.getElementById("animation");
  anim.className = "";

  if (condition.includes("rain")) anim.classList.add("rain");
  else if (condition.includes("cloud")) anim.classList.add("cloud");
  else anim.classList.add("sun");
}

async function searchWeather() {
  const city = cityInput.value;
  if (!city) return alert("Enter city");

  const weatherURL =
    `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${apiKey}&units=metric`;

  const data = await getWeatherData(weatherURL);
  updateUI(data);
  getForecast(data.coord.lat, data.coord.lon);
}

function updateUI(data) {
  city.innerText = data.name;
  temp.innerText = data.main.temp + " °C";

  const conditionText = data.weather[0].main.toLowerCase();
  condition.innerText = conditionText;

  setBackground(conditionText);   // 👈 IMPORTANT
  setAnimation(conditionText);    // your existing sun/rain/cloud icon
}


function getLocationWeather() {
  navigator.geolocation.getCurrentPosition(async pos => {
    const { latitude, longitude } = pos.coords;

    const weatherURL =
      `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

    const data = await getWeatherData(weatherURL);
    updateUI(data);
    getForecast(latitude, longitude);
  });
}

async function getForecast(lat, lon) {
  const url =
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  const data = await getWeatherData(url);
  forecast.innerHTML = "";

  for (let i = 0; i < data.list.length; i += 8) {
    const day = document.createElement("div");
    day.className = "day";
    day.innerHTML = `
      <p>${new Date(data.list[i].dt_txt).toDateString().slice(0,3)}</p>
      <p>${Math.round(data.list[i].main.temp)}°C</p>
    `;
    forecast.appendChild(day);
  }
}
function setBackground(condition) {
  document.body.classList.remove("sunny", "rainy", "cloudy");

  if (condition.includes("rain")) {
    document.body.classList.add("rainy");
  } 
  else if (condition.includes("cloud")) {
    document.body.classList.add("cloudy");
  } 
  else {
    document.body.classList.add("sunny");
  }
}
