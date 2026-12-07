# CS2 e-Sport Szimulátor & Tippjáték – Vizsga Roadmap

## 1. Fázis: Alapok és Adatbázis (KÉSZ / FOLYAMATBAN)
- [x] Projekt inicializálása (NestJS, TypeScript, Prisma 7, PostgreSQL)
- [x] `Team` adatbázis modell megtervezése (pályaspecifikus win rate-ekkel)
- [x] Valós adatok összegyűjtése mind a 28 profi CS2 csapatról (Spirit-től a FURIA-ig)
- [x] `prisma/seed.ts` véglegesítése (FURIA hozzáadása) és adatbázis feltöltése (`npx prisma db seed`)
- [ ] Teljes `schema.prisma` véglegesítése (`User`, `Match`, `Bet` modellek és relációk)
- [ ] Adatbázis migráció futtatása (`npx prisma migrate dev`)

## 2. Fázis: Hitelesítés és Jogosultságkezelés (Auth & RBAC)
- [ ] `UsersModule` létrehozása (felhasználók lekérdezése, egyenleg kezelése)
- [ ] `AuthModule` kiépítése (Regisztráció + Bejelentkezés)
- [ ] Jelszavak biztonságos titkosítása (`bcrypt`)
- [ ] JWT token generálás és `JwtAuthGuard` implementálása
- [ ] Szerepkör-alapú jogosultságkezelés (`Role` enum: `USER`, `ADMIN` + `RolesGuard`)
- [ ] Induló virtuális egyenleg (pl. 1000 coin) automatikus jóváírása regisztrációkor

## 3. Fázis: Csapatok és Meccsek Kezelése (Core Backend)
- [ ] `TeamsModule` megírása (csapatok listázása, szűrése, egyedi csapat statisztikái)
- [ ] `MatchesModule` megírása (meccsek létrehozása ADMIN által, státuszok: `UPCOMING`, `FINISHED`)
- [ ] Input validáció beállítása minden végpontra (`class-validator` + DTO-k)
- [ ] Swagger / OpenAPI dokumentáció bekötése (a tanárnak nagyon jól mutat a védésen)

## 4. Fázis: Szimulációs Motor & Odds Kalkulátor (A projekt lelke)
- [ ] Valószínűségszámító algoritmus megírása (a két csapat adott pályán mért `winRate` és `rating` értéke alapján)
- [ ] Dinamikus szorzó (odds) generálás a meccs kiírásakor (pl. 1.35 vs 2.90)
- [ ] Meccs szimulációs logika (BO1 / BO3 lefutása, körarányok generálása, pl. `13:9`)
- [ ] Admin végpont a meccs elindításához / leszimulálásához (`POST /matches/:id/simulate`)

## 5. Fázis: Tippelési / Fogadási Rendszer (Tranzakciós logika)
- [ ] `BetsModule` létrehozása (fogadás leadása `UPCOMING` meccsre)
- [ ] Egyenleg- és státusz-ellenőrzés (van-e elég coin, nem indult-e még el a meccs)
- [ ] Automatikus kiértékelés meccs végén `prisma.$transaction` használatával (tét levonása / nyeremény jóváírása atomi műveletként)
- [ ] Ranglista (`Leaderboard`) és saját fogadási előzmények végpont megírása

## 6. Fázis: Frontend (Felhasználói felület)
- [ ] Alap elrendezés, navigáció, egyenleg kijelzése a fejlécben
- [ ] Regisztrációs és Bejelentkezési oldal
- [ ] Meccsek listázása (szorzókkal, csapatlogókkal, fogadási panellel)
- [ ] Csapatok statisztikai adatlapja (pálya win rate-ek vizualizációja)
- [ ] Profil oldal (saját tippek, találati arány) és Globális Ranglista
- [ ] Admin felület (új meccs kiírása, szimuláció indítása)

## 7. Fázis: Tesztelés és Vizsgafelkészülés
- [ ] Unit tesztek írása a szimulációs motorra és az odds számításra (Jest)
- [ ] End-to-End (E2E) teszt a fogadási és egyenleg-jóváírási folyamatra
- [ ] Docker Compose fájl összeállítása (hogy egy paranccsal induljon a DB + Backend + Frontend)
- [ ] Prezentáció / demó forgatókönyv összerakása (benne a jövőbeli tervekkel: fórum, partner nyereményjátékok, Pick'em tabella)