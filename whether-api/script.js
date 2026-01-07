const apiKey = "816a2d961e7612e47f28e1c9775277aa";

function getWeather() {
    const city = document.getElementById("cityInput").value || "Surat";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city},&units=metric&appid=${apiKey}`)
        .then(response => {
            console.log("RAW RESPONSE:", response); 
            return response.json();
        })
        .then(data => {
            console.log("FINAL DATA:", data); 

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("location").innerText = data.sys.country;

            document.getElementById("temp").innerText =
                `${Math.round(data.main.temp)}°C | ${Math.round((data.main.temp * 9 / 5) + 32)}°F`;

            document.getElementById("weather").innerText = data.weather[0].main;
            document.getElementById("humidity").innerText = data.main.humidity;
            document.getElementById("wind").innerText = data.wind.speed;
            document.getElementById("rain").innerText = data.clouds.all;

            const iconCode = data.weather[0].icon;
            document.getElementById("weatherIcon").src =
                `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

            const now = new Date();
            document.getElementById("dateTime").innerText =
                now.toLocaleDateString("en-IN", { weekday: "long" });
        })
        .catch(error => {
            console.error("ERROR:", error);
            alert("City not found");
        });
}

getWeather();
