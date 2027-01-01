const pages = [
  ["index.html", "Home"],
  ["WinterWarmup.html", "Winter Warmup"],
  ["account.html", "My Profile"],
];

const current = location.pathname.split("/").pop() || "index.html";

const bar = document.createElement("nav");
bar.style.cssText = "display:flex; gap:24px; padding:18px 24px; margin:0; background:#de6f28; border-bottom:3px solid #dbd9d9; font:16px/1.5 system-ui, sans-serif;";

bar.style.alignItems = "center";

const logo = document.createElement("img");
logo.src = "images/tempLogo1.png";
logo.alt = "Club logo";
logo.style.cssText = "height:30px; width:auto;";
const homeLink = document.createElement("a");
homeLink.href = "index.html";
homeLink.appendChild(logo);
bar.appendChild(homeLink);

for (const [file, label] of pages) {
  link.style.fontWeight = file === current ? "700" : "400";
  const link = document.createElement("a");
  link.href = file;
  link.textContent = label;
  link.style.textDecoration = "none";
  link.style.color = file === current ? "#fff" : "#aab0cc";
  bar.appendChild(link);
}

document.addEventListener("DOMContentLoaded", () => document.body.before(bar));

const icon = document.createElement("link");
icon.rel = "icon";
icon.type = "image/png";
icon.href = "images/tempLogo.png";
document.head.appendChild(icon);
