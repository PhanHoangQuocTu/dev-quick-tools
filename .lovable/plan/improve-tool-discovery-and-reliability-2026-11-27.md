# Improve tool discovery and reliability

## Experience updates
- Rework the home page into scannable tool categories with quick category filters and clearer tool cards.
- Improve global search so it matches tool names, descriptions, and categories, supports keyboard navigation, and opens a selected result predictably.
- Group sidebar tools by category while preserving the existing visual theme and compact labels.
- Keep the existing tool functionality and English interface; focus changes on finding and opening tools.

## Verification
- Smoke-test every registered tool route for successful rendering and browser errors.
- Exercise representative workflows for search, JSON, encoding, timestamp, regex, diff, and mock data.
- Run the existing automated tests and inspect the latest preview build/runtime signals; fix any issues found within this scope.

## Technical details
- Implement within the existing React Router, shared hub layout, and tool registry patterns.
- Add focused tests for search matching and category filtering logic where practical; do not add backend services or tracking.
