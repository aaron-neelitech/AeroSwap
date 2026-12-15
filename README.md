# AeroSwap — Shift Exchange for Aviation Ground Ops

Anonymous, rule-aware shift swapping for aviation ground operations crews. This repository contains the **clickable wireframe** covering the full member and operator experience.

**View the wireframe live:** https://aaron-neelitech.github.io/AeroSwap/

## What's inside

| | |
|---|---|
| 17 | Modules |
| 101 | Screens |
| 76 | User stories |
| 10 | End-to-end journeys |

## Modules

### Member experience
1. **Onboarding & Identity** — email one-time-code sign-in, employer derived from email domain, anonymous handle, biometric unlock, account deletion
2. **Availability Declaration** — roster-published prompt, off-day / available-day marking, shift-type preferences, per-period reset
3. **Home & Swap Board** — member dashboard, eligible-only swap board with rest/cap warning chips, filters, opportunity digest
4. **Post a Request** — exchanges (give a day, offer days, wildcard), cover requests that create return shifts, broadcast and direct requests
5. **Respond, Select & Race Safety** — responder selection, exact-inverse match badges, first-valid-accept-wins, expiry states
6. **Chat — Private & Protected** — text-only chat between connected members, immutable system messages, report / block, closed read-only chats
7. **Agreement Card & Employer Hand-off** — structured agreements with versioning, both-approve lock with identity reveal, PDF confirmation, employer outcome recording
8. **Split Ranges & Full-Month Swap** — multi-day ranges up to 5 days, partial vs all-or-nothing coverage, full-month roster inversion
9. **Return Shifts** — what I owe / what I am owed, return scheduling, overdue reminders, restrictions after grace
10. **Private Labels & Reliability** — private labels, reliability scoring
11. **History & Export** — swap history and exports
12. **Notifications & Roster Upload** — notifications and roster upload

### Operator console
13. **Safety & Report Queue** — reports and safety review
14. **Members & Re-verification** — member management and re-verification
15. **Employers & Configuration** — employer and rules configuration
16. **Returns & Disputes** — return tracking and dispute handling
17. **Analytics & Reporting** — analytics and reporting

## Repository structure

```
├── index.html            # redirect into the wireframe
└── wireframes/
    ├── index.html        # flows index (start here)
    ├── module-01…17-*.html
    ├── styles.css
    └── flow.js
```

## Running locally

No build step — plain HTML/CSS/JS. Open `wireframes/index.html` in a browser, or:

```bash
python3 -m http.server
```

Then visit http://localhost:8000/wireframes/.

---

NeeliTech
