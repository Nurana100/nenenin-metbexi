const $ = id => document.getElementById(id);
const synth = window.speechSynthesis;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const langSel = $("lang");
const log = $("log");
const statusEl = $("status");
const micBtn = $("mic");
const textBox = $("text");
const pauseBtn = $("pause");
const stopBtn = $("stop");

const TEXT = {
  en: {
    tagline: "Voice cooking with a grandmother's touch",
    readAloud: "Read answers aloud", handsfree: "Hands-free mode", theme: "Light / dark mode",
    ready: "Ready", listening: "Listening...", thinking: "Nənə is thinking...", speaking: "Speaking...",
    paused: "Paused", stopped: "Stopped", pause: "Pause", resume: "Resume", stop: "Stop",
    micTitle: "Speak", photoBtn: "Add a photo of your ingredients", send: "Send",
    placeholder: "Ask Nənə anything about cooking...",
    welcomeTitle: "What shall we cook today, dear?",
    welcomeSub: "Tap the microphone, send a photo of your fridge, or pick an idea.",
    tipTitle: "Nənə's tip of the day",
    cooking: "Cooking", noRecipe: "Ask me to cook a dish with you and the steps will appear here.",
    ingredients: "Ingredients", servings: "Servings", stepOf: "Step {n} of {m}",
    back: "Back", repeat: "Repeat", next: "Next", startTimer: "Start timer",
    save: "Save recipe", exit: "Close", allSteps: "All steps", addAll: "Add all ingredients to list",
    scaleReq: "Please make this recipe for {n} servings.",
    shopping: "Shopping list", listEmpty: 'Nothing here yet. Say "add onions to my list".',
    addPlaceholder: "Add an item", add: "Add", copy: "Copy", copied: "Copied", clear: "Clear",
    savedTitle: "Saved recipes", savedEmpty: "Save a recipe and it will wait for you here.",
    photoPrompt: "Here is a photo of my ingredients. What can I cook with them? Suggest two dishes.",
    micBlocked: "Microphone is blocked. Allow it in the address bar.",
    noSpeech: "I did not hear anything. Try again.",
    needChrome: "Voice input needs Chrome or Edge. You can still type.",
    error: "Sorry, something went wrong. Please try again.", done: "Bon appétit!"
  },
  az: {
    tagline: "Nənənin əli ilə səsli yemək bişirmə",
    readAloud: "Cavabları səsləndir", handsfree: "Əllər sərbəst rejim", theme: "İşıqlı / tünd rejim",
    ready: "Hazır", listening: "Dinləyirəm...", thinking: "Nənə düşünür...", speaking: "Danışır...",
    paused: "Fasilə", stopped: "Dayandırıldı", pause: "Fasilə", resume: "Davam et", stop: "Dayandır",
    micTitle: "Danış", photoBtn: "Məhsulların şəklini əlavə et", send: "Göndər",
    placeholder: "Nənədən yemək haqqında istədiyini soruş...",
    welcomeTitle: "Bu gün nə bişirək, balam?",
    welcomeSub: "Mikrofona toxun, soyuducunun şəklini göndər və ya fikir seç.",
    tipTitle: "Nənənin günün məsləhəti",
    cooking: "Bişirmə", noRecipe: "Mənimlə yemək bişirməyi istə, addımlar burada görünəcək.",
    ingredients: "Ərzaqlar", servings: "Porsiya", stepOf: "Addım {n} / {m}",
    back: "Geri", repeat: "Təkrar", next: "Növbəti", startTimer: "Taymeri başlat",
    save: "Resepti saxla", exit: "Bağla", allSteps: "Bütün addımlar", addAll: "Bütün ərzaqları siyahıya əlavə et",
    scaleReq: "Bu resepti {n} nəfərlik et.",
    shopping: "Alış-veriş siyahısı", listEmpty: 'Hələ boşdur. "Siyahıma soğan əlavə et" de.',
    addPlaceholder: "Əlavə et", add: "Əlavə et", copy: "Kopyala", copied: "Kopyalandı", clear: "Təmizlə",
    savedTitle: "Saxlanmış reseptlər", savedEmpty: "Resepti saxla, burada səni gözləsin.",
    photoPrompt: "Bu, əlimdəki məhsulların şəklidir. Bunlardan nə bişirə bilərəm? İki yemək təklif et.",
    micBlocked: "Mikrofon bloklanıb. Ünvan sətrindən icazə ver.",
    noSpeech: "Heç nə eşitmədim. Yenidən cəhd et.",
    needChrome: "Səsli giriş üçün Chrome və ya Edge lazımdır. Yaza bilərsən.",
    error: "Bağışla, nəsə alınmadı. Yenidən cəhd et.", done: "Nuş olsun!"
  }
};

const DONE = {
  "en-US": "Time is up: ", "az-AZ": "Vaxt bitdi: ", "tr-TR": "Süre doldu: ", "ru-RU": "Время вышло: ",
  "de-DE": "Die Zeit ist um: ", "fr-FR": "Le temps est écoulé : ", "es-ES": "Se acabó el tiempo: ",
  "it-IT": "Tempo scaduto: ", "pt-BR": "O tempo acabou: ", "zh-CN": "时间到了：", "ja-JP": "時間です：",
  "ko-KR": "시간이 다 됐어요: ", "ar-SA": "انتهى الوقت: ", "hi-IN": "समय समाप्त: "
};

const TIPS = [
  ["For fluffy plov, rinse the rice until the water runs clear, then soak it in salted water for an hour.", "Plov dənələnsin deyə düyünü suyu təmizlənənə qədər yu, sonra bir saat duzlu suda isladır."],
  ["Dissolve a pinch of saffron in warm water and pour it over the rice for the golden top layer.", "Qızılı rəng üçün isti suda əridilmiş zəfəranı düyünün üstünə əlavə et."],
  ["Dolma tastes best when the leaves are rolled tight and cooked slowly with a small plate on top.", "Dolma o zaman dadlı olur ki, yarpaqlar möhkəm bükülsün və üstünə kiçik boşqab qoyub ahəstə bişsin."],
  ["Rest your qutab dough for thirty minutes. Relaxed dough rolls out thin without tearing.", "Qutabın xəmirini otuz dəqiqə dincəlt. Dincəlmiş xəmir cırılmadan nazik açılır."],
  ["Fresh herbs make the table: dill, cilantro, basil and tarragon beside every meal.", "Süfrəni göyərti bəzəyir: şüyüd, keşniş, reyhan və tərxun hər yeməyin yanında."],
  ["Taste as you cook and salt in small steps. You can always add, but you cannot take away.", "Bişirərkən dad, duzu azaz-azaz at. Əlavə etmək olar, geri götürmək olmaz."],
  ["Brew black tea strong and serve it in an armudu glass with jam on the side.", "Çayı qüvvətli dəmlə, armudu stəkanda mürəbbə ilə süz."],
  ["Let meat rest a few minutes after cooking so the juices stay inside.", "Ətin şirəsi içində qalsın deyə, bişəndən sonra bir neçə dəqiqə dincəlməyə burax."]
];

const CHIPS = {
  en: ["Cook plov with me, step by step", "Set a timer for 10 minutes", "What can I use instead of eggs?", "How do I fold qutab?"],
  az: ["Mənimlə addım-addım plov bişir", "10 dəqiqəlik taymer qur", "Yumurta əvəzinə nə işlədə bilərəm?", "Qutabı necə bükürlər?"]
};

const CMD = {
  next: /next|continue|go on|done|növbəti|sonrakı|irəli|davam|hazırdır|oldu|sonraki|ileri|devam|tamam|дальше|следующ|далее|готово|weiter|nächste|suivant|prochaine|siguiente|sigue|avanti|prossimo|continua|próximo|seguinte|下一|继续|次|つぎ|続け|다음|계속|التالي|التالية|استمر|अगला|आगे|जारी/i,
  back: /back|previous|geri|əvvəlki|öncəki|önceki|назад|предыдущ|zurück|vorherige|précédent|retour|arrière|atrás|anterior|indietro|precedente|voltar|volta|上一|返回|前|戻|이전|뒤로|السابق|رجوع|पिछला|वापस/i,
  repeat: /repeat|again|təkrar|yenidən|bir də|tekrar|yeniden|повтор|ещё раз|еще раз|wiederhol|nochmal|répète|encore|répéter|repite|otra vez|ripeti|di nuovo|repete|de novo|repita|重复|再说|もう一度|繰り返|다시|반복|كرر|أعد|दोहराओ|फिर से/i
};

const state = {
  history: [], recipe: null, step: 0,
  list: [], saved: [], timers: [],
  listening: false, speaking: false, paused: false, thinking: false,
  handsFree: false, readAloud: true, status: "ready",
  controller: null, utter: null
};

function save(key, value) { try { localStorage.setItem("nm_" + key, JSON.stringify(value)); } catch (e) {} }
function load(key, fallback) {
  try { const v = localStorage.getItem("nm_" + key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; }
}
function uiLang() { return langSel.value.startsWith("az") ? "az" : "en"; }
function t(key, vars) {
  let s = TEXT[uiLang()][key] || TEXT.en[key] || key;
  if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  return s;
}
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
function btn(cls, text, onClick) {
  const b = el("button", cls, text);
  b.type = "button";
  b.onclick = onClick;
  return b;
}
function fmt(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0");
}

function setStatus(key) { state.status = key; statusEl.textContent = t(key); }
function updateButtons() {
  pauseBtn.disabled = !state.speaking;
  stopBtn.disabled = !(state.speaking || state.listening || state.thinking);
  pauseBtn.classList.toggle("is-paused", state.paused);
  pauseBtn.querySelector("span").textContent = state.paused ? t("resume") : t("pause");
}

function setTheme(x) { document.documentElement.dataset.theme = x; save("theme", x); }
setTheme(load("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("theme").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

let startLang = load("lang", null) || (navigator.language.startsWith("az") ? "az-AZ" : "en-US");
if (![...langSel.options].some(o => o.value === startLang)) startLang = "en-US";
langSel.value = startLang;
langSel.onchange = () => { save("lang", langSel.value); applyI18n(); };

state.readAloud = load("read", true);
$("readToggle").setAttribute("aria-pressed", String(state.readAloud));
$("readToggle").onclick = () => {
  state.readAloud = !state.readAloud;
  $("readToggle").setAttribute("aria-pressed", String(state.readAloud));
  save("read", state.readAloud);
  if (!state.readAloud) { synth.cancel(); state.utter = null; state.speaking = false; updateButtons(); }
};

function applyI18n() {
  document.documentElement.lang = uiLang();
  document.querySelectorAll("[data-i18n]").forEach(n => { n.textContent = t(n.dataset.i18n); });
  document.querySelectorAll("[data-i18n-ph]").forEach(n => { n.placeholder = t(n.dataset.i18nPh); });
  document.querySelectorAll("[data-i18n-title]").forEach(n => {
    n.title = t(n.dataset.i18nTitle);
    n.setAttribute("aria-label", t(n.dataset.i18nTitle));
  });
  setStatus(state.status);
  updateButtons();
  renderWelcome();
  renderRecipe();
  renderList();
  renderSaved();
}

function renderWelcome() {
  const w = $("welcome");
  if (!w) return;
  w.replaceChildren();
  w.insertAdjacentHTML("beforeend", '<svg class="mark big"><use href="#pom"/></svg>');
  w.append(el("h2", "", t("welcomeTitle")), el("p", "", t("welcomeSub")));
  const chips = el("div", "chips");
  CHIPS[uiLang()].forEach(c => chips.append(btn("chip", c, () => ask(c))));
  w.append(chips);
  const tip = TIPS[Math.floor(Date.now() / 864e5) % TIPS.length];
  const box = el("div", "tip");
  box.append(el("strong", "", t("tipTitle")), el("p", "", tip[uiLang() === "az" ? 1 : 0]));
  w.append(box);
}

function addMsg(cls, text, image) {
  const w = $("welcome");
  if (w) w.remove();
  const d = el("div", "msg " + cls);
  d.dir = "auto";
  if (image) {
    const img = el("img", "thumb");
    img.src = image;
    d.append(img);
  }
  d.append(document.createTextNode(text));
  log.append(d);
  log.scrollTop = log.scrollHeight;
  return d;
}
function addTyping() {
  const d = el("div", "msg bot");
  d.innerHTML = '<span class="dots"><span></span><span></span><span></span></span>';
  log.append(d);
  log.scrollTop = log.scrollHeight;
  return d;
}

function pickVoice(lang) {
  const voices = synth.getVoices();
  const base = lang.split("-")[0];
  return voices.find(v => v.lang.replace("_", "-") === lang)
    || voices.find(v => v.lang.toLowerCase().startsWith(base))
    || (base === "az" && voices.find(v => v.lang.toLowerCase().startsWith("tr")))
    || null;
}

function idleNext() {
  if (!state.thinking && !state.listening) setStatus("ready");
  updateButtons();
  if (state.handsFree) setTimeout(startListening, 350);
}

function say(text, done) {
  if (!state.readAloud || !text) {
    if (done) done(); else idleNext();
    return;
  }
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice(langSel.value);
  u.lang = v ? v.lang : langSel.value;
  if (v) u.voice = v;
  u.onend = () => {
    if (u !== state.utter) return;
    state.speaking = false; state.paused = false; state.utter = null;
    if (done) { updateButtons(); done(); } else idleNext();
  };
  u.onerror = () => {
    if (u !== state.utter) return;
    state.speaking = false; state.paused = false; state.utter = null;
    updateButtons();
  };
  state.utter = u;
  state.speaking = true;
  state.paused = false;
  setStatus("speaking");
  updateButtons();
  synth.speak(u);
}

function stopAll() {
  if (state.controller) state.controller.abort();
  synth.cancel();
  state.utter = null;
  if (SR && state.listening) { try { rec.abort(); } catch (e) {} }
  setHandsFree(false);
  state.speaking = false; state.paused = false; state.listening = false; state.thinking = false;
  micBtn.classList.remove("listening");
  setStatus("stopped");
  updateButtons();
}
stopBtn.onclick = stopAll;
pauseBtn.onclick = () => {
  if (!state.speaking) return;
  if (state.paused) { synth.resume(); state.paused = false; setStatus("speaking"); }
  else { synth.pause(); state.paused = true; setStatus("paused"); }
  updateButtons();
};

function trimHistory() {
  const h = state.history.slice(-16);
  while (h.length && h[0].role === "model") h.shift();
  return h;
}

async function ask(text, opts) {
  opts = opts || {};
  text = (text || "").trim();
  if (!text) return;
  const image = opts.image || null;
  synth.cancel();
  state.utter = null; state.speaking = false; state.paused = false;
  addMsg("you", text, image);
  state.history.push({ role: "user", text: text });
  const typing = addTyping();
  state.thinking = true;
  state.controller = new AbortController();
  setStatus("thinking");
  updateButtons();

  let data;
  try {
    const r = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ history: trimHistory(), image: image, recipe: state.recipe, lang: langSel.value }),
      signal: state.controller.signal
    });
    if (!r.ok) throw new Error("bad response");
    data = await r.json();
  } catch (e) {
    typing.remove();
    state.thinking = false;
    state.history.pop();
    if (e.name === "AbortError") { setStatus("stopped"); updateButtons(); return; }
    addMsg("bot error", t("error"));
    idleNext();
    return;
  }

  typing.remove();
  state.thinking = false;
  state.history.push({ role: "model", text: data.reply });
  addMsg("bot", data.reply);
  handleResult(data, opts);
}

function handleResult(data, opts) {
  (data.timers || []).forEach(tm => addTimer(tm.label, tm.seconds));
  if ((data.shopping_add || []).length) addToList(data.shopping_add);
  let after = null;
  if (data.recipe) {
    const keep = opts.keepStep && state.recipe && state.recipe.steps.length === data.recipe.steps.length;
    const prev = state.step;
    state.recipe = data.recipe;
    state.step = keep ? prev : 0;
    renderRecipe();
    updateWake();
    if (window.innerWidth < 900) $("recipePanel").scrollIntoView({ behavior: "smooth" });
    if (!keep) after = () => say(state.recipe.steps[0].text);
  }
  say(data.reply, after);
}

function isCommand(text) {
  const s = text.trim().toLowerCase();
  if (s.length > 24) return false;
  for (const k of ["next", "back", "repeat"]) {
    if (CMD[k].test(s)) {
      if (k === "next") gotoStep(state.step + 1);
      else if (k === "back") gotoStep(state.step - 1);
      else gotoStep(state.step);
      return true;
    }
  }
  return false;
}
function handleUtterance(text) {
  if (state.recipe && isCommand(text)) return;
  ask(text);
}
function submitText() {
  const v = textBox.value;
  textBox.value = "";
  handleUtterance(v);
}
$("send").onclick = submitText;
textBox.addEventListener("keydown", e => { if (e.key === "Enter") submitText(); });

function gotoStep(i) {
  const steps = state.recipe.steps;
  if (i >= steps.length) { say(t("done")); return; }
  if (i < 0) i = 0;
  state.step = i;
  renderRecipe();
  say(steps[i].text);
}
function scale(n) {
  if (n < 1 || n > 24) return;
  ask(t("scaleReq", { n: n }), { keepStep: true });
}

function renderRecipe() {
  const body = $("recipeBody");
  const prevDetails = body.querySelector(".allsteps");
  const wasOpen = prevDetails ? prevDetails.open : false;
  body.replaceChildren();
  const r = state.recipe;
  save("current", r ? { recipe: r, step: state.step } : null);
  if (!r) { body.append(el("p", "empty", t("noRecipe"))); return; }

  body.append(el("h3", "r-title", r.title));
  const sv = el("div", "servings");
  sv.append(el("span", "", t("servings")), btn("step-btn", "−", () => scale(r.servings - 1)),
    el("strong", "", String(r.servings)), btn("step-btn", "+", () => scale(r.servings + 1)));
  body.append(sv);

  if (r.ingredients.length) {
    const det = el("details");
    det.open = state.step === 0;
    det.append(el("summary", "", t("ingredients")));
    const ul = el("ul", "ing");
    r.ingredients.forEach(i => {
      const li = el("li");
      li.append(el("span", "", i.item), el("span", "amt", i.amount));
      ul.append(li);
    });
    det.append(ul);
    det.append(btn("btn small", t("addAll"), () => addToList(r.ingredients.map(i => (i.amount ? i.amount + " " : "") + i.item))));
    body.append(det);
  }

  const s = r.steps[state.step];
  const card = el("div", "stepcard");
  card.append(el("div", "stepno", t("stepOf", { n: state.step + 1, m: r.steps.length })));
  const bar = el("div", "bar");
  const fill = el("span");
  fill.style.width = ((state.step + 1) / r.steps.length * 100) + "%";
  bar.append(fill);
  card.append(bar, el("p", "steptext", s.text));
  if (s.timer_seconds > 0) {
    card.append(btn("btn gold", t("startTimer") + " · " + fmt(s.timer_seconds * 1000), () => addTimer(r.title, s.timer_seconds)));
  }
  const nav = el("div", "stepnav");
  nav.append(btn("btn", t("back"), () => gotoStep(state.step - 1)),
    btn("btn", t("repeat"), () => gotoStep(state.step)),
    btn("btn primary", t("next"), () => gotoStep(state.step + 1)));
  card.append(nav);
  body.append(card);

  const all = el("details", "allsteps");
  all.open = wasOpen;
  all.append(el("summary", "", t("allSteps")));
  const ol = el("ol");
  r.steps.forEach((st, i) => {
    const li = el("li", i === state.step ? "on" : "", st.text);
    li.onclick = () => gotoStep(i);
    ol.append(li);
  });
  all.append(ol);
  body.append(all);

  const actions = el("div", "row");
  actions.append(btn("btn small", t("save"), () => {
    if (!state.saved.some(x => x.title === r.title)) state.saved.push(JSON.parse(JSON.stringify(r)));
    save("saved", state.saved);
    renderSaved();
  }), btn("btn small", t("exit"), () => {
    state.recipe = null; state.step = 0;
    synth.cancel(); state.utter = null; state.speaking = false;
    renderRecipe(); updateWake(); idleNext();
  }));
  body.append(actions);
}

function addToList(items) {
  items.forEach(raw => {
    const text = String(raw).trim();
    if (text && !state.list.some(x => x.text.toLowerCase() === text.toLowerCase())) state.list.push({ text: text, done: false });
  });
  save("list", state.list);
  renderList();
}
function renderList() {
  const box = $("listBody");
  box.replaceChildren();
  if (!state.list.length) { box.append(el("p", "empty", t("listEmpty"))); return; }
  const ul = el("ul", "items");
  state.list.forEach((it, i) => {
    const li = el("li", it.done ? "done" : "");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = it.done;
    cb.onchange = () => { it.done = cb.checked; save("list", state.list); renderList(); };
    li.append(cb, el("span", "", it.text), btn("x", "×", () => { state.list.splice(i, 1); save("list", state.list); renderList(); }));
    ul.append(li);
  });
  box.append(ul);
}
$("addForm").onsubmit = e => {
  e.preventDefault();
  addToList([$("addItem").value]);
  $("addItem").value = "";
};
$("copyList").onclick = async () => {
  const txt = state.list.filter(x => !x.done).map(x => "• " + x.text).join("\n");
  if (!txt) return;
  try {
    await navigator.clipboard.writeText(txt);
    const b = $("copyList");
    b.textContent = t("copied");
    setTimeout(() => { b.textContent = t("copy"); }, 1500);
  } catch (e) {}
};
$("clearList").onclick = () => { state.list = []; save("list", state.list); renderList(); };

function renderSaved() {
  const box = $("savedBody");
  box.replaceChildren();
  if (!state.saved.length) { box.append(el("p", "empty", t("savedEmpty"))); return; }
  const ul = el("ul", "items");
  state.saved.forEach((r, i) => {
    const li = el("li");
    li.append(btn("link", r.title, () => openRecipe(r)),
      btn("x", "×", () => { state.saved.splice(i, 1); save("saved", state.saved); renderSaved(); }));
    ul.append(li);
  });
  box.append(ul);
}
function openRecipe(r) {
  state.recipe = JSON.parse(JSON.stringify(r));
  state.step = 0;
  renderRecipe();
  updateWake();
  if (window.innerWidth < 900) $("recipePanel").scrollIntoView({ behavior: "smooth" });
  say(state.recipe.steps[0].text);
}

let audioCtx = null;
document.addEventListener("pointerdown", () => {
  try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch (e) {}
}, { once: true });
function beep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    for (let i = 0; i < 3; i++) {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.connect(g); g.connect(audioCtx.destination);
      o.frequency.value = 880; g.gain.value = 0.15;
      const t0 = audioCtx.currentTime + i * 0.4;
      o.start(t0); o.stop(t0 + 0.2);
    }
  } catch (e) {}
}

function saveTimers() { save("timers", state.timers.filter(x => !x.done)); }
function addTimer(label, seconds) {
  state.timers.push({ id: Date.now() + Math.floor(Math.random() * 1000), label: label, end: Date.now() + seconds * 1000, done: false });
  saveTimers(); renderTimers(); updateWake();
}
function removeTimer(id) {
  state.timers = state.timers.filter(x => x.id !== id);
  saveTimers(); renderTimers(); updateWake();
}
function renderTimers() {
  const box = $("timers");
  box.replaceChildren();
  state.timers.forEach(tm => {
    const c = el("div", "timer" + (tm.done ? " done" : ""));
    const time = el("span", "time", tm.done ? "0:00" : fmt(tm.end - Date.now()));
    time.dataset.id = tm.id;
    c.append(el("span", "", tm.label), time, btn("x", "×", () => removeTimer(tm.id)));
    box.append(c);
  });
}
function ring(tm) {
  beep();
  if (state.readAloud && !state.speaking && !state.thinking) say((DONE[langSel.value] || DONE["en-US"]) + tm.label);
}
setInterval(() => {
  const now = Date.now();
  let changed = false;
  state.timers.forEach(tm => { if (!tm.done && now >= tm.end) { tm.done = true; changed = true; ring(tm); } });
  if (changed) { saveTimers(); renderTimers(); updateWake(); return; }
  document.querySelectorAll(".timer .time").forEach(n => {
    const tm = state.timers.find(x => String(x.id) === n.dataset.id);
    if (tm && !tm.done) n.textContent = fmt(tm.end - now);
  });
}, 500);

let wake = null;
async function updateWake() {
  const want = !!state.recipe || state.timers.some(x => !x.done) || state.handsFree;
  try {
    if (want && !wake && navigator.wakeLock) {
      wake = await navigator.wakeLock.request("screen");
      wake.addEventListener("release", () => { wake = null; });
    } else if (!want && wake) {
      await wake.release();
      wake = null;
    }
  } catch (e) {}
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") updateWake(); });

let rec = null;
function setHandsFree(on) {
  state.handsFree = on;
  $("handsfree").setAttribute("aria-pressed", String(on));
  updateWake();
  if (on) startListening();
}
function startListening() {
  if (!rec || state.listening || state.thinking || state.speaking) return;
  rec.lang = langSel.value;
  try { rec.start(); } catch (e) {}
}
if (!SR) {
  micBtn.disabled = true;
  setStatus("needChrome");
  $("handsfree").onclick = () => setStatus("needChrome");
} else {
  rec = new SR();
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onstart = () => {
    state.listening = true;
    micBtn.classList.add("listening");
    setStatus("listening");
    updateButtons();
  };
  rec.onend = () => {
    state.listening = false;
    micBtn.classList.remove("listening");
    if (state.status === "listening") setStatus("ready");
    updateButtons();
    if (state.handsFree && !state.speaking && !state.thinking) setTimeout(startListening, 500);
  };
  rec.onresult = e => handleUtterance(e.results[0][0].transcript);
  rec.onerror = e => {
    if (e.error === "not-allowed" || e.error === "service-not-allowed") { setStatus("micBlocked"); setHandsFree(false); }
    else if (e.error === "no-speech") setStatus("noSpeech");
  };
  micBtn.onclick = () => {
    if (state.listening) { rec.stop(); return; }
    synth.cancel(); state.utter = null; state.speaking = false; state.paused = false;
    startListening();
  };
  $("handsfree").onclick = () => setHandsFree(!state.handsFree);
}

$("photoBtn").onclick = () => $("photoInput").click();
$("photoInput").onchange = async e => {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const image = await shrink(file);
  if (image) ask(t("photoPrompt"), { image: image });
};
function shrink(file) {
  return new Promise(resolve => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scaleBy = Math.min(1, 1024 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scaleBy);
      c.height = Math.round(img.height * scaleBy);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

state.list = load("list", []);
state.saved = load("saved", []);
state.timers = load("timers", []).filter(x => x.end > Date.now());
const current = load("current", null);
if (current && current.recipe && Array.isArray(current.recipe.steps) && current.recipe.steps.length) {
  state.recipe = current.recipe;
  state.step = Math.min(current.step || 0, current.recipe.steps.length - 1);
}
applyI18n();
renderTimers();
updateWake();