const SERVICES = [
  {id:"chatgpt",name:"ChatGPT",symbol:"GPT",description:"對話、推理、寫作與多模態助理",category:"聊天助理",url:"https://chatgpt.com/"},
  {id:"claude",name:"Claude",symbol:"C",description:"長文閱讀、寫作與分析",category:"聊天助理",url:"https://claude.ai/"},
  {id:"gemini",name:"Gemini",symbol:"G",description:"Google AI 助理與多模態功能",category:"聊天助理",url:"https://gemini.google.com/"},
  {id:"perplexity",name:"Perplexity",symbol:"P",description:"網路搜尋、研究與來源整理",category:"搜尋研究",url:"https://www.perplexity.ai/"},
  {id:"meta-muse",name:"Meta AI / Muse",symbol:"M",description:"Meta AI 服務；Muse 入口依地區與產品提供情況而異",category:"聊天助理",url:"https://www.meta.ai/"},
  {id:"copilot",name:"Microsoft Copilot",symbol:"⌘",description:"Microsoft AI 助理與工作流程",category:"工作與創作",url:"https://copilot.microsoft.com/"},
  {id:"deepseek",name:"DeepSeek",symbol:"DS",description:"通用對話、推理與程式協助",category:"聊天助理",url:"https://chat.deepseek.com/"},
  {id:"grok",name:"Grok",symbol:"X",description:"xAI 對話助理",category:"聊天助理",url:"https://grok.com/"},
  {id:"mistral",name:"Le Chat",symbol:"L",description:"Mistral AI 對話助理",category:"聊天助理",url:"https://chat.mistral.ai/"},
  {id:"huggingface",name:"Hugging Face",symbol:"HF",description:"探索開源模型與示範應用",category:"其他",url:"https://huggingface.co/"},
  {id:"notebooklm",name:"NotebookLM",symbol:"N",description:"以自己的來源資料進行研究整理",category:"搜尋研究",url:"https://notebooklm.google.com/"},
  {id:"poe",name:"Poe",symbol:"Po",description:"多種第三方機器人入口；留意各自條款",category:"其他",url:"https://poe.com/"}
];

const grid = document.querySelector("#aiGrid");
const search = document.querySelector("#searchInput");
const filters = document.querySelector("#filters");
const count = document.querySelector("#resultCount");
const empty = document.querySelector("#emptyState");
const favoritesOnly = document.querySelector("#favoritesOnly");
const dialog = document.querySelector("#settingsDialog");
let activeFilter = "全部";
let onlyFavorites = false;
let favorites = new Set(JSON.parse(localStorage.getItem("aihub-favorites") || "[]"));

function saveFavorites(){ localStorage.setItem("aihub-favorites", JSON.stringify([...favorites])); }
function render(){
  const q = search.value.trim().toLowerCase();
  const shown = SERVICES.filter(s => {
    const matchesFilter = activeFilter === "全部" || s.category === activeFilter;
    const matchesSearch = [s.name,s.description,s.category].join(" ").toLowerCase().includes(q);
    const matchesFavorite = !onlyFavorites || favorites.has(s.id);
    return matchesFilter && matchesSearch && matchesFavorite;
  });
  grid.innerHTML = shown.map(s => `
    <article class="ai-card">
      <a class="card-link" href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="開啟 ${s.name} 官方網站">
        <div class="card-top"><div class="ai-symbol">${s.symbol}</div></div>
        <h4>${escapeHTML(s.name)}</h4><p>${escapeHTML(s.description)}</p>
        <div class="card-bottom"><span class="category">${escapeHTML(s.category)}</span><span class="launch">開啟 ↗</span></div>
      </a>
      <button class="star ${favorites.has(s.id)?"saved":""}" data-star="${s.id}" aria-label="${favorites.has(s.id)?"取消收藏":"加入收藏"}" title="${favorites.has(s.id)?"取消收藏":"加入收藏"}">${favorites.has(s.id)?"★":"☆"}</button>
    </article>`).join("");
  count.textContent = `顯示 ${shown.length} 個服務`;
  empty.classList.toggle("hidden", shown.length !== 0);
}
function escapeHTML(value){return value.replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
filters.addEventListener("click", e => {
  const btn=e.target.closest("[data-filter]"); if(!btn)return;
  activeFilter=btn.dataset.filter;
  filters.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
  render();
});
search.addEventListener("input",render);
favoritesOnly.addEventListener("click",()=>{
  onlyFavorites=!onlyFavorites;
  favoritesOnly.classList.toggle("active",onlyFavorites);
  favoritesOnly.setAttribute("aria-pressed",String(onlyFavorites));
  favoritesOnly.textContent=onlyFavorites?"★ 顯示全部":"☆ 只看收藏";
  render();
});
grid.addEventListener("click",e=>{
  const star=e.target.closest("[data-star]"); if(!star)return;
  e.preventDefault(); e.stopPropagation();
  const id=star.dataset.star;
  favorites.has(id)?favorites.delete(id):favorites.add(id);
  saveFavorites(); render();
});
document.querySelector("#settingsBtn").addEventListener("click",()=>dialog.showModal());
document.querySelector("#closeSettings").addEventListener("click",()=>dialog.close());
document.querySelector("#clearFavorites").addEventListener("click",()=>{
  favorites.clear();saveFavorites();render();dialog.close();
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
render();
