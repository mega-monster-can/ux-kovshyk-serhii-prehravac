# Prístupný prehrávač – implementovaný prototyp

Téma 34: Prístupné titulky a zvukový opis multimediálneho obsahu
Serhii Kovshyk · UX 2026/2027 · 3. odovzdávka

Webový prehrávač videa, v ktorom si používateľ vie:

- **PP01** – posunúť titulky skôr alebo neskôr, keď nesedia so zvukom (a vrátiť chybnú úpravu),
- **PP02** – nastaviť hlasitosť zvukového opisu nezávisle od pôvodného zvuku (a pri videu, kde je opis už zmiešaný so zvukom, sa dozvie, že to nejde).

Technológie: React 19, Vite, CSS, Simple Design System (tokeny a štýly z [figma/sds](https://github.com/figma/sds)). Dáta sú lokálne (`src/data/videos.js`), bez servera.

## 1. Inštalácia a spustenie

Potrebné: [Node.js](https://nodejs.org) 20.19+ alebo 22.12+ (skúšané na 26.15.0) a npm.

```bash
git clone https://github.com/mega-monster-can/ux-kovshyk-serhii-prehravac.git
cd ux-kovshyk-serhii-prehravac
npm install
npm run dev
```

Potom otvoriť adresu, ktorú vypíše terminál (zvyčajne http://localhost:5173).

Ďalšie príkazy: `npm run build` (produkčná verzia do `dist/`), `npm run lint` (kontrola kódu vrátane pravidiel prístupnosti jsx-a11y).

### Ako vyskúšať scenáre

| Scenár | Postup |
|---|---|
| PP01-H – zosúladenie titulkov | Video „Bezdrôtové slúchadlá“ → Prehrať (titulky meškajú asi 1 s) → Nastavenia titulkov → 2× Titulky skôr (krok 0,5 s) → Prehrať znova posledných 5 s → Hotovo |
| PP01-P – oprava nesprávneho posunu | Nastavenia titulkov → omylom Titulky neskôr (+0,5 s) → Obnoviť pôvodné časovanie (0 s) → správny smer |
| PP02-H – vyváženie zvuku a opisu | Nastavenia zvuku → Zvukový opis: Zvýšiť (pôvodný zvuk ostáva rovnaký) → Hotovo |
| PP02-P – opis v spoločnej stope | Video „Bezdrôtové slúchadlá – spoločná stopa“ → Nastavenia zvuku → upozornenie a iba celková hlasitosť → Pokračovať vo videu |

Všetko sa dá ovládať klávesnicou (Tab, Enter/medzerník, šípky, Escape zatvorí panel).

## 2. Videoprezentácia

Odkaz: **DOPLNIŤ_ODKAZ_NA_YOUTUBE** (nezaradené video, max. 3 min: hlavný scenár, problémový scenár, responzivita)

## 3. Reflexia

### Najdôležitejšie zmeny oproti digitálnemu prototypu

- **Skutočné prehrávanie.** Vo v1 sa video ani zvuk neprehrávali. Teraz hrá vlastné video, titulky sa načítajú zo súboru WebVTT a zvukový opis je samostatná zvuková stopa s vlastnou hlasitosťou.
- **Klávesnica a čítačka obrazovky.** Vo v1 neboli. Teraz: fokus sa po otvorení panelu presunie na nadpis a po zatvorení sa vráti na tlačidlo, Escape zatvorí panel, zmeny posunu a hlasitosti sa oznamujú cez `role="status"`, upozornenie pri spoločnej stope sa prečíta spolu s nadpisom.
- **Posuvníky aj tlačidlá.** Vo v1 boli iba tlačidlá Znížiť / Zvýšiť, lebo posuvníky vo Figme zobrazovali zlé hodnoty. V kóde je natívny posuvník (šípky, čítačka) a k nemu tlačidlá.
- **Voľba kroku 0,1 / 0,5 / 1 s** namiesto pevných 0,5 s a tlačidlo **Prehrať znova posledných 5 s** (krok 3 scenára PP01).
- **Úvodná obrazovka so scenármi** je nahradená výberom videa. Problémový scenár PP02-P nastane prirodzene pri videu so spoločnou stopou.
- **Žiadne neaktívne (disabled) tlačidlá** – zostávajú dostupné z klávesnice.
- **Responzivita.** Na mobile sú nastavenia pod videom a video ostáva hore, aby boli pri úprave vidieť titulky.
- Modelové hodnoty z v1 (±1 s, opis 20/40/60 %) sú nahradené rozsahom ±10 s a 0 – 100 %. Nastavenia sa ukladajú pre každé video zvlášť.

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne?

Pevný krok 0,5 s a ovládanie iba tlačidlami. Vo v1 som to zvolil hlavne preto, že sa to dalo jednoducho nakresliť vo Figme. Pri skutočnom videe je pri veľkom posune potrebných veľa stlačení a pri malom posune je 0,5 s príliš hrubý krok. Preto je teraz voľba kroku a natívny posuvník.

### Ktorý problém zostal nevyriešený?

- Prototyp som **neoveril s čítačkou obrazovky ani s ľuďmi z cieľových skupín** (nepočujúci, nevidiaci). Overené je ovládanie klávesnicou a automatická kontrola (axe: 0 porušení WCAG 2.2 A/AA vo svetlom aj tmavom režime aj na mobile, jsx-a11y bez upozornení).
- **Na iPhone (Safari)** sa hlasitosť prvku `audio` nedá meniť z JavaScriptu, takže samostatná hlasitosť opisu tam nefunguje.
- Pri videu so spoločnou stopou sa cieľ PP02 nedá splniť. Rozhranie to iba vysvetlí, riešenie je na strane obsahu.

### Čo by som testoval alebo zmenil v ďalšej iterácii?

- Test s NVDA alebo VoiceOver a s používateľmi z cieľových skupín, porovnať s prvým testovaním (5 účastníkov).
- Či používatelia pochopia voľbu kroku a či používajú tlačidlo „Prehrať znova posledných 5 s“.
- Prepojiť zvuk cez Web Audio API, aby hlasitosť opisu fungovala aj na iPhone.
- Nastavenie veľkosti a pozadia titulkov.

## 4. Deklarácia použitia generatívnej AI

**Použitie AI:** Áno

**Nástroje:** Claude (Anthropic), aplikácia Claude s prístupom k priečinku projektu.

**Účely:**
- vysvetlenie zadania a návrh postupu po krokoch,
- návrh štruktúry komponentov a kódu React a CSS, vysvetľovanie kódu, komentáre v kóde,
- spracovanie mojich nahrávok: odstránenie šumu, umiestnenie viet zvukového opisu do páuz, súbor titulkov WebVTT a verzia so spoločnou stopou,
- automatická kontrola prístupnosti (axe, jsx-a11y) a návrh textu tohto README.

Video, hlas aj zvukový opis som nahral sám. AI nevytvárala používateľov, výsledky testovania ani zdroje.

**Kritické posúdenie:**
- Prvá verzia posuvníka pozície od AI mala chybu: 5 stlačení šípky posunulo video iba o 1 s. Pri skúšaní sa to ukázalo a opravilo (čas sa ukladá hneď, nečaká sa na udalosť `timeupdate`).
- AI navrhla vetu opisu „Vkladá si slúchadlo do ucha a ukazuje palec hore“. Odmietol som ju, lebo táto činnosť vo videu nie je vidieť (ruka odišla zo záberu) a zvukový opis má opisovať iba to, čo je na obraze.
- Komentáre v kóde od AI boli príliš odborné, prepísali sme ich jednoduchšie.
- Linter navrhol nahradiť `role="status"` prvkom `<output>`. Nechal som `role="status"`, lebo ho čítačky podporujú spoľahlivejšie (výnimka je v kóde zdôvodnená).

## Nepovinné podklady

### Tabuľka zmien

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
|---|---|---|---|
| Účastníci odporučili vynechať krok pred úpravou hlasitosti | Tlačidlo „Nastavenia zvuku“ otvára priamo ovládanie hlasitosti | 1. testovanie (5 účastníkov) | Prenesené z v1, nový test nebol |
| Riziko variantu A: pri veľkom posune veľa stlačení | Voľba kroku 0,1 / 0,5 / 1 s | Analýza alternatív (FigJam, časť 07) | Funkčne overené, používateľmi nie |
| Posuvníky vo v1 nahradené tlačidlami kvôli obmedzeniu Figmy | Natívny posuvník + tlačidlá Znížiť / Zvýšiť | Obmedzenie nástroja, nie používateľa | Overené klávesnicou a axe |
| v1 nemala ovládanie klávesnicou ani podporu čítačky | Fokus, Escape, `role="status"`, `aria-expanded`, `aria-describedby` | WCAG 2.2, scenár PP02-H | Klávesnica a axe; čítačkou neoverené |
| Neaktívne tlačidlá nie sú dostupné z klávesnice | Tlačidlá ostávajú aktívne | WCAG 2.1.1 Klávesnica | Overené klávesnicou |
| Na mobile pri úprave posunu nebolo vidieť titulky | Video ostáva hore (sticky) | Vlastné skúšanie na šírke 390 px | Overené pri šírkach 360, 390, 600 px |
| Fokus sa schoval pod prilepené video | `scroll-padding-top` | WCAG 2.4.11 Fokus nie je zakrytý | Overené automatickým testom |
| jsx-a11y: 4 upozornenia | `fieldset` pri výbere videa, 3 zdôvodnené výnimky | Linter oxlint (jsx-a11y) | `npm run lint` bez upozornení |
| Úvodná obrazovka scenárov nie je súčasť skutočného prehrávača | Výber videa so samostatnou a spoločnou stopou | Scenáre PP02-H a PP02-P | Funkčne overené |

### Odkazy

- Prezentácia (FigJam): https://www.figma.com/board/n51Ll1OlJP2a9T62c44pSU/UX-Serhii-Kovshyk---2.-odovzd%C3%A1vka
- Digitálny prototyp v1 (Figma Design): https://www.figma.com/design/0AhgOqJ3vi4a77ATEFSZ4l/UX-Kovshyk-Serhii---Prototyp

### Licencie

- `src/styles/sds-theme.css` – Simple Design System, © Figma, licencia MIT.
- Písmo Inter (@fontsource/inter) – SIL Open Font License.
- Video a zvuk v `public/media` – vlastná nahrávka.
