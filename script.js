const TOTAL_DAYS = 30;

const rekomendasiSehat = `
<br><strong>Pengingat Sehat:</strong><br>1. Kurangi makanan manis dan gorengan 🍬🍟<br>2. Minum air putih minimal 8 gelas 💧<br>3. Tidur cukup 7–8 jam 😴<br>4. Peregangan ringan setelah bangun & sebelum tidur<br>5. Jaga pikiran positif 🧘‍♀️`;

const challenges = [
  `<strong>Latihan:</strong><br>1. Jogging 5 menit<br>2. 1 set x 10 push up<br>3. 1 set x 20 sit up<br>4. 1 set x 20 squat<br>5. 1 set x 30 detik plank${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 15 squat<br>2. 2 set x 10 lunges (tiap kaki)<br>3. 2 set x 20 jumping jack<br>4. Jogging 8 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 20 sit up<br>2. 2 set x 15 leg raise<br>3. 2 set x 30 detik plank<br>4. Jalan cepat 5 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 10 push up<br>2. 2 set x 10 dips (bisa pakai kursi)<br>3. 2 set x 15 shoulder taps<br>4. Jogging ringan 6 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Jogging ringan 10–12 menit<br>2. Stretching seluruh tubuh${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 15 squat<br>2. 2 set x 10 push up<br>3. 2 set x 20 jumping jack<br>4. 2 set x 20 sit up${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>Rest Day ☕${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Jogging 10 menit<br>2. 2 set x 20 squat<br>3. 2 set x 15 push up<br>4. 2 set x 25 sit up<br>5. Plank 60 detik${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 15 lunges per kaki<br>2. 3 set x 20 jumping jack<br>3. 2 set x 10 burpees<br>4. Jogging 8 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 25 sit up<br>2. 2 set x 20 leg raise<br>3. Plank 60 detik<br>4. Jalan cepat 10 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 15 push up<br>2. 2 set x 15 dips<br>3. 3 set x 20 shoulder taps<br>4. Jogging ringan 10 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Skipping 3 menit<br>2. 3 set x 20 squat jump<br>3. 2 set x 10 burpees<br>4. 10 menit jogging ringan${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 15 push up<br>2. 2 set x 10 sit up<br>3. 2 set x 10 squat${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>Rest Day ☕${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Jogging 12 menit<br>2. 3 set x 25 squat<br>3. 3 set x 15 push up<br>4. 3 set x 25 sit up<br>5. 2 set x plank 60 detik${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 3 set x 20 lunges per kaki<br>2. 3 set x 25 jumping jack<br>3. 2 set x 15 burpees<br>4. Jogging 10 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 2 set x 30 sit up<br>2. 2 set x 25 leg raise<br>3. Side plank 30 detik per sisi${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 3 set x 15 push up<br>2. 2 set x 20 dips<br>3. 3 set x 20 shoulder taps<br>4. Jogging ringan 10 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Skipping 5 menit<br>2. 2 set x 25 squat jump<br>3. 2 set x 15 burpees<br>4. Jogging 8 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Stretching 10 menit<br>2. Jalan cepat 15 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>Rest Day ☕${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Jogging 15 menit<br>2. 3 set x 25 squat<br>3. 3 set x 20 push up<br>4. 3 set x 30 sit up<br>5. 2 set x plank 60 detik${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 3 set x 25 lunges per kaki<br>2. 3 set x 30 jumping jack<br>3. 3 set x 15 burpees<br>4. Jogging 10 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 3 set x 30 sit up<br>2. 2 set x 25 leg raise<br>3. Side plank 40 detik per sisi${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. 3 set x 25 push up<br>2. 3 set x 20 dips<br>3. 3 set x 20 shoulder taps<br>4. Jogging ringan 12 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Skipping 5 menit<br>2. 3 set x 20 squat jump<br>3. 3 set x 15 burpees<br>4. Jogging 10 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>1. Stretching 10 menit<br>2. Jalan cepat 15 menit${rekomendasiSehat}`,
  `<strong>Latihan:</strong><br>Rest Day ☕ – refleksi kemajuanmu selama 30 hari${rekomendasiSehat}`
];

let progress = JSON.parse(localStorage.getItem("progress")) || Array(TOTAL_DAYS).fill(false);
let moods = JSON.parse(localStorage.getItem("moods")) || Array(TOTAL_DAYS).fill("");
let notes = JSON.parse(localStorage.getItem("notes")) || Array(TOTAL_DAYS).fill("");
let username = localStorage.getItem("username") || "";

const list = document.getElementById("challengeContainer");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const resetBtn = document.getElementById("resetBtn");
const modal = document.getElementById("guideModal");
const modalContent = document.getElementById("modalContent");

const prologSlides = [
  "Halo Halo!✨",
  "Remaja yang sehat itu butuh:",
  "Tidur cukup😴, makan seimbang🍽️🥦🐟🍊, dan olahraga teratur🏋️💪🤸.",
  "Dengan tantangan ini, kamu akan belajar membangun kebiasaan sehat selama 30 hari!",
  "Yuk mulai perjalanan sehatmu sekarang!💪"
];

window.addEventListener("load", () => {
  if (!localStorage.getItem("seenGuide")) showModal();
});

function showModal() {
  modal.style.display = "flex";
  setTimeout(() => modal.classList.add("show"), 10);
  if (!username) startProlog();
  else showWelcomeBack();
}

function startProlog() {
  let current = 0;
  showSlide();
  function showSlide() {
    let extraContent = "";
    if (current === 2) {
      extraContent = `
        <div class="stickers">
          <img src="img/sleep.png" alt="Tidur cukup">
          <img src="img/food.png" alt="Makan seimbang">
          <img src="img/sport.png" alt="Olahraga">
        </div>
      `;
    }
    modalContent.innerHTML = `<p>${prologSlides[current]}</p>${extraContent}<button id="nextSlide">${current === prologSlides.length-1 ? "Lanjut ➡️" : "Berikutnya ➡️"}</button>`;
    if (current === 2) {
      const stickers = document.querySelectorAll(".stickers img");
      stickers.forEach((img, i) => setTimeout(() => img.classList.add("show"), i * 150));
    }
    document.getElementById("nextSlide").onclick = () => {
      if (current < prologSlides.length - 1) {
        current++;
        showSlide();
      } else askName();
    };
  }
}

function askName() {
  modalContent.innerHTML = `
    <h2>Aku boleh panggil kamu siapa? 😄</h2>
    <input type="text" id="usernameInput" placeholder="Masukkan nama panggilanmu..." style="padding:8px;border-radius:8px;width:80%;margin-top:10px;">
    <button id="saveName" style="margin-top:10px;">Lanjut</button>
  `;
  document.getElementById("saveName").onclick = () => {
    const input = document.getElementById("usernameInput").value.trim();
    if (!input) return alert("Masukkan nama dulu ya!");
    username = input;
    localStorage.setItem("username", username);
    showGuide();
  };
}

function showGuide() {
  modalContent.innerHTML = `
    <h2>Hai ${username}! 😎</h2>
    <p>Selamat datang di Tantangan 30 Hari Hidup Sehat 💪</p>
    <p>Petunjuk:</p>
    <ul style="text-align:left">
      <li>Klik kotak hari untuk melihat tantangan.</li>
      <li>Kamu hanya bisa membuka hari berikutnya setelah menyelesaikan hari sebelumnya.</li>
      <li>Klik tombol "Tandai Terlaksana" setelah menyelesaikan tantangan.</li>
      <li>Pilih emoji sesuai perasaanmu hari ini.</li>
      <li>Isi catatan harianmu di bawah tantangan.</li>
    </ul>
    <button id="startBtn">Mulai Sekarang</button>
  `;
  document.getElementById("startBtn").onclick = closeModal;
}

function showWelcomeBack() {
  modalContent.innerHTML = `
    <h2>Selamat datang kembali, ${username}! 👋</h2>
    <p>Senang melihatmu lagi di Tantangan 30 Hari Hidup Sehat 💪</p>
    <p>Petunjuk:</p>
    <ul style="text-align:left">
      <li>Klik kotak hari untuk melihat tantangan.</li>
      <li>Hanya bisa membuka hari berikutnya setelah menyelesaikan hari sebelumnya.</li>
      <li>Klik tombol "Tandai Terlaksana" setelah menyelesaikan tantangan.</li>
      <li>Pilih emoji sesuai perasaanmu hari ini.</li>
      <li>Isi catatan harianmu di bawah tantangan.</li>
    </ul>
    <button id="closeWelcome">Mulai!</button>
  `;
  document.getElementById("closeWelcome").onclick = closeModal;
}

function closeModal() {
  modal.classList.remove("show");
  setTimeout(() => (modal.style.display = "none"), 400);
  localStorage.setItem("seenGuide", "true");
}

function render() {
  list.innerHTML = "";
  progress.forEach((done, i) => {
    const card = document.createElement("div");
    card.className = "day-card";

    if (i > 0 && !progress[i - 1]) {
      card.classList.add("locked");
      card.textContent = `Hari ${i + 1} 🔒`;
    } else if (done) {
      card.classList.add("done");
      card.textContent = `Hari ${i + 1} ✔️`;
    } else {
      card.classList.add("not-done");
      card.textContent = `Hari ${i + 1}`;
    }

    const content = document.createElement("div");
    content.className = "content";

    const challengeText = document.createElement("p");
    challengeText.innerHTML = challenges[i];
    challengeText.style.whiteSpace = "pre-line";

    const checkBtn = document.createElement("button");
    checkBtn.textContent = done ? "Batalkan ✔️" : "Tandai Terlaksana ✔️";
    checkBtn.style.marginTop = "10px";
    checkBtn.addEventListener("click", e => {
      e.stopPropagation();
      if (i > 0 && !progress[i - 1]) { alert("Selesaikan hari sebelumnya dulu!"); return; }
      progress[i] = !progress[i];
      localStorage.setItem("progress", JSON.stringify(progress));
      updateProgress();
      render();
      if (progress[i]) showCelebration();
    });

    const moodLabel = document.createElement("p");
    moodLabel.textContent = "Bagaimana perasaanmu hari ini?";
    const moodContainer = document.createElement("div");
    moodContainer.style.display = "flex";
    moodContainer.style.justifyContent = "center";
    moodContainer.style.gap = "3px";
    moodContainer.style.marginTop = "10px";
    moodContainer.style.flexWrap = "wrap";

    const moodOptions = [
      {emoji:"😄", text:"Senang"},
      {emoji:"😊", text:"Bahagia"},
      {emoji:"😢", text:"Sedih"},
      {emoji:"😡", text:"Marah"},
      {emoji:"🥱", text:"Capek"},
    ];

    moodOptions.forEach(m => {
  const btn = document.createElement("button");
  btn.textContent = m.emoji;
  btn.title = m.text;
  btn.className = "emoji-btn";

  // Set selected jika mood sudah tersimpan
  if (moods[i] === m.text) btn.classList.add("selected");

  btn.addEventListener("click", e => {
    e.stopPropagation(); // cegah collapse

    // simpan mood
    moods[i] = m.text;
    localStorage.setItem("moods", JSON.stringify(moods));

    // hapus semua selected
    moodContainer.querySelectorAll("button").forEach(b => b.classList.remove("selected"));

    // set tombol ini selected
    btn.classList.add("selected");

    // animasi pop
    btn.style.transform = "scale(1.6)";
    setTimeout(() => btn.style.transform = "scale(1.3)", 150);
  });

  // Append tombol ke container
  moodContainer.appendChild(btn);
});

    const noteLabel = document.createElement("p");
    noteLabel.textContent = "Catatan hari ini:";
    const noteBox = document.createElement("textarea");
    noteBox.placeholder = "Tulis catatanmu di sini...";
    noteBox.value = notes[i] || "";
    noteBox.style.width = "90%";
    noteBox.style.marginTop = "5px";
    noteBox.style.borderRadius = "8px";
    noteBox.addEventListener("input", () => {
      notes[i] = noteBox.value;
      localStorage.setItem("notes", JSON.stringify(notes));
    });
    noteBox.addEventListener("click", e => e.stopPropagation()); // cegah collapse

    content.appendChild(challengeText);
    content.appendChild(checkBtn);
    content.appendChild(moodLabel);
    content.appendChild(moodContainer);
    content.appendChild(noteLabel);
    content.appendChild(noteBox);
    card.appendChild(content);

    // Expand / collapse
    if (!(i > 0 && !progress[i - 1])) {
      card.addEventListener("click", e => {
        if (e.target.tagName === "BUTTON" || e.target.tagName === "TEXTAREA") return;
        content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + "px";
      });
    }

    list.appendChild(card);
  });

  updateProgress();
}

// =================== CSS tambahan ===================
// .day-card.locked { background: #f0f0f0; color: #aaa; cursor: not-allowed; }

function updateProgress() {
  const doneCount = progress.filter(Boolean).length;
  progressText.textContent = `Progress: ${doneCount} / ${TOTAL_DAYS}`;
  progressFill.style.width = `${(doneCount / TOTAL_DAYS) * 100}%`;
}

resetBtn.addEventListener("click", () => {
  if (confirm("Apakah kamu yakin ingin mereset semuanya?")) {
    progress = Array(TOTAL_DAYS).fill(false);
    moods = Array(TOTAL_DAYS).fill("");
    notes = Array(TOTAL_DAYS).fill("");
    username = "";
    localStorage.clear();
    render();
    showModal();
  }
});

function showCelebration() {
  const celebration = document.getElementById("celebration");
  const confettiBox = celebration.querySelector(".confetti");
  confettiBox.innerHTML = "";

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("span");
    piece.style.setProperty("--i", i);
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
    piece.style.width = piece.style.height = 5 + Math.random() * 10 + "px";
    piece.style.animationDelay = (Math.random() * 0.8) + "s";
    piece.style.animationDuration = (2 + Math.random() * 2) + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    confettiBox.appendChild(piece);
  }

  celebration.classList.add("show");
  setTimeout(() => celebration.classList.remove("show"), 4000); 
}

render();
// ------------------- BURGER MENU -------------------
const burgerIcon = document.getElementById("burgerIcon");
const menuItems = document.getElementById("menuItems");
const usernameInputMenu = document.getElementById("menuUsernameInput");
const saveUsernameBtn = document.getElementById("saveUsernameBtn");

// Toggle burger icon dan tampilkan menu
burgerIcon.addEventListener("click", () => {
  burgerIcon.classList.toggle("active");
  menuItems.classList.toggle("show");
  usernameInputMenu.value = username || "";
});

// Toggle submenu tiap menu-item
document.querySelectorAll(".menu-item").forEach(item => {
  item.addEventListener("click", e => {
    // Cegah toggle kalau klik tombol, input, atau link
    if (e.target.closest("a") || e.target.tagName === "BUTTON" || e.target.tagName === "INPUT") return;
    item.classList.toggle("open");
  });
});

// ------------------- UBAH USERNAME -------------------
saveUsernameBtn.addEventListener("click", () => {
  const newName = usernameInputMenu.value.trim();
  if (!newName) return alert("Nama tidak boleh kosong!");
  username = newName;
  localStorage.setItem("username", username);
  alert(`Nama berhasil diubah menjadi ${username}!`);

  // Update username di modal/prolog jika masih terbuka
  const modalHeaders = modal.querySelectorAll("h2");
  modalHeaders.forEach(h => {
    if (h.textContent.includes("Selamat datang") || h.textContent.includes("Hai")) {
      h.textContent = `Hai ${username}! 😎`;
    }
  });

  render(); // update konten hari jika username ditampilkan
});

// ------------------- TEMA WARNA -------------------
const colorInputs = [document.getElementById("color1"), document.getElementById("color2"), document.getElementById("color3")];
const saveThemeBtn = document.getElementById("saveTheme");

// Load tema tersimpan
const savedTheme = JSON.parse(localStorage.getItem("themeColors"));
if (savedTheme) {
  colorInputs.forEach((input, i) => input.value = savedTheme[i]);
  document.body.style.background = `linear-gradient(135deg, ${savedTheme.join(", ")})`;
}

// Simpan tema warna
saveThemeBtn.addEventListener("click", () => {
  const colors = colorInputs.map(input => input.value);
  localStorage.setItem("themeColors", JSON.stringify(colors));
  document.body.style.background = `linear-gradient(135deg, ${colors.join(", ")})`;
  alert("Tema berhasil disimpan!");
});

// ------------------- MODAL CLOSE DENGAN ANIMASI -------------------
function closeModal() {
  modal.classList.add("hide");
  setTimeout(() => {
    modal.classList.remove("show", "hide");
    modal.style.display = "none";
  }, 400);
  localStorage.setItem("seenGuide", "true");
}
