# Ellement Co. website, Mark 3

A draft website for Ellement Co., separate from the Shopify store. The cart is its own, but **Buy now and Check out open the real checkout on ellementco.com**.

Mark 2, the version before this one, is in this repository's history up to commit `774897a`.

## See it

Live: https://pranaavmistry.github.io/ellement-co-mark-2/

On a computer: run `python3 -m http.server 8000` in this folder, then open http://localhost:8000. Opening `index.html` by double-clicking will not work, because the page loads its data files.

There is nothing to build or install.

## Files

| File | What it does |
|---|---|
| `index.html` | The page and its styles |
| `app.js` | Products, cart, sets, shades and product pages |
| `film.js`, `film.json`, `film-a.json`, `film-b.json` | The bottle opening on scroll |
| `photo.js` | Colours the bottle pictures for each shade |
| `scene.js` | The full-screen polish product pages |
| `press.js`, `press/` | Press-on sets on real hand photos |
| `products.json` | 426 products, prices and stock copied from the store on 2 Jan 2027. It does not update itself |
| `shades.json` | 111 shades and their colours |
| `new/` | Bottle pictures, and photos of the other products |
| `img/` | Logo and hand photos |

`bottle.js`, `things.js`, `gel.json`, `pictures.json` and `img/b/` belong to Mark 2 and are no longer used.

## Before launch

- Remove the `noindex` tag at the top of `index.html`, which keeps this test site out of Google.
- Set `OFF` in `app.js` to 0 when the 30% year-end sale ends.
- Confirm the hand photos can be used publicly.
- Check the shade colours against the real bottles.
- Connect live stock and prices.
