const assets = [
  {
    id: "l1",
    title: "Cinematic LUT Pack",
    type: "luts",
    price: 0,
    author: "A. Creator",
    file: "https://drive.google.com/drive/folders/1h36-_wae5bU3zMh1tTxTsIucCav08Evq?usp=drive_link/assets/cinematic-lut-pack.zip"
  },
  {
    id: "t1",
    title: "Smooth Zoom Transition",
    type: "transitions",
    price: 2.99,
    author: "MotionLab",
    file: "https://drive.google.com/drive/folders/1h36-_wae5bU3zMh1tTxTsIucCav08Evq?usp=drive_link/assets/zoom-transition-pack.zip"
  },
  {
    id: "s1",
    title: "Cinematic Boom SFX",
    type: "sfx",
    price: 0,
    author: "SFXHouse",
    file: "https://drive.google.com/drive/folders/1h36-_wae5bU3zMh1tTxTsIucCav08Evq?usp=drive_link/assets/boom-sfx-pack.zip"
  },
  {
    id: "l2",
    title: "Vintage Film LUTs",
    type: "luts",
    price: 1.99,
    author: "Colorist",
    file: "https://drive.google.com/drive/folders/1h36-_wae5bU3zMh1tTxTsIucCav08Evq?usp=drive_link/assets/vintage-film-luts.zip"
  }
];

let currentFilter = "all";
let searchQuery = "";

function renderGrid() {
  const grid = document.getElementById("assetGrid");
  grid.innerHTML = "";

  const list = assets.filter(a => {
    if (currentFilter !== "all" && a.type !== currentFilter && currentFilter !== (a.price === 0 ? "free" : "premium")) {
      return false;
    }
    if (searchQuery && !a.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  list.forEach(a => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <div class="thumb">${a.type.toUpperCase()}</div>
      <div><strong>${a.title}</strong></div>
      <div class="meta">
        <div>
          <span class="tag">${a.type}</span>
          <span class="tag">${a.author}</span>
        </div>
        <div>${a.price === 0 ? "Free" : "$" + a.price.toFixed(2)}</div>
      </div>
      <button class="download-btn" onclick="downloadAsset('${a.file}')">Download</button>
    `;
    grid.appendChild(div);
  });
}

function downloadAsset(link) {
  window.open(link, "_blank");
}

document.querySelectorAll(".chip").forEach(c => {
  c.addEventListener("click", e => {
    currentFilter = e.currentTarget.dataset.filter;
    renderGrid();
  });
});

document.getElementById("searchInput").addEventListener("input", e => {
  searchQuery = e.target.value;
  renderGrid();
});

document.getElementById("btnUpload").addEventListener("click", () => {
  alert("Upload feature coming soon!");
});

document.getElementById("btnAccount").addEventListener("click", () => {
  alert("Login feature coming soon!");
});

renderGrid();
