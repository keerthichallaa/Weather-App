async function getWeather(){

    let city = document.getElementById("city").value;

    let apiKey = "22b77a7415c0ffd497937bf90c6fdf4e";

    if(city === ""){
        alert("Enter city name");
        return;
    }

    let url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    let response = await fetch(url);

    let data = await response.json();

    if(data.cod != 200){
        alert("City not found");
        return;
    }

    document.getElementById("cityName").innerHTML =
    data.name;

    document.getElementById("temp").innerHTML =
    Math.round(data.main.temp) + "°";

    document.getElementById("weather").innerHTML =
    data.weather[0].description;

    document.getElementById("minmax").innerHTML =
    `${Math.round(data.main.temp_min)}° / ${Math.round(data.main.temp_max)}°`;

    document.getElementById("wind").innerHTML =
    data.wind.speed + " m/s";

    let weather = data.weather[0].main;

    if(weather == "Clear"){

        document.body.style.background =
        `linear-gradient(rgba(0,0,0,0.25),rgba(0,0,0,0.25)),
        url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop')`;

    }

    else if(weather == "Clouds"){

        document.body.style.background =
        `linear-gradient(rgba(0,0,0,0.25),rgba(0,0,0,0.25)),
        url('https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1600&auto=format&fit=crop')`;

    }

    else if(weather == "Rain"){

        document.body.style.background =
        `linear-gradient(rgba(0,0,0,0.35),rgba(0,0,0,0.35)),
        url('https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1600&auto=format&fit=crop')`;

    }

    else{

        document.body.style.background =
        `linear-gradient(rgba(0,0,0,0.30),rgba(0,0,0,0.30)),
        url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop')`;

    }

    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";

}