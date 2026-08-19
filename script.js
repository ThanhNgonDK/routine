const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday"
];

// 12 ô thời gian, tự điền sẵn.
const times = [
  "06:00", "07:00", "08:00", "09:00",
  "10:00", "11:00", "12:00", "13:00",
  "14:00", "15:00", "16:00", "17:00"
];

const STORAGE_KEY = "daily_schedule_v1";
const body = document.getElementById("scheduleBody");
const status = document.getElementById("status");

function createSchedule() {
  body.innerHTML = "";

  times.forEach((time, rowIndex) => {
    const row = document.createElement("tr");

    const timeCell = document.createElement("td");
    timeCell.className = "time-cell";
    timeCell.textContent = time;
    row.appendChild(timeCell);

    days.forEach((_, dayIndex) => {
      const cell = document.createElement("td");
      const input = document.createElement("textarea");

      input.className = "schedule-input";
      input.placeholder = "Nhập hoạt động...";
      input.dataset.row = rowIndex;
      input.dataset.day = dayIndex;

      cell.appendChild(input);
      row.appendChild(cell);
    });

    body.appendChild(row);
  });
}

function getSchedule() {
  const data = {};

  document.querySelectorAll(".schedule-input").forEach(input => {
    const key = `${input.dataset.row}-${input.dataset.day}`;
    data[key] = input.value;
  });

  return data;
}

function saveSchedule(showMessage = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(getSchedule()));

  if (showMessage) {
    status.textContent = "✓ Đã lưu lịch vào trình duyệt.";
  }
}

function loadSchedule() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) return;

  try {
    const data = JSON.parse(saved);

    document.querySelectorAll(".schedule-input").forEach(input => {
      const key = `${input.dataset.row}-${input.dataset.day}`;
      input.value = data[key] || "";
    });

    status.textContent = "Đã tải lịch đã lưu.";
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function resetSchedule() {
  const confirmed = confirm("Xóa toàn bộ lịch hiện tại?");

  if (!confirmed) return;

  document.querySelectorAll(".schedule-input").forEach(input => {
    input.value = "";
  });

  localStorage.removeItem(STORAGE_KEY);
  status.textContent = "Đã reset lịch.";
}

document.getElementById("saveBtn").addEventListener("click", () => {
  saveSchedule();
});

document.getElementById("resetBtn").addEventListener("click", resetSchedule);

createSchedule();
loadSchedule();
