// Live GitHub data — edit DESCRIPTIONS / HOMEPAGES here, or add real
// descriptions + a homepage URL to each repo on GitHub and they'll be used.
const USER = "abdelmaksoud-ph";

const DESCRIPTIONS = {
  EgyptMeds: "An organized database of medicines marketed in Egypt, including product information, prices, and active ingredients.",
  PharmaTrace: "Medicine traceability tool — helping trace pharmaceutical products through their data.",
  EDA_Fayoum: "Exploratory data analysis project focused on Fayoum.",
  Ghalk_Edary: "Administrative-closure (الغلق الإداري) related project.",
  Retraction_tides: "Jupyter notebook research project — explorations around retraction tides (🌊).",
  medicine: "Medicine-related TypeScript project."
};
const HOMEPAGES = {
  PharmaTrace: "https://abdelmaksoud-ph.github.io/PharmaTrace/"
};

// Fallback snapshot (Dec 2026) so the site still works offline / if the API is rate-limited.
const FALLBACK = [
  {name:"EgyptMeds", language:"Python", stars:1, homepage:"", updated:"2026-12-25", html_url:`https://github.com/${USER}/EgyptMeds`},
  {name:"PharmaTrace", language:"HTML", stars:0, homepage:HOMEPAGES.PharmaTrace, updated:"2026-12-23", html_url:`https://github.com/${USER}/PharmaTrace`},
  {name:"Retraction_tides", language:"Jupyter Notebook", stars:0, homepage:"", updated:"2026-12-19", html_url:`https://github.com/${USER}/Retraction_tides`},
  {name:"Ghalk_Edary", language:"HTML", stars:0, homepage:"", updated:"2026-12-19", html_url:`https://github.com/${USER}/Ghalk_Edary`},
  {name:"EDA_Fayoum", language:"HTML", stars:0, homepage:"", updated:"2026-12-20", html_url:`https://github.com/${USER}/EDA_Fayoum`},
  {name:"medicine", language:"TypeScript", stars:0, homepage:"", updated:"2026-10-10", html_url:`https://github.com/${USER}/medicine`}
];

const LANG_COLORS = {Python:"#3572A5",TypeScript:"#3178c6",HTML:"#e34c26","Jupyter Notebook":"#DA5B0B",JavaScript:"#f1e05a",CSS:"#563d7c"};
let projects = [], activeLang = "All";

async function load() {
  try {
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`),
      fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=100`)
    ]);
    if (!uRes.ok || !rRes.ok) throw new Error("GitHub API unavailable");
    const user = await uRes.json(), repos = await rRes.json();
    document.getElementById("stat-repos").textContent = user.public_repos ?? repos.length;
    document.getElementById("stat-followers").textContent = user.followers ?? 0;
    document.getElementById("stat-since").textContent = (user.created_at || "").slice(0,4) || "—";
    document.getElementById("stat-stars").textContent = repos.reduce((s,r)=>s+(r.stargazers_count||0),0);
    document.getElementById("live-note").textContent = "✓ Live from the GitHub API — new repos appear here automatically.";
    projects = repos.map(r=>({
      name:r.name, language:r.language, stars:r.stargazers_count||0,
      desc:r.description||DESCRIPTIONS[r.name]||"",
      homepage:r.homepage||HOMEPAGES[r.name]||"",
      updated:(r.pushed_at||r.updated_at||"").slice(0,10), html_url:r.html_url
    }));
  } catch(e) {
    projects = FALLBACK.map(r=>({...r, desc:DESCRIPTIONS[r.name]||""}));
    document.getElementById("live-note").textContent = "Showing cached project list (live GitHub API unreachable right now).";
  }
  document.getElementById("status-text").textContent = "@abdelmaksoud-ph on GitHub";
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
    (!q || (p.name+" "+(p.desc||"")+" "+(p.language||"")).toLowerCase().includes(q)));
  document.getElementById("empty").hidden = list.length>0;
  document.getElementById("project-grid").innerHTML = list.map(p=>`
    <article class="card project">
      <h3><a href="${p.html_url}" target="_blank" rel="noopener">${p.name}</a></h3>
      <p>${escapeHtml(p.desc) || "No description yet — click through to the repository to see the code."}</p>
      <div class="meta">
        ${p.language?`<span><span class="langdot" style="background:${LANG_COLORS[p.language]||'#888'}"></span>${p.language}</span>`:""}
        <span>★ ${p.stars}</span><span>Updated ${p.updated||"—"}</span>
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
