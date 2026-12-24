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

9. [x] Natpis gore promenjen u „Ograničeno na 50 mesta - rezervišite na vreme" (commit 3bcdc7f, live). Duplirana rečenica iz teksta ispod je uklonjena.

## 2026-11-28 - 11 novih blogova (hrana + turistički vodiči)
Status: urađeno, objavljeno 28.11.2026. Sudija: svih 11 PROLAZ. Slike: tekstovi o hrani dobijaju prave fotke restorana, vodiči dobijaju Wikimedia Commons fotke sa potpisom autora i licencom.

1. [x] Gde jesti u Sokobanji: vodič od doručka do večere
2. [x] Šta probati u Sokobanji: domaća kuhinja i specijaliteti
3. [x] Doručak u Sokobanji: gde i šta doručkovati
4. [x] Roštilj i stekovi u Sokobanji
5. [x] Romantična večera u Sokobanji
6. [x] Lepterija i Sokograd: vodič za šetnju i uspon
7. [x] Vodopad Ripaljka: kako stići i kada je najlepši
8. [x] Bovansko jezero: kupanje, ribolov i izlet
9. [x] Rtanj: izlet iz Sokobanje
10. [x] Kako doći do Sokobanje iz Beograda, Niša i Novog Sada
11. [x] Sokobanja zimi (Ilijin dodatak, 28.11.): zimski doživljaji, ne smeštaj, da se ne preklapa sa postojećim tekstom „Nova godina i zimovanje"

## 2026-12-20 - Nadogradnja (bezbednost i stabilnost)
Status: urađeno i live. Poznati propusti: 7 (1 kritičan, 5 ozbiljnih) -> 0.

1. [x] Next.js 15.5 -> 16.5, React 19.2 -> 19.3, TypeScript 6 -> 7. Node 24 na Vercelu ostaje (podržan)
2. [x] Uklonjen nekorišćeni paket `@vercel/blob` (donosio je ranjivi `undici`), upload videa ide kroz `vercel blob put`
3. [x] Zadržana podrška za starije iPhone-e i efekat zamućenja u meniju (nova verzija ih je podrazumevano gubila)
4. [x] Datumi na spisku blogova prebačeni sa ćirilice na latinicu

## 2026-12-24 - Zimski jelovnik 2026/27
Status: urađeno i live.

1. [x] Zimski jelovnik na sajtu (`/jelovnik.pdf`), kompresovan 26 MB -> 5 MB, tekst ostao pravi tekst
2. [x] Letnji jelovnik sačuvan u `arhiva/jelovnici/jelovnik-letnji-2026.pdf` (nije na sajtu)
3. [x] Stara adresa `/rest-images/new/jelovnik.pdf` preusmerava na novu (stara se keširala godinu dana)
4. [x] Blogovi usklađeni sa zimskim jelovnikom (nema „Sokobanjskog prženog" ni hladnog rtanjskog čaja; dodati sarma, kuvano vino, pita sa jabukama/višnjama)

## Otvoreno
- [ ] **Posle 2.1.2027:** ukloniti sezonsku sekciju — obrisati liniju `<NewYearPromo />` u `src/app/page.tsx`, fajl `src/components/NewYearPromo.tsx` i CSS blok „NOVA GODINA 2027." u `globals.css`
- [ ] Booking widget (Mobile-Calendar) prikazuje datume i dugmad **ćirilicom** („нов", „Одрасли", „Претрага") jer je MCBE srpski prevod ćiriličan, a sajt je latinica. Predlog: preslovljavanje ćirilica → latinica unutar widgeta
- [ ] Vodiči (Ripaljka, Lepterija, Bovansko jezero): sudija savetuje više unikatnih informacija. Najjači potez: zameniti Wikimedia fotke sopstvenim fotkama i dodati iskustva gostiju
- [ ] Engleski jezik: kad gost izabere EN i klikne na drugu stranicu, ona se prikaže na srpskom iako EN ostaje označen (postojalo i pre nadogradnje). Popravka: ponovo primeniti jezik pri promeni stranice u `src/context/LangContext.tsx`
- [ ] Apartman A2 nema fotografiju u Mobile-Calendar sistemu (gost vidi „NEMA FOTOGRAFIJA"). Dodaje se u Mobile-Calendar nalogu
- [ ] Zimski jelovnik (strana sa masažama) kaže „zakazivanje 2 sata ranije", a sajt kaže 24 sata (po Ilijinom zahtevu). Uskladiti u Canvi ili na sajtu
- [ ] Zimski jelovnik: „Pansionski doručak služi se od 8:00 do 11:00", a sajt i blogovi kažu da restoran radi od 08:30. Potvrditi tačno vreme
