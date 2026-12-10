# Multimedijalni centar za mlade: sajt

Statički sajt (HTML + CSS + malo JavaScript-a), spreman za GitHub Pages.

## 1. Preuzmi slike (jednom)

Slike su trenutno na Hostingerovom serveru. Pre gašenja Hostingera prebaci ih u folder `img/`:

- **Windows:** dupli klik na `preuzmi-slike.bat`
- **Mac / Linux:** u terminalu, iz ovog foldera: `sh preuzmi-slike.sh`

Posle toga otvori `index.html` u pregledaču i proveri da li sve izgleda kako treba.

## 2. Postavi na GitHub

1. Napravi nalog na github.com i novi **public** repozitorijum (npr. `multimedijalni-sajt`).
2. Klikni **Add file → Upload files** i prevuci SVE fajlove i foldere iz ovog foldera (uključujući `img`, `css`, `js` i fajl `CNAME`). Klikni **Commit changes**.
3. **Settings → Pages → Branch: `main` / `(root)` → Save.**
4. Za par minuta sajt je na `https://TVOJE-IME.github.io/multimedijalni-sajt/`.

## 3. Poveži domen multimedijalni.com

Fajl `CNAME` već sadrži domen. U Hostingerovom DNS-u (hPanel → Domeni → DNS zone):

| Tip   | Ime | Vrednost                 |
|-------|-----|--------------------------|
| A     | @   | 185.199.108.153          |
| A     | @   | 185.199.109.153          |
| A     | @   | 185.199.110.153          |
| A     | @   | 185.199.111.153          |
| CNAME | www | TVOJE-IME.github.io      |

Obriši stare A/CNAME zapise za `@` i `www` koji pokazuju na Hostinger. **MX zapise (mejl) ne diraj.**
Kad DNS proradi, u **Settings → Pages** uključi **Enforce HTTPS**.

## 4. Kontakt forma

Forma koristi besplatni servis Formspree:
1. Registruj se na formspree.io i napravi novu formu (poruke stižu na tvoj mejl).
2. U `kontakt.html` zameni `VAS_FORM_ID` ID-jem koji dobiješ.

## Šta još

- `tap-x.html`: na starom sajtu nije bilo teksta koji se mogao preuzeti; ubaci sadržaj.
- Video na početnoj se učitava sa Pexels-a (besplatan, dozvoljen za korišćenje).
- Izmene: menjaš tekst direktno u `.html` fajlovima, a boje i izgled u `css/style.css`.
