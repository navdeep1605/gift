const bootText = document.getElementById("boot-text");

const lines = [
  "Initializing LoveLinuxOS v1.0...",
  "Loading kernel modules...",
  "Mounting /heart filesystem...",
  "Starting system services...",
  "Checking vulnerabilities... found: YOU ❤️",
  "Accessing deep's heart...",
  "Boot successful.",
  "",
  "Welcome Aarti ❤️"
];

let i = 0;

function boot() {
  if (i < lines.length) {
    bootText.textContent += lines[i] + "\n";
    i++;
    setTimeout(boot, 500);
  } else {
    setTimeout(() => {
      window.location.href = "desktop.html";
    }, 1200);
  }
}

boot();