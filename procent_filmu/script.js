// Funkcja licząca procent obejrzanego filmu
function calculateProgress() {
  const watchedHours =
    parseInt(document.getElementById("watchedHours").value) || 0;
  const watchedMinutes =
    parseInt(document.getElementById("watchedMinutes").value) || 0;
  const watchedSeconds =
    parseInt(document.getElementById("watchedSeconds").value) || 0;
  const watchedTotal =
    watchedHours * 3600 + watchedMinutes * 60 + watchedSeconds;

  const totalHours = parseInt(document.getElementById("totalHours").value) || 0;
  const totalMinutes =
    parseInt(document.getElementById("totalMinutes").value) || 0;
  const totalSeconds =
    parseInt(document.getElementById("totalSeconds").value) || 0;
  const total = totalHours * 3600 + totalMinutes * 60 + totalSeconds;

  const resultBox = document.getElementById("result");
  const progressBar = document.getElementById("progressBar");

  if (total === 0) {
    resultBox.textContent = "Podaj całkowitą długość filmu.";
    progressBar.style.width = "0%";
    return;
  }

  if (watchedTotal > total) {
    resultBox.textContent =
      "Błąd: zmontowany nie może być dłuższy niż cały film.";
    progressBar.style.width = "100%";
    progressBar.style.background = "#e74c3c";
    return;
  }

  const percent = ((watchedTotal / total) * 100).toFixed(2);

  resultBox.textContent = `Zmontowano: ${percent}% filmu`;
  progressBar.style.width = percent + "%";
  progressBar.style.background = "linear-gradient(90deg, #3498db, #2ecc71)";
}

// Nasłuchiwanie zmian w polach input
document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", calculateProgress);
});
