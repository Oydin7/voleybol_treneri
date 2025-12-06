const plans = {
  "boshlovchi": [
    "Servis mashqi – 15 daqiqa",
    "Pas mashqi – 20 daqiqa",
    "Qabul mashqi – 15 daqiqa",
    "Yengil o‘yin – 20 daqiqa"
  ],
  "orta": [
    "Kuchli servis – 15 daqiqa",
    "Blok mashqi – 20 daqiqa",
    "Hujum kombinatsiyasi – 25 daqiqa",
    "O‘yin texnikasi – 30 daqiqa"
  ],
  "professional": [
    "Serve‑target mashqi – 20 daqiqa",
    "Tez kombinasiyalar – 25 daqiqa",
    "Jamoaviy taktika – 30 daqiqa",
    "To‘liq o‘yin – 35 daqiqa"
  ]
};

function showPlan() {
  const sel = document.getElementById("levelSelect");
  const lvl = sel.value;
  const planDiv = document.getElementById("plan");

  if (!lvl || !plans[lvl]) {
    planDiv.innerHTML = "";
    return;
  }

  const list = plans[lvl].map((item, index) => {
    return `<li id="item-${index}">
              ${item} 
              <input type="number" id="time-${index}" placeholder="Necha daqiqa" style="width:70px; margin-left:10px;">
              <button onclick="markDone(${index})">Bajardim ✅</button>
              <button onclick="markNotDone(${index})">Bajarmadim ❌</button>
            </li>`;
  }).join("");

  planDiv.innerHTML = `<h3>${lvl.charAt(0).toUpperCase() + lvl.slice(1)} daraja uchun mashqlar:</h3>
                       <ul>${list}</ul>`;
}

// Tugmalar funksiyalari
function markDone(index) {
  const li = document.getElementById(`item-${index}`);
  const input = document.getElementById(`time-${index}`);
  li.style.textDecoration = "line-through";
  li.style.color = "green";

  // Agar input bo‘sh bo‘lmasa, qiymatini ko‘rsatish
  if(input.value) {
    li.innerHTML += ` (Bajarilgan vaqt: ${input.value} daqiqa)`;
  }
}

function markNotDone(index) {
  const li = document.getElementById(`item-${index}`);
  li.style.textDecoration = "none";
  li.style.color = "red";
}
