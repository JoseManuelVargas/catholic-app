"""Transcribe listas de YouTube: usa subtitulos existentes; con --whisper, audio local para el resto.
Uso: python transcribir.py --limite 1 | python transcribir.py | python transcribir.py --whisper
Se puede repetir: salta lo ya hecho. Requiere: pip install yt-dlp (y faster-whisper para --whisper)."""
import argparse, csv, json, re, sys, tempfile, time
from pathlib import Path

LISTAS = ["PLWdTLoIPKS4hUlBzf2IoW-1rexvSj_yiV", "PLWdTLoIPKS4j4kSJ7fPK5bWtCFC3oHOz1",
          "PLWdTLoIPKS4jgdraX_NGVFyo61T53GR_T", "PLVkYgh9_T_OLB9lJculci3JOxXlWPlwn2",
          "PL4NUhCnTxit24M1Sv0xeM1hGyneEJI0q0"]
CAMPOS = ["lista", "orden", "id", "titulo", "canal", "minutos", "origen", "palabras", "archivo", "error"]

def limpio(s):
    return re.sub(r"[^\w\- ]", "", s or "").strip()[:70].strip() or "sin titulo"

def texto_json3(datos):
    partes = ["".join(s.get("utf8", "") for s in e.get("segs") or []) for e in datos.get("events", [])]
    return re.sub(r"\s+", " ", " ".join(partes)).strip()

def elegir(info):
    """Manual en espanol, luego automatico original en espanol (nunca traducciones de otro idioma)."""
    for origen, campo in (("subtitulos", "subtitles"), ("automaticos", "automatic_captions")):
        pistas = info.get(campo) or {}
        claves = sorted((k for k in pistas if k.split("-")[0] == "es"), key=lambda k: (not k.endswith("-orig"), k))
        for k in claves:
            for f in pistas[k]:
                if f.get("ext") == "json3" and not (campo == "automatic_captions" and "tlang=" in f["url"]):
                    return origen, f["url"]
    return None, None

def guardar_indice(ruta, filas):
    with open(ruta, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, CAMPOS); w.writeheader(); w.writerows(filas.values())

def main():
    import yt_dlp
    a = argparse.ArgumentParser()
    a.add_argument("--salida", default="transcripciones"); a.add_argument("--limite", type=int)
    a.add_argument("--whisper", action="store_true"); a.add_argument("--modelo", default="small")
    a.add_argument("--pausa", type=float, default=4)
    o = a.parse_args()
    base = Path(o.salida); base.mkdir(parents=True, exist_ok=True); ruta = base / "indice.csv"
    filas = {}
    if ruta.exists():
        filas = {(r["lista"], r["id"]): r for r in csv.DictReader(open(ruta, encoding="utf-8-sig"))}
    modelo, hechos, seguidos = None, 0, 0
    plano = yt_dlp.YoutubeDL({"extract_flat": True, "quiet": True})
    ydl = yt_dlp.YoutubeDL({"quiet": True, "no_warnings": True, "skip_download": True, "ignore_no_formats_error": True})
    for lid in LISTAS:
        try:
            lista = plano.extract_info("https://www.youtube.com/playlist?list=" + lid, download=False)
        except Exception as e:
            print("LISTA CON ERROR", lid, str(e)[:200]); continue
        nombre = limpio(lista.get("title")); carpeta = base / f"{nombre} [{lid[-6:]}]"; carpeta.mkdir(exist_ok=True)
        entradas = [e for e in lista["entries"] if e]
        print(f"{nombre}: {len(entradas)} videos", flush=True)
        for n, v in enumerate(entradas, 1):
            clave = (nombre, v["id"]); previa = filas.get(clave, {})
            if previa.get("archivo") and (base / previa["archivo"]).exists(): continue
            if previa.get("origen") == "sin subtitulos" and not o.whisper: continue
            fila = dict.fromkeys(CAMPOS, ""); fila.update(lista=nombre, orden=n, id=v["id"], titulo=v.get("title"))
            try:
                url = "https://www.youtube.com/watch?v=" + v["id"]
                info = ydl.extract_info(url, download=False)
                fila.update(titulo=info.get("title"), canal=info.get("channel"), minutos=round((info.get("duration") or 0) / 60, 1))
                origen, sub = elegir(info); texto = ""
                if sub: texto = texto_json3(json.loads(ydl.urlopen(sub).read()))
                if not texto and o.whisper:
                    if modelo is None:
                        from faster_whisper import WhisperModel
                        modelo = WhisperModel(o.modelo, device="cpu", compute_type="int8")
                    with tempfile.TemporaryDirectory() as t:
                        with yt_dlp.YoutubeDL({"quiet": True, "format": "bestaudio/best", "outtmpl": t + "/a.%(ext)s"}) as d: d.download([url])
                        segs, _ = modelo.transcribe(str(next(Path(t).iterdir())), language="es", vad_filter=True)
                        texto = " ".join(s.text.strip() for s in segs)
                    origen = "whisper " + o.modelo
                if texto:
                    archivo = carpeta / f"{n:03d} {limpio(info.get('title'))} [{v['id']}].txt"
                    archivo.write_text(f"{info.get('title')}\n{info.get('channel')}\n{url}\n\n{texto}\n", encoding="utf-8")
                    fila.update(origen=origen, palabras=len(texto.split()), archivo=archivo.relative_to(base).as_posix())
                else: fila["origen"] = "sin subtitulos"
                seguidos = 0
            except Exception as e:
                fila.update(origen="error", error=str(e)[:200]); seguidos += 1
            filas[clave] = fila; guardar_indice(ruta, filas); hechos += 1
            print(f"  {n:03d} {fila['origen']} {fila['palabras']} {fila['error']}", flush=True)
            if seguidos >= 5: sys.exit("Cinco errores seguidos: posible bloqueo de YouTube. Parar y repetir mas tarde.")
            if o.limite and hechos >= o.limite: return
            time.sleep(o.pausa)
    cuenta = {}
    for r in filas.values(): cuenta[r["origen"]] = cuenta.get(r["origen"], 0) + 1
    print("RESUMEN", cuenta, "minutos sin subtitulos:", sum(float(r["minutos"] or 0) for r in filas.values() if r["origen"] == "sin subtitulos"))

if __name__ == "__main__": main()
