# Track developer-tool discovery

## Experience updates
- Record tool searches after the user pauses, storing only result counts and whether results exist—not the search text.
- Record selected categories and the number of matching tools.
- Record which registered tool page opens, including its category, regardless of whether navigation came from search, the sidebar, or the home page.

## Verification
- Register the three event schemas and run the analytics schema check.
- Verify the search, category-filter, and tool-open events in their existing flows; run project tests and inspect the preview.
- Keep the north-star copy/download metric unchanged unless requested separately.

## Technical details
- Use the existing injected visitor-events pipeline; add no third-party SDK, database, or server.
- Keep event properties low-risk and closed-schema; never send raw search text or URLs.