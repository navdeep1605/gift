const view = document.getElementById("view");
const url = document.getElementById("url");

function go() {
  const u = url.value;

  if (u.includes("topsecret")) {
    view.src = "../../web/topsecret/secret.html";
  } else if (u.includes("love1")) {
    view.src = "../../web/subdomains/love1.html";
  } else if (u.includes("love2")) {
    view.src = "../../web/subdomains/love2.html";
  } else if (u.includes("love3")) {
    view.src = "../../web/subdomains/love3.html";
  } else if (u.includes("love4")) {
    view.src = "../../web/subdomains/love4.html";
  } else if (u.includes("admin")) {
    view.src = "../../web/subdomains/admin.html";
  } else if (u.includes("final")) {
    view.src = "../../web/subdomains/final.html";
  } else if (u.includes("score")) {
    view.src = "../../web/subdomains/score.html";
  } else {
    view.src = "../../web/web.html";
  }
}