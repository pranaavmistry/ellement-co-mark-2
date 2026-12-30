# Ellement Co. website, Mark 2

A draft website for Ellement Co. It is separate from the Shopify store: the bag is a demo and there is no checkout.

## See it

From this folder, run `python3 -m http.server 8000`, then open http://localhost:8000. Opening `index.html` by double-clicking will not work, because the page loads its data files.

There is nothing to build or install. An internet connection is needed for the fonts and three.js.

## Files

| File | What it does |
|---|---|
| `index.html` | The page and its styles |
| `app.js` | Shades, shop, sets, bag and product view |
| `film.js` | The bottle opening on scroll, and the bottles in the shades section |
| `film.json`, `film-a.json`, `film-b.json`, `gel.json` | Pictures and positions used by `film.js` |
| `bottle.js`, `things.js` | 3D drawings for products without a photo |
| `products.json` | 426 products, copied from the store on 30 Dec 2026. It does not update itself |
| `shades.json` | 111 shades and their colours |
| `pictures.json`, `img/` | Product drawings and photos |

## Before launch

- Remove the `noindex` tag at the top of `index.html`, which keeps this test site out of Google.

- Confirm the hand photos can be used publicly.
- Check the gel shade colours, which are estimates.
- Check the 10 ml gel bottle, which was modelled on photos of the 5.5 ml one.
- Connect real stock, prices and checkout.
