// Makes public/Ibrahim-Mesan-Portfolio.pdf from src/resumeData.json.
// Run: npm run pdf
// shortcut: needs a local Chrome and macOS `sips`, and is not part of `npm run build`, so run it by hand after you change the data.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "src/resumeData.json"), "utf8"));
const out = join(root, "public", data.main.resumedownload);
const chrome =
  process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const esc = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const img = (file) => pathToFileURL(join(root, "public/images", file)).href;
// Chrome stores WebP in a PDF without compression (5 MB file), so photos go in as JPEG.
const work = mkdtempSync(join(tmpdir(), "portfolio-pdf-"));
const photo = (file) => {
  const jpg = join(work, file.replace(/\W/g, "-") + ".jpg");
  execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "80", join(root, "public/images", file), "--out", jpg], { stdio: "ignore" });
  return pathToFileURL(jpg).href;
};
const host = (url) => new URL(url).hostname.replace("www.", "");

const { main, resume, portfolio } = data;
const PER_PAGE = 3;
const projectPages = [];
for (let i = 0; i < portfolio.projects.length; i += PER_PAGE) {
  projectPages.push(portfolio.projects.slice(i, i + PER_PAGE));
}

const timeline = (items) =>
  items
    .map(
      (item) => `
      <li>
        <img src="${img(item.image)}" alt="">
        <div>
          <h3>${esc(item.company || item.school)}</h3>
          <p class="role">${esc(item.title || item.degree)}<span>${esc(item.years || item.graduated)}</span></p>
          <p>${esc(item.description)}</p>
        </div>
      </li>`
    )
    .join("");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(main.name)}, portfolio</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&display=swap">
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font: 400 10.5pt/1.5 "Bricolage Grotesque", sans-serif; color: #0b1a4a; }
  a { color: inherit; }
  ul, ol { list-style: none; }
  .page { display: flex; flex-direction: column; width: 210mm; height: 297mm; padding: 18mm; overflow: hidden; break-after: page; background: #f3f5fa; }
  h2 { font-size: 34pt; font-weight: 800; font-stretch: 75%; line-height: .9; letter-spacing: -.02em; margin-bottom: 6mm; }

  .cover { justify-content: space-between; background: #1e3ae6; color: #f3f5fa; }
  .cover p { font-size: 15pt; font-weight: 500; line-height: 1.3; max-width: 22ch; }
  .cover h1 { font-size: 118pt; font-weight: 800; line-height: .8; letter-spacing: -.045em; margin: 8mm 0 12mm -.04em; }
  .cover ul { display: flex; flex-wrap: wrap; gap: 2mm 8mm; font-weight: 600; color: #ffcb1f; }

  .about { display: grid; grid-template-columns: 36mm 1fr; gap: 8mm; align-items: center; }
  .about img { width: 36mm; height: 42mm; object-fit: cover; border-radius: 3mm; }
  .about p { font-size: 12pt; font-weight: 500; line-height: 1.3; }
  .skills { font-weight: 600; color: #1e3ae6; margin: 4mm 0 9mm; }
  .sub { font-size: 10pt; font-weight: 600; color: rgb(11 26 74 / .6); margin: 5mm 0 3mm; }
  .timeline { display: grid; gap: 4mm; }
  .timeline li { display: grid; grid-template-columns: 9mm 1fr; gap: 4mm; break-inside: avoid; }
  .timeline img { width: 9mm; height: 9mm; border-radius: 50%; object-fit: cover; }
  .timeline h3 { font-size: 13pt; font-weight: 700; line-height: 1.15; }
  .role { display: flex; justify-content: space-between; gap: 6mm; font-weight: 600; color: #1e3ae6; margin: .5mm 0 1mm; }
  .role span { font-weight: 400; color: rgb(11 26 74 / .7); white-space: nowrap; }

  .projects { flex: 1; display: grid; grid-template-rows: repeat(${PER_PAGE}, 1fr); gap: 7mm; }
  .projects li { display: grid; grid-template-columns: 92mm 1fr; gap: 8mm; padding: 5mm; background: #fff; border: .3mm solid rgb(11 26 74 / .14); border-radius: 5mm; }
  .projects .shot { position: relative; border-radius: 3mm; overflow: hidden; }
  .projects img { position: absolute; width: 100%; height: 100%; object-fit: cover; object-position: left top; }
  .projects .text { display: flex; flex-direction: column; gap: 2.5mm; }
  .projects h3 { font-size: 21pt; font-weight: 800; font-stretch: 80%; line-height: .95; letter-spacing: -.02em; }
  .projects .tech { font-size: 9.5pt; font-weight: 600; color: #1e3ae6; }
  .projects a { margin-top: auto; font-weight: 600; }
</style>
</head>
<body>
  <section class="page cover">
    <p>Based in ${esc(main.address.city)}. ${esc(main.occupation)}. ${esc(main.description)}.</p>
    <div>
      <h1>${esc(main.name).replace(" ", "<br>")}</h1>
      <ul>
        <li><a href="${esc(main.website)}">${esc(host(main.website))}</a></li>
        <li><a href="mailto:${esc(main.email)}">${esc(main.email)}</a></li>
        <li>${esc(main.phone)}</li>
        ${main.social.map((s) => `<li><a href="${esc(s.url)}">${esc(s.name)}</a></li>`).join("")}
      </ul>
    </div>
  </section>

  <section class="page">
    <h2>About me</h2>
    <div class="about">
      <img src="${photo(main.image)}" alt="">
      <p>${esc(main.bio)}</p>
    </div>
    <p class="skills">${esc(resume.skills.join(", "))}</p>
    <h2>Experience</h2>
    <ol class="timeline">${timeline(resume.work)}</ol>
    <p class="sub">Education</p>
    <ol class="timeline">${timeline(resume.education)}</ol>
  </section>

  ${projectPages
    .map(
      (projects, page) => `
  <section class="page">
    <h2>${page === 0 ? "Selected work" : "More work"}</h2>
    <ul class="projects">
      ${projects
        .map(
          (p) => `
      <li>
        <div class="shot"><img src="${photo(`portfolio/${p.image}`)}" alt=""></div>
        <div class="text">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <p class="tech">${esc(p.technologies.join(", "))}</p>
          <a href="${esc(p.url)}">${esc(host(p.url))}</a>
        </div>
      </li>`
        )
        .join("")}
    </ul>
  </section>`
    )
    .join("")}
</body>
</html>`;

if (!existsSync(chrome)) {
  throw new Error(`Chrome not found at ${chrome}. Set CHROME_PATH to your Chrome or Chromium.`);
}
const page = join(work, "portfolio.html");
writeFileSync(page, html);
execFileSync(
  chrome,
  [
    "--headless=new",
    "--no-pdf-header-footer",
    "--virtual-time-budget=10000", // time for the web font to load
    `--print-to-pdf=${out}`,
    pathToFileURL(page).href,
  ],
  { stdio: "ignore" }
);
if (!existsSync(out) || statSync(out).size < 10_000) throw new Error("PDF was not written.");
console.log(`Wrote ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
