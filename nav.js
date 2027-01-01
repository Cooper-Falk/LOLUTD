const pages = [
  ["index.html", "Home"],
  ["WinterWarmup.html", "Winter Warmup"],
  ["account.html", "My Profile"],
];

const current = location.pathname.split("/").pop() || "index.html";

const bar = document.createElement("nav");
bar.style.cssText = "display:flex; gap:24px; padding:18px 24px; margin:0; background:#001703; border-bottom:1px solid #6b6b6b; font:16px/1.5 system-ui, sans-serif;";

for (const [file, label] of pages) {
  const link = document.createElement("a");
  link.href = file;
  link.textContent = label;
  link.style.textDecoration = "none";
  link.style.color = file === current ? "#fff" : "#aab0cc";
  bar.appendChild(link);
}

document.addEventListener("DOMContentLoaded", () => document.body.before(bar));
