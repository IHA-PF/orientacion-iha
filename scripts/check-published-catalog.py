"""Verify the Pages rollout using public HTML and the exact catalogue CSS."""
import hashlib
import time
from pathlib import Path
from urllib.error import URLError
from urllib.request import Request, urlopen

ORIGIN = "https://ihasolucioneslegales.com.co"
def fetch(path):
    request = Request(ORIGIN + path, headers={"Cache-Control": "no-cache"})
    with urlopen(request, timeout=12) as response:
        return response.read()

expected = Path("iha-app.css").read_bytes()
digest = hashlib.sha256(expected).hexdigest()[:12]
for attempt in range(35):
    try:
        if fetch("/iha-app.css?release=" + digest) == expected:
            break
    except URLError:
        pass
    time.sleep(8)
else:
    raise RuntimeError("Pages has not served the expected stylesheet")

routes = {"es": ("servicios", "servicios-y-precios", "analisis-de-su-caso"),
          "en": ("services", "services-and-prices", "case-analysis"),
          "fr": ("services", "services-et-prix", "analyse-de-votre-dossier"),
          "pt": ("servicos", "servicos-e-precos", "analise-do-seu-caso")}
for lang, (catalog, prices, service) in routes.items():
    # Arquitectura simple (27/11/2026): el índice del catálogo, LEGAL 360 y Digital Justice OS
    # son páginas de renvío hacia «Servicios y precios» y «Cómo trabajamos».
    for path, marker in [(catalog, 'url=/' + lang + '/' + prices + '/'), (prices, 'id="hosts"'),
                         (catalog + "/" + service, '<h1>'), ("legal-360", '#como-trabajamos'),
                         ("digital-justice-os", '#como-trabajamos')]:
        url = "/" + lang + "/" + path + "/"
        assert marker in fetch(url).decode(), url
        print(ORIGIN + url)
assert 'os-simple-home' in fetch("/").decode()
# Homepage in four blocks (13/12/2026): profiles and stylesheet of the new homepage.
assert 'ihx-profile' in fetch("/iha-app.js?release=" + digest).decode()

for asset in ["iha-stay.jpg", "iha-case-review.jpg", "iha-legal-360-consultation.jpg", "profile-buyer.jpg", "profile-traveller.jpg", "profile-host.jpg"]:
    assert fetch("/assets/"+asset).startswith(b"\xff\xd8"), asset

# Confirm the actual editorial release, rather than merely matching an unchanged CSS file.
# Cache-bust with a digest of each expected file; compare complete response bytes.
from concurrent.futures import ThreadPoolExecutor
import json
import re
route_map = json.loads(re.search(r"var M=(\{[^\n]+\});", Path("iha-routes.js").read_text()).group(1))
published = {"/": "index.html", "/iha-navigation.js": "iha-navigation.js",
             "/iha-intake.js": "iha-intake.js", "/iha-routes.js": "iha-routes.js",
             "/iha-app.js": "iha-app.js", "/iha-app.css": "iha-app.css", "/iha-home.css": "iha-home.css",
             "/iha-buscar.js": "iha-buscar.js", "/iha-guia.js": "iha-guia.js", "/iha-guia.css": "iha-guia.css",
             "/iha-guesty-theme.css": "iha-guesty-theme.css"}
for lang, (_, prices, _) in routes.items():
    for url in ["/" + lang + "/", "/" + lang + "/" + prices + "/",
                route_map["servicio"][lang]["viaje"], route_map["servicio"][lang]["fraude"],
                route_map["pruebas"][lang], route_map["caso"][lang]["a-cancelacion"]]:
        published[url] = url.lstrip("/") + "index.html"
def verify(item):
    url, name = item
    expected = Path(name).read_bytes()
    token = hashlib.sha256(expected).hexdigest()[:16]
    for attempt in range(20):
        try:
            if fetch(url + "?release=" + token) == expected:
                return url
        except (URLError, TimeoutError):
            pass
        time.sleep(8)
    raise RuntimeError("Public release bytes differ: " + url)
with ThreadPoolExecutor(max_workers=8) as workers:
    for url in workers.map(verify, published.items()):
        print("EXACT PUBLIC RELEASE", ORIGIN + url)
print("Editorial release verified on", len(published), "public resources.")
