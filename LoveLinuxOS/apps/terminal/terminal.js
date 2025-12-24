const output = document.getElementById("output");
const cmd = document.getElementById("cmd");
const prompt = document.getElementById("prompt");

let stage = 0;
let user = "user";

function print(t="") {
  output.innerHTML += `<div>${t}</div>`;
  output.scrollTop = output.scrollHeight;
}

print("Welcome to LoveLinuxOS Terminal ❤️");
print("Hint: type 'help'");

cmd.addEventListener("keydown", e => {
  if (e.key === "Enter") {
    const input = cmd.value.trim();
    print(`${prompt.textContent} ${input}`);
    handle(input);
    cmd.value = "";
  }
});

function handle(input) {
  switch (input) {

    case "help":
      print("Commands:");
      print("nmap, gobuster, subfinder, ssh, ls, ls -la, cat, clear");
      break;

    case "clear":
      output.innerHTML = "";
      break;

    /* ===== CTF FLOW ===== */

    case "nmap":
      if (stage === 0) {
        print("Scanning 192.168.1.10...");
        print("22/tcp open ssh");
        print("80/tcp open http");
        print("FLAG-1: flag{you_started_hacking_my_heart}");
        stage = 1;
      }
      break;

    case "gobuster":
      if (stage === 1) {
        print("/topsecret (200)");
        print("FLAG-2: flag{you_found_my_hidden_side}");
        stage = 2;
      }
      break;

    case "subfinder":
      if (stage === 2) {
        print("love1.lovelinux.local");
        print("love2.lovelinux.local");
        print("love3.lovelinux.local");
        print("love4.lovelinux.local");
        print("admin.lovelinux.local");
        print("FLAG-3: flag{you_discovered_all_my_faces}");
        stage = 3;
      }
      break;

    case "ssh aarti@192.168.1.10":
      if (stage === 3) {
        user = "aarti";
        prompt.textContent = "aarti@lovelinux:~$";
        print("Login successful ❤️");
        stage = 4;
      }
      break;

    case "ls":
      if (stage === 4) {
        print("user.txt");
      }
      break;

    case "cat user.txt":
      if (stage === 4) {
        print("FLAG-4: flag{user_level_love_unlocked}");
        print("Hint: Check hidden files (ls -la)");
        stage = 5;
      }
      break;

    case "ls -la":
      if (stage === 5) {
        print(".rootcreds");
        stage = 6;
      }
      break;

    case "cat .rootcreds":
      if (stage === 6) {
        print("root:loveyou");
        print("Hint: SSH as root");
      }
      break;

    case "ssh root@192.168.1.10":
      if (stage === 6) {
        user = "root";
        prompt.textContent = "root@lovelinux:#";
        print("Root access granted ❤️");
        stage = 7;
      }
      break;

    case "ls /root":
      if (stage === 7) {
        print("root.txt");
      }
      break;

    case "cat /root/root.txt":
      if (stage === 7) {
        print("FLAG-5:");
        print("aHR0cHM6Ly9sb3ZlbGludXgubG9jYWwvZmluYWwuaHRtbA==");
        print("Hint: Decode Base64 using CyberChef");
        stage = 8;
      }
      break;

    default:
      print("Command not found");
  }
}