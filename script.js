const userId = "1470369896226619513";


async function updateStatus() {
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
    const data = await res.json();

    const status = data.data.discord_status;
    const dot = document.getElementById("dot");
    const text = document.getElementById("status-text");

    text.innerText = status || ""; // show status if available, else empty

    if (status === "online") {
      dot.style.background = "lime";
    } else if (status === "idle") {
      dot.style.background = "orange";
    } else if (status === "dnd") {
      dot.style.background = "red";
    } else {
      dot.style.background = "gray";
    }

  } catch {
    // silently fail if API request fails
  }
}

// run immediately and update every 5 seconds
updateStatus();
setInterval(updateStatus, 5000);

const video = document.getElementById("bg-video");
const btn = document.getElementById("sound-btn");

btn.addEventListener("click", () => {
  video.muted = false;
  video.volume = 0.5;
  btn.style.display = "none";
});
