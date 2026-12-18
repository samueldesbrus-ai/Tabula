# Test de chargement : ouvre le jeu comme un joueur, clique « Entrer »
# et vérifie qu'une partie solo démarre sans erreur.
# Usage, depuis qasr/ : python3 -m http.server 8765 &   puis   python3 tools/test_chargement.py
# Dépendance : pip install playwright && playwright install chromium
import asyncio, sys
from playwright.async_api import async_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8765/index.html'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('response', lambda r: r.status >= 400 and errs.append(f'HTTP {r.status} {r.url}'))
        await pg.goto(URL)
        await pg.wait_for_function("document.getElementById('enter').textContent === 'Entrer'", timeout=120000)
        await pg.click('#enter')
        await pg.wait_for_timeout(6000)
        etat = await pg.evaluate("""(() => ({
          statut: document.getElementById('status').textContent,
          minuteur: document.getElementById('timer').textContent,
          minuteurVisible: !document.getElementById('timer').hidden,
          action: document.getElementById('actLabel').textContent,
        }))()""")
        await pg.screenshot(path='test_chargement.jpg', type='jpeg', quality=70)
        await b.close()
        print('état :', etat)
        print('erreurs :', errs or 'aucune')
        ok = not errs and etat['minuteurVisible'] and 'drapeau' in etat['statut']
        print('RÉSULTAT :', 'partie solo démarrée' if ok else 'ÉCHEC')
        sys.exit(0 if ok else 1)
asyncio.run(main())
