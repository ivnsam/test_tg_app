// === Telegram user info ===
const tg = window.Telegram?.WebApp;
tg?.expand(); // разворачивает окно webapp

const userBox = document.getElementById("user");
const dataBox = document.getElementById("data");

const user = tg?.initDataUnsafe?.user;

if (user) {
  userBox.innerHTML = `
    <div class="card">
      <b>Logged in as:</b> ${user.first_name} ${user.last_name || ""}
      <br><b>ID:</b> ${user.id}
    </div>
  `;
} else {
  userBox.innerHTML = `<div class="card">No Telegram user detected (open via bot)</div>`;
}

// === Google Sheet ===
const SHEET_ID = "1Rs2FWP6XdsH-j5xQAJ2uOaAaBhprDgBYLO8IR9ZoujM"; // вставь свой ID
const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;

async function loadSheet() {
  try {
    const res = await fetch(SHEET_URL);
    const text = await res.text();
    const json = JSON.parse(text.substr(47).slice(0, -2));

    const rows = json.table.rows.map(r => ({
      name: r.c[0]?.v,
      value: r.c[1]?.v
    }));

    dataBox.innerHTML = rows
      .map(r => `<div class="card"><b>${r.name}</b>: ${r.value}</div>`)
      .join("");
  } catch (e) {
    dataBox.innerHTML = `<div class="card" style="color:red">Error loading sheet: ${e}</div>`;
  }
}

loadSheet();
