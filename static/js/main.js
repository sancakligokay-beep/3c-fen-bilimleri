const celebrateButton = document.querySelector("#celebrate-button");
const celebrateMessage = document.querySelector("#celebrate-message");

if (celebrateButton && celebrateMessage) {
  celebrateButton.addEventListener("click", () => {
    celebrateMessage.textContent = "DİKKAT DÜNYA: 3C KUTLAMA MODUNDA! 🎉";
    celebrateButton.textContent = "3C EFSANE! ⭐";
  });
}

const video = document.querySelector("video");
const videoNote = document.querySelector("#video-note");

if (video && videoNote) {
  video.addEventListener("loadedmetadata", () => {
    videoNote.textContent = "Video hazır. İyi seyirler!";
  });
  video.addEventListener("error", () => {
    videoNote.textContent = "Kutlama videosu henüz eklenmedi. MP4 dosyası static/videos/celebration.mp4 konumuna yüklenince burada görünecek.";
  });
}
