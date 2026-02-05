const modalBackdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("closeModalBtn");
const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const letterText = document.getElementById("letterText");

// ✅ ข้อความจดหมาย
const MESSAGE = `
ครบ 3 ปีแล้วนะ…
ไม่ใช่แค่เวลาที่ผ่านไป แต่คือทุกเรื่องราวที่เราผ่านมาด้วยกัน ทั้งวันที่มีรอยยิ้ม และวันที่ต้องอดทน
ขอบคุณที่ไม่เคยปล่อยมือกัน แม้ในวันที่มันไม่ง่าย
ขอบคุณที่เลือกจะเข้าใจกัน เรียนรู้กัน และรักกันต่อไป
ขอให้ปีต่อๆ ไป เราจะยังจับมือกันแน่นแบบนี้
และเติบโตไปด้วยกันเสมอ 🤍รักอ้วนมากขึ้นทุกวันเลย🥰`;


// 🔓 เปิด modal
function openModal(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}

// ❌ ปิด modal
function closeModal(){
  modalBackdrop.style.display = "none";
}

// ===== EVENTS =====
if(openLetter){
  openLetter.addEventListener("click", openModal);
}

if(readBtn){
  readBtn.addEventListener("click", openModal);
}

if(closeBtn){
  closeBtn.addEventListener("click", closeModal);
}

// กดพื้นหลังเพื่อปิด
modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop){
    closeModal();
  }
});
