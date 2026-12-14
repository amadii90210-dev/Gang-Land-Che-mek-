# 🏙️ Chełmek EXPLORE 3D — Interaktywny Spacer 3D po Gminie Chełmek

[![GitHub Pages Deployment](https://img.shields.io/badge/GitHub%20Pages-Dzia%C5%82a%20Online-2ea44f?style=for-the-badge&logo=github)](https://amadii90210-dev.github.io/Miasto-Che-mek-/)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Produkcja-000000?style=for-the-badge&logo=vercel)](https://miasto-che-mek.vercel.app)
[![Three.js Engine](https://img.shields.io/badge/Three.js-0.170%20PBR-black?style=for-the-badge&logo=three.js)](https://threejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![PWA Ready](https://img.shields.io/badge/PWA-Zainstaluj%20Aplikacj%C4%99-orange?style=for-the-badge&logo=pwa)](https://amadii90210-dev.github.io/Miasto-Che-mek-/)

---

## 🎮 ZAGRAJ W GRĘ TERAZ (KLIKNIJ LINK PONIŻEJ)

> ### 🔗 **[Zagraj online na GitHub Pages (Oficjalny Link)](https://amadii90210-dev.github.io/Miasto-Che-mek-/)**
>
> **Alternatywne serwery i mirrory:**
> - 🚀 **Mirror Produkcyjny Vercel:** [https://miasto-che-mek.vercel.app](https://miasto-che-mek.vercel.app)
> - ⚡ **Podgląd Live Cloud Run:** [https://ais-pre-xru4yk3hzegjjzekyzvmp4-562457286830.europe-west2.run.app](https://ais-pre-xru4yk3hzegjjzekyzvmp4-562457286830.europe-west2.run.app)

---

## 📖 O projekcie

**Chełmek EXPLORE 3D** to zaawansowana aplikacja eksploracyjna 3D czasu rzeczywistego stworzona w **Three.js** z renderingiem **PBR (Physically Based Rendering)**, proceduralnym generowaniem terenu i zintegrowanymi modelami architektonicznymi.

Gra przenosi gracza do **Gminy Chełmek** (kod 32-660, powiat oświęcimski, województwo małopolskie), pozwalając na swobodną eksplorację miasta, dróg, rzeki Przemszy, wzgórz oraz zabytkowej architektury przemysłowej i modernistycznej.

---

## ✨ Kluczowe Cechy

### 🦸 Grywalne Postacie i Super Umiejętności
1. **Neo (Matrix)**
   - Płynny lot w pełnej trójwymiarowej przestrzeni (`3D Free Flight`) aktywowany po wyskoku (`Spacja`).
   - Dynamiczny płaszcz reagujący na pęd powietrza i prędkość.
   - Usunięto niepożądane zielone podświetlenie — postać zachowuje naturalne materiały PBR.
   - Poprawiona geometria modelu (`DoubleSide`) eliminująca przerwy w ramionach i ubraniach.
2. **Wonder Woman**
   - Super bieg (`Super Sprint`) podpięty pod przycisk **Turbo** (klawisz `Shift`).
   - Podwyższona dynamika poruszania się po rozległym terenie gminy.
   - Płynne animacje biegu bez zakłócających poświat.
3. **Iron Man**
   - Pełen pancerz wspomagany z repulsami odrzutowymi i pionowym wznoszeniem.
4. **Mieszkańcy Chełmka & Postacie Niezależne**
   - Możliwość wyboru lokalnych avatarów i eksploracji pieszej oraz kołowej.

---

### 🗺️ Odwzorowane Lokacje w Chełmku
- **Wzgórze Skała (293 m n.p.m.)** — punkt widokowy z Krzyżem Milenijnym i panoramą Doliny Przemszy oraz Beskidów.
- **Kolonia Robotnicza Baty** — unikalne modernistyczne osiedle domów robotniczych dawnych zakładów obuwniczych Bata / „PZL Chełmek”.
- **Rzeka Przemsza** — realistyczna tafla wody PBR z refrakcją, pływającymi motorówkami, jachtami i animacją fal.
- **Kościół NMP Królowej Polski oraz Kościół św. Mikołaja** — dominanty sakralne miasta.
- **Stacja PKP Chełmek** — linia kolejowa nr 93 z trakcją i infrastrukturą peronową.
- **Zbiornik Dziećkowice & Stawy** — akweny wodne i tereny rekreacyjne.

---

### 🏛️ Zintegrowane Modele 3D (GLB / Draco / PBR)
Wszystkie modele 3D zostały zoptymalizowane pod kompresję **Google Draco** i wpasowane w siatkę współrzędnych świata:
| Model GLB | Miejsce w Chełmku | Opis |
| :--- | :--- | :--- |
| `burundi-duplex-house.glb` | Kolonia Baty | Modernistyczny dom mieszkalny |
| `hong-kong-building.glb` | Centrum Chełmka | Reprezentacyjny budynek miejski |
| `low-poly-city.glb` | Dzielnica przemysłowa | Kompleks zabudowy miejsko-przemysłowej |
| `pleasure-yacht.glb` | Rzeka Przemsza | Jacht wycieczkowy zacumowany na Przemszy |
| `bow-rider-power-boat.glb` | Przystań rzeczna | Szybka łódź motorowa |
| `hacker-craft-runabout.glb` | Marina / Przystań | Klasyczna łódź motorowa |
| `zolfaqar-speedboat.glb` | Odcinek wodny Przemszy | Ślizgacz motorowy |
| `free-ocean-wave-animation.glb`| Akweny wodne | Fizyczna symulacja dynamiki fal |
| `Neo.glb` | Postać gracza | Dedykowany avatar Neo z płaszczem i lotem |
| `Wonder_Woman.glb` | Postać gracza | Avatar Wonder Woman z super sprintem |

Szczegółowa inwentaryzacja znajduje się w pliku [`MODEL_MAP.md`](MODEL_MAP.md).

---

## 🕹️ Sterowanie

| Klawisz / Akcja | Funkcja |
| :--- | :--- |
| `W` / `A` / `S` / `D` lub Strzałki | Poruszanie się (przód / lewo / tył / prawo) |
| `Mysz` (Ruch) | Rozglądanie się / obrót kamery 360° |
| `Spacja` | Skok / **Lot wznoszący** (dla Neo i Iron Mana) |
| `C` / `Ctrl` | Kucanie / Zniżanie pułapu lotu |
| `Shift` / Przycisk **Turbo** | **Super Bieg** (Wonder Woman) / Sprint / Dopalacz |
| `F` | Wejście / wyjście z pojazdu (samochód, rower, motorówka) |
| `Tab` / Kliknięcie Portretu | Zmiana postaci gracza (Neo, Wonder Woman, Iron Man) |
| `M` | Przełącznik minimapy GPS |
| **Ekran Dotykowy (Mobile)** | Wirtualny joystick analogowy, przyciski akcji, optymalizacja 60 FPS |

---

## 🛠️ Uruchomienie Lokalne (Development)

Wymagania: **Node.js 20+** oraz **npm**.

```bash
# 1. Klonowanie repozytorium
git clone https://github.com/amadii90210-dev/Miasto-Che-mek-.git
cd Miasto-Che-mek-

# 2. Instalacja zależności
npm install

# 3. Uruchomienie serwera deweloperskiego
npm run dev

# 4. Budowanie wersji produkcyjnej
npm run build
```

---

## 🚀 Wdrożenie i CI/CD

Aplikacja jest wdrażana automatycznie za pośrednictwem **GitHub Actions**:
- **GitHub Pages:** Zbudowane statyczne pliki PBR zoptymalizowane do natychmiastowego renderowania w przeglądarce pod adresem:
  👉 **`https://amadii90210-dev.github.io/Miasto-Che-mek-/`**
- **Vercel:** Produkcyjny serwer SSR/Edge pod adresem:
  👉 **`https://miasto-che-mek.vercel.app`**

---

*Projekt stworzony z pasją do Gminy Chełmek i nowoczesnych technologii 3D w sieci.*
