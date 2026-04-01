const API_KEY = "dfc8f3c72944cf9c8eaeb54dd38cadcb"; 

let articles = [];
let page = 1;
let currentQuery = "india";

// Loader
function showLoader(show) {
  document.getElementById("loader").style.display = show ? "block" : "none";
}

// Fetch News
async function fetchNews(query = "india") {
  showLoader(true);
  currentQuery = query;

  let url = `http://api.mediastack.com/v1/news?access_key=${API_KEY}&keywords=${query}&languages=en&limit=10&offset=${(page - 1) * 10}`;

  console.log("URL:", url);

  try {
    let res = await fetch(url);
    let data = await res.json();

    console.log("DATA:", data);

    articles = (data.data || []).map(n => ({
      title: n.title,
      description: n.description,
      image: n.image,
      url: n.url,
      publishedAt: n.published_at
    }));

    displayNews(articles);

  } catch (err) {
    console.error("Fetch Error:", err);
  }

  showLoader(false);
}

// Display News
function displayNews(data) {
  let container = document.getElementById("news");
  container.innerHTML = "";

  if (data.length === 0) {
    container.innerHTML = "<h2>No News Found</h2>";
    return;
  }

  data.forEach(n => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${n.image || 'https://via.placeholder.com/300'}">
      <h3>${n.title}</h3>
      <p>${n.description || "No description available"}</p>
      <a href="${n.url}" target="_blank">Read More</a><br>
      <button onclick='saveNews(${JSON.stringify(n)})'>⭐ Save</button>
    `;

    container.appendChild(div);
  });
}

// Search
function searchNews() {
  let val = document.getElementById("search").value;
  if (val) {
    page = 1;
    fetchNews(val);
  }
}

// Sort
function sortNews(type) {
  let sorted = [...articles];

  if (type === "new") {
    sorted.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  } else if (type === "old") {
    sorted.sort((a, b) => new Date(a.publishedAt) - new Date(b.publishedAt));
  }

  displayNews(sorted);
}

// Category Filter
function filterCategory(cat) {
  page = 1;
  fetchNews(cat);
}

// Pagination
function nextPage() {
  page++;
  fetchNews(currentQuery);
}

function prevPage() {
  if (page > 1) {
    page--;
    fetchNews(currentQuery);
  }
}

// Dark Mode
function toggleDark() {
  document.body.classList.toggle("dark");
}

// Save News
function saveNews(news) {
  let saved = JSON.parse(localStorage.getItem("news")) || [];

  let exists = saved.find(n => n.url === news.url);
  if (!exists) {
    saved.push(news);
    localStorage.setItem("news", JSON.stringify(saved));
  }

  showSaved();
}

// Show Saved News
function showSaved() {
  let saved = JSON.parse(localStorage.getItem("news")) || [];
  let container = document.getElementById("saved");

  container.innerHTML = "";

  saved.forEach(n => {
    let div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h4>${n.title}</h4>
      <button onclick="removeNews('${n.url}')">❌ Remove</button>
    `;

    container.appendChild(div);
  });
}

// Remove News
function removeNews(url) {
  let saved = JSON.parse(localStorage.getItem("news")) || [];
  saved = saved.filter(n => n.url !== url);
  localStorage.setItem("news", JSON.stringify(saved));
  showSaved();
}

// Init
fetchNews();
showSaved();