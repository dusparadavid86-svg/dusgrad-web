# DUSGRAD — web stranica

Statična stranica (HTML, CSS i JavaScript) bez build koraka. Radi na bilo kojem hostingu: cPanel, Netlify, Vercel ili GitHub Pages.

## Pokretanje lokalno
```bash
python3 -m http.server 8000
```
Zatim otvorite http://localhost:8000.

## Struktura
- `index.html` — stranica
- `css/site.css` — dizajn („semafor Naselja stadion“); boje su tokeni na vrhu fajla
- `css/fonts.css` — fontovi spremljeni lokalno (Big Shoulders, Barlow, Barlow Condensed, Doto; licenca OFL)
- `js/data.js` — **svi podaci**: kontakt, stanovi, poslovni prostori i reference
- `js/app.js` — semafor, detalji stana, tablica najma, reference i forma
- `assets/img/` — fotografije referenci s dusgrad.com
- `assets/brand/` — logo (vektorski, iz DUSGRAD_FINAL.pdf)
- `PRODUCT.md`, `DESIGN.md`, `.impeccable/` — dokumentacija dizajna za skill `impeccable`

## Što je primjer, a što je stvarno
- **Stvarno:** naziv, adresa, telefon, e-pošta, radno vrijeme, 11 referenci s godinama i fotografijama.
- **Primjer:** raspored i statusi stanova u Zgradi 3 te poslovni prostori u najmu. Na stranici su označeni kao primjer.
  Kad budu gotovi tlocrti, promijenite ih u `js/data.js` (`zgrada.katovi`). Semafor, tablica i forma ažuriraju se sami.

## Forma za upit
Bez podešavanja forma otvara program za e-poštu s pripremljenom porukom.
Za pravo slanje napravite formu na npr. formspree.io i upišite njen URL u `formEndpoint` u `js/data.js`.
