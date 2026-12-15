# Prístupný prehrávač – implementovaný prototyp

Téma 34: Prístupné titulky a zvukový opis multimediálneho obsahu
Serhii Kovshyk · UX 2026/2027 · 3. odovzdávka

Webový prehrávač videa, v ktorom si používateľ vie:

- **PP01** – posunúť titulky skôr alebo neskôr, keď nesedia so zvukom (a vrátiť chybnú úpravu),
- **PP02** – nastaviť hlasitosť zvukového opisu nezávisle od pôvodného zvuku (a pri videu, kde je opis už zmiešaný so zvukom, sa dozvie, že to nejde).

**Živá verzia (GitHub Pages):** https://mega-monster-can.github.io/ux-kovshyk-serhii-prehravac/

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

Ďalšie príkazy: `npm run build` (produkčná verzia do `dist/`), `npm run preview` (náhľad buildu), `npm run lint` (kontrola kódu vrátane pravidiel prístupnosti jsx-a11y).

Pri každom `git push` do vetvy `main` sa stránka automaticky nasadí na GitHub Pages (`.github/workflows/deploy.yml`).

### Ako vyskúšať scenáre

| Scenár | Postup |
|---|---|
| PP01-H – zosúladenie titulkov | Video „Bezdrôtové slúchadlá“ → Prehrať (titulky meškajú asi 1 s) → Nastavenia titulkov → 2× Titulky skôr (krok 0,5 s) → Prehrať znova posledných 5 s → Hotovo |
| PP01-P – oprava nesprávneho posunu | Nastavenia titulkov → omylom Titulky neskôr (+0,5 s) → Obnoviť pôvodné časovanie (0 s) → správny smer |
| PP02-H – vyváženie zvuku a opisu | Nastavenia zvuku → Zvukový opis: Zvýšiť (pôvodný zvuk ostáva rovnaký) → Hotovo |
| PP02-P – opis v spoločnej stope | Video „Bezdrôtové slúchadlá – spoločná stopa“ → Nastavenia zvuku → upozornenie a iba celková hlasitosť → Pokračovať vo videu, alebo „Prepnúť na verziu so samostatnou stopou“ (to isté miesto videa, hneď nastavenia zvuku) |

Všetko sa dá ovládať klávesnicou (Tab, Enter/medzerník, šípky, Escape zatvorí panel).

## 2. Videoprezentácia

Odkaz: **https://youtu.be/MoYya5fMzYg** (nezaradené video, 2:51: hlavný a problémový scenár PP01 a PP02, vzhľad titulkov, prepis, responzivita na mobile)

## 3. Reflexia

### Čo sa zmenilo oproti prototypu vo Figme

- Vo Figme sa video neprehrávalo. Teraz hrá naozajstné video, titulky sú zo súboru WebVTT a zvukový opis je samostatná zvuková stopa.
- Vo Figme nešlo ovládanie klávesnicou ani čítačka. Teraz ide všetko klávesnicou (Tab, Enter, šípky, Escape) a čítačka oznámi zmeny posunu a hlasitosti.
- Vo Figme boli iba tlačidlá Znížiť / Zvýšiť. Teraz je posuvník aj tlačidlá.
- Krok posunu titulkov sa dá vybrať (0,1 / 0,5 / 1 s) a pribudlo tlačidlo „Prehrať znova posledných 5 s“.
- Namiesto obrazovky so scenármi je normálny výber videa. Video so spoločnou stopou ukazuje problémový scenár PP02-P.
- Žiadne sivé neaktívne tlačidlá, všetky sa dajú stlačiť aj z klávesnice.
- Stránka funguje aj na mobile, pri nastaveniach ostáva video hore.
- Nastavenia sa pamätajú pre každé video zvlášť.
- Po 2. teste má upozornenie pri spoločnej stope tlačidlo „Prepnúť na verziu so samostatnou stopou“. Prepne na to isté video, na to isté miesto, a hneď otvorí nastavenia zvuku s dvoma hlasitosťami.
- Titulky sa dajú vypnúť a zapnúť (tlačidlo „Titulky“ vedľa Prehrať). Predtým karta písala „Titulky: zapnuté“, ale vypnúť sa nedali.
- Pod videom je rozbaľovací „Prepis videa“: všetky titulky aj vety zvukového opisu s časom, klik na riadok skočí na to miesto. Pomôže ľuďom s čítačkou alebo brailovým riadkom a tým, čo chcú čítať svojím tempom.
- Rýchlosť prehrávania 0,5× až 1,5× pre ľudí, ktorí nestíhajú čítať titulky. Zvukový opis ide rovnakou rýchlosťou.
- Na odporúčanie mentorov pribudol panel „Vzhľad titulkov“: veľkosť písma (100 – 200 %), farba textu (biela, žltá, svetlomodrá alebo vlastná) a pozadie (tmavé, polopriehľadné alebo vlastné) s ukážkou. Platí pre všetky videá. Pripravené kombinácie majú kontrast aspoň 5,9 : 1 aj nad bielym obrazom. Pri vlastných farbách panel ukáže kontrast (počíta najhorší prípad podľa vzorca WCAG) a pod 4,5 : 1 zobrazí žlté upozornenie, ale výber nechá na používateľovi. Možnosť „bez pozadia“ som nedal, lebo na svetlom obraze by sa titulky nedali čítať.

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne?

Vo Figme (v1) sa po kliknutí na „Nastavenia zvuku“ neotvorila hlasitosť hneď, ale bol tam ešte jeden prechod navyše. Už v 1. teste účastníci odporučili tento krok vynechať. V 2. teste účastník A povedal, že vo v1 ho najviac rušil práve „zbytočný prechod“, a účastník B, že starý prototyp bol celkovo horší. V novej verzii tlačidlo „Nastavenia zvuku“ otvára hlasitosť priamo a úlohu s hlasitosťou opisu (PP02-H) obaja zvládli sami asi za minútu.

### Ktorý problém zostal nevyriešený?

- Video so spoločnou stopou (PP02-P) bolo v 2. teste najťažšie miesto. Obaja na ňom strávili asi 3 minúty a účastník A potreboval pomoc: nedočítal upozornenie a nevedel hneď, ako prepnúť na video so spoločnou stopou. Účastník A nie je Slovák, takže časť problému môže byť aj v jazyku. Vo v1 sa mu páčili tlačidlá na prepnutie na spoločný zvuk. Preto som do upozornenia pridal tlačidlo na prepnutie, ale či to pomohlo, som už s ľuďmi neoveril.
- Prehrávač som neskúšal s čítačkou obrazovky ani s ľuďmi, ktorí sú nepočujúci alebo nevidiaci. Skontroloval som len klávesnicu a automatické testy (axe: 0 chýb podľa WCAG 2.2 A/AA, linter jsx-a11y: 0 upozornení).
- Na iPhone sa hlasitosť opisu nedá meniť, lebo Safari nedovolí meniť hlasitosť z JavaScriptu.
- Keď je opis už zmiešaný so zvukom videa, oddelene sa to nastaviť nedá. Prehrávač to iba vysvetlí, vyriešiť sa to dá len inou verziou videa.

### Čo by som testoval alebo zmenil nabudúce?

- Otestovať, či tlačidlo na prepnutie v upozornení vyriešilo problém PP02-P, a so Slovákmi, či rozumejú názvu „spoločná stopa“. Zvážiť aj kratšie upozornenie.
- Otestovať nové funkcie (vypnutie titulkov, prepis, rýchlosť) – pridal som ich až po 2. teste.
- Otestovať s čítačkou (NVDA) a s ľuďmi z cieľovej skupiny a porovnať to s doterajšími testami.
- Výber kroku posunu: účastník A ho použil, účastník B nie. Overiť na viacerých ľuďoch, či je potrebný.
- Spraviť hlasitosť opisu cez Web Audio API, aby fungovala aj na iPhone.
- Vzhľad titulkov otestovať s ľuďmi so slabším zrakom (zatiaľ ho nikto netestoval).
- Možnosť pustiť si vlastné video s vlastnými titulkami zo súboru. Video cez odkaz (napr. YouTube) som zámerne nerobil: v takom prehrávači sa nedá posúvať titulky ani meniť hlasitosť opisu zvlášť, takže by nefungovali scenáre PP01 a PP02.

## 4. Deklarácia použitia generatívnej AI

**Použitie AI:** Áno

**Nástroje:** Claude (Anthropic), aplikácia Claude s prístupom k priečinku projektu.

**Účely:**
- vysvetlenie zadania a návrh postupu po krokoch,
- návrh štruktúry komponentov a kódu React a CSS, vysvetľovanie kódu, komentáre v kóde,
- spracovanie mojich nahrávok: odstránenie šumu, umiestnenie viet zvukového opisu do páuz, súbor titulkov WebVTT a verzia so spoločnou stopou,
- automatická kontrola prístupnosti (axe, jsx-a11y) a návrh textu tohto README,
- návrh plánu 2. testovania a zhrnutie výsledkov, ktoré som počas testu zapísal ja.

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
| Účastníci odporučili vynechať krok pred úpravou hlasitosti | Tlačidlo „Nastavenia zvuku“ otvára priamo ovládanie hlasitosti | 1. testovanie (5 účastníkov) | 2. test: PP02-H obaja sami, ~1 min |
| Riziko variantu A: pri veľkom posune veľa stlačení | Voľba kroku 0,1 / 0,5 / 1 s | Analýza alternatív (FigJam, časť 07) | 2. test: PP01-H obaja sami (1–2 min); výber kroku použil 1 z 2 |
| Posuvníky vo v1 nahradené tlačidlami kvôli obmedzeniu Figmy | Natívny posuvník + tlačidlá Znížiť / Zvýšiť | Obmedzenie nástroja, nie používateľa | Overené klávesnicou a axe |
| v1 nemala ovládanie klávesnicou ani podporu čítačky | Fokus, Escape, `role="status"`, `aria-expanded`, `aria-describedby` | WCAG 2.2, scenár PP02-H | 2. test: klávesnicou obaja sami; axe; čítačkou neoverené |
| Neaktívne tlačidlá nie sú dostupné z klávesnice | Tlačidlá ostávajú aktívne | WCAG 2.1.1 Klávesnica | Overené klávesnicou |
| Na mobile pri úprave posunu nebolo vidieť titulky | Video ostáva hore (sticky) | Vlastné skúšanie na šírke 390 px | Overené pri šírkach 360, 390, 600 px; 2. test: obaja sami |
| Fokus sa schoval pod prilepené video | `scroll-padding-top` | WCAG 2.4.11 Fokus nie je zakrytý | Overené automatickým testom |
| jsx-a11y: 4 upozornenia | `fieldset` pri výbere videa, 3 zdôvodnené výnimky | Linter oxlint (jsx-a11y) | `npm run lint` bez upozornení |
| Úvodná obrazovka scenárov nie je súčasť skutočného prehrávača | Výber videa so samostatnou a spoločnou stopou | Scenáre PP02-H a PP02-P | Funkčne overené; 2. test: PP02-P najťažší (riadok nižšie) |
| PP02-P najťažší: obaja ~3 min, A s pomocou (nedočítal upozornenie, nevedel hneď prepnúť video) | Tlačidlo „Prepnúť na verziu so samostatnou stopou“ v upozornení: rovnaké miesto videa, hneď nastavenia zvuku | 2. testovanie (2 účastníci) | Funkčne; používateľmi znova neoverené |
| Krok hlasitosti 10 % | Krok hlasitosti 5 % | Vlastné rozhodnutie | Funkčne, používateľmi nie |
| Mentori: titulky by mali ísť zväčšiť a zmeniť im farbu | Panel „Vzhľad titulkov“: veľkosť, farba, pozadie, ukážka, obnovenie | Odporúčanie mentorov | Funkčne a axe; používateľmi nie |
| Karta ukazovala „Titulky: zapnuté“, ale vypnúť sa nedali | Tlačidlo „Titulky“ (`aria-pressed`) | Vlastné skúšanie, konzistentnosť | Funkčne a axe; používateľmi nie |
| Text videa sa nedal čítať svojím tempom ani čítačkou | Prepis videa (titulky + vety opisu, klik = skok vo videu) | WCAG 1.2.3 (textová alternatíva k videu) | Funkčne a axe; používateľmi nie |
| Kto číta pomaly, nestíha titulky | Rýchlosť 0,5× – 1,5×, opis ide rovnako rýchlo | Vlastný návrh | Funkčne; používateľmi nie |
| Ovládacie prvky na mobile v 2 riadkoch, fokus by sa mohol schovať pod video | `scroll-padding-top` zvýšený na 56,25vw + 11rem | WCAG 2.4.11 | Automatický test Tab aj Shift+Tab pri 360, 390, 600 px |
| Plná paleta farieb umožní nečitateľné titulky (napr. žltá na bielej) | Vlastná farba + výpočet kontrastu a upozornenie pod 4,5 : 1 | WCAG 1.4.3 Kontrast | Funkčne; axe hlási nízky kontrast iba pri zámerne zvolenej zlej kombinácii, vtedy upozorní aj panel |

### 2. testovanie (implementovaný prototyp)

2 účastníci (A, B) cez Discord: účastník otvoril stránku vo svojom prehliadači a zdieľal okno, ja som zapisoval poznámky. 6 úloh podľa scenárov.

| Úloha | Účastník A | Účastník B |
|---|---|---|
| U1 · PP01-H posun titulkov | sám, 1 min | sám, 2 min |
| U2 · PP01-P zlý smer a obnovenie | sám, 1 min | sám, 1 min |
| U3 · PP02-H hlasitosť opisu | sám, 1 min | sám, 1 min |
| U4 · PP02-P spoločná stopa | s pomocou, 3 min | sám, 3 min (dlho rozmýšľal) |
| U5 · klávesnica | sám, 1 min | sám, 1 min |
| U6 · mobil | sám | sám, 1 min |

Ľahkosť použitia (1–5): A 4, B 5. „Titulky skôr / neskôr“ pochopili obaja.

**Porovnanie s 1. testom** (Figma v1, 5 účastníkov): v 1. teste účastníci nemali problém s orientáciou a odporučili vynechať krok pred hlasitosťou. To je v novej verzii spravené a úlohu s hlasitosťou obaja zvládli sami. 2. test už mal skutočné video, zvuk, klávesnicu a mobil a našiel nový problém: video so spoločnou stopou (PP02-P). Podrobnejšie vo FigJame, karta „2. testovanie“.

### Odkazy

- FigJam – 3. odovzdávka (obrázky prototypu, dokumentácia komponentov a tokenov SDS, ďalšie scenáre, 2. testovanie): https://www.figma.com/board/n51Ll1OlJP2a9T62c44pSU/UX-Serhii-Kovshyk---2.-odovzd%C3%A1vka?node-id=2146-56
- Prezentácia (FigJam, celá doska): https://www.figma.com/board/n51Ll1OlJP2a9T62c44pSU/UX-Serhii-Kovshyk---2.-odovzd%C3%A1vka
- Digitálny prototyp v1 (Figma Design): https://www.figma.com/design/0AhgOqJ3vi4a77ATEFSZ4l/UX-Kovshyk-Serhii---Prototyp

### Licencie

- `src/styles/sds-theme.css` – Simple Design System, © Figma, licencia MIT.
- Písmo Inter (@fontsource/inter) – SIL Open Font License.
- Video a zvuk v `public/media` – vlastná nahrávka.
