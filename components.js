const PAGES = [
  ["./", "Home"],
  ["portfolio", "Portfolio"],
  ["team", "Team"],
  ["blog", "Blog"],
  ["contact", "Contact"]
];
const LINKS = {
  instagram: "https://www.instagram.com/pcwbuilds/",
  facebook: "https://web.facebook.com/PrecisionConstructionWest",
  linkedin: "https://www.linkedin.com/company/precision-construction-west-inc./?viewAsMember=true"
};
const ICON = {
  instagram: '<svg viewBox="0 0 24 24"><path d="M12 7.4A4.6 4.6 0 1 0 16.6 12 4.6 4.6 0 0 0 12 7.4zm0 7.6a3 3 0 1 1 3-3 3 3 0 0 1-3 3zM17.8 6.1a1.1 1.1 0 1 1-1.1 1.1 1.1 1.1 0 0 1 1.1-1.1zM21 7.3a5.4 5.4 0 0 0-1.5-3.8A5.4 5.4 0 0 0 15.7 2c-1.5-.1-6-.1-7.5 0A5.4 5.4 0 0 0 4.5 3.5 5.4 5.4 0 0 0 3 7.3c-.1 1.5-.1 6 0 7.5a5.4 5.4 0 0 0 1.5 3.8A5.4 5.4 0 0 0 8.3 20c1.5.1 6 .1 7.5 0a5.4 5.4 0 0 0 3.8-1.5 5.4 5.4 0 0 0 1.5-3.8c.1-1.5.1-6 0-7.4zm-2 9.1a3 3 0 0 1-1.7 1.7c-1.2.5-4.1.4-5.4.4s-4.200.1-5.400-.4A3 3 0 0 1 4.800 16.400c-.5-1.200-.4-4.100-.4-5.400s-.1-4.200.4-5.400A3 3 0 0 1 6.500 4c1.200-.5 4.100-.4 5.400-.4s4.200-.1 5.400.4A3 3 0 0 1 19 5.700c.5 1.200.4 4.100.4 5.400s.1 4.200-.4 5.400z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24"><path d="M22 12a10 10 0 1 0-11.600 9.900v-7H7.900V12h2.500V9.800c0-2.500 1.500-3.900 3.800-3.900a15.500 15.500 0 0 1 2.200.2v2.500h-1.300c-1.200 0-1.600.8-1.600 1.600V12h2.800l-.4 2.900h-2.300v7A10 10 0 0 0 22 12z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24"><path d="M20.400 2H3.600A1.600 1.600 0 0 0 2 3.600v16.800A1.600 1.600 0 0 0 3.600 22h16.800a1.600 1.600 0 0 0 1.600-1.600V3.600A1.600 1.600 0 0 0 20.400 2zM8.100 18.700H5.300V9.800h2.800zM6.700 8.600a1.600 1.600 0 1 1 1.600-1.600 1.600 1.600 0 0 1-1.600 1.600zm12 10.100h-2.800v-4.300c0-1 0-2.400-1.500-2.400s-1.700 1.100-1.700 2.300v4.400H10V9.800h2.700V11a3 3 0 0 1 2.700-1.500c2.900 0 3.400 1.900 3.400 4.400z"/></svg>'
};
const social = (cls = "") => `<div class="social ${cls}">${Object.keys(LINKS).map(k =>
  `<a href="${LINKS[k]}" target="_blank" rel="noopener noreferrer" aria-label="${k[0].toUpperCase() + k.slice(1)}">${ICON[k]}</a>`).join("")}</div>`;
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const here = location.pathname.split("/").pop().replace(/\.html$/, "");
const activePage = here === "project" ? "portfolio" : here === "post" ? "blog" : here === "" || here === "index" ? "./" : here;
// Show clean URLs (no .html) even if someone opens an old link.
if (/^https?:$/.test(location.protocol) && /\.html$/.test(location.pathname)) {
  const clean = location.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
  history.replaceState(null, "", clean + location.search + location.hash);
}

document.body.insertAdjacentHTML("afterbegin", `
<header class="header"><div class="header-bar">
  <a class="brand" href="./" aria-label="Precision Construction West"><img src="assets/logo.png" alt="Precision Construction West"></a>
  <nav class="nav">${PAGES.map(([h, n]) => `<a href="${h}" class="${h === activePage ? "active" : ""}">${n}</a>`).join("")}</nav>
  <div class="header-right"><a class="phone" href="tel:+19703280403">(970) 328-0403</a>
  <button class="menu-btn" aria-label="Menu" aria-expanded="false"><span></span></button></div>
</div></header>`);

document.body.insertAdjacentHTML("beforeend", `
<footer class="footer"><div class="wrap">
  <div class="footer-grid">
    <div><img class="flogo" src="assets/logo.png" alt="Precision Construction West">
      <p><a href="https://www.google.com/maps/search/?api=1&query=505+Plane+Street+Gypsum+CO+81637" target="_blank" rel="noopener">505 Plane Street<br>Gypsum, CO 81637</a><br><a href="tel:+19703280403">(970) 328-0403</a><br>Monday-Friday · 8am-4pm</p>
      <div style="margin-top:22px">${social()}</div></div>
    <div><h4>Explore</h4><ul>${PAGES.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join("")}</ul></div>
    <div><h4>Follow us</h4><ul>
      <li><a href="${LINKS.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></li>
      <li><a href="${LINKS.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a></li>
      <li><a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a></li></ul></div>
  </div>
  <div class="footer-bottom"><span>© Copyright ${new Date().getFullYear()} Precision Construction West</span></div>
</div></footer>`);

// Chat widget (public pages only)
(function () {
  const s = document.createElement("script");
  s.src = "https://rt.chat-dock.com/widget.js";
  s.async = true;
  s.dataset.workspaceKey = "w_precisioncon_live_532000b3";
  document.body.appendChild(s);
})();
