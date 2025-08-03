// script.js
let currentUser = null;


function toggleMenu() {
  const menu = document.getElementById("sideMenu");
  menu.classList.toggle("open");
}

function showSection(id) {
  const sections = document.querySelectorAll("main section");
  sections.forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
  toggleMenu();

  if (id === 'contact') {
    if (currentUser) {
      document.getElementById("contactArea").innerHTML = `
        <p>Мархамат саволи худро нависед:</p>
        <textarea id="messageBox" rows="4" style="width:100%;"></textarea><br>
        <button onclick="sendMessage()">Ирсол</button>
      `;
    } else {
      document.getElementById("contactArea").innerHTML = '<p>Лутфан аввал ворид шавед.</p>';
    }
  }
}

function showLogin() {
  document.getElementById("authModal").style.display = "block";
  showLoginForm();
}

function showLoginForm() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("registerForm").style.display = "none";
}

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
}

function registerUser() {
  const name = document.querySelector("#registerForm input[placeholder='Ном']").value;
  const email = document.querySelector("#registerForm input[placeholder='Email']").value;
  const password = document.querySelector("#registerForm input[placeholder='Рамз']").value;

  alert("Маълумоти шумо илова шуд, акнун метавонед ворид шавед.");
  document.getElementById("authModal").style.display = "none";
  // Эмулятсияи ирсоли маълумот ба админ
  console.log("Ба админ фиристода шуд:", { name, email });
}

function loginUser() {
  const email = document.querySelector("#loginForm input[placeholder='Email']").value;
  const password = document.querySelector("#loginForm input[placeholder='Рамз']").value;

  currentUser = email;
  alert("Шумо ворид шудед");
  document.getElementById("authModal").style.display = "none";
  document.getElementById("loginMenu").innerText = email;
}

function sendMessage() {
  const message = document.getElementById("messageBox").value;
  if (message) {
    alert("Мо ба саволи шумо камтар аз 24 соат ҷавоб медиҳем");
    // Эмулятсияи ирсоли паём ба email админ
    console.log("Паём ба admin:", { to: "sangovbehzod@gmail.com", message });
    document.getElementById("messageBox").value = "";
  }
}

function filterGrades() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const buttons = document.querySelectorAll(".grades button");

  buttons.forEach(btn => {
    const text = btn.innerText.toLowerCase();
    if (text.includes(input)) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  });
}
