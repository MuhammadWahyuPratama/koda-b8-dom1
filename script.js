const form = document.getElementById("form");
const inputCelcius = document.getElementById("celcius");
const hasilText = document.querySelector(".hasil-text");
const history = document.getElementById("history");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

  const value = inputCelcius.value.trim();

  if (!validateInput(value)) {
    return;
  }

  const celcius = Number(value);
  const fahrenheit = convertToFahrenheit(celcius);

  renderResult(celcius, fahrenheit);
  renderHistory(celcius, fahrenheit);

  form.reset();
}

function validateInput(value) {
  if (!value) {
    alert("Masukkan suhu terlebih dahulu!");
    return false;
  }

  if (Number.isNaN(Number(value))) {
    alert("Input harus berupa angka!");
    return false;
  }

  return true;
}

function convertToFahrenheit(celcius) {
  return ((celcius * 9) / 5 + 32).toFixed(2);
}

function renderResult(celcius, fahrenheit) {
  hasilText.textContent = `${celcius} °C = ${fahrenheit} °F`;
}

function renderHistory(celcius, fahrenheit) {
  const row = document.createElement("tr");

  const celciusData = document.createElement("td");
  celciusData.textContent = `${celcius} °C`;

  const fahrenheitData = document.createElement("td");
  fahrenheitData.textContent = `${fahrenheit} °F`;

  row.append(celciusData, fahrenheitData);
  history.appendChild(row);
}