# 3C Fen Bilimleri Kutlaması 🎉

3C sınıfının Fen Bilimleri fasikülünü bitirmesini kutlayan, mobil uyumlu Flask sitesi.

## Yerel çalıştırma

```bash
py -m pip install -r requirements.txt
py app.py
```

Tarayıcıdan http://127.0.0.1:5000 adresini açın.

## Kutlama videosu hazırlama

Gerçekçi video için gerçek video klipleri gerekir. Klipleri şu adlarla ekleyin:

- `assets/halay_clips/01_sinif.mp4` — 3C sınıfında halay
- `assets/halay_clips/02_okul.mp4` — okulun katıldığı halay
- `assets/halay_clips/03_dunya.mp4` — dünya çapında kutlama

Ardından proje ana klasöründe çalıştırın:

```bash
py scripts/assemble_halay.py
```

Python klipleri birleştirip 10 dakikalık `static/videos/celebration.mp4` dosyasını oluşturur. Kaynak klipler henüz depoda bulunmuyorsa komut eksik dosyaları bildirir; kendi kendine gerçek insan görüntüsü üretmez.

## Render

- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`

## Proje yapısı

- `app.py`: Flask uygulaması
- `templates/index.html`: Kutlama sayfası
- `static/css/style.css`: Responsive tasarım
- `static/js/main.js`: Kutlama butonu ve video durumu
- `static/images/video-poster.svg`: Video kapak görseli
- `static/videos/`: Oluşturulan MP4 video
- `scripts/assemble_halay.py`: Kaynak klipleri birleştiren Python betiği
