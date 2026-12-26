/* Builds the page from content.js. You should not need to edit this file. */
{
  const S = SITE;
  const e = t => String(t ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const src = f => "images/" + encodeURIComponent(f);
  const pic = (f, alt) => `<button class="pic" type="button" data-full="${src(f)}"><img src="${src(f)}" alt="${e(alt)}" loading="lazy"></button>`;
  const fig = g => `<figure class="${g.wide ? "wide" : ""}">${pic(g.image, g.caption)}<figcaption class="cap">${e(g.caption)}</figcaption></figure>`;
  const ext = l => `<a href="${e(l.url)}"${l.url.startsWith("#") ? "" : ' target="_blank" rel="noopener"'}>${e(l.label)}</a>`;


  /* Air flowing around the rocket and through its tube fins. The lines are in airflow.js. */
  const flow = AIRFLOW.map(([tube, o, d]) => `<path class="${tube ? "near" : ""}" style="--o:${o}px" d="${d}"/>`).join("");

  const project = (p, i) => `<section class="band proj ${e(p.look)} ${i % 2 ? "flip" : ""}" id="${e(p.id)}"><div class="in">
    <div class="cols"><div><h2>${e(p.name)}</h2><p class="status${/^(live|finished|installed)/i.test(p.status) ? " done" : ""}">${e(p.status)}</p><p class="lead">${e(p.lead)}</p>
      <dl class="story">${p.story.map(s => `<dt>${e(s.label)}</dt><dd>${e(s.text)}</dd>`).join("")}</dl>
      ${p.link ? `<p class="golink">${ext(p.link)}</p>` : ""}
      ${p.note ? `<p class="note">${e(p.note)}</p>` : ""}</div>
      <div class="gal">${p.gallery.map(fig).join("")}</div></div>
    ${p.numbers ? `<div class="row"><h3>${e(p.numbersTitle)}</h3><div class="nums">${p.numbers.map(n => `<div><b>${e(n.value)}</b><span>${e(n.label)}</span></div>`).join("")}</div></div>` : ""}
    ${p.parts ? `<div class="row"><h3>${e(p.partsTitle)}</h3><div class="parts">${p.parts.map(n => `<div><img src="${src(n.image)}" alt="" loading="lazy"><b>${e(n.name)}</b>${e(n.text)}</div>`).join("")}</div></div>` : ""}
    ${p.strip ? `<div class="row"><h3>${e(p.stripTitle)}</h3><div class="strip">${p.strip.map(fig).join("")}</div></div>` : ""}
  </div></section>`;

  document.getElementById("page").innerHTML = `
  <nav class="bar" aria-label="Main"><div class="in"><a href="#projects">Projects</a><a href="#experience">Experience</a><a href="#research">Research</a><a href="#about">About</a><a href="#contact">Contact</a>${S.links.map(ext).join("")}</div></nav>
  <header class="band hero"><div class="in">
    <div class="intro"><img src="${src(S.headshot)}" alt="Portrait of ${e(S.name)}"><div><h1>${e(S.name)}</h1><p>${e(S.headline)}</p><p class="want">${e(S.lookingFor)}</p>
      <div class="btns"><a class="btn" href="#projects">See the projects</a><a class="btn alt" href="#contact">Get in touch</a>${S.resumeFile ? `<a class="btn alt" href="${e(S.resumeFile)}">Resume</a>` : ""}</div></div></div></div>
    <div class="flight"><svg viewBox="0 0 2000 860" role="img" aria-label="${e(S.heroCaption)}"><image href="${src("aero-rocket.png")}" x="110" y="205" width="1780"/>${flow}</svg></div>
    <div class="in"><p class="cap">${e(S.heroCaption)}</p></div>
  </header>
  <main>
  <section class="band" id="projects"><div class="in"><h2 class="sec">Projects</h2><ul class="index">${S.projects.map(p => `<li><a href="#${e(p.id)}"><img src="${src(p.cover)}" alt=""><b>${e(p.name)}</b><span>${e(p.short)}</span></a></li>`).join("")}</ul></div></section>
  ${S.projects.filter(p => p.group !== "builds").map(project).join("")}
  <section class="band tint" id="experience"><div class="in"><h2 class="sec">Experience</h2>${S.experience.map(j => `<div class="job"><div><h3>${e(j.role)}</h3><span>${e(j.place)}</span><span>${e(j.when)}</span></div><p>${e(j.text)}${j.link ? " " + ext(j.link) : ""}</p></div>`).join("")}
    <h2 class="sec skillhead">Skills</h2><div class="skills">${S.skills.map(k => `<div><h3>${e(k.label)}</h3><p>${e(k.items)}</p></div>`).join("")}</div></div></section>
  <section class="band" id="research"><div class="in cols"><div><h2>${e(S.research.title)}</h2><p class="note" style="margin-top:12px">${e(S.research.when)}</p>${S.research.text.map(t => `<p style="margin-top:14px">${e(t)}</p>`).join("")}</div>
    <figure>${pic(S.research.image, "Research poster comparing symmetric and supercritical airfoils")}<figcaption class="cap">${e(S.research.caption)}</figcaption></figure></div></section>
  <section class="band builds" id="builds"><div class="in"><h2>${e(S.buildsTitle)}</h2><p class="lead">${e(S.buildsText)}</p></div></section>
  ${S.projects.filter(p => p.group === "builds").map(project).join("")}
  <section class="band"><div class="in"><h2 class="sec">More things I've made</h2><div class="more">${S.more.map(m => `<div>${pic(m.image, m.name)}<h3>${e(m.name)}</h3><p>${e(m.text)}</p></div>`).join("")}</div></div></section>
  <section class="band tint" id="about"><div class="in cols"><div class="about"><h2>${e(S.about.title)}</h2>${S.about.text.map(t => `<p>${e(t)}</p>`).join("")}</div>
    <dl class="facts">${S.about.facts.map(f => `<div><dt>${e(f.label)}</dt><dd>${e(f.value)}</dd></div>`).join("")}</dl></div></section>
  </main>
  <section class="band sky" id="contact"><div class="in"><h2>${e(S.contact.title)}</h2><p style="margin-top:12px">${e(S.contact.text)}</p><a class="mail" href="mailto:${e(S.email)}">${e(S.email)}</a>
    <footer>${e(S.name)}, San Diego, California</footer></div></section>`;

  /* Underline the section you are in. */
  const tabs = [...document.querySelectorAll('.bar a[href^="#"]')].map(a => [a, document.querySelector(a.getAttribute("href"))]);
  const mark = () => {
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    let on = null;
    for (const [a, s] of tabs) if (s.getBoundingClientRect().top < innerHeight * .35) on = a;
    const fun = document.getElementById("builds"), me = document.getElementById("about");
    if (fun.getBoundingClientRect().top < innerHeight * .35 && me.getBoundingClientRect().top >= innerHeight * .35) on = tabs[0][0];
    if (atEnd) on = tabs[tabs.length - 1][0];
    for (const [a] of tabs) a === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
  };
  addEventListener("scroll", mark, { passive: true }); addEventListener("resize", mark); mark();

  /* Click a picture to see it larger. Click again for full detail. */
  const box = document.getElementById("zoom"), img = document.getElementById("zoom-img"), wrap = box.querySelector(".zoombox");
  document.addEventListener("click", ev => {
    const b = ev.target.closest(".pic");
    if (b) { img.src = b.dataset.full; img.alt = b.querySelector("img").alt; wrap.classList.remove("big"); box.showModal(); }
  });
  img.addEventListener("click", ev => { ev.stopPropagation(); wrap.classList.toggle("big"); });
  wrap.addEventListener("click", () => box.close());
  document.getElementById("zoom-close").addEventListener("click", () => box.close());
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
