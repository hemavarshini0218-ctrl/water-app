let count = localStorage.getItem("count") || 0;
let goal = 8;

document.getElementById("count").innerText = count + " / " + goal + " Glasses";

function drink() {
  count++;

  document.getElementById("count").innerText = count + " / " + goal + " Glasses";

  let progress = (count / goal) * 100;
  document.getElementById("progress").style.width = progress + "%";

  localStorage.setItem("count", count);

  if (count == goal) {
    showNotification("🎉 Goal Completed!");
  }
}

/* 🔔 Notification */
function showNotification(msg) {
  if (Notification.permission === "granted") {
    new Notification(msg);
  } else {
    Notification.requestPermission().then(permission => {
      if (permission === "granted") {
        new Notification(msg);
      }
    });
  }
}

/* ⏰ Reminder */
setInterval(() => {
  showNotification("💧 Time to drink water!");
}, 3600000);