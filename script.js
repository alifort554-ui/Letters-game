const letters = ["أ","ب","ت","ث","ج","ح","خ","د","ذ","ر"];
const grid = document.getElementById("grid");
const questionsDB = {
  "أ": ["ما اسم عاصمة العراق؟ (أ: بغداد)", "ما الحيوان الذي يبدأ بحرف أ؟ (أ: أسد)"],
  "ب": ["ما اسم دولة تبدأ بحرف ب؟ (ب: البحرين)", "شيء نأكله يبدأ بحرف ب؟ (ب: بطيخ)"]
  // أضف باقي الحروف مع 30 سؤال لكل واحد
};

if (grid) {
  letters.forEach(l => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = l;
    cell.onclick = () => {
      if (cell.classList.contains("green")) {
        cell.className = "cell orange";
      } else if (cell.classList.contains("orange")) {
        cell.className = "cell";
      } else {
        cell.className = "cell green";
      }
    };
    grid.appendChild(cell);
  });
}

function resetGame() {
  document.querySelectorAll(".cell").forEach(c => c.className = "cell");
}

function showQuestions() {
  const select = document.getElementById("letterSelect");
  const questionsDiv = document.getElementById("questions");
  const letter = select.value;
  questionsDiv.innerHTML = "";
  questionsDB[letter].forEach(q => {
    const btn = document.createElement("button");
    btn.textContent = q;
    btn.onclick = () => alert("اخترت السؤال: " + q);
    questionsDiv.appendChild(btn);
  });
}

if (document.getElementById("letterSelect")) {
  const select = document.getElementById("letterSelect");
  letters.forEach(l => {
    const option = document.createElement("option");
    option.value = l;
    option.textContent = l;
    select.appendChild(option);
  });
}