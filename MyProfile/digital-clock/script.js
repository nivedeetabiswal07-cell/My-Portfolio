function updateClock() {
  const now = new Date();

  const timeOptions = {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  };

  const dateOptions = {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  };

  document.getElementById("time").innerText =
    new Intl.DateTimeFormat("en-IN", timeOptions).format(now);

  document.getElementById("date").innerText =
    new Intl.DateTimeFormat("en-IN", dateOptions).format(now);
}

setInterval(updateClock, 1000);
updateClock();

// WEATHER FETCH (India approx)
fetch("https://api.open-meteo.com/v1/forecast?latitude=20.5937&longitude=78.9629&current_weather=true")
  .then(res => res.json())
  .then(data => {
    const temp = data?.current_weather?.temperature;
    const wind = data?.current_weather?.windspeed;

    // Debug logs
    console.log("Weather data:", data);
    console.log("Temp:", temp, "Wind:", wind);

    // Use backticks for interpolation (not single/double quotes)
    document.getElementById("weather").innerHTML =
      `🌡 ${temp}°C <br> 💨 Wind ${wind} km/h`;
  })
  .catch(err => {
    console.error("Weather fetch error:", err);
    document.getElementById("weather").innerText = "Weather unavailable";
  });