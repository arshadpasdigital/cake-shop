# Build Notes

- Business location and offer were read from `public/WhatsApp Image 2026-11-30 at 11.39.56 PM.jpeg`: Village Chakka, Post Jorja, P.S. Baheri, District Darbhanga; designer drip cakes for birthdays, weddings, and custom orders.
- That flyer also displays the business number +91 84337 64132. The owner explicitly requested a temporary dummy number for the site; `lib/site.ts` uses 123456789. Replace it there before launch.
- Product gallery images are local project photos. No reviews, price, delivery radius, lead time, or operating hours were verified.
- The `/direct-response-copy` skill is not installed in this workspace, so this copy was drafted directly from the brand guide and flyer rather than scored against its calibration anchors.
- No analytics is connected. A/B variants were not created because only one copy direction was approved.
- The homepage rendered at 390 px and the standalone `tsc --noEmit` check passed. The production build compiled the page but then failed because Next.js could not parse captured output from TypeScript `--showConfig`; running that TypeScript CLI directly returned valid JSON. The Next.js review draft is open, and nothing has been submitted.
- Set `NEXT_PUBLIC_SITE_URL` when the domain is chosen so the Open Graph image can use a correct absolute URL.
