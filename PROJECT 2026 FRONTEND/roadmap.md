#### CS2 e-Sport Szimulátor & Tippjáték – Vizsga Roadmap

#### 1. Fázis: Alapok és Adatbázis (KÉSZ / FOLYAMATBAN)

* [x] Projekt inicializálása (NestJS, TypeScript, Prisma 7, PostgreSQL) `(BY: BigD)`
* [x] Team adatbázis modell megtervezése (pályaspecifikus win rate-ekkel) `(BY: BigD)`
* [x] Valós adatok összegyűjtése mind a 28 profi CS2 csapatról (Spirit-től a FURIA-ig) `(BY: BigD)`
* [x] prisma/seed.ts véglegesítése (FURIA hozzáadása) és adatbázis feltöltése (npx prisma db seed) `(BY: BigD)`
* [x] Alap schema.prisma (Team, Match modellek) és első adatbázis migráció (init_esport_schema) futtatása `(BY: BigD)`
* [ ] Teljes schema.prisma bővítése (User, Bet modellek és relációk) és újabb migráció futtatása

#### 2. Fázis: Hitelesítés és Jogosultságkezelés (Auth & RBAC)

* [ ] UsersModule létrehozása (felhasználók lekérdezése, egyenleg kezelése)
* [ ] AuthModule kiépítése (Regisztráció + Bejelentkezés)
* [ ] Jelszavak biztonságos titkosítása (bcrypt)
* [ ] JWT token generálás és JwtAuthGuard implementálása
* [ ] Szerepkör-alapú jogosultságkezelés (Role enum: USER, ADMIN + RolesGuard)
* [ ] Induló virtuális egyenleg (pl. 1000 coin) automatikus jóváírása regisztrációkor

#### 3. Fázis: Csapatok és Meccsek Kezelése (Core Backend)

* [x] TeamsModule megírása (csapatok listázása, DTO-k, CRUD alapok) `(BY: BigD)`
* [x] CORS és globális validáció (ValidationPipe) konfigurálása a main.ts-ben `(BY: BigD)`
* [ ] MatchesModule megírása (meccsek létrehozása ADMIN által, státuszok: UPCOMING, FINISHED)
* [ ] Input validáció finomítása minden végpontra (class-validator + DTO-k)
* [ ] Swagger / OpenAPI dokumentáció bekötése (a tanárnak nagyon jól mutat a védésen)

#### 4. Fázis: Szimulációs Motor & Odds Kalkulátor (A projekt lelke)

* [x] Valószínűségszámító algoritmus megírása (a két csapat adott pályán mért winRate és rating értéke alapján) ``(BY: BigD)``
* [x] Dinamikus szorzó (odds) generálás a meccs kiírásakor (pl. 1.35 vs 2.90) `(BY: BigD)`
* [x] Meccs szimulációs logika (BO1 / BO3 lefutása, körarányok generálása, pl. 13:9) `(BY: BigD)`
* [x] Szimulációs tesztvégpont (POST /simulation/run) bekötése `(BY: BigD)`
* [ ] Admin végpont a meccs elindításához / leszimulálásához (POST /matches/:id/simulate)

#### 5. Fázis: Tippelési / Fogadási Rendszer (Tranzakciós logika)

* [ ] BetsModule létrehozása (fogadás leadása UPCOMING meccsre)
* [ ] Egyenleg- és státusz-ellenőrzés (van-e elég coin, nem indult-e még el a meccs)
* [ ] Automatikus kiértékelés meccs végén prisma.$transaction használatával (tét levonása / nyeremény jóváírása atomi műveletként)
* [ ] Ranglista (Leaderboard) és saját fogadási előzmények végpont megírása

#### 6. Fázis: Frontend (Felhasználói felület)

* [x] Frontend projekt inicializálása (React, TypeScript, Vite, Axios kliens, téma-váltó / ThemeProvider) `(BY: BigD)`
* [x] Alap elrendezés (HomeLayout) és szimulációs felület (Simulation.tsx) összekötése a backenddel `(BY: BigD)`
* [ ] Navigáció bővítése és egyenleg kijelzése a fejlécben
* [ ] Regisztrációs és Bejelentkezési oldal
* [ ] Meccsek listázása (szorzókkal, csapatlogókkal, fogadási panellel)
* [ ] Csapatok statisztikai adatlapja (pálya win rate-ek vizualizációja)
* [ ] Profil oldal (saját tippek, találati arány) és Globális Ranglista
* [ ] Admin felület (új meccs kiírása, szimuláció indítása)

#### 7. Fázis: Tesztelés és Vizsgafelkészülés

* [ ] Unit tesztek írása a szimulációs motorra és az odds számításra (Vitest)
* [ ] End-to-End (E2E) teszt a fogadási és egyenleg-jóváírási folyamatra
* [ ] Docker Compose fájl összeállítása (hogy egy paranccsal induljon a DB + Backend + Frontend)
* [ ] Prezentáció / demó forgatókönyv összerakása (benne a jövőbeli tervekkel: fórum, partner nyereményjátékok, Pick'em tabella)