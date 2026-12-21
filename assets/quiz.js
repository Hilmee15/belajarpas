"use strict";

const QUESTIONS = [
  {
    q: "Kamu dapet materi baru dari guru. Cara pertama yang kamu pilih buat memahaminya?",
    opts: [
      { label: "Baca rangkuman atau lihat diagramnya dulu", style: "visual" },
      { label: "Dengerin penjelasan atau rekamannya dulu", style: "auditori" },
      { label: "Langsung coba sendiri sambil lihat contohnya", style: "kinestetik" }
    ]
  },
  {
    q: "Besok ujian. Malam ini kamu paling nyaman belajar dengan cara…",
    opts: [
      { label: "Bikin rangkuman penuh warna dan gambar", style: "visual" },
      { label: "Baca catatan keras-keras atau dengerin rekaman", style: "auditori" },
      { label: "Kerjain soal latihan sebanyak mungkin", style: "kinestetik" }
    ]
  },
  {
    q: "Cara kamu paling gampang ingat arah ke tempat baru?",
    opts: [
      { label: "Ngebayangin peta dan tandanya, kayak gedung atau spanduk", style: "visual" },
      { label: "Nginget petunjuk yang diomongin orang, kayak beloknya di mana", style: "auditori" },
      { label: "Badan yang ingat sendiri, karena rutemu pernah kamu jalanin", style: "kinestetik" }
    ]
  },
  {
    q: "Kalau belajar bareng teman, kamu paling betah kalau…",
    opts: [
      { label: "Bareng bikin catatan atau diagram besar di satu kertas", style: "visual" },
      { label: "Rame-rame tanya jawab dan jelasin pakai lisan", style: "auditori" },
      { label: "Langsung bedah soal bareng, jangan cuma baca teori", style: "kinestetik" }
    ]
  },
  {
    q: "Kamu nemu kata bahasa Inggris baru. Cara yang paling nempel buat kamu?",
    opts: [
      { label: "Bikin flashcard dengan gambar", style: "visual" },
      { label: "Denger cara bacanya terus diulang-ulang", style: "auditori" },
      { label: "Langsung pakai kata itu di kalimatmu sendiri", style: "kinestetik" }
    ]
  },
  {
    q: "Pas guru jelasin di depan kelas, kamu otomatis…",
    opts: [
      { label: "Fokus ke tulisan di papan atau slide", style: "visual" },
      { label: "Ngemuti kata-kata penjelasannya, denger baik-baik", style: "auditori" },
      { label: "Susah diem, pengen langsung nyoba apa yang dijelasin", style: "kinestetik" }
    ]
  },
  {
    q: "Kamu bingung sama satu bab. Langkah pertamamu?",
    opts: [
      { label: "Cari video atau infografis yang jelasin pakai gambar", style: "visual" },
      { label: "Tanya langsung ke guru atau teman, denger penjelasannya", style: "auditori" },
      { label: "Kerjain contoh soalnya, paham datang sambil nyoba", style: "kinestetik" }
    ]
  },
  {
    q: "Milih suasana belajar, kamu ambil yang…",
    opts: [
      { label: "Meja rapi, catatan berwarna, ada tempat nempel rangkuman", style: "visual" },
      { label: "Ramai dikit nggak apa-apa, yang penting ada yang diajak diskusi", style: "auditori" },
      { label: "Bebas gerak, bisa berdiri, jalan, atau pindah tempat", style: "kinestetik" }
    ]
  }
];

const STYLES = {
  visual: {
    name: "Visual",
    iconClass: "icon-visual",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',
    desc: "Kamu paling gampang nyerap materi lewat mata. Gambar, warna, dan tulisan yang rapi itu bukan hiasan buat kamu, tapi cara otakmu nyimpen informasi.",
    tips: [
      "Rangkum pakai dua-tiga warna: satu buat definisi, satu buat contoh.",
      "Ubah catatan jadi diagram atau mind map sebelum ujian.",
      "Cari penjelasan yang ada gambarnya (video atau infografis) sebelum baca teori panjang.",
      "Tempel post-it berisi rangkuman di tempat yang sering kamu lihat."
    ]
  },
  auditori: {
    name: "Auditori",
    iconClass: "icon-auditori",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 10v4"/><path d="M8 7v10"/><path d="M12 4v16"/><path d="M16 7v10"/><path d="M20 10v4"/></svg>',
    desc: "Kamu paling gampang nyerap materi lewat suara. Nggak aneh kalau kamu ingat omongan guru lebih jelas daripada slide-nya.",
    tips: [
      "Baca catatan keras-keras, denger suara sendiri itu bagian dari metodenya.",
      "Rekam rangkuman pendek terus denger ulang pas perjalanan atau sebelum tidur.",
      "Jelasin materi ke teman (atau ke tembok). Kalau bisa jelasin, berarti kamu paham.",
      "Belajar bareng buat diskusi bakal lebih nempel buat kamu daripada baca sendiri."
    ]
  },
  kinestetik: {
    name: "Kinestetik",
    iconClass: "icon-kinestetik",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 11V5a1.5 1.5 0 0 1 3 0v6"/><path d="M14 10.5a1.5 1.5 0 0 1 3 0V13"/><path d="M17 12a1.5 1.5 0 0 1 3 0v2.5c0 3.6-2.7 6.5-6.3 6.5h-1.2c-2 0-3.6-1-4.6-2.7l-2.2-3.9c-.6-1-.3-2.1.7-2.6.8-.5 1.9-.2 2.5.6L11 15z"/></svg>',
    desc: "Kamu paling gampang paham lewat gerakan dan praktik langsung. Duduk diam lama justru bikin materi susah masuk.",
    tips: [
      "Langsung kerjain contoh soal, baca teorinya belakangan kalau mentok.",
      "Belajar sambil gerak: jalan pelan sambil hafal, atau ngerjain soal sambil berdiri.",
      "Bagi waktu belajar jadi sesi pendek 20-30 menit, sisipin istirahat gerak.",
      "Pakai contoh nyata atau studi kasus, jangan cuma contoh dari buku."
    ]
  }
};

const ORDER = ["visual", "auditori", "kinestetik"];

const screens = {
  intro: document.getElementById("screen-intro"),
  quiz: document.getElementById("screen-quiz"),
  form: document.getElementById("screen-form"),
  loading: document.getElementById("screen-loading"),
  result: document.getElementById("screen-result")
};

const el = {
  progressText: document.getElementById("progress-text"),
  barFill: document.getElementById("bar-fill"),
  qText: document.getElementById("q-text"),
  options: document.getElementById("options"),
  btnBack: document.getElementById("btn-back"),
  form: document.getElementById("lead-form"),
  inputNama: document.getElementById("input-nama"),
  inputEmail: document.getElementById("input-email"),
  errorNama: document.getElementById("error-nama"),
  errorEmail: document.getElementById("error-email"),
  btnBackForm: document.getElementById("btn-back-form"),
  btnStart: document.getElementById("btn-start"),
  btnRestart: document.getElementById("btn-restart"),
  btnCopy: document.getElementById("btn-copy"),
  copyFeedback: document.getElementById("copy-feedback"),
  resultIcon: document.getElementById("result-icon"),
  resultName: document.getElementById("result-name"),
  resultDesc: document.getElementById("result-desc"),
  tieNote: document.getElementById("tie-note"),
  tieText: document.getElementById("tie-text"),
  tipsList: document.getElementById("tips-list")
};

let answers = Array(QUESTIONS.length).fill(null);
let current = 0;
let advancing = false;
let lastResult = null;

// Sebagian webview tidak mensintesis click saat Enter/Space di tombol fokus,
// jadi aktivasi keyboard ditangani eksplisit. preventDefault juga mencegah
// klik ganda di browser yang tetap mensintesisnya.
function bindActivate(btn, action) {
  btn.addEventListener("click", action);
  btn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  });
}

function showScreen(name) {
  Object.entries(screens).forEach(([key, node]) => {
    node.hidden = key !== name;
  });
  const heading = screens[name].querySelector("h1, h2");
  if (heading && name !== "intro") {
    heading.focus({ preventScroll: false });
  }
}

function renderQuestion() {
  const item = QUESTIONS[current];
  el.progressText.textContent = `Pertanyaan ${current + 1} dari ${QUESTIONS.length}`;
  el.barFill.style.width = `${((current + 1) / QUESTIONS.length) * 100}%`;
  el.qText.textContent = item.q;
  el.options.replaceChildren();
  item.opts.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt.label;
    if (answers[current] === opt.style) btn.classList.add("is-chosen");
    bindActivate(btn, () => chooseOption(opt.style, btn));
    el.options.append(btn);
  });
  el.btnBack.hidden = current === 0;
  el.qText.focus({ preventScroll: false });
}

function chooseOption(style, btn) {
  if (advancing) return;
  answers[current] = style;
  btn.classList.add("is-chosen");
  advancing = true;
  // Delay secukupnya supaya pengguna lihat jawabannya terpilih sebelum pindah.
  setTimeout(() => {
    advancing = false;
    if (current < QUESTIONS.length - 1) {
      current += 1;
      renderQuestion();
    } else {
      showScreen("form");
    }
  }, 260);
}

function startQuiz() {
  current = 0;
  track("ViewContent", { content_name: "kuis-gaya-belajar" });
  showScreen("quiz");
  renderQuestion();
}

function setError(input, errorNode, message) {
  if (message) {
    input.setAttribute("aria-invalid", "true");
    errorNode.textContent = message;
    errorNode.hidden = false;
  } else {
    input.removeAttribute("aria-invalid");
    errorNode.hidden = true;
  }
}

function validateForm() {
  let ok = true;
  let firstBad = null;
  const nama = el.inputNama.value.trim();
  const email = el.inputEmail.value.trim();

  if (nama.length < 2) {
    setError(el.inputNama, el.errorNama, "Isi nama kamu dulu ya, minimal 2 huruf.");
    ok = false;
    firstBad = firstBad || el.inputNama;
  } else {
    setError(el.inputNama, el.errorNama, null);
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    setError(el.inputEmail, el.errorEmail, "Format emailnya belum benar, contoh: nama@email.com");
    ok = false;
    firstBad = firstBad || el.inputEmail;
  } else {
    setError(el.inputEmail, el.errorEmail, null);
  }

  if (firstBad) firstBad.focus();
  return ok;
}

function computeResult() {
  const tally = { visual: 0, auditori: 0, kinestetik: 0 };
  answers.forEach((s) => {
    if (s) tally[s] += 1;
  });
  const max = Math.max(...ORDER.map((s) => tally[s]));
  const winners = ORDER.filter((s) => tally[s] === max);
  return { tally, primary: winners[0], winners };
}

function renderResult({ tally, primary, winners }) {
  const meta = STYLES[primary];
  el.resultIcon.className = `chip-icon ${meta.iconClass}`;
  el.resultIcon.innerHTML = meta.icon;
  el.resultName.textContent = meta.name;
  el.resultDesc.textContent = meta.desc;
  el.tipsList.replaceChildren();
  meta.tips.forEach((tip) => {
    const li = document.createElement("li");
    li.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l5 5 11-11"/></svg>';
    const span = document.createElement("span");
    span.textContent = tip;
    li.append(span);
    el.tipsList.append(li);
  });

  if (winners.length > 1) {
    const others = winners.slice(1).map((s) => STYLES[s].name);
    el.tieText.textContent = `Skor kamu seimbang antara ${STYLES[primary].name} dan ${others.join(" dan ")}. Mulai dari tips ${STYLES[primary].name} dulu, lalu coba tips ${others.join(" dan ")}.`;
    el.tieNote.hidden = false;
  } else {
    el.tieNote.hidden = true;
  }

  ORDER.forEach((s) => {
    document.getElementById(`bar-${s}`).style.width = `${(tally[s] / QUESTIONS.length) * 100}%`;
    document.getElementById(`count-${s}`).textContent = tally[s];
  });

  lastResult = { tally, primary };
}

function copyResult() {
  if (!lastResult) return;
  const { tally, primary } = lastResult;
  const skor = ORDER.map((s) => `${STYLES[s].name.toLowerCase()} ${tally[s]}`).join(", ");
  const text = `Hasil kuis BelajarPas: gaya belajarku ${STYLES[primary].name} (skor ${skor}). Tips: ${STYLES[primary].tips[0]}`;
  el.copyFeedback.classList.remove("is-error");
  navigator.clipboard.writeText(text).then(() => {
    el.copyFeedback.textContent = "Hasilnya udah tersalin, tinggal tempel di mana pun.";
    setTimeout(() => { el.copyFeedback.textContent = ""; }, 2500);
  }, () => {
    el.copyFeedback.textContent = "Gagal menyalin. Coba lagi atau screenshot hasilnya.";
    el.copyFeedback.classList.add("is-error");
  });
}

function restart() {
  answers = Array(QUESTIONS.length).fill(null);
  current = 0;
  lastResult = null;
  el.copyFeedback.textContent = "";
  showScreen("intro");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

bindActivate(el.btnStart, () => {
  startQuiz();
});

bindActivate(el.btnBack, () => {
  current -= 1;
  renderQuestion();
});

bindActivate(el.btnBackForm, () => {
  current = QUESTIONS.length - 1;
  showScreen("quiz");
  renderQuestion();
});

el.form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validateForm()) return;
  // Lead cuma dikirim kalau isian valid, biar eventnya nggak ngangkap klik kosong.
  track("Lead", { content_name: "kuis-gaya-belajar" });
  showScreen("loading");
  setTimeout(() => {
    const result = computeResult();
    renderResult(result);
    track("CompleteRegistration", { content_name: "kuis-gaya-belajar" });
    showScreen("result");
  }, 800);
});

bindActivate(el.btnRestart, restart);
bindActivate(el.btnCopy, copyResult);
el.form.querySelector('button[type="submit"]').addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    el.form.requestSubmit();
  }
});
