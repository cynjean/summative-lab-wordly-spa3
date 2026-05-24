# summative-lab-wordly-spa
# Wordly SPA Dictionary

## Overview

Wordly is a Single Page Application (SPA) dictionary project built with HTML, CSS, and JavaScript. The application allows users to search for words and retrieve definitions, pronunciations, synonyms, and example usage from a public dictionary API without reloading the page.

This project demonstrates modern web development practices including:

* Fetch API requests
* DOM manipulation
* Event listeners
* Error handling
* Dynamic styling updates
* Responsive design

---

# Features

* Search for words using a dictionary API
* Display:

  * Word
  * Pronunciation
  * Definition
  * Part of speech
  * Example sentence
  * Synonyms
* Audio pronunciation playback
* Dynamic DOM updates without page refresh
* Error handling for invalid or empty searches
* Responsive and user-friendly design
* Dynamic CSS styling using JavaScript

---

# Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Fetch API
* Free Dictionary API

---

# API Used

Free Dictionary API:

[Free Dictionary API](https://dictionaryapi.dev/?utm_source=chatgpt.com)

Example endpoint:

```text id="jlwmya"
https://api.dictionaryapi.dev/api/v2/entries/en/hello
```

---

# Project Structure

```text id="7rl1wz"
wordly-spa/
│
├── index.html
├── style.css
├── script.js
├── README.md
```

---

# How the Application Works

1. The user enters a word into the search bar.
2. JavaScript listens for the form submission event.
3. A fetch request is sent to the dictionary API.
4. The API response is parsed into JSON format.
5. The DOM updates dynamically with:

   * Definitions
   * Pronunciation
   * Synonyms
   * Audio playback
6. Error messages display if the word is invalid or missing.

---

# JavaScript Features

## Event Listeners

The application uses event listeners to detect form submissions and trigger API requests.

## Fetch API

The Fetch API retrieves dictionary data asynchronously using async/await.

## DOM Manipulation

JavaScript dynamically updates the page content without reloading the browser.

## Error Handling

The application handles:

* Empty searches
* Invalid words
* Missing pronunciation/audio
* API request failures

---

# Styling and User Experience

The application includes:

* Responsive layout
* Hover effects
* Styled search form
* Dynamic background color changes
* Accessible input fields

---

# Example Search

Input:

```text id="kigoh0"
hello
```

Example displayed information:

* Definition
* Pronunciation
* Synonyms
* Example sentence
* Audio pronunciation

---

# How to Run the Project

1. Clone the repository:

```bash id="t7jxf6"
git clone <your-repository-url>
```

2. Open the project folder in VS Code.

3. Open `index.html` in the browser.

---

# Future Improvements

* Save favorite words
* Search history
* Dark mode toggle
* Multiple definitions display
* Mobile-first enhancements

---

# Author

Created as part of the Summative Lab: Single Page Application (SPA) - Wordly.# summative-lab-wordly-spa3