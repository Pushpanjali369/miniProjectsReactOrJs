// df1d95157a599c2ef8b621a3008221a0
// 86785728d49fe762a16c37dda5884435
// 4d2e6cb4687e4fe70f8d51d10e66ebdf

const apikey =
"86785728d49fe762a16c37dda5884435"

const weatherData = document.querySelector(".weather-data")
const cityName = document.querySelector("#city_name")

const form = document.querySelector("form")
const img = document.querySelector(".icon")

form.addEventListener("submit",(e) =>{
    e.preventDefault()
    // console.log(cityName.value);
    const cityValue = cityName.value

    getWeatheData(cityValue)
})

async function getWeatheData(cityValue){
    try{
        const apiRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apikey}&units=metric`)
        if(!apiRes.ok){
            throw new Error("Not Available")
        }
        const data = await apiRes.json()
        // console.log(data);
        const temperature =data.main.temp
        const description = data.weather[0].description
        const icon = data.weather[0].icon

        const details = [
            `Feels Like: ${data.main.feels_like}`,
            `Humidity: ${data.main.humidity}%`,
            `Wind speed: ${data.wind.speed}m/s`
        ];

        weatherData.querySelector(".temp").textContent = `${temperature}°C`
        weatherData.querySelector(".desc").textContent = `${description}`

        img.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}.png" alt="">`

        weatherData.querySelector(".details").innerHTML = details.map((detail)=>{
           return `<div>${detail}</div>`
        }).join("")

}catch(err){
         weatherData.querySelector(".temp").textContent = ""
         img.innerHTML = ""
         weatherData.querySelector(".desc").textContent = "An Error Occured!"
    }
   
}