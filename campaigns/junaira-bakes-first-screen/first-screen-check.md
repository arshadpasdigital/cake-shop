## FIRST SCREEN CHECK: Junaira Bakes (local preview)

Dec 1, 2026 · homepage `/` · 390 × 664 phone viewport · not a live deployment

![First screen on a phone](first-screen.jpg)

**Fix first:** Replace the dummy WhatsApp number `123456789` in `lib/site.ts` with the number customers should message before launch. The WhatsApp buttons are immediately visible and repeated across the page, but every one currently opens a chat to that dummy number, so an interested customer cannot reach the bakery. The site already centralizes the number, making this a quick, single-file fix.

**Then, in this order:**

| # | What a customer sees | Why it costs orders | Fix | Effort |
|---|---|---|---|---|
| 2 | The hero says “A little cake. A lot of joy.” and describes cakes for birthdays and weddings; “Darbhanga, Bihar” appears below the buttons. | The page feels warm and shows the product, but the headline itself does not identify the bakery’s service area. Customers scanning quickly may not know whether delivery reaches them. | When delivery coverage is confirmed, make the first line more specific, e.g. “Designer celebration cakes in Darbhanga, Bihar,” while keeping the warm subhead. | 10–20 min |
| 3 | The second section is labeled “Daily special” and features “Designer drip cakes”; the offer appears below the first screen. | “Daily special” reads like a current deal, but no special price, deadline, or concrete offer is stated. That can create confusion and gives a customer no clear reason to order now. | If there is a current offer, state its real terms and date in this section and link to WhatsApp. Otherwise rename the label to something accurate, such as “Made for your celebration.” | 10 min |
| 4 | The hero photo appears on the first screen; the delivered-cake gallery begins lower on the page. | The first image gives a useful craft impression, but a visitor has to scroll to see several examples of finished orders. | Add a small “More cakes we’ve made” link near the hero CTA that jumps to the gallery. The current “See the little joys” link already points down, so consider making that label more explicit. | 5 min |
| 5 | The entire page is about 3,670 px tall at 390 px wide, or about 5.5 screens. The main photo assets are optimized by Next Image; the source hero photo is about 144 KB. | Image weight is reasonable, but a long page can hide ordering details from visitors who only skim. | Keep the repeated WhatsApp actions and consider moving the gallery above the longer ordering explanation if analytics show visitors are not reaching it. | 15–30 min |

## Full page

![Full page on a phone](full-page.jpg)

**Sources and assumptions:**
- Based on the local homepage at `http://127.0.0.1:3000/`, viewed Dec 1, 2026, with a 390 × 664 browser viewport and a full-page screenshot. This is not a deployed-site check.
- The opening screen shows the WhatsApp CTA, cake offer description, Darbhanga location, and a cake photo. No call number, rating, review count, price, or booking form appears in the rendered page.
- The site’s links use the dummy number the owner asked to use temporarily. Replace it before launch.
- No live domain, ad text, Google Business Profile, reviews, delivery boundary, or active offer terms were checked. Confirm the delivery areas and whether “Daily special” refers to a real current offer.
