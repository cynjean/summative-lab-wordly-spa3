const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const result = document.getElementById("result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const word = input.value.trim();

  // Handle empty input
  if (!word) {
    result.innerHTML = `
      <p class="error">Please enter a word.</p>
    `;
    return;
  }

  try {

    // Fetch data from dictionary API
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );

    // Handle invalid words
    if (!response.ok) {
      throw new Error("Word not found.");
    }

    const data = await response.json();

    const entry = data[0];

    // Extract data safely
    const definition =
      entry.meanings[0]?.definitions[0]?.definition ||
      "No definition available.";

    const example =
      entry.meanings[0]?.definitions[0]?.example ||
      "No example available.";

    const partOfSpeech =
      entry.meanings[0]?.partOfSpeech ||
      "Unknown";

    const synonyms =
      entry.meanings[0]?.synonyms?.slice(0, 5).join(", ") ||
      "No synonyms available.";

    const phonetic =
      entry.phonetic || "No pronunciation available.";

    const audio =
      entry.phonetics.find(p => p.audio)?.audio || "";

    // Update DOM dynamically
    result.innerHTML = `
      <div class="word-card">

        <h2>${entry.word}</h2>

        <p><strong>Pronunciation:</strong> ${phonetic}</p>

        <p><strong>Part of Speech:</strong> ${partOfSpeech}</p>

        <p><strong>Definition:</strong> ${definition}</p>

        <p><strong>Example:</strong> ${example}</p>

        <p><strong>Synonyms:</strong> ${synonyms}</p>

        ${
          audio
            ? `<audio controls src="${audio}"></audio>`
            : "<p>No audio available.</p>"
        }

      </div>
    `;

    // Dynamic CSS manipulation
    document.body.style.background = "#e0f2fe";

  } catch (error) {

    result.innerHTML = `
      <p class="error">${error.message}</p>
    `;

    document.body.style.background = "#fee2e2";
  }
});