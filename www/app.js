const bagInput = document.getElementById("bagInput");
const pieceInput = document.getElementById("pieceInput");
const calcBtn = document.getElementById("calcBtn");
const clearBtn = document.getElementById("clearBtn");
const alertBox = document.getElementById("alertBox");
const resultValue = document.getElementById("resultValue");
const resultDetail = document.getElementById("resultDetail");

const MIN_VAL = 1;
const MAX_VAL = 1000;

function resetResult(detailText = "รอการคำนวณ") {
  resultValue.textContent = "- ชิ้น";
  resultDetail.textContent = detailText;
}

function showError(message) {
  alertBox.textContent = message;
  alertBox.classList.remove("hidden");
  resetResult("ล้างผลลัพธ์เก่าแล้ว เนื่องจากข้อมูลไม่ถูกต้อง");
}

function hideError() {
  alertBox.textContent = "";
  alertBox.classList.add("hidden");
}

function parseRangeInt(rawValue) {
  const trimmed = rawValue.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const num = Number(trimmed);
  if (!Number.isSafeInteger(num) || num < MIN_VAL || num > MAX_VAL) return null;
  return num;
}

function calculateSnacks() {
  const bags = parseRangeInt(bagInput.value);
  const pieces = parseRangeInt(pieceInput.value);

  if (bags === null || pieces === null) {
    showError("กรุณากรอกจำนวนเต็ม 1–1,000 ทั้งสองช่อง (ห้ามเว้นว่างหรือกรอก 0)");
    return;
  }

  hideError();
  const total = bags * pieces;
  resultValue.textContent = `${total.toLocaleString("th-TH")} ชิ้น`;
  resultDetail.textContent = `${bags} ถุง × ${pieces} ชิ้นต่อถุง = ${total} ชิ้น`;
}

function clearAll() {
  bagInput.value = "";
  pieceInput.value = "";
  hideError();
  resetResult("ล้างข้อมูลเรียบร้อย");
  bagInput.focus();
}

calcBtn.addEventListener("click", calculateSnacks);
clearBtn.addEventListener("click", clearAll);
