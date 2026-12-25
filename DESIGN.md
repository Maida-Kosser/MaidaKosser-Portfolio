# Design

One idea: the page takes the colour of the product being discussed. Everything else stays plain.

## Colour

Project colours live with each project in `src/content/portfolio.ts` as `color` and `on` (the text colour that reads on it). They come from the product's own interface. LabLink's green is chosen, because there is no capture yet.

| Use | Value |
| --- | --- |
| SolarIQ, opening default | `#1d4fe0`, with `--night` `#0b1d57` for its section and `--pale` `#d5e0fc` behind white screens |
| Store | `#b3202e` |
| Phishing Detection | `#17306f` |
| Point of Sale | `#ffc107`, ink text |
| LabLink | `#0f6b62` |
| 555 | `#ff5a1f`, ink text |
| Text | `--ink` `#17120f` on white |
| About, case study end, 404 | `--sun` `#ffc107` |

Text must reach 4.5:1 on its field. Yellow and orange always take ink.

## Type

Mona Sans only, varied by width and weight. Headings are 800 at 84% width. The chosen question is 850 at 96%, the others 480 at 75%. Five fluid sizes, `--t1` to `--t5`. Running text stays under 36em.

## Layout

Full-width colour bands with a 12-column grid inside. `--pad` is the page edge, `--band` the vertical space. Breakpoints at 60rem and 44rem. Captures may run off the right edge. No cards, shadows, gradients, eyebrow labels or section numbers.

## Motion

One moment: picking a question changes the colour and wipes in the answer, 0.55s, `--out`. It is a native radio group, so it works without JavaScript. Nothing animates on scroll. Reduced motion turns all transitions off.

## Rules for new work

- Give every project a real question, in the words of the person using it.
- Show the real interface or show text. No device mock-ups or stock images.
- Label sample data and illustrations.
- Keep one typeface.
