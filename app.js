// One big button for this computer; the other systems stay as small links. Without JavaScript all three links show.
const B = "https://github.com/sriptcollector/lightbox-releases/releases/latest/download/";
const ua = navigator.userAgent, plat = navigator.userAgentData?.platform || navigator.platform || "";
const phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(plat) && navigator.maxTouchPoints > 1);
const os = phone ? "phone" : /Mac/i.test(plat) || /Mac OS X/.test(ua) ? "mac" : "win";
const main = document.getElementById("dlMain"), main2 = document.getElementById("dlMain2"), note = document.getElementById("dlNote"), other = document.getElementById("dlOther");
const set = (label, href, n) => { for (const m of [main, main2]) { m.textContent = label; m.href = href; } note.textContent = n; };
if (os === "mac") {
  set("Download for Mac (Apple Silicon)", B + "Lightbox-mac-arm64.dmg", "For Macs with an Apple M chip. Intel Mac? Use the link below. Free beta.");
  other.querySelector('[data-k="arm"]').hidden = true;
} else if (os === "phone") {
  for (const m of [main, main2]) { m.textContent = "Open this page on your computer"; m.removeAttribute("href"); m.setAttribute("role", "note"); }
  note.textContent = "Lightbox is a Windows and Mac app. It has no phone version.";
  other.hidden = true;
} else other.querySelector('[data-k="win"]').hidden = true;
