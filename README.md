# LoopQA Playwright Tests

End-to-end test suite for [LoopQA](https://www.loopqa.com) built with [Playwright](https://playwright.dev).

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
npm install
npx playwright install
```

## Running Tests

```bash
# Run all tests
npm test

# Run in headed mode (see the browser)
npm run test:headed

# Run with Playwright UI
npm run test:ui

# Debug tests
npm run test:debug

# View HTML report
npm run report
```

## Test Structure

| File | Coverage |
|------|----------|
| `homepage.spec.ts` | Homepage load, hero section, key elements |
| `navigation.spec.ts` | Nav links, menu structure, routing |
| `contact.spec.ts` | Contact form, validation, submission |
| `services.spec.ts` | Services page content and layout |

## CI/CD

Tests run automatically on push and pull request via GitHub Actions. See `.github/workflows/playwright.yml`.
