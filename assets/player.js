(() => {
  const audio = document.getElementById("audio");
  const playBtn = document.getElementById("play");
  const bar = document.getElementById("bar");
  const track = document.getElementById("track");
  const duration = document.getElementById("duration");
  if (!audio || !playBtn || !bar || !track) return;

  const format = (seconds) => {
    if (!Number.isFinite(seconds)) return "00:00";
    const whole = Math.floor(seconds);
    return (
      String(Math.floor(whole / 60)).padStart(2, "0") +
      ":" +
      String(whole % 60).padStart(2, "0")
    );
  };

  const syncButton = () => {
    playBtn.classList.toggle("playing", !audio.paused);
  };

  audio.addEventListener("loadedmetadata", () => {
    if (duration) duration.textContent = format(audio.duration);
  });
  audio.addEventListener("play", syncButton);
  audio.addEventListener("pause", syncButton);
  audio.addEventListener("ended", () => {
    syncButton();
    bar.style.width = "0%";
  });
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      bar.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
    }
  });

  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play();
    } else {
      audio.pause();
    }
  });

  track.addEventListener("click", (event) => {
    if (!audio.duration) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    audio.currentTime = ratio * audio.duration;
  });
})();
