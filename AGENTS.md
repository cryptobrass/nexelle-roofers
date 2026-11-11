<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Share business data and page metadata helpers in a browser-safe module so contact information and service names stay consistent across pages.
- Keep the roofing site in distinct content routes with shared header, footer and reusable section components so navigation and metadata remain crawlable.
- Use a deterministic guided enquiry assistant, not an AI API, because all questions and validation are predefined.
- Submit both enquiry sources through one server function with shared validation, honeypot, time guard, database-backed email rate limiting and idempotent submission IDs; private leads have service-role-only grants and no visitor read policies.
- Email notifications remain explicitly unconfigured until a real sender domain is set up; stored leads must never be represented as emailed.
