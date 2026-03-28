//get DOM elements
const addModeBtn = document.getElementById("add-mode-btn");
const subtractBtn = document.getElementById("subtract-mode-btn");
const formTitle = document.getElementsByClassName("form-title")[0];
const actionTitle = document.getElementById("action-title");
const actionBadge = document.getElementById("action-badge");
const actionButton = document.getElementById("action-btn");
const panel = document.getElementById("modal-panel");
const overlay = document.getElementById("modal-overlay");
const form = document.getElementById("points-form");
const modalTeamName = document.getElementById("modal-team-name");
const cancelBtn = document.getElementById("cancel-btn");
const closeBtn = document.getElementById("modal-close");

const pointsBtn = document.querySelectorAll("points-btn");
let currentMode = "add";

//FORM OPACITY
function highFormOpacity() {
  form.classList.add("open");
  formTitle.classList.add("open");
}

function lowFormOpacity() {
  form.classList.remove("open");
  formTitle.classList.remove("open");
}

// OPEN AND CLOSE WINDOW
window.openModal = function (teamName) {
  // Set the team name in the modal
  if (modalTeamName) {
    modalTeamName.textContent = teamName;
  }

  // Open the overlay
  overlay.classList.add("open");
};
function closeOverlay() {
  overlay.classList.remove("open");
  form.reset();
  panel.classList.remove("add-mode", "subtract-btn");
  lowFormOpacity();
  currentMode = "add";
  addModeBtn.classList.add("active");
  subtractBtn.classList.remove("active");
}
//event Listener for mode btns
if (cancelBtn) {
  cancelBtn.addEventListener("click", closeOverlay);
}
if (closeBtn) {
  closeBtn.addEventListener("click", closeOverlay);
}

if (overlay) {
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
      closeOverlay();
    }
  });
}

addModeBtn.addEventListener("click", () => {
  updateUIMode("add");
});

subtractBtn.addEventListener("click", () => {
  updateUIMode("subtract");
});
//func to update UI
function updateUIMode(mode) {
  //update form
  if (mode == "add") {
    addModeBtn.classList.add("active");
    subtractBtn.classList.remove("active");

    panel.classList.add("add-mode");
    panel.classList.remove("subtract-btn");
    formTitle.classList.remove("subtract-mode");
    formTitle.classList.add("add-mode");
    actionTitle.textContent = "Add Points";
    actionBadge.textContent = "ADD";
    actionButton.classList.add("add-mode");
    actionButton.classList.remove("subtract-btn");
    actionButton.textContent = "Add Points";
  } else {
    subtractBtn.classList.add("active");
    addModeBtn.classList.remove("active");
    panel.classList.add("subtract-btn");
    panel.classList.remove("add-mode");

    //form title
    formTitle.classList.add("subtract-mode");
    formTitle.classList.remove("add-mode");
    actionTitle.textContent = "Subtract Points";
    actionBadge.textContent = "REMOVE";

    //action btn
    actionButton.classList.add("subtract-btn");
    actionButton.classList.remove("add-mode");
    actionButton.textContent = "Subtract Points";
  }
  highFormOpacity();
}

// UPDATE SHORTCUTS
const firstButton = pointsBtn[0];
const secondButton = pointsBtn[1];
const thirdButton = pointsBtn[2];
const pointsAmountField = document.getElementById("points-amount");
console.log("First button:", firstButton); // Check if button is found
console.log("Points field:", pointsAmountField); // Check if field is found

firstButton.addEventListener("click", function () {
  const currentValue = parseInt(pointsAmountField.value) || 0;
  const buttonValue = parseInt(firstButton.textContent);
  pointsAmountField.value = buttonValue;
});
