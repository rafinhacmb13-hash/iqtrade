const STORAGE_KEYS = {
  risk: "iqAuxRiskV3",
  diary: "iqAuxDiaryV3",
  plan: "iqAuxPlanV3",
  settings: "iqAuxSettingsV3"
};

const BRL = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const assetData = [
  {
    id: "EURUSD",
    name: "EUR/USD",
    type: "Forex",
    risk: "Baixo/Médio",
    riskLevel: 1,
    baseScore: 72,
    beginner: true,
    sessions: [
      { start: "04:00", end: "07:30", weight: 20, label: "Londres ativa" },
      { start: "09:00", end: "12:30", weight: 28, label: "Londres + Nova York" },
      { start: "14:00", end: "16:30", weight: 10, label: "Nova York com liquidez moderada" }
    ],
    bestHours: "04:00–07:30 e 09:00–12:30",
    liquidity: "Muito boa em Londres e no cruzamento Londres/Nova York.",
    description: "Ativo mais equilibrado para estudo. Normalmente tem melhor liquidez, movimentos mais técnicos e spread competitivo.",
    tips: ["Melhor para iniciante", "Evite notícia de USD/EUR", "Bom para operar tendência curta", "Observe DXY"],
    correlations: [
      "Correlação negativa comum com DXY: dólar forte tende a pressionar EUR/USD.",
      "Pode reagir a juros, inflação e discursos do BCE/Fed.",
      "Compare com GBP/USD para confirmar força ou fraqueza do dólar."
    ],
    avoid: ["Payroll, CPI, FOMC, decisão de juros do BCE/Fed.", "Mercado lateral sem amplitude.", "Operar fora de Londres/Nova York."],
    orientation: "Prioridade para observar quando o perfil é conservador ou iniciante."
  },
  {
    id: "GBPUSD",
    name: "GBP/USD",
    type: "Forex",
    risk: "Médio/Alto",
    riskLevel: 2,
    baseScore: 66,
    beginner: false,
    sessions: [
      { start: "04:00", end: "07:30", weight: 24, label: "Londres ativa" },
      { start: "09:00", end: "12:00", weight: 22, label: "Londres + Nova York" }
    ],
    bestHours: "04:00–07:30 e 09:00–12:00",
    liquidity: "Boa, mas mais agressivo que EUR/USD.",
    description: "Par mais volátil, com bons movimentos, mas exige controle emocional maior.",
    tips: ["Volátil", "Bom para rompimentos", "Cuidado com falso rompimento", "Observe EUR/USD"],
    correlations: [
      "Costuma acompanhar parte do movimento do EUR/USD quando o driver é dólar.",
      "Reage forte a dados do Reino Unido e Banco da Inglaterra.",
      "DXY forte pode pressionar o par para baixo."
    ],
    avoid: ["Notícias do Reino Unido.", "Entradas atrasadas após candle muito grande.", "Conta pequena com mão alta."],
    orientation: "Usar somente se já estiver confortável com volatilidade."
  },
  {
    id: "USDJPY",
    name: "USD/JPY",
    type: "Forex",
    risk: "Médio",
    riskLevel: 2,
    baseScore: 61,
    beginner: true,
    sessions: [
      { start: "21:00", end: "03:00", weight: 18, label: "Ásia/Tóquio" },
      { start: "09:00", end: "11:30", weight: 14, label: "Nova York / dólar" }
    ],
    bestHours: "21:00–03:00 e 09:00–11:30",
    liquidity: "Boa na Ásia e em eventos ligados ao dólar/juros dos EUA.",
    description: "Ativo sensível a dólar, juros dos EUA e mercado japonês. Pode ser técnico, mas muda de ritmo conforme sessão.",
    tips: ["Bom na sessão asiática", "Observe juros dos EUA", "Evite horário morto", "Movimento limpo quando tem driver"],
    correlations: [
      "Pode acompanhar DXY quando o movimento é dólar.",
      "Sensível aos rendimentos dos Treasuries dos EUA.",
      "Pode reagir a falas/intervenções do Banco do Japão."
    ],
    avoid: ["Horário sem volume entre sessões.", "Notícia de juros EUA/Japão.", "Entrar contra movimento forte de dólar."],
    orientation: "Boa alternativa fora do horário europeu."
  },
  {
    id: "XAUUSD",
    name: "Gold / Ouro",
    type: "Commodity",
    risk: "Alto",
    riskLevel: 3,
    baseScore: 62,
    beginner: false,
    sessions: [
      { start: "09:00", end: "12:30", weight: 24, label: "Dólar + metais ativos" },
      { start: "14:00", end: "16:30", weight: 18, label: "Nova York" }
    ],
    bestHours: "09:00–12:30 e 14:00–16:30",
    liquidity: "Alta, mas com variações bruscas.",
    description: "Ativo forte para volatilidade. Pode dar boas oportunidades, mas exige stop curto e disciplina.",
    tips: ["Muito volátil", "Observe DXY", "Observe juros dos EUA", "Evite notícia forte"],
    correlations: [
      "Frequentemente tem relação inversa com DXY.",
      "Pode cair quando juros reais dos EUA sobem.",
      "Pode subir em aversão a risco/geopolítica."
    ],
    avoid: ["CPI, FOMC, Payroll e falas do Fed.", "Candle gigante sem pullback.", "Conta pequena com entrada alta."],
    orientation: "Somente para perfil intermediário/agressivo."
  },
  {
    id: "SP500",
    name: "S&P 500",
    type: "Índice",
    risk: "Médio/Alto",
    riskLevel: 2,
    baseScore: 64,
    beginner: false,
    sessions: [
      { start: "10:30", end: "12:30", weight: 24, label: "Abertura dos EUA" },
      { start: "15:00", end: "16:45", weight: 14, label: "Tarde dos EUA" }
    ],
    bestHours: "10:30–12:30 e 15:00–16:45",
    liquidity: "Boa durante o pregão regular dos EUA.",
    description: "Índice amplo dos EUA. Melhor observar após abertura oficial, quando há liquidez real.",
    tips: ["Melhor após abertura EUA", "Observe Nasdaq", "Cuidado com notícias macro", "Bom para tendência"],
    correlations: [
      "Costuma acompanhar Nasdaq quando o driver é apetite por risco.",
      "Pode ter relação inversa com VIX.",
      "Reage a juros, inflação, resultados e Fed."
    ],
    avoid: ["Antes da abertura oficial dos EUA.", "CPI/FOMC/Payroll.", "Final de pregão com reversões bruscas."],
    orientation: "Bom para intermediário; evitar se estiver muito acelerado."
  },
  {
    id: "NASDAQ",
    name: "Nasdaq",
    type: "Índice",
    risk: "Alto",
    riskLevel: 3,
    baseScore: 60,
    beginner: false,
    sessions: [
      { start: "10:30", end: "12:15", weight: 24, label: "Abertura dos EUA" },
      { start: "15:00", end: "16:30", weight: 12, label: "Tarde dos EUA" }
    ],
    bestHours: "10:30–12:15 e 15:00–16:30",
    liquidity: "Alta na abertura dos EUA, mas muito agressivo.",
    description: "Índice tecnológico, rápido e emocional. Pode acelerar muito em poucos minutos.",
    tips: ["Agressivo", "Cuidado com candle grande", "Observe S&P 500", "Use risco menor"],
    correlations: [
      "Forte correlação com S&P 500 em dias direcionais.",
      "Sensível a juros dos EUA e ações de tecnologia.",
      "VIX alto pode aumentar movimentos falsos."
    ],
    avoid: ["Perfil iniciante.", "Notícias de inflação/juros.", "Operar contra tendência forte."],
    orientation: "Somente para perfil agressivo e com mão reduzida."
  },
  {
    id: "WTI",
    name: "WTI / Petróleo",
    type: "Commodity",
    risk: "Alto",
    riskLevel: 3,
    baseScore: 54,
    beginner: false,
    sessions: [
      { start: "10:00", end: "12:00", weight: 18, label: "Energia EUA" },
      { start: "14:30", end: "16:30", weight: 14, label: "Nova York" }
    ],
    bestHours: "10:00–12:00 e 14:30–16:30",
    liquidity: "Boa em horário americano, mas sensível a notícias de estoque e OPEP.",
    description: "Commodity de energia com movimentos fortes por notícia e estoque.",
    tips: ["Volátil", "Observe notícias de estoque", "Cuidado com gaps", "Não operar sem driver"],
    correlations: [
      "Pode influenciar CAD em pares como USD/CAD.",
      "Reage a dados de estoque, OPEP e geopolítica.",
      "Pode acompanhar sentimento de commodities."
    ],
    avoid: ["Dia de inventário de petróleo.", "Notícias de guerra/OPEP.", "Candle sem liquidez."],
    orientation: "Somente se você aceita volatilidade alta."
  },
  {
    id: "BTC",
    name: "Bitcoin",
    type: "Cripto",
    risk: "Muito alto",
    riskLevel: 4,
    baseScore: 45,
    beginner: false,
    sessions: [
      { start: "00:00", end: "23:59", weight: 7, label: "24h, mas risco constante" }
    ],
    bestHours: "24h, preferir períodos com maior volume global",
    liquidity: "Alta, mas com gaps, spikes e ruído forte.",
    description: "Cripto opera 24h, mas tem risco elevado e movimentos imprevisíveis.",
    tips: ["Muito volátil", "Evite alavancagem", "Notícias mexem muito", "Não é ideal para iniciante"],
    correlations: [
      "Pode acompanhar apetite por risco global.",
      "Pode reagir a Nasdaq em alguns períodos.",
      "Sensível a notícias regulatórias e fluxos de ETF/cripto."
    ],
    avoid: ["Alavancagem alta.", "Fim de semana com baixa liquidez.", "Notícia regulatória/cripto."],
    orientation: "Evitar em modo seguro."
  },
  {
    id: "OTC",
    name: "OTC",
    type: "Sintético",
    risk: "Muito alto",
    riskLevel: 5,
    baseScore: 20,
    beginner: false,
    sessions: [
      { start: "00:00", end: "23:59", weight: 2, label: "Disponível conforme plataforma" }
    ],
    bestHours: "Não recomendado como prioridade",
    liquidity: "Não representa o mercado real tradicional.",
    description: "Ativos OTC podem não ter a mesma transparência de mercado aberto. Use no máximo para estudo.",
    tips: ["Evitar", "Sem mercado real claro", "Não usar para recuperar loss", "Risco emocional alto"],
    correlations: [
      "Correlação real limitada ou pouco confiável.",
      "Não usar como confirmação de mercado tradicional.",
      "Pode ter comportamento diferente do ativo original."
    ],
    avoid: ["Sempre que houver mercado real aberto.", "Após loss.", "Quando estiver operando emocionalmente."],
    orientation: "Evitar para dinheiro real."
  }
];

function $(id) {
  return document.getElementById(id);
}

function money(value) {
  return BRL.format(Number(value || 0));
}

function pad(num) {
  return String(num).padStart(2, "0");
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function nowInSaoPaulo() {
  const parts = new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    weekday: "long"
  }).formatToParts(new Date());

  const map = {};
  for (const p of parts) map[p.type] = p.value;

  return {
    hour: Number(map.hour),
    minute: Number(map.minute),
    second: Number(map.second),
    hhmm: `${map.hour}:${map.minute}`,
    fullTime: `${map.hour}:${map.minute}:${map.second}`,
    dateText: `${capitalize(map.weekday)}, ${map.day}/${map.month}/${map.year}`,
    minutes: Number(map.hour) * 60 + Number(map.minute)
  };
}

function capitalize(text) {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
}

function getSessionName(minutes) {
  if (inWindow(minutes, "21:00", "03:00")) return "Ásia / Tóquio";
  if (inWindow(minutes, "04:00", "08:30")) return "Londres";
  if (inWindow(minutes, "09:00", "12:30")) return "Londres + Nova York";
  if (inWindow(minutes, "10:30", "17:00")) return "Estados Unidos";
  if (inWindow(minutes, "17:00", "20:59")) return "Fim de dia / liquidez menor";
  return "Horário neutro";
}

function inWindow(currentMin, start, end) {
  const s = toMinutes(start);
  const e = toMinutes(end);
  if (s <= e) return currentMin >= s && currentMin <= e;
  return currentMin >= s || currentMin <= e;
}

function scoreAsset(asset, options = {}) {
  const now = nowInSaoPaulo();
  let score = asset.baseScore;
  let sessionLabel = "Fora do melhor horário";

  const activeSession = asset.sessions.find(s => inWindow(now.minutes, s.start, s.end));
  if (activeSession) {
    score += activeSession.weight;
    sessionLabel = activeSession.label;
  } else {
    score -= 18;
  }

  const profile = options.profile || $("profileSelect")?.value || "iniciante";
  const newsRisk = options.newsRisk || $("newsRisk")?.value || "none";
  const protectionMode = options.protectionMode || $("protectionMode")?.value || "safe";
  const operationType = options.operationType || $("operationType")?.value || "observacao";

  if (profile === "conservador") {
    if (asset.riskLevel === 1) score += 12;
    if (asset.riskLevel >= 3) score -= 28;
  }

  if (profile === "iniciante") {
    if (asset.beginner) score += 10;
    if (asset.riskLevel >= 3) score -= 24;
    if (asset.riskLevel >= 4) score -= 34;
  }

  if (profile === "intermediario") {
    if (asset.riskLevel <= 2) score += 6;
    if (asset.riskLevel >= 4) score -= 18;
  }

  if (profile === "agressivo") {
    if (asset.riskLevel === 3) score += 8;
    if (asset.riskLevel >= 4) score -= 10;
  }

  if (protectionMode === "safe") {
    if (["BTC", "OTC"].includes(asset.id)) score -= 45;
    if (asset.riskLevel >= 3) score -= 10;
  }

  if (protectionMode === "balanced") {
    if (asset.id === "OTC") score -= 35;
    if (asset.id === "BTC") score -= 10;
  }

  if (newsRisk === "medium") {
    if (["XAUUSD", "NASDAQ", "SP500", "WTI", "GBPUSD"].includes(asset.id)) score -= 15;
    else score -= 6;
  }

  if (newsRisk === "high") {
    if (["XAUUSD", "NASDAQ", "SP500", "WTI", "GBPUSD", "EURUSD", "USDJPY"].includes(asset.id)) score -= 38;
    else score -= 20;
  }

  if (operationType === "binaria") {
    if (asset.riskLevel >= 3) score -= 12;
    if (asset.id === "EURUSD") score += 6;
  }

  if (operationType === "cfd") {
    if (asset.riskLevel >= 3) score -= 12;
    if (asset.id === "OTC") score -= 50;
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  let status = "Evitar";
  if (score >= 78) status = "Boa prioridade";
  else if (score >= 62) status = "Observável";
  else if (score >= 45) status = "Aguardar";
  else status = "Evitar";

  return { score, sessionLabel, status, now };
}

function rankedAssets() {
  const options = {
    profile: $("profileSelect")?.value,
    newsRisk: $("newsRisk")?.value,
    protectionMode: $("protectionMode")?.value,
    operationType: $("operationType")?.value
  };

  return assetData
    .map(asset => ({ ...asset, scan: scoreAsset(asset, options) }))
    .sort((a, b) => b.scan.score - a.scan.score);
}

function updateClock() {
  const now = nowInSaoPaulo();
  $("heroClock").textContent = now.fullTime;
  $("heroDate").textContent = now.dateText;
}

function updateScanner() {
  updateClock();
  const ranking = rankedAssets();
  const best = ranking[0];
  const scan = best.scan;
  const session = getSessionName(scan.now.minutes);

  $("sessionBadge").textContent = session;
  $("bestScore").textContent = `${scan.score}/100`;
  $("bestMeterBar").style.width = `${scan.score}%`;
  $("bestAssetName").textContent = best.name;
  $("bestAssetSubtitle").textContent = `${best.type} • ${best.description}`;
  $("bestLiquidity").textContent = liquidityShort(best);
  $("bestRisk").textContent = best.risk;
  $("bestWindow").textContent = best.bestHours;
  $("bestReason").innerHTML = buildBestReason(best, scan);
  $("bestAction").textContent = buildAction(best, scan);
  $("bestActionBox").className = `action-box ${scan.score < 45 ? "danger" : ""}`;

  renderTopThreeCards(ranking.slice(0, 3));
  renderAssetList("alternativesList", ranking.slice(3, 6), false);
  renderAssetList("avoidList", ranking.slice(-3).reverse(), true);
  renderRankingTable(ranking);
  renderScheduleCards();
  updateSelectedAssetAnalysis();
  updateRiskStatus();
}

function liquidityShort(asset) {
  if (asset.id === "OTC") return "Baixa confiança";
  if (asset.id === "BTC") return "Alta/instável";
  if (asset.riskLevel === 1) return "Alta";
  if (asset.riskLevel === 2) return "Boa";
  return "Alta, mas volátil";
}

function buildBestReason(asset, scan) {
  const newsRisk = $("newsRisk").value;
  const protectionMode = $("protectionMode").value;
  let reason = `<strong>${asset.name}</strong> está com nota <strong>${scan.score}/100</strong> porque o horário atual combina com: <strong>${scan.sessionLabel}</strong>.`;
  reason += ` Liquidez: ${asset.liquidity}`;

  if (newsRisk === "high") {
    reason += ` <br><strong>Aviso:</strong> você marcou notícia forte. O sistema reduziu a pontuação dos ativos sensíveis.`;
  } else if (newsRisk === "medium") {
    reason += ` <br><strong>Aviso:</strong> notícia média marcada. Operar com mão menor ou apenas observar.`;
  }

  if (protectionMode === "safe") {
    reason += ` <br>Modo seguro ativo: OTC, cripto e ativos muito agressivos recebem penalidade.`;
  }

  return reason;
}

function buildAction(asset, scan) {
  if (scan.score >= 78) return "Pode ser o melhor ativo para acompanhar agora. Aguarde setup claro, respeite a entrada máxima e não opere notícia forte.";
  if (scan.score >= 62) return "Observável, mas sem forçar entrada. Use mão menor e só opere se o setup estiver limpo.";
  if (scan.score >= 45) return "Aguardar. O horário ou risco não está ideal. Melhor observar do que clicar por ansiedade.";
  return "Evitar agora. Priorize estudo, diário ou aguarde uma sessão com liquidez melhor.";
}

function renderAssetList(containerId, items, danger = false) {
  const el = $(containerId);
  el.innerHTML = items.map(item => `
    <div class="asset-item">
      <div>
        <strong>${item.name}</strong><br>
        <span>${item.scan.status} • ${item.scan.sessionLabel}</span>
      </div>
      <strong>${item.scan.score}</strong>
    </div>
  `).join("");
}
function renderTopThreeCards(items) {
  const el = $("topThreeCards");
  if (!el) return;
  el.innerHTML = items.map((item, index) => {
    const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉";
    const label = index === 0 ? "Melhor agora" : index === 1 ? "2ª opção" : "3ª opção";
    const action = buildAction(item, item.scan);
    return `
      <article class="top-three-card ${index === 0 ? "leader" : ""}">
        <div class="top-three-head">
          <span>${medal} ${label}</span>
          <strong>${item.scan.score}/100</strong>
        </div>
        <h4>${item.name}</h4>
        <p>${item.type} • ${item.scan.status}</p>
        <div class="mini-meter"><div style="width:${item.scan.score}%"></div></div>
        <div class="top-three-meta">
          <span><b>Liquidez:</b> ${liquidityShort(item)}</span>
          <span><b>Risco:</b> ${item.risk}</span>
          <span><b>Horário:</b> ${item.bestHours}</span>
        </div>
        <div class="top-three-reason">
          ${item.scan.sessionLabel}. ${action}
        </div>
      </article>
    `;
  }).join("");
}


function renderRankingTable(ranking) {
  const tbody = $("rankingTableBody");
  if (!tbody) return;
  tbody.innerHTML = ranking.map((item, index) => `
    <tr>
      <td><strong>#${index + 1}</strong></td>
      <td><strong>${item.name}</strong><br><span class="muted">${item.type}</span></td>
      <td><strong>${item.scan.score}/100</strong><br><span class="muted">${item.scan.status}</span></td>
      <td>${item.risk}</td>
      <td>${item.bestHours}</td>
      <td>${item.correlations[0]}</td>
      <td>${item.orientation}</td>
    </tr>
  `).join("");

  $("rankingUpdated").textContent = `Atualizado às ${nowInSaoPaulo().fullTime}`;
}

function renderScheduleCards() {
  const wrap = $("scheduleCards");
  if (!wrap || wrap.dataset.rendered === "1") return;
  wrap.innerHTML = assetData.map(asset => `
    <div class="schedule-card">
      <h3>${asset.name}</h3>
      <p><strong>Tipo:</strong> ${asset.type}</p>
      <p><strong>Melhor liquidez:</strong> ${asset.bestHours}</p>
      <p><strong>Risco:</strong> ${asset.risk}</p>
    </div>
  `).join("");
  wrap.dataset.rendered = "1";
}

function getRiskConfig() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.risk) || "{}");
  return {
    capital: Number($("capitalInput")?.value || saved.capital || 0),
    risk: Number($("riskInput")?.value || saved.risk || 1),
    dailyStop: Number($("dailyStopInput")?.value || saved.dailyStop || 3),
    weeklyStop: Number($("weeklyStopInput")?.value || saved.weeklyStop || 6),
    payout: Number($("payoutInput")?.value || saved.payout || 80),
    margin: Number($("marginInput")?.value || saved.margin || 15)
  };
}

function loadRiskConfig() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.risk) || "{}");
  if ($("capitalInput")) $("capitalInput").value = saved.capital ?? "";
  if ($("riskInput")) $("riskInput").value = saved.risk ?? 1;
  if ($("dailyStopInput")) $("dailyStopInput").value = saved.dailyStop ?? 3;
  if ($("weeklyStopInput")) $("weeklyStopInput").value = saved.weeklyStop ?? 6;
  if ($("payoutInput")) $("payoutInput").value = saved.payout ?? 80;
  if ($("marginInput")) $("marginInput").value = saved.margin ?? 15;
  calculateRisk();
}

function calculateRisk() {
  const cfg = getRiskConfig();
  const maxEntry = cfg.capital * (cfg.risk / 100);
  const dailyStop = cfg.capital * (cfg.dailyStop / 100);
  const weeklyStop = cfg.capital * (cfg.weeklyStop / 100);
  const margin = cfg.capital * (cfg.margin / 100);
  const breakEven = cfg.payout > 0 ? 100 / (1 + cfg.payout / 100) : 0;

  $("maxEntryResult").textContent = money(maxEntry);
  $("dailyStopResult").textContent = money(dailyStop);
  $("weeklyStopResult").textContent = money(weeklyStop);
  $("marginResult").textContent = money(margin);
  $("breakEvenResult").textContent = `${breakEven.toFixed(2).replace(".", ",")}%`;

  $("tradeAmount").placeholder = maxEntry > 0 ? `Sugestão: ${money(maxEntry)}` : "Ex: 5";
  $("tradePayout").value = $("tradePayout").value || cfg.payout;
  updateRiskStatus();
}

function saveRiskConfig() {
  localStorage.setItem(STORAGE_KEYS.risk, JSON.stringify(getRiskConfig()));
  flashButton($("saveRiskBtn"), "Salvo!");
  updateScanner();
}

function getDiary() {
  return JSON.parse(localStorage.getItem(STORAGE_KEYS.diary) || "[]");
}

function saveDiary(items) {
  localStorage.setItem(STORAGE_KEYS.diary, JSON.stringify(items));
}

function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = pad(now.getMonth() + 1);
  const d = pad(now.getDate());
  return `${y}-${m}-${d}`;
}

function currentTimeInput() {
  const n = nowInSaoPaulo();
  return `${pad(n.hour)}:${pad(n.minute)}`;
}

function calcTradePnl(result, amount, payout) {
  amount = Number(amount || 0);
  payout = Number(payout || 0) / 100;
  if (result === "win") return amount * payout;
  if (result === "loss" || result === "erro") return -amount;
  return 0;
}

function addTrade() {
  const trade = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    date: $("tradeDate").value || todayIso(),
    time: $("tradeTime").value || currentTimeInput(),
    asset: $("tradeAsset").value,
    result: $("tradeResult").value,
    amount: Number($("tradeAmount").value || 0),
    payout: Number($("tradePayout").value || getRiskConfig().payout || 80),
    note: $("tradeNote").value.trim()
  };

  trade.pnl = calcTradePnl(trade.result, trade.amount, trade.payout);

  const diary = getDiary();
  diary.unshift(trade);
  saveDiary(diary);
  $("tradeNote").value = "";
  renderDiary();
  updateRiskStatus();
}

function renderDiary() {
  const diary = getDiary();
  const tbody = $("diaryTableBody");
  if (!tbody) return;

  tbody.innerHTML = diary.map(t => `
    <tr>
      <td>${t.date}</td>
      <td>${t.time}</td>
      <td><strong>${t.asset}</strong></td>
      <td>${labelResult(t.result)}</td>
      <td>${money(t.amount)}</td>
      <td><strong>${money(t.pnl)}</strong></td>
      <td>${escapeHtml(t.note || "-")}</td>
      <td><button class="delete-row-btn" data-delete="${t.id}">Excluir</button></td>
    </tr>
  `).join("");

  tbody.querySelectorAll("[data-delete]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.delete;
      saveDiary(getDiary().filter(t => t.id !== id));
      renderDiary();
      updateRiskStatus();
    });
  });

  updateDiarySummary();
}

function labelResult(result) {
  const labels = {
    win: "Win",
    loss: "Loss",
    zero: "Zero",
    erro: "Erro operacional"
  };
  return labels[result] || result;
}

function updateDiarySummary() {
  const diary = getDiary();
  const wins = diary.filter(t => t.result === "win").length;
  const valid = diary.filter(t => ["win", "loss", "erro"].includes(t.result)).length;
  const total = diary.reduce((s, t) => s + Number(t.pnl || 0), 0);
  const today = diary.filter(t => t.date === todayIso()).reduce((s, t) => s + Number(t.pnl || 0), 0);
  const winRate = valid ? (wins / valid * 100) : 0;

  $("sumTrades").textContent = diary.length;
  $("sumWinRate").textContent = `${winRate.toFixed(1).replace(".", ",")}%`;
  $("sumTotal").textContent = money(total);
  $("sumToday").textContent = money(today);

  const cfg = getRiskConfig();
  const stop = cfg.capital * (cfg.dailyStop / 100);
  const advice = $("diaryAdvice");

  if (!cfg.capital) {
    advice.textContent = "Configure seu capital para o sistema comparar seu resultado com o stop diário.";
    advice.className = "notice";
  } else if (today <= -stop && stop > 0) {
    advice.innerHTML = "<strong>Stop diário atingido.</strong> Pare de operar hoje. O próximo clique tende a ser emocional.";
    advice.className = "notice danger";
  } else if (today < 0) {
    advice.innerHTML = "Dia negativo, mas dentro do limite. Reduza a mão e evite recuperar prejuízo.";
    advice.className = "notice";
  } else {
    advice.innerHTML = "Dia controlado. Continue respeitando o plano e não aumente a mão por confiança excessiva.";
    advice.className = "notice";
  }
}

function updateRiskStatus() {
  const cfg = getRiskConfig();
  const diary = getDiary();
  const today = diary.filter(t => t.date === todayIso()).reduce((s, t) => s + Number(t.pnl || 0), 0);
  const stop = cfg.capital * (cfg.dailyStop / 100);
  const status = $("todayRiskStatus");

  $("todayPnl").textContent = money(today);
  $("todayStop").textContent = cfg.capital ? money(stop) : "--";

  if (!cfg.capital) {
    status.textContent = "Configure seu capital na calculadora para ativar o controle de stop.";
    status.className = "risk-status neutral";
    return;
  }

  if (today <= -stop && stop > 0) {
    status.textContent = "Stop diário atingido. Pare de operar hoje.";
    status.className = "risk-status danger";
  } else if (today <= -stop * 0.7) {
    status.textContent = "Você está perto do stop diário. Reduza risco ou encerre a sessão.";
    status.className = "risk-status warning";
  } else if (today < 0) {
    status.textContent = "Dia negativo, mas ainda dentro do plano. Evite recuperação emocional.";
    status.className = "risk-status warning";
  } else {
    status.textContent = "Dentro do plano. Continue respeitando o valor máximo por operação.";
    status.className = "risk-status good";
  }
}

function populateSelects() {
  const selects = ["assetSelect", "tradeAsset", "planAsset"];
  selects.forEach(id => {
    const el = $(id);
    if (!el) return;
    el.innerHTML = assetData.map(a => `<option value="${a.id}">${a.name}</option>`).join("");
  });
}

function updateSelectedAssetAnalysis() {
  const selected = $("assetSelect")?.value || assetData[0].id;
  const asset = assetData.find(a => a.id === selected) || assetData[0];
  const scan = scoreAsset(asset);

  $("assetTitle").textContent = asset.name;
  $("assetTypeBadge").textContent = asset.type;
  $("assetDescription").textContent = asset.description;
  $("assetCurrentScore").textContent = `${scan.score}/100`;
  $("assetCurrentStatus").textContent = scan.status;
  $("assetBestHours").textContent = asset.bestHours;

  $("assetTips").innerHTML = asset.tips.map(t => `<span>${t}</span>`).join("");
  $("assetCorrelations").innerHTML = asset.correlations.map(c => `<div>${c}</div>`).join("");
  $("assetLiquidity").innerHTML = [
    asset.liquidity,
    `Sessão atual: ${scan.sessionLabel}.`,
    `Orientação: ${asset.orientation}`
  ].map(x => `<div>${x}</div>`).join("");
  $("assetAvoid").innerHTML = asset.avoid.map(a => `<div>${a}</div>`).join("");
}

function exportCsv() {
  const diary = getDiary();
  if (!diary.length) {
    alert("Nenhuma operação registrada para exportar.");
    return;
  }

  const headers = ["data", "hora", "ativo", "resultado", "entrada", "payout", "pl", "observacao"];
  const rows = diary.map(t => [
    t.date,
    t.time,
    t.asset,
    labelResult(t.result),
    String(t.amount).replace(".", ","),
    String(t.payout).replace(".", ","),
    String(Number(t.pnl || 0).toFixed(2)).replace(".", ","),
    `"${String(t.note || "").replace(/"/g, '""')}"`
  ]);

  const csv = [headers.join(";"), ...rows.map(r => r.join(";"))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `diario-iq-auxiliar-${todayIso()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

function savePlan() {
  const plan = {
    asset: $("planAsset").value,
    maxOps: $("maxOpsPlan").value,
    target: $("dailyTargetPlan").value,
    reason: $("stopReasonPlan").value,
    notes: $("planNotes").value
  };
  localStorage.setItem(STORAGE_KEYS.plan, JSON.stringify(plan));
  flashButton($("savePlanBtn"), "Plano salvo!");
}

function loadPlan() {
  const plan = JSON.parse(localStorage.getItem(STORAGE_KEYS.plan) || "{}");
  if (plan.asset) $("planAsset").value = plan.asset;
  if (plan.maxOps) $("maxOpsPlan").value = plan.maxOps;
  if (plan.target) $("dailyTargetPlan").value = plan.target;
  if (plan.reason) $("stopReasonPlan").value = plan.reason;
  if (plan.notes) $("planNotes").value = plan.notes;
}

function updateChecklistStatus() {
  const checks = Array.from(document.querySelectorAll(".preCheck"));
  const checked = checks.filter(c => c.checked).length;
  const status = $("checkStatus");

  if (checked === checks.length) {
    status.textContent = "Checklist completo. Operação liberada dentro do plano, desde que respeite o stop.";
    status.className = "check-status ok";
  } else {
    status.textContent = `${checked}/${checks.length} itens marcados. Não opere se ainda houver item pendente.`;
    status.className = "check-status";
  }
}

function resetChecklist() {
  document.querySelectorAll(".preCheck").forEach(c => c.checked = false);
  updateChecklistStatus();
}

function saveSettings() {
  const settings = {
    profile: $("profileSelect").value,
    newsRisk: $("newsRisk").value,
    protectionMode: $("protectionMode").value,
    operationType: $("operationType").value
  };
  localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
}

function loadSettings() {
  const settings = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || "{}");
  if (settings.profile) $("profileSelect").value = settings.profile;
  if (settings.newsRisk) $("newsRisk").value = settings.newsRisk;
  if (settings.protectionMode) $("protectionMode").value = settings.protectionMode;
  if (settings.operationType) $("operationType").value = settings.operationType;
}

function flashButton(btn, text) {
  const old = btn.textContent;
  btn.textContent = text;
  setTimeout(() => btn.textContent = old, 1100);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, s => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[s]));
}

function bindEvents() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      $(`tab-${btn.dataset.tab}`).classList.add("active");
      updateScanner();
    });
  });

  ["profileSelect", "newsRisk", "protectionMode", "operationType"].forEach(id => {
    $(id).addEventListener("change", () => {
      saveSettings();
      updateScanner();
    });
  });

  ["capitalInput", "riskInput", "dailyStopInput", "weeklyStopInput", "payoutInput", "marginInput"].forEach(id => {
    $(id).addEventListener("input", calculateRisk);
  });

  $("saveRiskBtn").addEventListener("click", saveRiskConfig);
  $("refreshNowBtn").addEventListener("click", updateScanner);
  $("assetSelect").addEventListener("change", updateSelectedAssetAnalysis);
  $("addTradeBtn").addEventListener("click", addTrade);
  $("exportCsvBtn").addEventListener("click", exportCsv);
  $("clearDiaryBtn").addEventListener("click", () => {
    if (confirm("Deseja apagar todo o diário?")) {
      saveDiary([]);
      renderDiary();
      updateRiskStatus();
    }
  });

  $("savePlanBtn").addEventListener("click", savePlan);
  $("resetChecklistBtn").addEventListener("click", resetChecklist);
  document.querySelectorAll(".preCheck").forEach(c => c.addEventListener("change", updateChecklistStatus));
}

function init() {
  populateSelects();
  loadSettings();
  loadRiskConfig();
  loadPlan();

  $("tradeDate").value = todayIso();
  $("tradeTime").value = currentTimeInput();

  bindEvents();
  renderDiary();
  updateChecklistStatus();
  updateScanner();

  setInterval(updateScanner, 30000);
  setInterval(updateClock, 1000);
}

document.addEventListener("DOMContentLoaded", init);


/* Navegação extra dos botões da identidade visual */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-tab-shortcut]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab-shortcut");
      const tab = document.querySelector(`.tab-btn[data-tab="${target}"]`);
      if (tab) {
        tab.click();
        document.querySelector(".tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});


/* ===== Módulo OTC / Binário ===== */
const otcBinaryData = [
  {
    id: "OTC_EURUSD",
    name: "EUR/USD OTC",
    marketRef: "EUR/USD real + DXY",
    type: "OTC Forex",
    risk: "Alto",
    riskLevel: 3,
    baseScore: 68,
    stability: "Alta para estudo",
    sessions: [
      { start: "18:30", end: "23:30", weight: 18, label: "Pós-mercado / OTC mais observado" },
      { start: "00:00", end: "03:00", weight: 10, label: "Madrugada com menor ruído" },
      { start: "12:30", end: "14:00", weight: 6, label: "Janela intermediária" }
    ],
    bestHours: "18:30–23:30 e 00:00–03:00",
    description: "OTC mais equilibrado para estudo porque replica um par principal, mas não deve ser tratado como mercado real.",
    tips: ["Começar por este no modo estudo", "Preferir expiração 5m", "Evitar martingale", "Observar DXY apenas como referência"],
    correlations: ["Referência externa: EUR/USD real e DXY.", "Quando o dólar real está muito volátil, o OTC pode ficar menos confiável para leitura.", "Compare com GBP/USD OTC para confirmar se o movimento é dólar ou ruído."],
    liquidity: ["Boa estabilidade visual quando o candle respeita regiões.", "Evite operar quando o gráfico estiver com velas muito picotadas.", "Para 1 minuto, reduzir entrada e exigir setup mais limpo."],
    avoid: ["Depois de 2 losses seguidos.", "Quando a vela rompe e volta várias vezes na mesma região.", "Quando payout estiver abaixo de 75%."],
    orientation: "Melhor OTC para observar primeiro no perfil defensivo."
  },
  {
    id: "OTC_GBPUSD",
    name: "GBP/USD OTC",
    marketRef: "GBP/USD real + DXY",
    type: "OTC Forex",
    risk: "Alto/Muito alto",
    riskLevel: 4,
    baseScore: 61,
    stability: "Média",
    sessions: [
      { start: "18:30", end: "22:30", weight: 17, label: "Pós-mercado com movimento" },
      { start: "04:00", end: "07:00", weight: 8, label: "Londres real como referência" }
    ],
    bestHours: "18:30–22:30",
    description: "OTC mais agressivo, com candles rápidos e falsos rompimentos. Melhor para quem já tem controle emocional.",
    tips: ["Volátil", "Melhor em retração", "Cuidado com 1m", "Não aumentar mão após loss"],
    correlations: ["Referência externa: GBP/USD real, EUR/USD real e DXY.", "Pode andar junto com EUR/USD OTC quando o movimento é dólar.", "Se EUR/USD estiver lateral e GBP/USD acelerado, pode ser ruído."],
    liquidity: ["Movimento costuma ser mais forte, mas menos limpo.", "Usar menos valor por entrada do que no EUR/USD OTC.", "Evitar entradas atrasadas após candle grande."],
    avoid: ["Perfil iniciante ou ansioso.", "Candle de força sem pullback.", "Payout baixo com expiração curta."],
    orientation: "Boa opção só quando EUR/USD OTC está travado."
  },
  {
    id: "OTC_USDJPY",
    name: "USD/JPY OTC",
    marketRef: "USD/JPY real + juros EUA",
    type: "OTC Forex",
    risk: "Médio/Alto",
    riskLevel: 3,
    baseScore: 64,
    stability: "Boa",
    sessions: [
      { start: "21:00", end: "03:30", weight: 20, label: "Ásia / referência JPY" },
      { start: "18:00", end: "20:30", weight: 9, label: "Início de noite" }
    ],
    bestHours: "21:00–03:30",
    description: "Pode ser mais técnico no período asiático. Bom para observar quando pares europeus estão ruins.",
    tips: ["Bom à noite", "Respeitar suporte/resistência", "Evitar notícias de juros", "Expiração 5m é mais segura"],
    correlations: ["Referência externa: USD/JPY real, DXY e Treasuries dos EUA.", "Pode reagir quando o dólar real está direcional.", "Compare com EUR/USD para entender se o dólar está forte."],
    liquidity: ["Boa leitura visual na noite/madrugada.", "Melhor quando as velas têm corpo e deixam regiões claras.", "Evitar lateralização curta de 1 minuto."],
    avoid: ["Falas do BoJ/Fed.", "Mercado sem amplitude.", "Operar contra movimento forte."],
    orientation: "Boa opção defensiva no horário noturno."
  },
  {
    id: "OTC_EURJPY",
    name: "EUR/JPY OTC",
    marketRef: "EUR/JPY real + EUR/USD + USD/JPY",
    type: "OTC Cruzado",
    risk: "Alto",
    riskLevel: 4,
    baseScore: 56,
    stability: "Média",
    sessions: [
      { start: "21:00", end: "02:30", weight: 16, label: "Noite / JPY em foco" },
      { start: "04:00", end: "07:00", weight: 12, label: "Europa como referência" }
    ],
    bestHours: "21:00–02:30 e 04:00–07:00",
    description: "Cruzado mais sensível, útil quando EUR/USD e USD/JPY mostram direção, mas exige cautela.",
    tips: ["Confirmar dois pares", "Evitar lateral", "Bom para tendência curta", "Não usar como primeiro ativo"],
    correlations: ["Observar EUR/USD e USD/JPY reais/OTC.", "Se EUR/USD e USD/JPY estiverem divergentes, o cruzado pode ficar sujo.", "JPY forte costuma pressionar EUR/JPY."],
    liquidity: ["Leitura moderada; precisa de regiões mais claras.", "Melhor em tendência do que em congestão.", "Evite operar no meio da faixa."],
    avoid: ["Quando os pares base estão sem direção.", "Entradas contra tendência.", "Sequência de candles pequenos."],
    orientation: "Somente como alternativa, não como principal."
  },
  {
    id: "OTC_AUDUSD",
    name: "AUD/USD OTC",
    marketRef: "AUD/USD real + commodities + China",
    type: "OTC Forex",
    risk: "Médio/Alto",
    riskLevel: 3,
    baseScore: 58,
    stability: "Média/Boa",
    sessions: [
      { start: "21:00", end: "02:00", weight: 18, label: "Ásia/Oceania" },
      { start: "18:30", end: "22:00", weight: 10, label: "Noite" }
    ],
    bestHours: "21:00–02:00",
    description: "Alternativa para horário asiático. Pode ter comportamento mais lento e técnico em algumas janelas.",
    tips: ["Bom na noite", "Menos agressivo que GBP", "Confirmar tendência", "Evitar notícia da China/Austrália"],
    correlations: ["Referência externa: AUD/USD real, DXY e sentimento de commodities.", "Pode reagir a notícias da China e Austrália.", "Compare com NZD/USD se disponível na plataforma."],
    liquidity: ["Pode ser limpo quando há direção clara.", "Evite quando as velas ficam muito pequenas.", "Preferir 5m ou 15m para reduzir ruído."],
    avoid: ["Dados da China/Austrália.", "Mercado muito lateral.", "Payout abaixo do mínimo definido."],
    orientation: "Boa alternativa noturna para quem não quer GBP/USD OTC."
  },
  {
    id: "OTC_XAUUSD",
    name: "Gold OTC",
    marketRef: "XAU/USD real + DXY + juros EUA",
    type: "OTC Commodity",
    risk: "Muito alto",
    riskLevel: 5,
    baseScore: 43,
    stability: "Baixa/Média",
    sessions: [
      { start: "09:00", end: "12:30", weight: 10, label: "Ouro real como referência" },
      { start: "18:30", end: "21:30", weight: 7, label: "Pós-mercado com cuidado" }
    ],
    bestHours: "Somente com cautela; preferir 09:00–12:30 para referência real",
    description: "Ativo agressivo. Pode ser tentador pelo movimento, mas aumenta muito o risco emocional e de entrada atrasada.",
    tips: ["Muito agressivo", "Entrada menor", "Evitar 1m", "Não usar para recuperar"],
    correlations: ["Referência externa: ouro real, DXY e juros dos EUA.", "Dólar forte pode pressionar ouro, mas OTC não replica perfeitamente.", "Notícias macro aumentam o risco de ruído."],
    liquidity: ["Movimento forte, porém menos previsível.", "Exigir região clara e vela de confirmação.", "Reduzir entrada se insistir em estudar."],
    avoid: ["Notícia forte EUA.", "Após loss.", "Conta pequena com mão cheia.", "Expiração de 1 minuto."],
    orientation: "Evitar para perfil defensivo; apenas estudo avançado."
  },
  {
    id: "OTC_BTCUSD",
    name: "Bitcoin OTC",
    marketRef: "BTC real + Nasdaq/sentimento",
    type: "OTC Cripto",
    risk: "Muito alto",
    riskLevel: 5,
    baseScore: 37,
    stability: "Instável",
    sessions: [
      { start: "00:00", end: "23:59", weight: 3, label: "24h, mas instável" }
    ],
    bestHours: "Sem janela segura; usar apenas estudo",
    description: "Risco muito alto e comportamento instável. Não é recomendado como prioridade para operação binária.",
    tips: ["Evitar no real", "Sem martingale", "Alta volatilidade", "Apenas estudo"],
    correlations: ["Referência externa: Bitcoin real, Nasdaq e apetite por risco.", "Notícias cripto podem criar movimentos erráticos.", "OTC pode se descolar do mercado real."],
    liquidity: ["Alta movimentação não significa boa leitura.", "Muitas armadilhas em rompimentos curtos.", "Não é ideal para quem está começando."],
    avoid: ["Quase sempre em conta real.", "Fim de semana com ruído.", "Notícia cripto/regulação.", "Tentativa de recuperar prejuízo."],
    orientation: "Evitar como prioridade."
  }
];

function saoPauloDayOfWeek() {
  return new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" })).getDay();
}

function scoreOtcAsset(asset) {
  const now = nowInSaoPaulo();
  const profile = $("otcProfileSelect")?.value || "defensivo";
  const expiry = $("otcExpirySelect")?.value || "5m";
  const payout = Number($("otcPayoutInput")?.value || 80);
  let score = asset.baseScore;
  let sessionLabel = "Fora da melhor janela OTC";

  const active = asset.sessions.find(s => inWindow(now.minutes, s.start, s.end));
  if (active) {
    score += active.weight;
    sessionLabel = active.label;
  } else {
    score -= 10;
  }

  const day = saoPauloDayOfWeek();
  const isWeekend = day === 0 || day === 6;
  if (isWeekend) {
    if (["OTC_EURUSD", "OTC_USDJPY", "OTC_AUDUSD"].includes(asset.id)) score += 8;
    if (["OTC_XAUUSD", "OTC_BTCUSD"].includes(asset.id)) score -= 8;
  }

  if (profile === "defensivo") {
    if (["OTC_EURUSD", "OTC_USDJPY", "OTC_AUDUSD"].includes(asset.id)) score += 10;
    if (asset.riskLevel >= 4) score -= 22;
    if (asset.riskLevel >= 5) score -= 26;
  }

  if (profile === "equilibrado") {
    if (asset.riskLevel <= 3) score += 8;
    if (asset.riskLevel >= 5) score -= 18;
  }

  if (profile === "agressivo") {
    if (asset.riskLevel === 4) score += 8;
    if (asset.riskLevel >= 5) score -= 10;
  }

  if (expiry === "blitz") {
    score -= 24;
    sessionLabel += " • Blitz aumenta ruído e não é indicado como principal";
    if (asset.riskLevel >= 3) score -= 10;
    if (asset.riskLevel >= 4) score -= 12;
    if (profile === "defensivo") score -= 12;
  } else if (expiry === "1m") {
    score -= 8;
    if (asset.riskLevel >= 4) score -= 10;
  } else if (expiry === "5m") {
    score += 7;
  } else if (expiry === "15m") {
    if (asset.riskLevel <= 3) score += 5;
    if (asset.riskLevel >= 5) score -= 5;
  }

  if (payout < 70) score -= 25;
  else if (payout < 75) score -= 15;
  else if (payout >= 85) score += 5;

  const globalNews = $("newsRisk")?.value || "none";
  if (globalNews === "high") score -= 18;
  if (globalNews === "medium") score -= 8;

  score = Math.max(0, Math.min(100, Math.round(score)));
  let status = "Evitar";
  if (score >= 78) status = "Melhor para observar";
  else if (score >= 64) status = "Observável";
  else if (score >= 48) status = "Aguardar";

  return { score, status, sessionLabel, now, isWeekend };
}

function rankedOtcAssets() {
  return otcBinaryData
    .map(asset => ({ ...asset, scan: scoreOtcAsset(asset) }))
    .sort((a, b) => b.scan.score - a.scan.score);
}

function renderOtcTop3(items) {
  const el = $("otcTopThreeCards");
  if (!el) return;
  el.innerHTML = items.map((item, index) => {
    const medal = index === 0 ? "🥇" : index === 1 ? "🥈" : "🥉";
    const label = index === 0 ? "Melhor OTC agora" : index === 1 ? "2ª opção OTC" : "3ª opção OTC";
    const warn = item.riskLevel >= 5 ? '<div class="otc-warning-line">Risco muito alto: usar apenas para estudo ou com entrada reduzida.</div>' : '';
    return `
      <article class="top-three-card ${index === 0 ? "otc-leader" : ""}">
        <div class="top-three-head">
          <span>${medal} ${label}</span>
          <strong>${item.scan.score}/100</strong>
        </div>
        <h4>${item.name}</h4>
        <p>${item.type} • ${item.scan.status}</p>
        <div class="mini-meter"><div style="width:${item.scan.score}%"></div></div>
        <div class="top-three-meta">
          <span><b>Janela:</b> ${item.bestHours}</span>
          <span><b>Risco:</b> ${item.risk}</span>
          <span><b>Leitura:</b> ${item.stability}</span>
          <span><b>Referência:</b> ${item.marketRef}</span>
        </div>
        <div class="top-three-reason">
          ${item.scan.sessionLabel}. ${item.orientation}
        </div>
        ${warn}
      </article>
    `;
  }).join("");
}

function renderOtcMath() {
  const entry = Number($("otcEntryInput")?.value || 0);
  const payout = Number($("otcPayoutInput")?.value || 80);
  const win = entry * (payout / 100);
  const breakEven = payout > 0 ? 100 / (1 + payout / 100) : 0;

  if ($("otcEntryResult")) $("otcEntryResult").textContent = money(entry);
  if ($("otcWinResult")) $("otcWinResult").textContent = money(win);
  if ($("otcLossResult")) $("otcLossResult").textContent = money(-entry);
  if ($("otcBreakEven")) $("otcBreakEven").textContent = `${breakEven.toFixed(2).replace(".", ",")}% mínimo`;
  if ($("otcBreakEvenResult")) $("otcBreakEvenResult").textContent = `${breakEven.toFixed(2).replace(".", ",")}%`;

  const advice = $("otcMathAdvice");
  if (!advice) return;
  const expiry = $("otcExpirySelect")?.value || "5m";
  if (expiry === "blitz") {
    advice.innerHTML = "<strong>Blitz selecionado:</strong> modo de altíssimo risco. Para suporte/resistência, use apenas demo ou valor simbólico; não é indicado como estratégia principal.";
    advice.className = "notice danger";
  } else if (payout < 70) {
    advice.innerHTML = "<strong>Payout baixo.</strong> Você precisa acertar muito para compensar. Melhor aguardar payout maior.";
    advice.className = "notice danger";
  } else if (payout < 75) {
    advice.innerHTML = "Payout aceitável apenas com setup muito limpo. Evite overtrade.";
    advice.className = "notice";
  } else {
    advice.innerHTML = "Payout dentro de uma faixa mais usável. Mesmo assim, respeite entrada máxima e stop diário.";
    advice.className = "notice";
  }
}

function updateOtcSelectedAnalysis() {
  const selected = $("otcAssetSelect")?.value || otcBinaryData[0].id;
  const asset = otcBinaryData.find(a => a.id === selected) || otcBinaryData[0];
  const scan = scoreOtcAsset(asset);
  if (!$("otcAssetTitle")) return;
  $("otcAssetTitle").textContent = asset.name;
  $("otcAssetDescription").textContent = asset.description;
  $("otcAssetScore").textContent = `${scan.score}/100`;
  $("otcAssetProfile").textContent = scan.status;
  $("otcAssetHours").textContent = asset.bestHours;
  $("otcAssetTips").innerHTML = asset.tips.map(t => `<span>${t}</span>`).join("");
  $("otcAssetCorrelation").innerHTML = asset.correlations.map(c => `<div>${c}</div>`).join("");
  $("otcAssetLiquidity").innerHTML = asset.liquidity.map(c => `<div>${c}</div>`).join("");
  $("otcAssetAvoid").innerHTML = asset.avoid.map(c => `<div>${c}</div>`).join("");
}

function updateOtcPanel() {
  if (!$("otcTopThreeCards")) return;
  const ranking = rankedOtcAssets();
  const best = ranking[0];
  $("otcSessionBadge").textContent = getSessionName(nowInSaoPaulo().minutes);
  $("otcBestTitle").textContent = `${best.name} lidera o Top 3 OTC agora`;
  $("otcBestSubtitle").textContent = `${best.type} • ${best.scan.status} • ${best.scan.sessionLabel}`;
  const expiry = $("otcExpirySelect")?.value || "5m";
  $("otcMainAdvice").textContent = expiry === "blitz"
    ? "Blitz não é indicado como modo principal para suporte/resistência. Use apenas demo/estudo ou valor simbólico, sem martingale."
    : best.scan.score >= 78
      ? "Acompanhar somente se o setup estiver limpo, com payout aceitável e entrada dentro do limite calculado."
      : best.scan.score >= 64
        ? "Observável, mas sem forçar entrada. Melhor aguardar região clara e confirmação."
        : "Condição fraca para OTC. Priorize estudo, diário ou aguarde outra janela.";
  $("otcActionBox").className = `action-box ${best.scan.score < 50 ? "danger" : ""}`;
  renderOtcTop3(ranking.slice(0, 3));
  renderOtcMath();
  updateOtcSelectedAnalysis();
}

/* Substitui populateSelects para incluir também OTC no Diário/Plano sem perder os ativos principais */
function populateSelects() {
  const mainOptions = assetData.map(a => `<option value="${a.id}">${a.name}</option>`).join("");
  const otcOptions = typeof otcBinaryData !== "undefined"
    ? `<optgroup label="OTC / Binário">${otcBinaryData.map(a => `<option value="${a.id}">${a.name}</option>`).join("")}</optgroup>`
    : "";

  ["assetSelect"].forEach(id => {
    const el = $(id);
    if (el) el.innerHTML = mainOptions;
  });

  ["tradeAsset", "planAsset"].forEach(id => {
    const el = $(id);
    if (el) el.innerHTML = `<optgroup label="Ativos principais">${mainOptions}</optgroup>${otcOptions}`;
  });

  const otcSelect = $("otcAssetSelect");
  if (otcSelect) {
    otcSelect.innerHTML = otcBinaryData.map(a => `<option value="${a.id}">${a.name}</option>`).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const otcIds = ["otcProfileSelect", "otcExpirySelect", "otcPayoutInput", "otcEntryInput", "otcAssetSelect"];
  otcIds.forEach(id => {
    const el = $(id);
    if (el) el.addEventListener("input", updateOtcPanel);
    if (el) el.addEventListener("change", updateOtcPanel);
  });
  const refresh = $("refreshOtcBtn");
  if (refresh) refresh.addEventListener("click", updateOtcPanel);
  updateOtcPanel();
  setInterval(updateOtcPanel, 30000);
});
