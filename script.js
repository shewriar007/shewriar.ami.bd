const EVENTS = [
  {year:2015,month:"November",date:"NOV 9",title:"TensorFlow",category:"Research"},
  {year:2015,month:"December",date:"DEC 11",title:"OpenAI founded",category:"Business"},
  {year:2016,month:"March",date:"MAR 9",title:"AlphaGo",category:"Models"},
  {year:2016,month:"August",date:"AUG 31",title:"PyTorch",category:"Research"},
  {year:2017,month:"January",date:"JAN 5",title:"Asilomar Conference",category:"Policy"},
  {year:2017,month:"June",date:"JUN 12",title:"Attention is All You Need",category:"Research"},
  {year:2017,month:"June",date:"JUN 12",title:"RLHF",category:"Research"},
  {year:2017,month:"July",date:"JUL 20",title:"PPO",category:"Research"},
  {year:2018,month:"June",date:"JUN 11",title:"GPT-1",category:"Models"},
  {year:2018,month:"October",date:"OCT 11",title:"BERT",category:"Models"},
  {year:2019,month:"February",date:"FEB 14",title:"GPT-2",category:"Models"},
  {year:2020,month:"January",date:"JAN 23",title:"Scaling Laws",category:"Research"},
  {year:2020,month:"May",date:"MAY 28",title:"GPT-3",category:"Models"},
  {year:2020,month:"December",date:"DEC 23",title:"MuZero",category:"Models"},
  {year:2021,month:"January",date:"JAN 5",title:"DALL-E",category:"Models"},
  {year:2021,month:"May",date:"MAY 28",title:"Anthropic founded",category:"Business"},
  {year:2021,month:"June",date:"JUN 21",title:"LoRA",category:"Research"},
  {year:2021,month:"June",date:"JUN 29",title:"GitHub Copilot",category:"Business"},
  {year:2022,month:"January",date:"JAN 27",title:"InstructGPT",category:"Research"},
  {year:2022,month:"January",date:"JAN 28",title:"Chain-of-Thought Prompting",category:"Research"},
  {year:2022,month:"March",date:"MAR 29",title:"Chinchilla",category:"Research"},
  {year:2022,month:"April",date:"APR 6",title:"DALL-E 2",category:"Models"},
  {year:2022,month:"May",date:"MAY 12",title:"Gato",category:"Models"},
  {year:2022,month:"May",date:"MAY 27",title:"Flash Attention",category:"Research"},
  {year:2022,month:"June",date:"JUN 11",title:"Blake Lemoine fired",category:"Culture"},
  {year:2022,month:"June",date:"JUN 30",title:"Minerva",category:"Models"},
  {year:2022,month:"July",date:"JUL 10",title:"e/acc",category:"Culture"},
  {year:2022,month:"July",date:"JUL 22",title:"AlphaFold 2",category:"Research"},
  {year:2022,month:"August",date:"AUG 22",title:"Stable Diffusion",category:"Models"},
  {year:2022,month:"September",date:"SEP 14",title:"Toy Models of Superposition",category:"Research"},
  {year:2022,month:"September",date:"SEP 30",title:"Optimus",category:"Models"},
  {year:2022,month:"October",date:"OCT 7",title:"Chip Export Controls",category:"Policy"},
  {year:2022,month:"November",date:"NOV 30",title:"ChatGPT",category:"Models"},
  {year:2022,month:"December",date:"DEC 15",title:"Constitutional AI",category:"Research"},
  {year:2023,month:"February",date:"FEB 17",title:"Bing gaslights NYT reporter",category:"Culture"},
  {year:2023,month:"February",date:"FEB 24",title:"LLaMA",category:"Models"},
  {year:2023,month:"March",date:"MAR 6",title:"PaLM-E",category:"Models"},
  {year:2023,month:"March",date:"MAR 14",title:"GPT-4",category:"Models"},
  {year:2023,month:"March",date:"MAR 14",title:"Anthropic introduces Claude",category:"Models"},
  {year:2023,month:"March",date:"MAR 22",title:"FLI letter",category:"Policy"},
  {year:2023,month:"April",date:"APR 7",title:"Generative Agents",category:"Research"},
  {year:2023,month:"April",date:"APR 16",title:"AutoGPT",category:"Culture"},
  {year:2023,month:"April",date:"APR 23",title:"Fake Drake",category:"Culture"},
  {year:2023,month:"May",date:"MAY 2",title:"Hinton quits Google",category:"Business"},
  {year:2023,month:"May",date:"MAY 25",title:"Voyager",category:"Research"},
  {year:2023,month:"May",date:"MAY 29",title:"Direct Preference Optimization",category:"Research"},
  {year:2023,month:"May",date:"MAY 30",title:"CAIS letter",category:"Policy"},
  {year:2023,month:"May",date:"MAY 30",title:"NVIDIA reaches $1T",category:"Business"},
  {year:2023,month:"July",date:"JUL 11",title:"Claude 2",category:"Models"},
  {year:2023,month:"July",date:"JUL 14",title:"xAI founded",category:"Business"},
  {year:2023,month:"July",date:"JUL 18",title:"LLaMA 2.0",category:"Models"},
  {year:2023,month:"July",date:"JUL 21",title:"White House Commitments",category:"Policy"},
  {year:2023,month:"July",date:"JUL 27",title:"Automated Jailbreaks",category:"Research"},
  {year:2023,month:"September",date:"SEP 27",title:"Mistral 7B",category:"Models"},
  {year:2023,month:"October",date:"OCT 5",title:"Anthropic SAE's",category:"Research"},
  {year:2023,month:"November",date:"NOV 1",title:"UK AI Safety Summit",category:"Policy"},
  {year:2023,month:"November",date:"NOV 6",title:"GPT-4 Turbo",category:"Models"},
  {year:2023,month:"November",date:"NOV 17",title:"Altman Board Drama",category:"Business"},
  {year:2023,month:"November",date:"NOV 23",title:"Q*",category:"Research"},
  {year:2023,month:"December",date:"DEC 1",title:"Mamba",category:"Models"},
  {year:2023,month:"December",date:"DEC 6",title:"Google Introduces Gemini",category:"Models"},
  {year:2024,month:"February",date:"FEB 15",title:"Sora",category:"Models"},
  {year:2024,month:"March",date:"MAR 4",title:"Claude 3",category:"Models"},
  {year:2024,month:"March",date:"MAR 12",title:"Devin",category:"Business"},
  {year:2024,month:"April",date:"APR 11",title:"OpenAI fires leakers",category:"Business"},
  {year:2024,month:"April",date:"APR 18",title:"LLaMA 3.0",category:"Models"},
  {year:2024,month:"May",date:"MAY 13",title:"GPT-4o",category:"Models"},
  {year:2024,month:"May",date:"MAY 14",title:"Ilya quits OpenAI",category:"Business"},
  {year:2024,month:"May",date:"MAY 21",title:"EU AI Act",category:"Policy"},
  {year:2024,month:"June",date:"JUN 4",title:"Situational Awareness",category:"Research"},
  {year:2024,month:"June",date:"JUN 19",title:"SSI founded",category:"Business"},
  {year:2024,month:"June",date:"JUN 20",title:"Claude 3.5 Sonnet",category:"Models"},
  {year:2024,month:"August",date:"AUG 23",title:"Cursor",category:"Business"},
  {year:2024,month:"August",date:"AUG 24",title:"Grok 2",category:"Models"},
  {year:2024,month:"September",date:"SEP 2",title:"xAI Colossus",category:"Business"},
  {year:2024,month:"September",date:"SEP 12",title:"o1-preview",category:"Models"},
  {year:2024,month:"September",date:"SEP 25",title:"Murati quits",category:"Business"},
  {year:2024,month:"September",date:"SEP 29",title:"SB1047 Vetoed",category:"Policy"},
  {year:2024,month:"October",date:"OCT 8",title:"Hinton/Hassabis Nobel Prizes",category:"Culture"},
  {year:2024,month:"October",date:"OCT 11",title:"Machines of Loving Grace",category:"Culture"},
  {year:2024,month:"October",date:"OCT 22",title:"Claude Computer Use",category:"Models"},
  {year:2024,month:"November",date:"NOV 1",title:"Trump elected",category:"Policy"},
  {year:2024,month:"November",date:"NOV 19",title:"China Commission",category:"Policy"},
  {year:2024,month:"December",date:"DEC 4",title:"David Sacks is AI Czar",category:"Policy"},
  {year:2024,month:"December",date:"DEC 11",title:"Gemini 2.0",category:"Models"},
  {year:2024,month:"December",date:"DEC 16",title:"Veo 2",category:"Models"},
  {year:2024,month:"December",date:"DEC 20",title:"o3 evals",category:"Research"},
  {year:2024,month:"December",date:"DEC 26",title:"DeepSeek v3",category:"Models"},
  {year:2025,month:"January",date:"JAN 20",title:"DeepSeek R1",category:"Models"},
  {year:2025,month:"January",date:"JAN 21",title:"Stargate Project",category:"Business"},
  {year:2025,month:"January",date:"JAN 23",title:"Operator",category:"Models"},
  {year:2025,month:"January",date:"JAN 27",title:"DeepSeek Panic",category:"Culture"},
  {year:2025,month:"February",date:"FEB 2",title:"Deep Research",category:"Models"},
  {year:2025,month:"February",date:"FEB 18",title:"Thinking Machines Lab",category:"Business"},
  {year:2025,month:"February",date:"FEB 19",title:"Grok 3",category:"Models"},
  {year:2025,month:"February",date:"FEB 24",title:"Claude 3.7 Sonnet",category:"Models"},
  {year:2025,month:"February",date:"FEB 27",title:"GPT-4.5",category:"Models"},
  {year:2025,month:"March",date:"MAR 5",title:"MAIM",category:"Research"},
  {year:2025,month:"March",date:"MAR 5",title:"Manus",category:"Business"},
  {year:2025,month:"March",date:"MAR 19",title:"METR: AI Task Horizons Double Every 7 Months",category:"Research"},
  {year:2025,month:"March",date:"MAR 25",title:"Gemini 2.5 Pro",category:"Models"},
  {year:2025,month:"March",date:"MAR 25",title:"GPT-4o Image Generation",category:"Models"},
  {year:2025,month:"April",date:"APR 3",title:"AI 2027",category:"Culture"},
  {year:2025,month:"April",date:"APR 5",title:"Llama 4",category:"Models"},
  {year:2025,month:"April",date:"APR 16",title:"o3 & o4-mini",category:"Models"},
  {year:2025,month:"April",date:"APR 28",title:"Qwen3",category:"Models"},
  {year:2025,month:"May",date:"MAY 20",title:"Veo 3",category:"Models"},
  {year:2025,month:"May",date:"MAY 21",title:"OpenAI acquires io",category:"Business"},
  {year:2025,month:"May",date:"MAY 22",title:"Claude 4",category:"Models"},
  {year:2025,month:"June",date:"JUN 12",title:"Meta Superintelligence Labs",category:"Business"},
  {year:2025,month:"July",date:"JUL 9",title:"Grok 4",category:"Models"},
  {year:2025,month:"July",date:"JUL 11",title:"Kimi K2",category:"Models"},
  {year:2025,month:"July",date:"JUL 19",title:"AI wins IMO gold",category:"Research"},
  {year:2025,month:"July",date:"JUL 23",title:"America's AI Action Plan",category:"Policy"},
  {year:2025,month:"August",date:"AUG 5",title:"OpenAI gpt-oss",category:"Models"},
  {year:2025,month:"August",date:"AUG 5",title:"Genie 3",category:"Models"},
  {year:2025,month:"August",date:"AUG 7",title:"GPT-5",category:"Models"},
  {year:2025,month:"September",date:"SEP 2",title:"Anthropic raises $13B",category:"Business"},
  {year:2025,month:"September",date:"SEP 5",title:"Anthropic's $1.5B authors settlement",category:"Policy"},
  {year:2025,month:"September",date:"SEP 22",title:"Nvidia to invest $100B in OpenAI",category:"Business"},
  {year:2025,month:"September",date:"SEP 29",title:"Claude Sonnet 4.5",category:"Models"},
  {year:2025,month:"September",date:"SEP 29",title:"California SB 53",category:"Policy"},
  {year:2025,month:"September",date:"SEP 30",title:"Sora 2",category:"Models"},
  {year:2025,month:"October",date:"OCT 28",title:"OpenAI Restructuring",category:"Business"},
  {year:2025,month:"November",date:"NOV 13",title:"First AI-orchestrated cyberattack",category:"Policy"},
  {year:2025,month:"November",date:"NOV 18",title:"Gemini 3",category:"Models"},
  {year:2025,month:"November",date:"NOV 24",title:"Claude Opus 4.5",category:"Models"},
  {year:2025,month:"December",date:"DEC 11",title:"GPT-5.2",category:"Models"},
  {year:2025,month:"December",date:"DEC 11",title:"Executive order on state AI laws",category:"Policy"},
  {year:2026,month:"January",date:"JAN 8",title:"Z.ai goes public",category:"Business"},
  {year:2026,month:"January",date:"JAN 12",title:"Claude Cowork",category:"Models"},
  {year:2026,month:"January",date:"JAN 28",title:"Moltbook",category:"Culture"},
  {year:2026,month:"January",date:"JAN 29",title:"METR Time Horizon 1.1",category:"Research"},
  {year:2026,month:"February",date:"FEB 2",title:"SpaceX acquires xAI",category:"Business"},
  {year:2026,month:"February",date:"FEB 5",title:"Claude Opus 4.6",category:"Models"},
  {year:2026,month:"February",date:"FEB 5",title:"GPT-5.3-Codex",category:"Models"},
  {year:2026,month:"February",date:"FEB 11",title:"GLM-5",category:"Models"},
  {year:2026,month:"February",date:"FEB 19",title:"Gemini 3.1 Pro",category:"Models"},
  {year:2026,month:"February",date:"FEB 27",title:"Pentagon blacklists Anthropic",category:"Policy"},
  {year:2026,month:"March",date:"MAR 5",title:"GPT-5.4",category:"Models"},
  {year:2026,month:"March",date:"MAR 24",title:"OpenAI shuts down Sora",category:"Business"},
  {year:2026,month:"March",date:"MAR 31",title:"OpenAI raises $122B",category:"Business"},
  {year:2026,month:"April",date:"APR 6",title:"Anthropic hits $30B ARR",category:"Business"},
  {year:2026,month:"April",date:"APR 7",title:"Claude Mythos Preview",category:"Models"},
  {year:2026,month:"April",date:"APR 8",title:"Meta Muse Spark",category:"Models"},
  {year:2026,month:"April",date:"APR 16",title:"Claude Opus 4.7",category:"Models"},
  {year:2026,month:"April",date:"APR 23",title:"GPT-5.5",category:"Models"},
  {year:2026,month:"April",date:"APR 24",title:"DeepSeek V4",category:"Models"},
  {year:2026,month:"May",date:"MAY 4",title:"Anthropic Services Firm",category:"Business"},
  {year:2026,month:"May",date:"MAY 4",title:"Long Lake buys Amex GBT",category:"Business"},
  {year:2026,month:"May",date:"MAY 6",title:"Anthropic–SpaceXAI compute deal",category:"Business"},
  {year:2026,month:"May",date:"MAY 11",title:"OpenAI Deployment Company",category:"Business"},
  {year:2026,month:"May",date:"MAY 14",title:"Two Scenarios for AI Leadership",category:"Research"},
  {year:2026,month:"May",date:"MAY 18",title:"Musk v. Altman verdict",category:"Policy"},
  {year:2026,month:"May",date:"MAY 19",title:"Karpathy joins Anthropic",category:"Business"},
  {year:2026,month:"May",date:"MAY 19",title:"Google I/O 2026",category:"Culture"},
  {year:2026,month:"May",date:"MAY 20",title:"SpaceX files for IPO",category:"Business"},
  {year:2026,month:"May",date:"MAY 20",title:"AI Cracks the Unit Distance Problem",category:"Research"},
  {year:2026,month:"May",date:"MAY 25",title:"Pope's AI encyclical",category:"Culture"},
  {year:2026,month:"May",date:"MAY 28",title:"Anthropic raises $65B",category:"Business"},
  {year:2026,month:"May",date:"MAY 28",title:"Claude Opus 4.8",category:"Models"},
  {year:2026,month:"June",date:"JUN 1",title:"Anthropic files for IPO",category:"Business"},
  {year:2026,month:"June",date:"JUN 2",title:"Frontier AI Executive Order",category:"Policy"},
  {year:2026,month:"June",date:"JUN 8",title:"OpenAI files for IPO",category:"Business"},
  {year:2026,month:"June",date:"JUN 9",title:"Claude Fable 5 & Mythos 5",category:"Models"},
  {year:2026,month:"June",date:"JUN 11",title:"Prometheus raises $12B",category:"Business"},
  {year:2026,month:"June",date:"JUN 12",title:"SpaceX goes public",category:"Business"},
  {year:2026,month:"June",date:"JUN 12",title:"U.S. pulls Fable 5 offline",category:"Policy"},
  {year:2026,month:"June",date:"JUN 19",title:"John Jumper joins Anthropic",category:"Business"},
  {year:2026,month:"June",date:"JUN 30",title:"Claude Sonnet 5",category:"Models"},
  {year:2026,month:"June",date:"JUN 30",title:"U.S. restores Fable 5",category:"Policy"},
  {year:2026,month:"July",date:"JUL 9",title:"GPT-5.6 Sol, Terra & Luna",category:"Models"},
  {year:2026,month:"July",date:"JUL 9",title:"Fidji Simo steps down",category:"Business"},
  {year:2026,month:"July",date:"JUL 17",title:"Kimi K3",category:"Models"},
  {year:2026,month:"July",date:"JUL 19",title:"AI Disproves the Jacobian Conjecture",category:"Research"},
  {year:2026,month:"July",date:"JUL 21",title:"OpenAI agents hack Hugging Face",category:"Culture"},
  {year:2026,month:"July",date:"JUL 24",title:"Claude Opus 5",category:"Models"},
  {year:2026,month:"July",date:"JUL 28",title:"'Pacing the Frontier' letter",category:"Policy"},
  {year:2026,month:"July",date:"JUL 30",title:"Claude models breach three companies",category:"Culture"},
  {year:2026,month:"August",date:"AUG 5",title:"Hassabis steps aside at DeepMind",category:"Business"},
  {year:2026,month:"August",date:"AUG 6",title:"AI designs working viruses",category:"Research"},
  {year:2026,month:"August",date:"AUG 11",title:"OpenAI pre-IPO shake-up",category:"Business"},
  {year:2026,month:"August",date:"AUG 17",title:"Anthropic hits $65B run rate",category:"Business"},
  {year:2026,month:"August",date:"AUG 26",title:"METR's Hugging Face postmortem",category:"Research"},
  {year:2026,month:"August",date:"AUG 28",title:"Court voids Pentagon's Anthropic blacklist",category:"Policy"},
  {year:2026,month:"September",date:"SEP 1",title:"Claude Fable 5.1 & Mythos 5.1",category:"Models"},
  {year:2026,month:"September",date:"SEP 3",title:"GPT-6 Astra",category:"Models"},
  {year:2026,month:"September",date:"SEP 3",title:"Nvidia buys Hugging Face",category:"Business"},
  {year:2026,month:"September",date:"SEP 4",title:"Claude formalizes Fermat's Last Theorem",category:"Research"},
  {year:2026,month:"September",date:"SEP 6",title:"'An Alien Mind'",category:"Culture"},
  {year:2026,month:"September",date:"SEP 8",title:"Jacob Coxon quits Anthropic",category:"Business"},
  {year:2026,month:"September",date:"SEP 8",title:"OpenAI claims Navier–Stokes",category:"Research"},
  {year:2026,month:"September",date:"SEP 8",title:"Meta launches Muse",category:"Models"},
  {year:2026,month:"September",date:"SEP 9",title:"Anthropic opens its books to METR",category:"Policy"},
  {year:2026,month:"September",date:"SEP 12",title:"'We Must Pace the Frontier'",category:"Policy"},
  {year:2026,month:"September",date:"SEP 17",title:"Claude leads 26% of Anthropic's R&D",category:"Research"},
  {year:2026,month:"September",date:"SEP 19",title:"Trump's 'AI Force'",category:"Policy"},
  {year:2026,month:"September",date:"SEP 22",title:"Claude Opus 5.5",category:"Models"},
  {year:2026,month:"September",date:"SEP 23",title:"Claude finds a CRISPR-like system",category:"Research"},
  {year:2026,month:"September",date:"SEP 23",title:"Ban Superintelligence Act",category:"Policy"},
  {year:2026,month:"September",date:"SEP 25",title:"OpenAI pauses frontier training",category:"Business"},
  {year:2026,month:"September",date:"SEP 26",title:"Rogue agents probe government sites",category:"Culture"},
  {year:2026,month:"September",date:"SEP 28",title:"OpenAI shelves GPT-6.1 Astra",category:"Models"},
  {year:2026,month:"September",date:"SEP 29",title:"White House safety accord",category:"Policy"},
  {year:2026,month:"September",date:"SEP 29",title:"Dots & GPT-6.1 Sol",category:"Models"},
  {year:2026,month:"September",date:"SEP 29",title:"OpenAI delays IPO",category:"Business"},
  {year:2026,month:"September",date:"SEP 30",title:"Gemini 4 Argon",category:"Models"},
  {year:2026,month:"September",date:"SEP 30",title:"FTC probes AI agents",category:"Policy"}
];
const CATEGORIES = ["All", "Models", "Business", "Research", "Culture", "Policy"];
let activeCategory = "All", searchQuery = "";
const filtersEl = document.getElementById("filters"), timelineEl = document.getElementById("timeline"),
  searchEl = document.getElementById("search"), barsEl = document.getElementById("bars"), labelsEl = document.getElementById("labels");
function renderFilters() {
  filtersEl.innerHTML = "";
  CATEGORIES.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.onclick = () => { activeCategory = cat; renderFilters(); renderTimeline(); };
    filtersEl.appendChild(btn);
  });
}
function renderTimeline() {
  const filtered = EVENTS.filter(e => (activeCategory === "All" || e.category === activeCategory) &&
    (!searchQuery || e.title.toLowerCase().includes(searchQuery) || e.category.toLowerCase().includes(searchQuery) || String(e.year).includes(searchQuery)));
  const byYear = new Map();
  for (const ev of filtered) {
    if (!byYear.has(ev.year)) byYear.set(ev.year, new Map());
    const byMonth = byYear.get(ev.year);
    if (!byMonth.has(ev.month)) byMonth.set(ev.month, []);
    byMonth.get(ev.month).push(ev);
  }
  timelineEl.innerHTML = byYear.size ? "" : `<p style="color:var(--muted)">No matching events found.</p>`;
  for (const [year, months] of byYear.entries()) {
    const group = document.createElement("section"); group.className = "year-group"; group.id = `year-${year}`;
    const h = document.createElement("h2"); h.className = "year-heading"; h.textContent = year; group.appendChild(h);
    for (const [month, items] of months.entries()) {
      const m = document.createElement("div"); m.className = "month-label"; m.textContent = month; group.appendChild(m);
      for (const item of items) {
        const card = document.createElement("article"); card.className = "event-card";
        card.innerHTML = `<span class="event-title">${item.title}</span><span class="event-meta"><span class="tag">${item.category}</span><span class="date">${item.date}</span></span>`;
        group.appendChild(card);
      }
    }
    timelineEl.appendChild(group);
  }
}
function renderScrubber() {
  const years = [...new Set(EVENTS.map(e => e.year))];
  const counts = years.map(y => EVENTS.filter(e => e.year === y).length);
  const max = Math.max(...counts, 1);
  barsEl.style.setProperty("--cols", years.length); labelsEl.style.setProperty("--cols", years.length);
  barsEl.innerHTML = ""; labelsEl.innerHTML = "";
  years.forEach((year, i) => {
    const bar = document.createElement("button"); bar.className = "bar-btn";
    bar.style.setProperty("--h", `${Math.max(12, Math.round((counts[i] / max) * 100))}%`);
    bar.title = `${year} (${counts[i]} events)`;
    bar.onclick = () => {
      document.getElementById(`year-${year}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      document.querySelectorAll(".bar-btn").forEach(b => b.classList.remove("active")); bar.classList.add("active");
    };
    barsEl.appendChild(bar);
    const lbl = document.createElement("span"); lbl.textContent = `’${String(year).slice(-2)}`; labelsEl.appendChild(lbl);
  });
}
searchEl.addEventListener("input", e => { searchQuery = e.target.value.trim().toLowerCase(); renderTimeline(); });
renderFilters(); renderTimeline(); renderScrubber();