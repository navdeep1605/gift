const windowBox = document.getElementById("window");
const frame = document.getElementById("frame");
const title = document.getElementById("title");

function openApp(app) {
  windowBox.classList.remove("hidden");

  if (app === "terminal") {
    title.textContent = "Terminal";
    frame.src = "apps/terminal/terminal.html";
  }

  if (app === "browser") {
    title.textContent = "Firefox";
    frame.src = "apps/browser/browser.html";
  }

  if (app === "files") {
    title.textContent = "Files";
    frame.src = "apps/files.html";
  }
}

function closeApp() {
  frame.src = "";
  windowBox.classList.add("hidden");
}