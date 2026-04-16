
const API_KEY = "L3ihz2UTjnrKXtpHm3X5IW7ouRDfY60CqyGELoF56xso1XHzc8hhgIpN";


const loadBtn = document.querySelector(".btn.btn-primary.my-2");
const loadSecondaryBtn = document.querySelector(".btn.btn-secondary.my-2");
const albumContainer = document.querySelector(".album .container .row");

const searchInput = document.createElement("input");
searchInput.className = "form-control mt-3";
searchInput.placeholder = "Search images...";
document.querySelector(".jumbotron .container").appendChild(searchInput);

const style = document.createElement("style");
style.innerHTML = `
  .card-img-top {
    height: 200px !important;
    object-fit: cover !important;
    width: 100%;
  }
`;
document.head.appendChild(style);

function loadImages(query) {
  fetch(`https://api.pexels.com/v1/search?query=${query}`, {
    headers: { Authorization: API_KEY }
  })
    .then(res => res.json())
    .then(data => {
      renderCards(data.photos);
    })
    .catch(err => console.error("Errore:", err));
}


// CARD

function renderCards(photos) {
  albumContainer.innerHTML = "";
  photos.forEach(photo => {
    const col = document.createElement("div");
    col.className = "col-md-4";


    col.innerHTML = `
      <div class="card mb-4 shadow-sm">
        <img src="${photo.src.medium}" 
             class="bd-placeholder-img card-img-top clickable"
             data-id="${photo.id}" />

        <div class="card-body">
          <h5 class="card-title clickable" data-id="${photo.id}">
            ${photo.photographer}
          </h5>

          <p class="card-text">ID: ${photo.id}</p>

          <div class="d-flex justify-content-between align-items-center">
            <div class="btn-group">
              <button type="button" class="btn btn-sm btn-outline-secondary clickable" data-id="${photo.id}">
                View
              </button>
              <button type="button" class="btn btn-sm btn-outline-danger hide-btn">
                Hide
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    albumContainer.appendChild(col);
  });

  activateHideButtons();
  activateDetailLinks();
}


// BOTTONE HIDE

function activateHideButtons() {
  document.querySelectorAll(".hide-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".col-md-4").remove();
    });
  });
}


// CLICK SU IMMAGINE O TITOLO 

function activateDetailLinks() {
  document.querySelectorAll(".clickable").forEach(el => {
    el.addEventListener("click", () => {
      const id = el.dataset.id;
      window.location.href = `detail.html?id=${id}`;
    });
  });
}

// EVENTI DEI BOTTONI

loadBtn.addEventListener("click", () => loadImages("hamsters"));
loadSecondaryBtn.addEventListener("click", () => loadImages("tigers"));

// CAMPO DI RICERCA

searchInput.addEventListener("keyup", e => {
  if (e.key === "Enter") {
    loadImages(e.target.value);
  }
});


