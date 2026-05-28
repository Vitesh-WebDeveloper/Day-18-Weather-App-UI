const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

function clearUI() {
  cityName.textContent = "";
  temperature.textContent = "";
  condition.textContent = "";
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  clearUI();
  error.textContent = "";
  loading.textContent = "Loading...";
  setTimeout(() => {
    loading.textContent = "";
    if (city === "") {
      error.textContent = "City is required";
      return;
    }
    cityName.textContent = city;
    temperature.textContent = "30°C";
    condition.textContent = "Sunny";
  }, 1000);
});
