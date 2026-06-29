# Für meine Mini Maus 💕

Eine kleine süße Mutmach-Seite für die Klausur. 🐭📚

## Der Ablauf
1. **Frage:** „Schafft die Maus die Klausur?" mit **Ja** / **Nein**.
   → Sobald die Maus über **Nein** geht, *verpufft* der Knopf (💨) und nur **Ja** bleibt übrig.
2. **Nach Ja:** „SUPIIII MINIII MAUS!!!!! Du schaffst das, die Maus glaubt an dich" + Konfetti 🎉, dann ein neugierig machender **mhmmm 🤔**-Knopf.
3. **Nach mhmmm:** Es steht erst nur **„FALLS…"** da, kurze Spannung, dann **„Und falls nicht? 😈"** mit **Pech** (Hercules).
4. **Eigene Seite für Capri** (kein Scrollen): **Capri** platzt rein – „NEIN! WUF! NIX FALLS! Auch die Capri glaubt an dich, Mini! 💕" – und zum Schluss die Botschaft: „Ich hoffe, ich konnte deine Laune … Ich liebe dich! 💕".

## Lokal ansehen
Einfach **`index.html`** doppelklicken – fertig. Läuft in jedem Browser, auch auf dem Handy.

## Die Bilder
Liegen in `images/`:
- `images/falls.jpg` → Pech (das „Und falls nicht?"-Bild)
- `images/capri.jpg` → Capri, der Hund

Zum Austauschen einfach die Dateien mit gleichem Namen ersetzen. (Die Seite findet automatisch auch `.png`, `.gif`, `.webp` usw. – Hauptsache der Name ist `falls` bzw. `capri`.)

## Texte ändern
Alle Texte stehen direkt in **`index.html`** – z. B. die Schlussbotschaft
„Ich hoffe, ich konnte deine Laune … Ich liebe dich! 💕" (Screen 4) kannst du nach Belieben anpassen.

## Online stellen mit GitHub Pages
```bash
cd /home/einmalich/mini
git init
git add .
git commit -m "Süße Mutmach-Seite für die Mini Maus 💕"
# Repo auf GitHub anlegen (oder mit gh):
gh repo create mini-maus --public --source=. --push
# Dann auf GitHub: Settings → Pages → Branch: main / root → Save
```
Nach ein paar Minuten ist die Seite unter
`https://<dein-github-name>.github.io/mini-maus/` erreichbar. 💞

> Hinweis: Ein GitHub-Pages-Repo ist öffentlich – die zwei Bilder wären dann im Netz sichtbar (nur unter dem Link, aber prinzipiell öffentlich).
