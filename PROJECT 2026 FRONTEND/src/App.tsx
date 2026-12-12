import './App.css';
import { BrowserRouter, Routes, Route } from "react-router";
import HomeLayout from './layouts/HomeLayout';
import Home from './pages/Home';
import Simulation from './pages/Simulation';
import ComingSoon from './components/ComingSoon';
import { ThemeProvider } from "./context/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<HomeLayout />}>
            {/* Már elkészült oldalak */}
            <Route index element={<Home />} />
            <Route path="simulation" element={<Simulation />} />

            {/* Fő menüpontok */}
            <Route
              path="tournaments"
              element={
                <ComingSoon
                  title="Házikupák"
                  description="Hamarosan itt hozhatsz létre saját 1v1 vagy csapatos CS2 versenyeket baráti társaságoknak és osztályoknak (napi max. 2 verseny limittel)."
                />
              }
            />
            <Route
              path="league"
              element={
                <ComingSoon
                  title="Iskolai Liga & Megyei Tabella"
                  description="Hivatalos szezonok, adminisztrátor által jóváhagyott iskolai csapatok és vármegyei bontásban szűrhető élő ranglisták."
                />
              }
            />
            <Route
              path="major"
              element={
                <ComingSoon
                  title="Major Bajnokság & Twitch"
                  description="Interaktív Major tabella, Pick'em tippelési felület és beépített élő Twitch közvetítés egy helyen."
                />
              }
            />

            {/* Profil & Admin */}
            <Route
              path="profile"
              element={
                <ComingSoon
                  title="Profil & Statisztikák"
                  description="Itt követheted a V-Coin egyenlegedet, a tippelési találati arányodat és a tombolaszelvényeidet."
                />
              }
            />
            <Route
              path="admin"
              element={
                <ComingSoon
                  title="Adminisztrátori Vezérlőpult"
                  description="Iskolai csapatok jóváhagyása, hivatalos szezonok indítása és nyereményjátékok kezelése."
                />
              }
            />

            {/* Footer oldalak */}
            <Route
              path="faq"
              element={
                <ComingSoon
                  title="Gyakori Kérdések (GYIK)"
                  badge="INFORMÁCIÓ"
                  description="Minden tudnivaló a V-Coin pontrendszerről, a kupák szabályairól és a tombolasorsolásokról."
                />
              }
            />
            <Route
              path="rules"
              element={
                <ComingSoon
                  title="Versenyszabályzat"
                  badge="INFORMÁCIÓ"
                  description="A Head2Head közösségi házikupák és a hivatalos iskolai szezonok részvételi feltételei."
                />
              }
            />
            <Route
              path="privacy"
              element={
                <ComingSoon
                  title="Adatvédelmi Tájékoztató"
                  badge="INFORMÁCIÓ"
                  description="Tájékoztató a regisztráció során megadott adatok kezeléséről és biztonságáról."
                />
              }
            />

            {/* 404 Catch-all */}
            <Route
              path="*"
              element={
                <ComingSoon
                  title="404 – Az oldal nem található"
                  badge="HIBA"
                  description="A keresett oldal nem létezik vagy áthelyezésre került."
                />
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
