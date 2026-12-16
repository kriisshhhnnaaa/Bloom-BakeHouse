# Bloom Bakehouse

![Bloom Bakehouse](docs/portfolio/banner.svg)

**An editorial dessert storefront with a lightweight, Instagram-first ordering experience.**

> **Status:** Recovered product specification. The original application source and photography are not available in this repository. The features below describe the original design and intended implementation, not a currently verified deployment.

## Overview

Bloom Bakehouse is a digital storefront concept developed for a home-based bakery in Ajmer, India. Rather than recreating a conventional supermarket checkout, the experience was designed around the way a small independent bakery communicates with customers: attractive product photography, a curated menu, clear selections and a personal conversation before an order is confirmed.

The website combines a warm editorial identity with practical shopping interactions. Visitors should be able to explore the dessert collection, understand the available options, assemble an order and prepare a summary that can be shared through Instagram. The design deliberately avoids suggesting that payment, inventory reservation or delivery confirmation happens automatically.

The project also explores how expressive motion can support a small business without making its website difficult to use. The original direction included cinematic scrolling, close-up dessert imagery and an optional three-dimensional presentation. These elements are intended to complement the catalogue rather than replace accessible navigation.

## Product catalogue

| Collection | Products |
| --- | --- |
| Cheesecake slices | Blueberry Bliss, Oreo Crumble, Dream Chocolate |
| Cake cups | Chocolate Heaven, Dreamy Vanilla, Mango |
| Cake bowls | Chocolate Truffle, Choco-Oreo, Nutella Overload |
| Cake bites | Chocolate Dream, Oreo Crumble, Paan Delight |
| Cupcakes | Choco Bliss, Vanilla Dream, Red Velvet |
| Desserts | Choco Mousse, Oreo Mousse |

The catalogue is organized by dessert format so visitors can quickly compare items within a collection. Each product should have a stable identifier, a display name, a category, a description, a price supplied by the bakery and a corresponding image. Availability and dietary information should be maintained by the business rather than inferred from a photograph or product name.

A reconstructed implementation should separate catalogue records from page components. This allows the bakery to revise its offerings without rewriting the layout or animation code. Product images should have descriptive alternative text, consistent cropping and appropriate dimensions for their display context.

## Visual identity

![Visual palette](docs/portfolio/palette.svg)

The visual direction combines cream backgrounds, cocoa typography and muted rose accents. Elegant serif headlines establish the boutique character, while readable supporting typography keeps product information and controls practical. Photography should emphasize texture, ingredients and presentation through consistent lighting and carefully selected crops.

The home page is intended to introduce the bakery through a sequence of editorial compositions. Alternating image and text arrangements create variety while maintaining a consistent reading rhythm. Generous spacing gives each dessert room to stand out without turning the menu into a dense catalogue of competing promotions.

Motion should be restrained around functional controls. A visitor adjusting quantities or reviewing an order should not need to wait for decorative transitions. The visual experience should remain coherent even when animations are disabled.

## Customer journey

![Ordering workflow](docs/portfolio/workflow.svg)

The proposed journey begins with discovery and ends with a prepared order enquiry. Visitors browse the menu, select desserts, adjust quantities and review the resulting cart. The website then generates a downloadable summary containing the chosen items and quantities, along with prices where confirmed catalogue data is available.

After downloading the summary, the visitor can open the bakery's Instagram profile and attach the image to a direct message. This handoff should be explained clearly: opening Instagram does not send the message, confirm availability or complete an order. The bakery remains responsible for confirming the final price, delivery arrangements and payment instructions.

This approach suits a small operation that does not yet require a full payment gateway or automated inventory system. It reduces the amount of information a customer needs to type while preserving the business's ability to discuss individual requirements.

## Proposed technical architecture

| Layer | Intended responsibility |
| --- | --- |
| Next.js App Router | Page structure and navigation |
| TypeScript | Typed catalogue and cart records |
| Tailwind CSS | Responsive layout and reusable styling |
| GSAP and ScrollTrigger | Editorial and scroll-linked motion |
| Cart state | Quantities, item selection and totals |
| Order summary renderer | Generate a downloadable image |
| Instagram handoff | Open the bakery's communication channel |
| Optional React Three Fiber | Cinematic dessert presentation |

The proposed application architecture separates product data, presentation and ordering logic. Catalogue components should consume typed records, while cart operations should be centralized so that every page reflects the same quantities and totals. The order summary should use the same validated data as the cart rather than independently calculating prices.

Shared layout components can provide consistent navigation, typography and spacing. Route-specific animation code should clean up its listeners and scroll triggers when a visitor navigates away. This prevents duplicate effects and avoids unexpected behaviour when returning to a category.

## Cart and order summary

Cart operations should support adding an item, changing its quantity and removing it entirely. Quantities should remain valid integers within documented limits. An empty cart should provide a clear route back to the menu instead of presenting an unusable checkout button.

The downloadable summary is a central feature of the original concept. Its design should prioritize legibility on a phone screen, with clear product names, quantities and a distinguishable total when pricing is available. Long product names should wrap without clipping, and larger orders should remain readable rather than being squeezed into a fixed-size composition.

Generating an image must not imply that an order has been placed. The interface should provide separate actions for downloading the summary and opening Instagram. If image generation fails, the visitor should retain their cart and receive a useful explanation. A text summary could serve as an accessible fallback.

## Cinematic experience

The original creative direction explored a five-chapter scroll-driven presentation using three-dimensional dessert scenes. A continuous visual path would guide visitors between compositions, supported by floating decorative elements, captions and a progress indicator.

A future implementation could use React Three Fiber to manage scene composition and animation. However, the cinematic layer should be treated as an optional enhancement. The menu and ordering workflow must remain available while three-dimensional assets load or when a device cannot render the scene efficiently.

Mobile devices should receive a lighter experience with appropriate image sizes and fewer expensive effects. Reduced-motion preferences should disable unnecessary camera movement and scroll-linked transitions. A static alternative should communicate the same product information.

## Accessibility and responsive design

The website should support narrow mobile screens, larger tablets and desktop layouts without requiring horizontal scrolling. Product cards should retain readable names and prices at small widths, while controls should remain easy to select with touch or keyboard input.

Keyboard focus should be visible throughout navigation and cart interactions. If the cart is implemented as a modal or drawer, focus management and dismissal behaviour should be tested. Colour should not be the only indication of selection, availability or errors.

Photography is important to the brand, but the catalogue should remain understandable when images fail to load. Descriptive text and stable image containers help preserve usability and prevent layout shifts. Decorative images should not create unnecessary announcements for assistive technology.

## Performance and quality assurance

A bakery website should load quickly enough for customers arriving from social media on mobile connections. A reconstructed application should use appropriately sized images, reserve their display dimensions and avoid downloading expensive three-dimensional assets before they are needed.

Earlier project notes recorded successful checks for image loading, mobile layouts, TypeScript, linting, production builds, reduced motion and cart behaviour. These are historical project notes, not newly reproduced results. The original build and test artifacts are unavailable here, so the current repository cannot independently verify those outcomes.

Future verification should cover category switching, product selection, quantity updates, total calculations, summary generation, keyboard navigation, responsive layouts and the Instagram handoff. Tests should include empty carts, unavailable images and interrupted downloads.

## Development roadmap

1. Restore the typed catalogue and shared responsive layout.
2. Rebuild product browsing and cart interactions.
3. Implement the downloadable order summary and communication handoff.
4. Restore authorized product photography and optimize image delivery.
5. Introduce editorial animation with reduced-motion support.
6. Evaluate the optional cinematic experience on representative devices.
7. Perform production build, accessibility and end-to-end ordering checks.

## Limitations and project provenance

This repository preserves the recovered design and engineering requirements. It does not currently contain the complete original runnable application, verified product photography or an operational commerce backend. No live payment processing, automated inventory management or confirmed order delivery is claimed. The existing illustrations represent design intent, not verified screenshots of the original website.

---

Project by Chaital Srivastava.

## Reconstructed reference code

[`reference/catalogue.ts`](reference/catalogue.ts) is a newly reconstructed, standalone typescript example illustrating one part of the proposed architecture. It is not recovered original source or a complete application. It has not been independently tested.
