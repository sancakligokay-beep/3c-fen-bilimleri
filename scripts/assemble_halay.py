from pathlib import Path
from moviepy import VideoFileClip, concatenate_videoclips, vfx

ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "assets" / "halay_clips"
OUTPUT = ROOT / "static" / "videos" / "celebration.mp4"
TARGET_SIZE = (1280, 720)
TARGET_SECONDS = 10 * 60

SCENES = [
    ("01_sinif.mp4", "SINIFTA BASLIYOR"),
    ("02_okul.mp4", "BUTUN OKUL KATILIYOR"),
    ("03_dunya.mp4", "SONRA BUTUN DUNYA"),
]

def main():
    missing = [name for name, _ in SCENES if not (SOURCE_DIR / name).is_file()]
    if missing:
        print("Video kaynaklari eksik:")
        for name in missing:
            print(f" - {SOURCE_DIR / name}")
        print("\nGercek goruntuler olmadan gercekci halay videosu olusturulamaz.")
        print("Uc kaynak MP4 dosyasini yukleyip komutu yeniden calistir.")
        return

    clips = []
    final = None
    try:
        for filename, _title in SCENES:
            clip = VideoFileClip(str(SOURCE_DIR / filename))
            clip = clip.resized(new_size=TARGET_SIZE)
            clips.append(clip)

        joined = concatenate_videoclips(clips, method="compose")
        final = joined.with_effects([vfx.Loop(duration=TARGET_SECONDS)])

        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        final.write_videofile(
            str(OUTPUT),
            fps=24,
            codec="libx264",
            audio_codec="aac",
            preset="medium",
            threads=4,
        )
        print(f"\nVideo hazir: {OUTPUT}")
    finally:
        if final is not None:
            final.close()
        for clip in clips:
            clip.close()

if __name__ == "__main__":
    main()
