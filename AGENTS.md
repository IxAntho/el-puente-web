# El Puente Web

- Read the roadmap before significant work. `docs/PRODUCT.md` owns scope, `docs/WEBSITE.md` owns UX and routes, `docs/DESIGN.md` owns visuals and accessibility, and `docs/ARCHITECTURE.md` owns technical decisions. Preserve approved decisions and existing brand assets.
- Build for Guatemala in Spanish. The journey is discovery → education → transaction, and the primary conversion is a qualified quote request. Preserve the approved homepage order and carry known product context into the request.
- Use Next.js App Router, TypeScript, Tailwind CSS, Lucide and Montserrat. Start with server components and typed local content. Use client components for interactions that require browser state.
- Design mobile-first and target WCAG 2.2 AA. Verify keyboard and focus behavior, labels, responsive layouts and clear form status. Use real imagery and the official palette defined in `docs/DESIGN.md`.
- Verify prices, promotions, shipping dates, availability, partnerships and operating policies before publishing them. Keep time-sensitive content accurate and avoid fake urgency or trust claims.
- Keep the quote foundation limited to validating and preparing drafts for manual WhatsApp handoff. Keep customer records, automated delivery, authentication, inventory and payments outside this milestone. Never commit secrets or customer data.
- Use focused feature branches and English code identifiers, repo documentation and commit messages. Run `npm run lint`, `npm run typecheck`, `npm run build` and browser checks before handing off. Merge or deploy only with approval.
- For the Cloud preview, set `EL_PUENTE_PREVIEW=1` when building and starting Next.js. This embeds the CSS in preview HTML and keeps cached pages from pointing to outdated assets.
