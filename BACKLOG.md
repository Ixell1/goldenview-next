# BACKLOG — Goldenview

## 2026-11-28 — Nova godina 2027. sekcija (home)
Status: urađeno (komponenta `src/components/NewYearPromo.tsx`, CSS blok `ny-` u `globals.css`)

1. [x] Pravougaona sekcija ispod trake (GOLDENVIEW • SOKOBANJA…), iznad „Promo paketi"
2. [x] Naslov: „Nova godina 2027. u Goldenview restoranu i apartmanima"
3. [x] Tekst: doček 31.12. i repriza 1.1. uz muziku uživo, meni i neograničeno piće (veliki izbor), ograničen broj mesta, rezervišite na vreme
4. [x] Cene: 90 € po osobi (Nova godina 31.12.) · 60 € po osobi (repriza 1.1.)
5. [x] Slika okićenog restorana — Higgsfield (Seedream 5.5) praznična varijanta prave slike `restoran-1.webp` → `public/rest-images/nova-godina-2027.webp`. Alternative v1 (zlatno) i v3 (GPT) čuvaju se lokalno u `ads/nova-godina-2027/` (van gita)
6. [x] Efekat snega u sekciji (čist CSS, isključen za „smanji animacije")
7. [x] Kapa Deda Mraza na gornjem levom uglu kartice
8. [x] Broj za rezervacije restorana (063 / 661-263) + napomena: apartmani se doplaćuju i rezervišu posebno

## Otvoreno
- [ ] **Posle 2.1.2027:** ukloniti sezonsku sekciju — obrisati liniju `<NewYearPromo />` u `src/app/page.tsx`, fajl `src/components/NewYearPromo.tsx` i CSS blok „NOVA GODINA 2027." u `globals.css`
- [ ] Booking widget (Mobile-Calendar) prikazuje datume i dugmad **ćirilicom** („нов", „Одрасли", „Претрага") jer je MCBE srpski prevod ćiriličan, a sajt je latinica. Predlog: preslovljavanje ćirilica → latinica unutar widgeta
