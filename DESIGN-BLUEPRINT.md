# Portfolio design blueprint

## Positioning
**Prabuddha Verma — AI Engineer, Product Builder & Founder / CTO.**

The site should communicate end-to-end product thinking: identifying a real problem, designing a technical approach, building a usable product and iterating on it. Avoid positioning the portfolio as a list of languages or a generic software-engineer résumé.

## Reference interpretation
The Snapline reference uses a restrained editorial portfolio structure: minimal top navigation, availability pill, large type-led introduction, portrait with design-editor annotations, selected work, an about statement, service/capability rows, a four-step process, editorial content and a strong contact/footer close. This implementation adapts that structure for a technical founder-builder rather than copying the original designer's text or identity.

## Visual system
- Canvas: warm off-white `#F5F4F0`
- Primary ink: `#111111`
- Muted copy: `#777671`
- Dividers: `#DEDDD7`
- Accent: lime `#C8FF35`
- Display: Manrope; body: DM Sans; technical labels: DM Mono
- Large editorial headings, generous spacing, thin borders, pill-shaped CTAs and restrained shadows

## Page structure
1. **Hero:** personal positioning, animated role descriptor, two CTAs, areas of work, interactive draggable portrait frame and collaborator-style annotation labels.
2. **Selected work:** Agri-Pulse, Legal RAG Platform, Chalo Walk Par and Retail Intelligence. Each card has a project visual, role/category, timeframe, summary, stack and a metric/descriptor.
3. **About:** engineering philosophy and the intersection of AI, software and real-world problems.
4. **Capabilities:** AI/ML, Generative AI/RAG, product engineering and connected systems.
5. **Process:** Discover → Architect → Build → Improve.
6. **Experience:** internships and education timeline.
7. **Recognition:** startup support, patent-related work and continued building.
8. **Contact:** high-contrast CTA, email and social links.

## Motion and interaction
- Animated rotating role descriptor in the hero.
- Draggable portrait/selection frame with visible corner and edge handles.
- Floating collaborator-style cursor labels.
- Scroll-triggered project and timeline reveals using Framer Motion.
- Hover lift and arrow rotation on project cards.
- Animated top-of-page scroll progress indicator.
- Mobile navigation drawer and reduced-motion accessibility fallback.

## Responsive behaviour
- Desktop: two-column hero and project grid; horizontal capability rows.
- Tablet: tighter hero and capability grid.
- Mobile: stacked hero, one-column projects, compact timeline, two-column process cards and collapsible navigation.

## Content integrity
The site uses known project and experience context, but it intentionally leaves real personal email, profile URLs, project repositories, project demos, patent IDs and portrait photography for the owner to supply. No client logos, testimonials or fabricated external endorsements are included. The Agri-Pulse water-use result is labelled as a reported outcome and should be retained only if it can be substantiated publicly.
