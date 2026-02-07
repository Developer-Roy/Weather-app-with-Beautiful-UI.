// this section is for video
const videoList = [
  "./assets/111179-689949805_small.mp4",
  "./assets/203878-922675732_small.mp4",
  "./assets/cloudy_video.mp4",
  "./assets/rain_video.mp4",
  "./assets/snow_video.mp4",
];

let currentIndex = 0;
const videoPlayer = document.getElementById("myVideo");

videoPlayer.src = videoList[currentIndex];
videoPlayer.load();
videoPlayer.play();

videoPlayer.playbackRate = 2.0;

function playNextVideo() {
  currentIndex = (currentIndex + 1) % videoList.length;
  videoPlayer.src = videoList[currentIndex];
  videoPlayer.load();
  videoPlayer.play();
  videoPlayer.playbackRate = 2.0;
}

videoPlayer.onended = playNextVideo;

// for location and greeding

function updateDateAndGreeting() {
  const dateElement = document.getElementById("date");
  const greetingElement = document.getElementById("greeting");

  // Show today's date
  const today = new Date();
  const options = { weekday: "long", month: "long", day: "numeric" };
  dateElement.textContent = today.toLocaleDateString("en-US", options);

  // Greeting based on time
  const hour = today.getHours();
  let greeting = "Hello";
  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  } else {
    greeting = "Good Evening";
  }
  greetingElement.textContent = greeting;
}

updateDateAndGreeting();

const apiKey = "93c6e7a4becb49fbd08de8c2c694e325";
const apiUrl ="https://api.openweathermap.org/data/2.5/weather?q=";

const input = document.getElementById("locationInput");
const inputBtn = document.getElementById("inputBtn");
const errorBox = document.querySelector(".error-message");


async function checkWeather(city) {
  try {

    // Clear previous errors
    errorBox.style.display = "none";
    errorBox.innerHTML = "";
    
    // fetch data
    const response = await fetch(apiUrl + city + `&appid=${apiKey}&units=metric`);
    const data = await response.json();


      if (data.cod === "404") {
        showError("❌ City not found. Please try again.");
      return;
    }

    console.log(data);


    // update city name 
    document.querySelector(".location").innerHTML = data.name;
    document.querySelector(".curr-location").innerHTML = data.name;


    // update all elements with className "temp" 
    document.querySelectorAll(".temp").forEach( (e) => {
      e.innerHTML = Math.round(data.main.temp) + " °c"
    })


    // update humidity, wind, visibility 
    document.querySelector(".humidity").innerHTML = data.main.humidity + " %";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    // covert meter -> kilometer for better readability 
    const visibilityKm = (data.visibility / 1000).toFixed(1);
    document.querySelector(".visibility").innerHTML = visibilityKm + " km";

  } catch (error) {
      showError("⚠️ Network error. Please check your connection.");
    console.error("Error fetching weather:", error);
  }
}


// 👇 Function to show error messages
function showError(message) {
    errorBox.innerHTML = message;
  errorBox.style.display = "block";
  document.querySelector(".location").innerHTML = "--";
  document.querySelectorAll(".temp").forEach((el) => (el.innerHTML = "-- °c"));
  document.querySelector(".humidity").innerHTML = "-- %";
  document.querySelector(".wind").innerHTML = "-- km/h";
  document.querySelector(".visibility").innerHTML = "-- km";
}

setTimeout(() => {
      errorBox.innerHTML = message;
  errorBox.style.display = "none";
}, 2000);


// search Button click 
inputBtn.addEventListener("click", () => {
  if(input.value.trim() !== "") {
    checkWeather(input.value);
    input.value = "";
  }
})


checkWeather("london")