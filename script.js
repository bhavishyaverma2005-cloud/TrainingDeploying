const apiKey = "22b2057516859b7b8f724dd84b4cc1a7";

async function getWeather() {

    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    try {

        const currentUrl =
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const currentResponse = await fetch(currentUrl);
        const currentData = await currentResponse.json();

        if (currentData.cod !== 200) {
            alert("City not found.");
            return;
        }

        document.getElementById("weatherCard").style.display = "block";

        document.getElementById("cityName").innerHTML =
            currentData.name + ", " + currentData.sys.country;

        document.getElementById("temp").innerHTML =
            currentData.main.temp + " °C";

        document.getElementById("condition").innerHTML =
            currentData.weather[0].description;

        document.getElementById("humidity").innerHTML =
            "Humidity: " +
            currentData.main.humidity +
            "%";

        document.getElementById("wind").innerHTML =
            "Wind Speed: " +
            currentData.wind.speed +
            " m/s";

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${currentData.weather[0].icon}@2x.png`;

        const forecastUrl =
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

        const forecastResponse =
            await fetch(forecastUrl);

        const forecastData =
            await forecastResponse.json();

        document.getElementById("forecastTitle").style.display =
            "block";

        let forecastHTML = "";

        for (let i = 0; i < forecastData.list.length; i += 8) {

            const item = forecastData.list[i];

            const date =
                new Date(item.dt_txt);

            const day =
                date.toLocaleDateString(
                    "en-US",
                    { weekday: "short" }
                );

            forecastHTML += `
                <div class="day-card">
                    <h3>${day}</h3>
                    <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png">
                    <p>${item.main.temp} °C</p>
                    <p>${item.weather[0].main}</p>
                </div>
            `;
        }

        document.getElementById("forecast").innerHTML =
            forecastHTML;

    }
    catch (error) {
        alert("Something went wrong.");
        console.log(error);
    }
}