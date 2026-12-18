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

Uruchomiono także wejście do stanu ładowania świata. Headless Chromium ze SwiftShader przestał odpowiadać podczas inicjalizacji 3D, więc ukończenie pełnej rozgrywki i zachowanie sterowania pozostają niezweryfikowane w tym środowisku. Ten wynik należy opisywać jako ograniczenie smoke testu, a nie rozstrzygający błąd produkcyjny.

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
