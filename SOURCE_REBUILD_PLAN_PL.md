# Audyt wersji finalnej i plan odzyskania źródeł Chełmek EXPLORE

## Decyzja o wersji wzorcowej

Użytkownik wskazał jako jedyną wersję finalną grę ze swojego zrzutu ekranu: 3D Chełmek Explore z Iron Manem/Mark VII, Neo, Wonder Woman, pojazdami, światem Chełmka i rozbudowanym HUD-em. Wersją wzorcową jest opublikowana strona [GitHub Pages](https://amadii90210-dev.github.io/Miasto-Che-mek-/) oraz odpowiadający jej build w `dist/`.

Archiwum przekazane przez właściciela (`Miasto-Che-mek--main.zip`) i lokalny `dist/` zawierały ten sam build. Sprawdzone bajt-po-bajcie m.in. `dist/index.html`, główny bundle, silnik, HUD i model Iron Mana. Root `dist/` zachowano; nie wolno zastępować go poprzednią, uproszczoną rekonstrukcją.

## Wynik audytu źródeł

- W repozytorium i dostarczonym ZIP-ie nie znaleziono oryginalnego projektu źródłowego tej gry ani plików `*.map` / `sourceMappingURL`.
- Bieżące bund­le w `dist/assets/` są skompilowanymi modułami Vite/Three.js, w tym entrypointem, `ChelmekHud`, `chelmekEngine`, `chelmekPowers`, teksturami, danymi świata i podglądem postaci.
- Dawny `chelmek-explore-graphics-upgrade/` był osobnym projektem pieszej eksploracji z postaciami Maja/Olek/Rysiek. Został usunięty z roboczej gałęzi, bo fallback publikacji mógł omyłkowo wypchnąć inną grę.
- Starsza, niezatwierdzona rekonstrukcja głównego katalogu nie odpowiadała zrzutowi i została odrzucona. Nie jest ani odzyskanym źródłem, ani bazą do publikacji.

**Wniosek:** pełnego, utrzymywalnego źródła finalnej gry nie da się wiarygodnie odtworzyć wyłącznie z dostępnego builda w ramach tego audytu. Obecny `dist/` jest referencyjnym artefaktem produkcyjnym; nie należy twierdzić, że został zbudowany z odtworzonych oryginalnych źródeł. Jeśli właściciel dostarczy eksport z edytora/AI Studio lub oryginalny projekt, należy kontynuować rekonstrukcję na jego podstawie. W innym wypadku trzeba osobno zaplanować pełną nową implementację i opisać ją jako rekonstrukcję.

## Sprawdzone zachowanie i poprawka

Publiczną stronę sprawdzono w Chromium na desktopie 1365×768 i telefonie 390×844. Bramka 18+ przechodziła do menu/logowania/gościa bez błędów JS ani nieudanych żądań w tym przebiegu. Nie testowano prawdziwego logowania ani backendu.

Na ekranie wyboru Iron Mana znaleziono defekt układu: przycisk „Rozpocznij grę” znajdował się poza widoczną częścią panelu przy wysokości 768 px, a ruchome okno podglądu YouTube zasłaniało miejsce, do którego przewijał się przycisk. Readable CSS hotfix w `dist/assets/chelmek-layout-fix.css` ukrywa opcjonalny overlay, gdy widoczny jest przycisk startu, i przypina CTA do dołu panelu dla wysokości ekranu do 900 px. Tymczasowy test Chromium wykazał widoczny przycisk i skuteczne kliknięcie na desktopie i telefonie. Hotfix nie zmienia silnika, świata ani modeli.

Wcześniejszy test headless ze SwiftShader zatrzymał się podczas inicjalizacji 3D. W kolejnym lokalnym preview udało się wejść jako gość (z tymczasowo emulowaną odpowiedzią auth), załadować HUD świata i rozpocząć rozgrywkę. Następnie przeglądarka zgłosiła utratę kontekstu WebGL i pokazała pustą scenę. Nie utworzono konta ani zapisu backendowego; zachowanie wizualne świata po hotfixie nadal wymaga testu na urządzeniu z akceleracją GPU.

## Zgłoszone wady geometrii — hotfix artefaktu

Analiza `dist/` wskazała trzy konkretne tropy: generator chodników nie stosował tego samego miteru co generator jezdni; quady zebr pobierały jedną wysokość ze środka, przez co mogły być zasłaniane na nierównym terenie; 42 linie `footway= crossing` były pomijane, a 7 z nich nie miało punktu zebry w promieniu używanym przez renderer. Loader pojazdów upraszczał siatki przy limitach 7 500/22 000 trójkątów łącznych i 1 600/4 800 na siatkę (z osobnymi limitami kół), co mogło szczególnie pogarszać modele w profilu niskiej jakości.

Dodano [`scripts/apply_final_artifact_hotfixes.py`](scripts/apply_final_artifact_hotfixes.py), który dla dokładnie tego buildu: wyrównuje offset chodnika z miterem jezdni, próbuje wysokości czterech narożników zebry z terenu, dodaje 7 centrów przejść w jednoznacznych przecięciach z drogami i zwiększa budżet geometrii pojazdów. Końcowe limity to 14 000/36 000 trójkątów łącznie, 4 000/10 000 na siatkę i 600/1 400 dla kół (profil niski/standardowy). Skrypt odmawia działania, gdy zmieni się oczekiwany minifikowany fragment lub kształt danych; aktualizuje też rewizje Workbox. Nie zmienia to statusu źródeł — łatka działa wyłącznie na skompilowanym artefakcie `dist/` i nie jest odzyskanym kodem źródłowym.

Sprawdzenia po zmianie: skrypt jest idempotentny; `node --check` i `scripts/validate_pages_dist.py` przechodzą; dane mają nadal 42 linie przejść i 77 punktów `crossing`, a rewizje Workbox są zgodne z MD5. Pełnego wyglądu 3D po poprawce nie potwierdzono z powodu utraty WebGL w przeglądarce testowej.

## GitHub Pages — reguła ochronna

Workflow `.github/workflows/blank.yml` wcześniej w pierwszej kolejności publikował root `dist/`, ale w razie jego braku budował zagnieżdżony, niezgodny projekt. Workflow należy ograniczyć do jednego wariantu: sprawdzać istniejący artefakt `dist/` i publikować go albo kończyć się błędem. Nigdy nie używać walker/awatarów Maja–Olek–Rysiek jako fallbacku. `scripts/validate_pages_dist.py` sprawdza referencje HTML, wejściowe bundle, hotfix UI, zgodność rewizji Workbox z MD5 plików, lustrzany `404.html` i `.nojekyll`.

## Docelowa struktura dla odzyskanych / jawnie odtworzonych źródeł

Nie twórz pustych modułów ani nie przepisuj monolitycznego silnika na podstawie samych nazw eksportów. Po odzyskaniu oryginału lub zatwierdzeniu pełnej nowej rekonstrukcji proponowana struktura to:

```text
src/
├── app/
│   ├── App.tsx
│   ├── screens/                  # age gate, login, wybór postaci, loading/error
│   └── state/                    # flow menu/loading/playing/error
├── hud/
│   ├── ChelmekHud.tsx
│   ├── MapPanel.tsx
│   ├── PauseSettings.tsx
│   └── TouchControls.tsx
├── game/
│   ├── ChelmekEngine.ts          # lifecycle/callback contract
│   ├── core/                     # renderer, camera, loop, input, disposal
│   ├── world/                    # DEM/OSM, terrain, roads, buildings, landmarks
│   ├── characters/               # Neo, Wonder Woman, Iron Man, animation/powers
│   ├── vehicles/                 # manifest, traffic cars, police, aircraft
│   ├── systems/                  # collision, interaction, NPC, traffic, wanted, multiplayer
│   └── data/                     # map payload, landmarks, tuning, persistence
├── styles/
│   └── app.css
└── test/
    ├── unit/
    └── fixtures/
public/assets/
├── models/characters/
├── models/vehicles/
├── models/world/
├── textures/
└── ASSET_CREDITS.md
```

Kontrakt odczytany z buildu obejmuje konstruktora `ChelmekEngine(container, input, callbacks, options)`, asynchroniczny boot, `start()`/`dispose()` oraz callbacki postępu, HUD, błędów i utraty kontekstu. Opcje obejmują profil jakości, wyciszenie, czułość, token konta, nick i `characterId`. Zanim nowy kod zastąpi build, testy muszą objąć m.in. trzy postacie, sterowanie PC i dotyk, cztery tryby kamery, pojazdy, mapę, pauzę, retry WebGL, błędy ładowania assetów i brak poziomego przepełnienia.

## Kryteria przed zmianą publikacji

1. Źródła dają czysty build na podstawie lockfile; build nie korzysta z fallbacku do starego projektu.
2. Testy typów/lint/jednostkowe i assetów przechodzą.
3. Browser smoke test w kontrolowanym środowisku potwierdza wejście do świata, HUD i ruch gracza; login/backend testuje się bez zapisu do produkcyjnych danych.
4. Testy ekranów 1365×768, 390×844 i trybu landscape nie wykazują zasłaniania CTA/HUD ani problemów z dotykiem.
5. Nowy build jest porównany wzrokowo i funkcjonalnie z referencyjnym `dist/` oraz zrzutem użytkownika.
6. Dopiero po spełnieniu tych warunków nowy `dist/` może zastąpić aktualny artefakt w Pages.

## Źródła sprawdzenia

- GitHub Pages: https://amadii90210-dev.github.io/Miasto-Che-mek-/
- Repozytorium: https://github.com/amadii90210-dev/Miasto-Che-mek-
- Dodatkowe repo wskazane w starym README: https://github.com/amadii90210-dev/Che-mek-EXPLORE-2
