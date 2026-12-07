# DIGITAL SOUL BUILDER PRO
## Produktna specifikacija — osnova za razvoj

### 1. Cilj proizvoda
Digital Soul Builder Pro je platforma za samostalnu izradu, uređivanje, optimizaciju, upravljanje i objavljivanje profesionalnih višestraničnih sajtova. Nije samo vizuelni editor. Obuhvata dizajn, sadržaj, SEO, domene, hosting, objavljivanje, održavanje i kasnije komercijalne module.

### 2. Osnovni raspored interfejsa
- **Gornja traka:** identitet proizvoda, naziv projekta, status čuvanja, undo/redo, pregled, uređaji, čuvanje i objavljivanje.
- **Leva navigacija:** AI asistent, stranice, elementi, šabloni, Media biblioteka, Dizajn sistem, SEO i analitika, Domen i hosting, podešavanja.
- **Sredina:** centralno radno platno sa selekcijom elemenata i prikazom desktop/tablet/mobile.
- **Desno:** panel **SVOJSTVA**, stalno na desnoj strani; kartice Sadržaj, Stil i Napredno.

### 3. Vizuelni identitet
Moderan, elegantan, čist i profesionalan izgled. Osnovna paleta: topla bela, krem/bež, grafit, žalfija/maslinasto zelena i prigušena bronza/pesak. Ljubičasta i indigo nisu dominantne boje. Tipografija treba da kombinuje savremene sans-serif porodice i pažljivo odabrane display fontove.

### 4. Dizajn sistem
Globalne palete i boje sa HEX/RGB izborom; uloge boja (primarna, sekundarna, akcentna, pozadina, površina, tekst, ivice, dugmad, linkovi i stanja); biblioteka fontova; tipografska skala H1–H6 i tekst; širine, visine, razmaci, padding/margine, okviri, ivice, zaobljenja, senke, gradijenti, transparentnost, pozadine, ikone, animacije i hover stanja. Globalne promene treba da podrže lokalna odstupanja.

### 5. Projekti i stranice
Kreiranje praznog projekta, iz šablona ili uz AI; preimenovanje, kopiranje, arhiviranje i brisanje; automatsko čuvanje. Više stranica po projektu, dodavanje, kopiranje, brisanje, preimenovanje i promena redosleda; početna stranica, slug/URL, hijerarhija i navigacija; status nacrt/objavljeno i SEO podešavanja za svaku stranicu.

### 6. Navigacija i linkovanje
Svaka kartica, slika, dugme, tekstualni link i stavka menija može da otvori drugu internu stranicu sa sopstvenim URL-om, eksterni URL, sidro, modal, stranicu proizvoda, preuzimanje, e-mail ili telefonski poziv. Linkovanje ne sme biti ograničeno samo na skrolovanje do sekcije.

### 7. Uređivanje i elementi
Drag-and-drop, direktno uređivanje teksta, izbor i pomeranje elemenata, poravnanje, grid/flex, grupisanje, zaključavanje, skrivanje, slojevi, dupliranje i brisanje; undo/redo. Biblioteka elemenata: naslovi, tekst, slike, video, dugmad, ikone, separatori, kontejneri, sekcije, grid, flex, header/footer, hero, o nama, usluge, galerija, portfolio, utisci, FAQ, CTA, cenovnik, forme, proizvodi, accordion, tabs, modal, slider/carousel, mapa i embed.

### 8. Šabloni i Media biblioteka
Šabloni za poslovne sajtove, portfolio, lični brend, digitalne proizvode, blog, edukaciju, landing stranice, prodaju i kreativne delatnosti. Media biblioteka sa folderima, pretragom, slikama, videom i dokumentima; alt tekst, optimizacija i podrška za WebP.

### 9. AI asistent
Generisanje sajta, stranice, sekcije, teksta, dizajna, navigacije i SEO predloga iz prirodnog jezika. AI mora da prikaže predlog i traži potvrdu pre većih izmena ili objavljivanja.

### 10. Responzivni prikaz
Desktop, tablet i mobilni prikaz; posebna kontrola vidljivosti, dimenzija i rasporeda po uređaju. Potrebno je proveravati stvarno ponašanje na različitim širinama, ne samo menjati okvir pregleda.

### 11. SEO i analitika — deo osnovnog proizvoda
SEO polja po stranici: title, meta description, slug, canonical, robots, Open Graph, alt tekst, struktura H1–H6 i interni linkovi. Tehnički SEO: sitemap.xml, robots.txt, Schema.org, redirecti, HTTPS, brzina, optimizacija slika i mobilna prilagođenost. SEO kontrolna tabla, povezivanje Google Search Console i Google Analytics 4 kroz zvaničnu autorizaciju/API-je. Ne prikazivati metrike kao stvarne dok izvor podataka nije povezan.

### 12. Hosting i domeni — deo osnovnog proizvoda
Upravljanje hostingom, preview i production okruženjem, objavljivanje, SSL/HTTPS, backup, istorija deploy-a, vraćanje prethodne verzije, nadzor i resursi. Povezivanje domena i poddomena, DNS provera, SSL status, primarni domen i preusmerenja. Integracija sa registrarima može se uvoditi fazno. Planirana aplikaciona adresa je builder.mindstru.site, dok mindstru.site ostaje glavni sajt; DNS se ne menja dok aplikacija ne bude spremna i proverena. Domeni klijenata biće definisani kasnije.

### 13. Blog, forme i digitalna prodaja
Blog sa kategorijama, oznakama, autorima, datumima, SEO poljima i arhivama. Forme za kontakt, newsletter, prijave, upite i preuzimanja; validacija, zaštita od spama, čuvanje i izvoz podataka i integracije e-pošte. Digitalni proizvodi: katalog, stranice proizvoda, cene, popusti, kuponi, checkout/payment integracije, automatska isporuka, zahvalnice i evidencija porudžbina.

### 14. Korisnici, čuvanje i bezbednost
Nalozi, uloge i dozvole; cloud čuvanje, nacrti, autosave, istorija verzija i backup. Bezbednost: autentifikacija, izolacija korisničkih projekata, kontrola dozvola, tajne van frontenda, validacija unosa, bezbedno rukovanje upload-ima, zaštita formi, logovi i oporavak.

### 15. Poslovni model
Izrada sajtova, hosting, održavanje, SEO usluge, prodaja šablona i premium elemenata, pretplate, AI dodaci, digitalni proizvodi i automatizacija.

### 16. Tehnička arhitektura — predlog, nije konačna odluka
React/Next.js ili odgovarajući frontend okvir; backend API; PostgreSQL; autentifikacija; cloud storage; GitHub i Vercel ili odgovarajuća infrastruktura; integracije sa Google API-jima. Konačan izbor potvrđuje se nakon tehničkog plana i provere zahteva.

### 17. Faze razvoja
1. Nova osnova, radni prostor, dizajn sistem, projekti i stranice.
2. Editor elemenata, linkovi, slojevi, Media biblioteka i šabloni.
3. Autentifikacija, server-side čuvanje, verzije i korisnički nalozi.
4. SEO modul, sitemap/robots/Schema i Google integracije.
5. Hosting, domeni, DNS, SSL, deploy i backup.
6. Blog, forme, digitalna prodaja, naplata i automatizacija.
7. AI asistent i napredni alati.

### 18. Pravila razvoja i objavljivanja
Ne menjati glavnu granu bez pregleda i odobrenja. Pre većih promena sačuvati postojeće stanje. Razvoj voditi kroz posebne grane i proverljive izmene. Ne prikazivati neimplementirane funkcije kao aktivne. Ne objavljivati na produkciju niti menjati DNS pre provere. Ne brisati postojeće resurse bez rezervne kopije.

### 19. Kriterijumi završetka
Korisnik može da napravi projekat, izabere šablon ili počne od praznog, napravi više stranica, poveže kartice i dugmad sa zasebnim URL stranicama, uređuje dizajn i tipografiju, upravlja medijima, proveri responsive prikaz, sačuva i vrati verziju, podesi SEO, poveže domen, koristi hosting i objavi sajt. Sve ključne funkcije moraju biti stvarno implementirane i testirane.
