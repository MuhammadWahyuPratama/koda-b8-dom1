const form = document.getElementById("form");
const inputCelcius = document.getElementById("celcius");
const hasilText = document.querySelector(".hasil-text");
const history = document.getElementById("history");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let c = Number(inputCelcius.value);

  if (inputCelcius.value === "") {
    alert("Masukkan suhu terlebih dahulu!");
    return;
  }

  let f = (c * 9) / 5 + 32;

  hasilText.textContent = `Hasil Fahrenheit : ${f} °F`;

  history.innerHTML += `
    <tr>
      <td>${c} °C</td>
      <td>${f} °F</td>
    </tr>
  `;

  inputCelcius.value = "";
});