# 3C Fen Bilimleri Kutlaması 🎉

3C sınıfının Fen Bilimleri fasikülünü bitirmesini kutlayan, mobil uyumlu Flask sitesi.

## Yerel çalıştırma

```bash
py -m pip install -r requirements.txt
py app.py
```

Tarayıcıdan http://127.0.0.1:5000 adresini açın.

## Render

- Build Command: `pip install -r requirements.txt`
- Start Command: `gunicorn app:app`

## Kutlama videosu

MP4 dosyasını `static/videos/celebration.mp4` adıyla ekleyin. Sayfadaki oynatıcı video süresini algılar ve hazır durumunu gösterir.

## Proje yapısı

- `app.py`: Flask uygulaması
- `templates/index.html`: Kutlama sayfası
- `static/css/style.css`: Responsive tasarım
- `static/js/main.js`: Kutlama butonu ve video durumu
- `static/images/video-poster.svg`: Video kapak görseli
- `static/videos/`: MP4 video dosyaları
