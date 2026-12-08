# Library Management System — Mobile Breakpoint Layouts

Responsive, mobile-first layout and touch-adaptation module for a Library Management System catalog.

## Configuration

Settings are loaded from `config.json` and can be overridden via environment variables (see `.env.example`):

- `BREAKPOINT_TABLET_PX` (default: `768`)
- `BREAKPOINT_DESKTOP_PX` (default: `1024`)
- `TOUCH_TARGET_MIN_PX` (default: `44`)
- `SWIPE_THRESHOLD_PX` (default: `50`)
- `MAX_LOAN_DAYS` (default: `14`)

## Running Tests

Requires Node.js 18+:

```bash
npm test
```
or directly:
```bash
node --test tests/libraryLayout.test.js
```
