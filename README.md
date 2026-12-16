![Bloom Bakehouse — editorial cover](docs/portfolio/cover.svg)

# Bloom Bakehouse

**A boutique dessert catalogue.**

## Product overview
A digital storefront for a home-based bakery, designed to make browsing desserts and preparing an Instagram order feel like one continuous experience.

## Catalogue
| Collection | Products |
|---|---|
| Cheesecake slices | Blueberry Bliss, Oreo Crumble, Dream Chocolate |
| Cake cups | Chocolate Heaven, Dreamy Vanilla, Mango |
| Cake bowls | Chocolate Truffle, Choco-Oreo, Nutella Overload |
| Cake bites | Chocolate Dream, Oreo Crumble, Paan Delight |
| Cupcakes | Choco Bliss, Vanilla Dream, Red Velvet |
| Desserts | Choco Mousse, Oreo Mousse |

## Ordering journey
Visitors browse the menu, select quantities, review their cart and generate a downloadable order summary. The intended handoff opens Instagram so the customer can attach the summary to a message. This is not an integrated payment or automatic order-confirmation system.

## Proposed architecture
Next.js, TypeScript and Tailwind CSS form the storefront foundation. GSAP and ScrollTrigger support editorial transitions. Product data should be separated from presentation, with cart calculations centralized and order-image generation isolated from navigation.

## Visual direction
Warm cream surfaces, cocoa typography, close-up dessert photography and generous whitespace. A cinematic scroll experience was also explored, with optional 3D chapters and a simpler mobile/reduced-motion alternative.

## Quality checklist
Verify category switching, quantities, totals, order-image legibility, image loading, mobile layout and keyboard access. Test the Instagram handoff without implying a message was sent automatically.

## Recovery status
Original application source and photography are unavailable in this repository. The catalogue and interaction design are recovered specifications. No new production build or checkout test has been performed.

---

Project by Chaital Srivastava. Cover is editorial concept artwork, not an application screenshot.
