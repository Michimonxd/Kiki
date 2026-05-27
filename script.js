let pickedMainOption = "";
let pickedSubOption = "";
let extraAnswer = "";

const WEB3FORMS_ACCESS_KEY = "5f7af08d-ca83-4be8-9e3e-091c0d54786e";

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

function moveNoButton() {
  const randomX = Math.floor(Math.random() * 220) - 110;
  const randomY = Math.floor(Math.random() * 120) - 40;

  noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

function showScreen(screenId) {
  const screens = document.querySelectorAll(".card");

  screens.forEach((screen) => {
    screen.classList.add("hidden");
  });

  document.getElementById(screenId).classList.remove("hidden");
}

function pickMainOption(option, screenId) {
  pickedMainOption = option;
  showScreen(screenId);
}

function pickSubOption(option) {
  pickedSubOption = option;
  showScreen("extra-question-screen");
}

function answerExtra(answer) {
  const answerText = document.getElementById("answerText");

  if (answer === "yes") {
    answerText.textContent = "good girl";
  } else {
    answerText.textContent = "笨猪猪";
  }

  showScreen("answer-screen");
}

function goToFinalScreen() {
  const finalPlan = document.getElementById("finalPlan");

  finalPlan.textContent = `${pickedMainOption} & ${pickedSubOption} & Head`;

  sendChoicesToEmail();

  showScreen("final-screen");
}

async function sendChoicesToEmail() {
  const formData = new FormData();

  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  formData.append("subject", "Date invite choices 💌");
  formData.append("Main option", pickedMainOption);
  formData.append("Sub option", pickedSubOption);
  formData.append("Extra answer", extraAnswer);
  formData.append("Submitted at", new Date().toLocaleString());

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (result.success) {
      console.log("Choices sent successfully.");
    } else {
      console.log("Something went wrong:", result);
    }
  } catch (error) {
    console.log("Error sending choices:", error);
  }
}

function restart() {
  pickedMainOption = "";
  pickedSubOption = "";
  extraAnswer = "";

  noBtn.style.transform = "translate(0, 0)";

  showScreen("ask-screen");
}