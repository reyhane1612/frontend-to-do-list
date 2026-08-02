const titleInput = document.getElementById("card-title");
const descInput = document.getElementById("card-desc");
const createBtn = document.getElementById("create-card-btn");
const clearBtn = document.getElementById("clear-btn");

// NOTE: the original selectors ("#todo-column .card-list") never matched
// anything because the HTML had no matching ids/wrapper. index.html now
// gives each column an id and wraps its cards in a ".card-list" div.
const todoColumn = document.querySelector("#todo-column .card-list");
const doingColumn = document.querySelector("#doing-column .card-list");
const doneColumn = document.querySelector("#done-column .card-list");

const columnsByValue = {
  "todo-column": todoColumn,
  "doing-column": doingColumn,
  "done-column": doneColumn,
};

function getSelectedRadioValue(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : null;
}

function todayLabel() {
  return new Date().toLocaleDateString("en-US", { day: "numeric", month: "short" });
}

// Build a card and append it to the chosen column
function createCard(title, desc, assignee, columnElement) {
  const card = document.createElement("div");
  card.className = "card";

  const assigneeLine = assignee ? `Assigned to ${assignee}` : "Unassigned";

  card.innerHTML = `
    <h4>${title}</h4>
    <p class="date">${todayLabel()} — ${assigneeLine}</p>
    ${desc ? `<p class="desc">${desc}</p>` : ""}
  `;

  columnElement.appendChild(card);
}

function clearForm() {
  titleInput.value = "";
  descInput.value = "";
  document
    .querySelectorAll('input[name="assignee"], input[name="target-column"], .section1 input[type="checkbox"]')
    .forEach((input) => (input.checked = false));
}

createBtn.addEventListener("click", function () {
  const title = titleInput.value.trim();
  const desc = descInput.value.trim();

  if (title === "") {
    alert("Please fill in a title");
    return;
  }

  const targetColumnValue = getSelectedRadioValue("target-column") || "todo-column";
  const assignee = getSelectedRadioValue("assignee");
  const targetColumn = columnsByValue[targetColumnValue];

  createCard(title, desc, assignee, targetColumn);
  clearForm();
});

clearBtn.addEventListener("click", function () {
  clearForm();
});
