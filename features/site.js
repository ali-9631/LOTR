const loggedIn = sessionStorage.getItem("lotrLoggedIn") === "true";

// Redirect visitors who are not logged in.
if (!loggedIn) {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const nextPage =
    "./" + currentPage + window.location.search + window.location.hash;

  window.location.replace("./index.html?next=" + encodeURIComponent(nextPage));
}

// Handle logout.
const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    sessionStorage.removeItem("lotrLoggedIn");
    sessionStorage.removeItem("lotrUsername");

    window.location.replace("../index.html");
  });
}

// Handle quiz submission.
const quizForm = document.getElementById("quizForm");

if (quizForm) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const quizMessage = document.getElementById("quizMessage");

    quizMessage.textContent = `Bless us and splash us, my precioussss! Your answers have been cast straight into the fiery chasm of Mount Doom 🌋 (because this is a static website and we don't have databaseses yet) Thanks for playing along anyway! ✨🧙‍♂️`;

    quizMessage.classList.add("success");
  });
}
