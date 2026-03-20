async function searchWord() {
  const word = document.getElementById("wordInput").value;
  const resultDiv = document.getElementById("result");

  if (!word) {
    resultDiv.innerHTML = "<p class='error'>Please enter a word.</p>";
    return;
  }

  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);

    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    const wordData = data[0];

    const meaning = wordData.meanings[0].definitions[0].definition;
    const example = wordData.meanings[0].definitions[0].example || "No example available";

    resultDiv.innerHTML = `
      <div class="word">${wordData.word}</div>
      <div class="meaning"><strong>Meaning:</strong> ${meaning}</div>
      <div class="meaning"><strong>Example:</strong> ${example}</div>
    `;

  } catch (error) {
    resultDiv.innerHTML = "<p class='error'>Word not found. Try another one.</p>";
  }
}

document.getElementById("wordInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    searchWord();
  }
});