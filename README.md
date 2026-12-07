# Digital Soul Builder Pro

Profesionalna platforma za izradu, uređivanje, optimizaciju i objavljivanje višestraničnih sajtova.

## Razvojna grana
Nova platforma se razvija na grani `rebuild/digital-soul-builder-pro`. Grana `main` ostaje nepromenjena dok se nova verzija ne proveri i odobri.

## Pokretanje
Potrebni su Node.js i npm.

```bash
npm install
npm run dev
npm run build
```

## Prva faza — radni prostor
- gornja traka sa projektom, statusom čuvanja i akcijama;
- leva navigacija za AI, stranice, elemente, šablone, medije, dizajn, SEO, domen/hosting i podešavanja;
- centralno platno sa prikazom računara, tableta i telefona;
- desni panel **SVOJSTVA** za sadržaj, stil i napredna podešavanja;
- osnovno dodavanje stranica i sekcija;
- lokalno čuvanje nacrta u pregledaču.

## Moduli koji slede
SEO i Google Search Console, analitika, autentifikacija, server-side čuvanje, Media Library skladište, AI generisanje, hosting, DNS, SSL, objavljivanje, naplata i korisnički nalozi još nisu implementirani. Oni su deo dogovorenog obima platforme i neće biti predstavljeni kao aktivne funkcije dok ne budu povezani i testirani.

## Pravila razvoja
- Ne menjati `main` bez pregleda i odobrenja.
- Ne menjati DNS niti povezivati produkcioni domen pre provere.
- Ne prikazivati lažne funkcije kao aktivne.
- Čuvati istoriju izmena i proveravati build/test rezultate.
