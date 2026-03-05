// ===== TERMINAL FAST TYPE =====
const lines = [
  "shivpoojan@infra:~$ whoami",
  "System Administrator & Technical Support",
  "",
  "shivpoojan@infra:~$ location",
  "Shahjahanpur, Uttar Pradesh",
  "",
  "shivpoojan@infra:~$ experience",
  "7+ Years | Servers | Networking | Security",
  "",
  "shivpoojan@infra:~$ status",
  "✔ Systems Stable ✔ Ready for Hire"
];

let l = 0, c = 0;
const speed = 12;
const delay = 120;

const terminal = document.getElementById("terminalText");

function type() {
  if (l < lines.length) {
    if (c < lines[l].length) {
      terminal.innerHTML += lines[l][c++];
      setTimeout(type, speed);
    } else {
      terminal.innerHTML += "<br>";
      l++; c = 0;
      setTimeout(type, delay);
    }
  }
}

window.onload = type;


// ===== SCROLL REVEAL =====
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 80)
      el.classList.add("active");
  });
});


// ===== SCROLL TO ABOUT ON ARROW =====
document.querySelector(".scroll-hint").onclick = () => {
  document.querySelector("#about").scrollIntoView({
    behavior: "smooth"
  });
};


// ===== TOP BUTTON =====
document.getElementById("topBtn").onclick = () => {
  window.scrollTo({top:0, behavior:"smooth"});
};
