# Konfiguracja Firebase — krok po kroku

Aplikacja **działa bez Firebase** (tryb demo). Ten dokument opisuje, jak włączyć logowanie i Firestore.

Całość zajmie ~15 minut. Wszystko przez przeglądarkę — bez terminala.

## 1. Utwórz projekt Firebase

1. Wejdź na **https://console.firebase.google.com/**
2. Zaloguj się kontem Google (najlepiej `velorafitness@gmail.com` lub podobnym — będzie to konto właściciela projektu)
3. Kliknij **„Add project"** / **„Dodaj projekt"**
4. Nazwa projektu: **`velora-fit`** (albo dowolna — to tylko nazwa robocza)
5. **Google Analytics:** możesz wyłączyć na tym etapie (nie jest potrzebny do auth)
6. Kliknij **„Create project"** / **„Utwórz projekt"**
7. Poczekaj ~30 sekund na utworzenie

## 2. Dodaj aplikację web

1. W konsoli Firebase projektu kliknij ikonę **⚙️** (Project settings) w lewym górnym rogu → **Project settings**
2. Na dole strony, w sekcji **„Your apps"**, kliknij ikonę **`</>`** (Web)
3. Nickname: **`velora-web`**
4. **NIE** zaznaczaj „Also set up Firebase Hosting" (nie używamy Firebase Hosting — mamy GitHub Pages)
5. Kliknij **„Register app"**
6. Zobaczysz **config** — skopiuj go. Wygląda tak:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "velora-fit.firebaseapp.com",
  projectId: "velora-fit",
  storageBucket: "velora-fit.firebasestorage.app",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};
```

**Zapisz te 6 wartości** — będą potrzebne w kroku 7 i 8.

7. Kliknij **„Continue to console"**

## 3. Włącz logowanie e-mail/hasło

1. W lewym menu: **Build** → **Authentication**
2. Kliknij **„Get started"** (jeśli pierwszy raz)
3. Zakładka **„Sign-in method"**
4. Kliknij **„Email/Password"** → przełącz **Enable** → **Save**

## 4. Włącz logowanie Google

1. Nadal w **Authentication** → **Sign-in method**
2. Kliknij **„Google"** → przełącz **Enable**
3. **Project public-facing name:** `VELORA FIT`
4. **Project support email:** Twój e-mail
5. Kliknij **Save**

**Google OAuth consent screen** — Firebase sam utworzy ekran zgody w Google Cloud. Możesz go zostawić w trybie „Testing" (wystarczy dla testerów, których dodasz ręcznie) lub opublikować:

- Wejdź w **Google Cloud Console** → **APIs & Services** → **OAuth consent screen**
- Dodaj siebie jako **Test user** (jeśli zostajesz w „Testing")
- Albo kliknij **Publish app** (do publikacji może być potrzebna weryfikacja Google, ale dla podstawowych scope'ów `email` i `profile` zwykle przechodzi automatycznie)

## 5. Dodaj autoryzowaną domenę GitHub Pages

Firebase Auth domyślnie dopuszcza tylko `localhost` i `*.firebaseapp.com`. Musimy dodać Twoją domenę GitHub Pages.

1. W konsoli Firebase: **Authentication** → **Settings** → **Authorized domains**
2. Kliknij **„Add domain"**
3. Wpisz: **`velorafitness.github.io`**
4. Kliknij **Add**

Bez tego logowanie Google zwróci błąd `auth/unauthorized-domain`.

## 6. Utwórz Firestore (opcjonalnie, ale zalecane)

Potrzebne od v0.3 (onboarding). Możesz pominąć w v0.2.

1. W lewym menu: **Build** → **Firestore Database**
2. Kliknij **„Create database"**
3. **Production mode** (zalecane)
4. **Location:** wybierz region blisko użytkowników — dla Polski: **`europe-central2`** (Warszawa) albo **`europe-west1`** (Belgia)
5. Kliknij **Create**
6. Po utworzeniu: zakładka **„Rules"**
7. Wklej zawartość pliku `firestore.rules` z repo
8. Kliknij **„Publish"**

## 7. Dodaj sekrety do GitHub Actions

1. Wejdź w repozytorium na GitHubie
2. **Settings** → **Secrets and variables** → **Actions**
3. Kliknij **„New repository secret"** — dodaj 6 sekretów z kroku 2:

| Nazwa | Wartość |
|---|---|
| `VITE_FIREBASE_API_KEY` | wartość `apiKey` |
| `VITE_FIREBASE_AUTH_DOMAIN` | wartość `authDomain` |
| `VITE_FIREBASE_PROJECT_ID` | wartość `projectId` |
| `VITE_FIREBASE_STORAGE_BUCKET` | wartość `storageBucket` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | wartość `messagingSenderId` |
| `VITE_FIREBASE_APP_ID` | wartość `appId` |

**Uwaga:** nazwy muszą być **dokładnie** takie jak powyżej — z prefiksem `VITE_`.

## 8. Dla lokalnego dev (opcjonalnie)

Jeśli pracujesz lokalnie (`npm run dev`), skopiuj `.env.example` jako `.env.local` i wpisz tam te same 6 wartości.

`.env.local` jest w `.gitignore` — nie zostanie wypchnięty.

## 9. Deploy

Po dodaniu sekretów:

1. Wypchnij commit (zmiany w `.github/workflows/deploy.yml` + plikach z Etapu 3)
2. Wejdź w **Actions** → workflow „Deploy to GitHub Pages"
3. Poczekaj ~2 minuty → zielony ✅
4. Wejdź na `https://velorafitness.github.io/velora-fit/`

Aplikacja teraz **wymaga logowania** — zobaczysz landing z „Rozpocznij" → `/register`.

## Rozwiązywanie problemów

| Błąd | Przyczyna | Rozwiązanie |
|---|---|---|
| `auth/unauthorized-domain` | Domena nie jest w Authorized domains | Krok 5 — dodaj `velorafitness.github.io` |
| `auth/operation-not-allowed` | Metoda logowania wyłączona | Krok 3 lub 4 — włącz w Sign-in method |
| `auth/popup-blocked` | Przeglądarka blokuje popup | Kliknij ponownie, zezwól na popupy dla tej domeny |
| `auth/invalid-api-key` | Zły klucz API w sekretach | Sprawdź czy wartość jest skopiowana z Firebase Console bez spacji |
| Popup zamyka się od razu | Popup zablokowany | Zezwól na popupy w przeglądarce |
| Google: „access blocked" | Brak testera na liście | OAuth consent screen → dodaj siebie jako test user |

## Weryfikacja

Po skonfigurowaniu zobaczysz:
- Landing z „Rozpocznij" → `/register`
- Landing z „Mam już konto?" → `/login`
- Rejestracja działa → dostajesz maila weryfikacyjnego
- Logowanie Google działa (popup na desktop, redirect na iOS)
- Dashboard wymaga zalogowania — bez logowania przekierowuje na `/login`
