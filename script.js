const calendar = document.getElementById("calendar");
const monthText = document.getElementById("month");
const selectedDateText = document.getElementById("selected-date");
const diaryText = document.getElementById("diary-text");
const saveBtn = document.getElementById("save-btn");
const saveMsg = document.getElementById("save-msg");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const stats = document.getElementById("stats");

let current = new Date();
let selectedDate = null;

function getKey(date) {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function renderCalendar() {
  calendar.innerHTML = "";

  const year = current.getFullYear();
  const month = current.getMonth();
  const today = new Date();

  monthText.innerText = `${year}년 ${month + 1}월`;

  const lastDate = new Date(year, month + 1, 0).getDate();
  let monthCount = 0;

  for (let day = 1; day <= lastDate; day++) {
    const div = document.createElement("div");
    div.className = "day";

    const number = document.createElement("div");
    number.className = "day-number";
    number.innerText = day;
    div.appendChild(number);

    const key = `${year}-${month + 1}-${day}`;
    const hasDiary = localStorage.getItem(key);

    if (hasDiary) {
      const dot = document.createElement("div");
      dot.className = "dot";
      div.appendChild(dot);
      monthCount++;
    }

    if (
      year === today.getFullYear() &&
      month === today.getMonth() &&
      day === today.getDate()
    ) {
      div.classList.add("today");
    }

    if (selectedDate === key) {
      div.classList.add("selected");
    }

    div.onclick = () => {
      selectedDate = key;
      selectedDateText.innerText = `${month + 1}월 ${day}일`;
      diaryText.value = hasDiary || "";
      saveMsg.innerText = "";
      renderCalendar();
    };

    calendar.appendChild(div);
  }

  updateStats(monthCount);
}

function updateStats(monthCount) {
  // 🔥 연속 기록 계산
  let streak = 0;
  let d = new Date();
  while (true) {
    const key = getKey(d);
    if (localStorage.getItem(key)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }

  stats.innerText = `🔥 ${streak}일 연속 기록 | 📌 이번 달 ${monthCount}일 기록`;
}

prevBtn.onclick = () => {
  current.setMonth(current.getMonth() - 1);
  renderCalendar();
};

nextBtn.onclick = () => {
  current.setMonth(current.getMonth() + 1);
  renderCalendar();
};

saveBtn.onclick = () => {
  if (!selectedDate) return;
  localStorage.setItem(selectedDate, diaryText.value);
  saveMsg.innerText = "저장됨 ✔";
  renderCalendar();
};

renderCalendar();

document.getElementById("diary").scrollIntoView({ behavior: "smooth" });
