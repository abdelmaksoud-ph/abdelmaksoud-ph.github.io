// Live GitHub data from both accounts of Mostafa S. Abd El-Maksoud:
//  - mabdelmaksoud53 (main: computational chemistry / structural bioinformatics)
//  - abdelmaksoud-ph (Egyptian medicine data projects)
// Edit DESCRIPTIONS / HOMEPAGES here, or set them on each repo on GitHub.
const USERS = ["mabdelmaksoud53", "abdelmaksoud-ph"];

const DESCRIPTIONS = {
  // mabdelmaksoud53
  RxEgypt: "Automatically updated Egyptian medicines database — Arabic & English drug names, company details, official prices.",
  Colab_NAMD_Suite: "Welcome to Colab_NAMD_suite, your gateway to running MD simulations!",
  Gnina_Vs: "Structure-based virtual screening pipeline for MAO-B inhibitors using GNINA — docking, scoring, and result analysis.",
  "R-Basics-Workshop": "Introductory R workshop for beginners: basic syntax, data structures, and descriptive statistics with hands-on exercises.",
  ZincDock: "Molecular docking of zinc metalloproteinases using AutoDock — preparation, docking workflows, and analysis scripts.",
  "AutoDock-Notebooks": "Cloud-based molecular docking for everyone.",
  "3D-structure-analysis": "3D structure analysis and visualization of macromolecules using Biopython.",
  // abdelmaksoud-ph
  EgyptMeds: "An organized database of medicines marketed in Egypt, including product information, prices, and active ingredients.",
  PharmaTrace: "Medicine traceability tool — helping trace pharmaceutical products through their data.",
  EDA_Fayoum: "Exploratory data analysis project focused on Fayoum.",
  Ghalk_Edary: "Administrative-closure (الغلق الإداري) related project.",
  Retraction_tides: "Jupyter notebook research project — explorations around retraction tides (🌊).",
  medicine: "Medicine-related TypeScript project."
};
const HOMEPAGES = { PharmaTrace: "https://abdelmaksoud-ph.github.io/PharmaTrace/" };

// Fallback snapshot (Dec 2026) so the site still works offline / if the API is rate-limited.
const FALLBACK = [
  {name:"Colab_NAMD_Suite", owner:"mabdelmaksoud53", language:"Jupyter Notebook", stars:18, homepage:"", updated:"2026-12-01", html_url:"https://github.com/mabdelmaksoud53/Colab_NAMD_Suite"},
  {name:"AutoDock-Notebooks", owner:"mabdelmaksoud53", language:"Jupyter Notebook", stars:12, homepage:"", updated:"2026-12-01", html_url:"https://github.com/mabdelmaksoud53/AutoDock-Notebooks"},
  {name:"ZincDock", owner:"mabdelmaksoud53", language:"Python", stars:3, homepage:"", updated:"2026-12-01", html_url:"https://github.com/mabdelmaksoud53/ZincDock"},
  {name:"RxEgypt", owner:"mabdelmaksoud53", language:"", stars:0, homepage:"", updated:"2026-12-01", html_url:"https://github.com/mabdelmaksoud53/RxEgypt"},
  {name:"Gnina_Vs", owner:"mabdelmaksoud53", language:"", stars:0, homepage:"", updated:"2026-12-01", html_url:"https://github.com/mabdelmaksoud53/Gnina_Vs"},
  {name:"3D-structure-analysis", owner:"mabdelmaksoud53", language:"Jupyter Notebook", stars:2, homepage:"", updated:"2026-12-01", html_url:"https://github.com/mabdelmaksoud53/3D-structure-analysis"},
  {name:"R-Basics-Workshop", owner:"mabdelmaksoud53", language:"R", stars:1, homepage:"", updated:"2026-12-01", html_url:"https://github.com/mabdelmaksoud53/R-Basics-Workshop"},
  {name:"EgyptMeds", owner:"abdelmaksoud-ph", language:"Python", stars:1, homepage:"", updated:"2026-12-25", html_url:"https://github.com/abdelmaksoud-ph/EgyptMeds"},
  {name:"PharmaTrace", owner:"abdelmaksoud-ph", language:"HTML", stars:0, homepage:HOMEPAGES.PharmaTrace, updated:"2026-12-23", html_url:"https://github.com/abdelmaksoud-ph/PharmaTrace"},
  {name:"Retraction_tides", owner:"abdelmaksoud-ph", language:"Jupyter Notebook", stars:0, homepage:"", updated:"2026-12-19", html_url:"https://github.com/abdelmaksoud-ph/Retraction_tides"},
  {name:"Ghalk_Edary", owner:"abdelmaksoud-ph", language:"HTML", stars:0, homepage:"", updated:"2026-12-19", html_url:"https://github.com/abdelmaksoud-ph/Ghalk_Edary"},
  {name:"EDA_Fayoum", owner:"abdelmaksoud-ph", language:"HTML", stars:0, homepage:"", updated:"2026-12-20", html_url:"https://github.com/abdelmaksoud-ph/EDA_Fayoum"},
  {name:"medicine", owner:"abdelmaksoud-ph", language:"TypeScript", stars:0, homepage:"", updated:"2026-10-10", html_url:"https://github.com/abdelmaksoud-ph/medicine"}
];

const LANG_COLORS = {Python:"#3572A5",TypeScript:"#3178c6",HTML:"#e34c26","Jupyter Notebook":"#DA5B0B",JavaScript:"#f1e05a",CSS:"#563d7c",R:"#198CEC"};
let projects = [], activeLang = "All";

async function load() {
  try {
    const results = await Promise.all(USERS.map(async u => {
      const res = await fetch(`https://api.github.com/users/${u}/repos?sort=updated&per_page=100`);
      if (!res.ok) throw new Error(u);
      return res.json();
    }));
    projects = results.flat().map(r=>({
      name:r.name, owner:r.owner.login, language:r.language, stars:r.stargazers_count||0,
      desc:r.description||DESCRIPTIONS[r.name]||"",
      homepage:r.homepage||HOMEPAGES[r.name]||"",
      updated:(r.pushed_at||r.updated_at||"").slice(0,10), html_url:r.html_url
    })).sort((a,b)=>b.stars-a.stars || (b.updated||"").localeCompare(a.updated||""));
    document.getElementById("stat-repos").textContent = projects.length;
    document.getElementById("stat-stars").textContent = projects.reduce((s,p)=>s+p.stars,0);
    document.getElementById("live-note").textContent = "✓ Live from the GitHub API (both accounts) — new repos appear here automatically.";
  } catch(e) {
    projects = FALLBACK.map(r=>({...r, desc:DESCRIPTIONS[r.name]||""}));
    document.getElementById("stat-repos").textContent = projects.length;
    document.getElementById("stat-stars").textContent = projects.reduce((s,p)=>s+p.stars,0);
    document.getElementById("live-note").textContent = "Showing cached project list (live GitHub API unreachable right now).";
  }
  document.getElementById("status-text").textContent = "@mabdelmaksoud53 · @abdelmaksoud-ph on GitHub";
  renderFilters(); render();
}

function renderFilters(){
  const langs = ["All", ...new Set(projects.map(p=>p.language).filter(Boolean))];
  document.getElementById("filters").innerHTML = langs.map(l=>
    `<button class="${l===activeLang?'active':''}" onclick="setLang('${l.replace(/'/g,"")}')">${l}</button>`).join("");
}
function setLang(l){ activeLang=l; renderFilters(); render(); }

function render(){
  const q = document.getElementById("search").value.toLowerCase().trim();
  const list = projects.filter(p =>
    (activeLang==="All" || p.language===activeLang) &&
    (!q || (p.name+" "+(p.desc||"")+" "+(p.language||"")+" "+p.owner).toLowerCase().includes(q)));
  document.getElementById("empty").hidden = list.length>0;
  document.getElementById("project-grid").innerHTML = list.map(p=>`
    <article class="card project">
      <h3><a href="${p.html_url}" target="_blank" rel="noopener">${p.name}</a></h3>
      <p>${escapeHtml(p.desc) || "No description yet — click through to the repository to see the code."}</p>
      <div class="meta">
        ${p.language?`<span><span class="langdot" style="background:${LANG_COLORS[p.language]||'#888'}"></span>${p.language}</span>`:""}
        <span>★ ${p.stars}</span><span>@${p.owner}</span><span>Updated ${p.updated||"—"}</span>
      </div>
      <div class="links">
        <a href="${p.html_url}" target="_blank" rel="noopener">Code ↗</a>
        ${p.homepage?`<a href="${p.homepage}" target="_blank" rel="noopener">Live demo ↗</a>`:""}
      </div>
    </article>`).join("");
}
function escapeHtml(s){ return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

document.getElementById("search").addEventListener("input", render);
document.getElementById("year").textContent = new Date().getFullYear();
load();
