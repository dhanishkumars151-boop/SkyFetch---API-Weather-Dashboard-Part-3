const API_KEY = "YOUR_API_KEY_HERE";

function WeatherApp(){

this.cityInput = document.getElementById("city-input");
this.searchBtn = document.getElementById("search-btn");
this.weatherContainer = document.getElementById("weather-container");
this.forecastContainer = document.getElementById("forecast-container");

}

WeatherApp.prototype.init = function(){

this.searchBtn.addEventListener(
"click",
this.handleSearch.bind(this)
);

this.showWelcome();

};

WeatherApp.prototype.showWelcome = function(){

this.weatherContainer.innerHTML = "<p>Search for a city to see weather information</p>";

};

WeatherApp.prototype.handleSearch = function(){

const city = this.cityInput.value.trim();

if(city === "") return;

this.getWeather(city);

};

WeatherApp.prototype.showLoading = function(){

this.weatherContainer.innerHTML = "<p>Loading weather data...</p>";
this.forecastContainer.innerHTML = "";

};

WeatherApp.prototype.showError = function(msg){

this.weatherContainer.innerHTML = `<p>${msg}</p>`;

};

WeatherApp.prototype.getWeather = async function(city){

this.showLoading();

try{

const weatherURL =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

const forecastURL =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;

const [weatherRes, forecastRes] = await Promise.all([
fetch(weatherURL),
fetch(forecastURL)
]);

if(!weatherRes.ok || !forecastRes.ok){
throw new Error("City not found");
}

const weatherData = await weatherRes.json();
const forecastData = await forecastRes.json();

this.displayWeather(weatherData);

const processed = this.processForecastData(forecastData.list);

this.displayForecast(processed);

}catch(error){

this.showError(error.message);

}

};

WeatherApp.prototype.displayWeather = function(data){

const html = `
<div class="weather-card">
<h2>${data.name}</h2>
<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
<p><b>${data.main.temp}°C</b></p>
<p>${data.weather[0].description}</p>
</div>
`;

this.weatherContainer.innerHTML = html;

};

WeatherApp.prototype.processForecastData = function(list){

const daily = list.filter(item =>
item.dt_txt.includes("12:00:00")
);

return daily.slice(0,5);

};

WeatherApp.prototype.displayForecast = function(data){

this.forecastContainer.innerHTML = "";

data.forEach(day =>{

const date = new Date(day.dt_txt);

const dayName = date.toLocaleDateString(
"en-US",
{weekday:"short"}
);

const card = `
<div class="forecast-card">
<h4>${dayName}</h4>
<img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
<p>${day.main.temp}°C</p>
<p>${day.weather[0].description}</p>
</div>
`;

this.forecastContainer.innerHTML += card;

});

};

const app = new WeatherApp();
app.init();