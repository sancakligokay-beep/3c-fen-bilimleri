const celebrateButton = document.querySelector("#celebrate-button");
const celebrateMessage = document.querySelector("#celebrate-message");

if (celebrateButton && celebrateMessage) {
  celebrateButton.addEventListener("click", () => {
    celebrateMessage.textContent = "DİKKAT DÜNYA: 3C KUTLAMA MODUNDA! 🎉";
    celebrateButton.textContent = "3C EFSANE! ⭐";
    celebrateButton.setAttribute("aria-pressed", "true");
  });
}

const video = document.querySelector("#celebration-video");
const videoStatus = document.querySelector("#video-status");

if (video && videoStatus) {
  video.addEventListener("loadedmetadata", () => {
    const minutes = Math.floor(video.duration / 60);
    const seconds = Math.floor(video.duration % 60).toString().padStart(2, "0");
    videoStatus.classList.add("is-ready");
    videoStatus.querySelector("span:last-child").textContent =
      `Video hazır • Süre: ${minutes}:${seconds} • İyi seyirler!`;
  });

  video.addEventListener("error", () => {
    videoStatus.classList.remove("is-ready");
    videoStatus.classList.add("is-error");
    videoStatus.querySelector("span:last-child").textContent =
      "MP4 henüz depoya yüklenmedi. Dosya static/videos/celebration.mp4 yoluna eklendiğinde oynatıcı otomatik çalışacak.";
  });
}
