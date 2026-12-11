<div align="center">

<br>

# Protein<i>DB</i>

### Všetky proteíny zo Slovenska a Česka.<br>Na jednom mieste.

25 produktov &nbsp;·&nbsp; 14 značiek &nbsp;·&nbsp; 15 e-shopov &nbsp;·&nbsp; jedno vyhľadávanie

<br>

**[Otvoriť ProteinDB →](https://protein-coral.vercel.app/)**

<br>

<img src="docs/screenshots/desktop.png" alt="ProteinDB – katalóg proteínov s vyhľadávaním a filtrami" width="860">

</div>

<br>

## Hľadaj tak, ako rozmýšľaš.

Napíš `jahoda vilgain`, `izolát 1kg` alebo `bez laktózy`.
Diakritika, veľké písmená, medzery ani poradie slov nehrajú rolu.
ProteinDB rozumie slovenčine aj češtine: *srvátka* aj *syrovátka*, *rastlinný* aj *rostlinný*.

<br>

## Porovnaj to, na čom záleží.

| Filter | Čo s ním urobíš |
|:--|:--|
| **Pôvod** | 🇸🇰 SK, 🇨🇿 CZ, 🇪🇺 EU alebo svet. |
| **Typ** | WPC, WPI, WPH, Blend aj Vegan. |
| **Príchuť** | Od čokolády po pistáciu. |
| **Cena** | Nastav si strop od 5 do 150 €. |
| **Bielkoviny** | Minimálny podiel od 60 do 95 %. |
| **Laktóza** | Jedným ťuknutím len bezlaktózové. |

Výsledky zoradíš podľa ceny, hodnotenia, podielu bielkovín alebo názvu.

<br>

## Všetko podstatné. Na jeden pohľad.

Klikni na kartu a uvidíš nutričné hodnoty na 100 g, BCAA na dávku, všetky príchute
a ceny v každom e-shope, ktorý produkt predáva.

<div align="center">
<br>
<img src="docs/screenshots/modal.png" alt="Detail produktu s nutričnými hodnotami a e-shopmi" width="640">
&nbsp;&nbsp;
<img src="docs/screenshots/mobile.png" alt="ProteinDB na mobile" width="190">
<br><br>
</div>

Na mobile sú filtre zbalené, aby boli výsledky hneď na očiach.
Okno s detailom sa ovláda aj klávesnicou: <kbd>Enter</kbd> ho otvorí, <kbd>Esc</kbd> zavrie.

<br>

## Začni za minútu.

Potrebuješ **Node.js 24** a **pnpm 10**.

```sh
pnpm install
```

Spustenie vývojového servera:

```sh
# macOS / Linux
PORT=5173 BASE_PATH=/ pnpm --filter @workspace/protein-db run dev
```

```powershell
# Windows (PowerShell)
$env:PORT=5173; $env:BASE_PATH='/'; pnpm --filter @workspace/protein-db run dev
```

Potom otvor <http://localhost:5173>. Produkčný build vznikne rovnakým príkazom
s `run build` v priečinku `artifacts/protein-db/dist/public`.

> [!TIP]
> Na Windows nepoužívaj Git Bash. Ten prepíše `BASE_PATH=/` na cestu `C:/Program Files/Git/`.

<br>

## Testy.

```sh
node --test tests/catalog.test.mjs
```

Netreba nič inštalovať, stačí Node.js 22.18 alebo novší. Testy kontrolujú vyhľadávanie,
filtre, triedenie, údaje produktov a to, že každá fotka existuje a má doložený pôvod.
Spúšťajú sa v GitHub Actions pri každom pushi do `protein-db` a v pull requestoch.

<br>

## Ako to funguje.

ProteinDB je statická stránka. Nemá server ani databázu.
Celý katalóg sa načíta naraz a hľadanie beží priamo v prehliadači.

| Časť | Technológia |
|:--|:--|
| **Aplikácia** | React 19, TypeScript, Vite 7 |
| **Hosting** | Vercel (statické súbory) |
| **Monorepo** | pnpm workspaces |

```text
artifacts/protein-db/
├── src/
│   ├── App.tsx              Rozhranie: karty, filtre, detail
│   ├── catalog.ts           Hľadanie, filtre, triedenie a mapa fotiek
│   └── products.json        Údaje všetkých 25 produktov
└── public/assets/products/
    ├── <id>.jpg / .webp     Fotografie produktov
    └── sources.json         Odkiaľ každá fotka pochádza
tests/catalog.test.mjs       Testy
```

Priečinky `lib/`, `artifacts/api-server` a `artifacts/mockup-sandbox` sú zvyšky
šablóny Replit. Aplikácia ich nepoužíva.

<br>

## Pridaj produkt.

1. Doplň produkt do `src/products.json` s ďalším voľným `id`.
2. Fotku ulož ako `public/assets/products/<id>.jpg` (alebo `.webp`).
3. Zapíš ju do mapy `photos` v `src/catalog.ts` a jej zdroj do `sources.json`.
4. Spusti testy. Ak niečo nesedí, povedia ti presne čo.

<br>

## Údaje a fotografie.

Ceny, dostupnosť a nutričné hodnoty sú ručne zozbierané, nie živé údaje z e-shopov.
Fotky môžu ukazovať inú príchuť alebo veľkosť balenia.

Overenú fotografiu má 23 z 25 produktov. Pri **Prom-in Wellness Whey** a
**Kompava Whey Protein 80** sa presný produkt nepodarilo overiť, preto namiesto
cudzej fotky ukazujú zástupný obrázok.

<br>

<div align="center">
<sub>Ceny sa menia. Pred nákupom si vždy over aktuálnu cenu v e-shope.</sub>
<br><br>
</div>
