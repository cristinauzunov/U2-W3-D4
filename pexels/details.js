const API_KEY = "L3ihz2UTjnrKXtpHm3X5IW7ouRDfY60CqyGELoF56xso1XHzc8hhgIpN";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

function loadDetail() {
  fetch(`https://api.pexels.com/v1/photos/${id}`, {
    headers: { Authorization: API_KEY }
  })
    .then(res => res.json())
    .then(photo => {
      document.getElementById("detail").innerHTML = `
        <div class="card">
          <img src="${photo.src.large}" class="card-img-top" />

          <div class="card-body">
            <h3>${photo.photographer}</h3>

            <a href="${photo.photographer_url}" target="_blank">
              Visita la pagina dell'artista
            </a>

            <div class="mt-3">
              <button onclick="history.back()" class="btn btn-secondary">
                ← Back
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .catch(err => console.error("Errore nel dettaglio:", err));
}

loadDetail();
