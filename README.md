# 📰 eNews Pro

A modern and responsive **News Web Application** that fetches real-time news using an API and provides features like search, filtering, sorting, bookmarks, and dark mode.

---

## 🚀 Features

* 🔍 **Search News** by keywords
* 🗂️ **Category Filtering** (India, Business, Tech, Sports)
* ⏱️ **Sort News** (Newest / Oldest)
* 📄 **Pagination** (Next / Previous pages)
* ⭐ **Bookmark Articles** (Saved in Local Storage)
* 🌙 **Dark Mode Toggle**
* ⚡ **Loading Indicator** for better UX
* 📱 **Responsive UI Design**

---

## 🛠️ Tech Stack

* **HTML5**
* **CSS3**
* **JavaScript (Vanilla JS)**
* **MediaStack API**

---

## 📂 Project Structure

```
eNews-Pro/
│── index.html
│── style.css
│── script.js
```

---

## 🔑 API Setup

This project uses the **MediaStack API**.

1. Go to: https://mediastack.com/
2. Sign up and get your API key
3. Replace the API key in `script.js`:

```javascript
const API_KEY = "YOUR_API_KEY";
```

---

## ▶️ How to Run

1. Clone the repository:

```bash
git clone https://github.com/your-username/eNews-Pro.git
```

2. Open the project folder

3. Run `index.html` in your browser

---

## 📸 UI Overview

* Clean glassmorphism cards
* Background image with overlay
* Grid-based layout for news articles

---

## ⚙️ Functional Overview

### Fetch News

* Uses `fetch()` to get news from API
* Displays 10 articles per page

### Search

* Takes input from user and fetches related news

### Sorting

* Sorts articles based on publish date

### Bookmark System

* Saves articles in `localStorage`
* Allows removing saved items

### Pagination

* Handles page navigation with offset logic

---

## ⚠️ Known Issues / Improvements

* API may fail on HTTP (use HTTPS in production)
* No debounce in search (can optimize)
* No error UI for failed API calls
* Limited to English news

---

## 🌟 Future Enhancements

* Add debounce in search
* Add loading skeleton UI
* Add user authentication
* Add multiple country support
* Improve UI animations

---

## 👨‍💻 Author

**Pankaj Kumar**

---

## 📄 License

This project is open-source and free to use.
