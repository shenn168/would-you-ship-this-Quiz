# Would You Ship This?

A lightweight Microsoft Edge Manifest V3 extension built with native HTML, CSS, and JavaScript.

The extension teaches product cybersecurity decision-making through short scenario-based quiz rounds across:

- Web/Mobile Product Security
- Cloud/API Security
- Embedded/IoT Security
- Automotive Cybersecurity
- AI Product Security

It is designed to work fully offline for the core experience.

---

## Features

- Quick Round mode with 5 questions
- Practice by category
- 24 built-in scenarios
- Immediate answer feedback
- Security principles and risk explanations
- Local progress tracking using extension storage
- Offline-first design
- Native JS/HTML/CSS stack
- Edge Manifest V3 compatible

---

## Project structure

```text

would-you-ship-this/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── data/
│   └── scenarios.js
├── lib/
│   ├── storage.js
│   ├── quiz.js
│   └── utils.js
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md


Below are the two files you asked for.

## `data/scenarios.js`

```javascript
window.SCENARIOS = [
  {
    id: 1,
    category: "web_mobile",
    difficulty: "beginner",
    title: "Shared Admin Account",
    text: "A new web product is ready for launch. The operations team plans to use one shared admin account for convenience during the first month, then create individual accounts later.",
    answers: {
      correct: "do_not_ship",
      explanation: "Shared admin accounts remove accountability and make incident investigation much harder. Administrative access should be individually assigned before launch.",
      risks: [
        "No individual accountability",
        "Weak audit trail",
        "Higher chance of credential misuse"
      ],
      principle: "Accountability and least privilege",
      learnMore: "Administrative actions should be traceable to specific users. Shared privileged accounts weaken both security and governance."
    }
  },
  {
    id: 2,
    category: "cloud_api",
    difficulty: "beginner",
    title: "No Rate Limit on Login API",
    text: "A public login API is protected by strong passwords and MFA for some users, but there is no rate limiting yet. The team wants to ship now and add rate limiting next quarter.",
    answers: {
      correct: "mitigate",
      explanation: "This is risky because it allows brute-force and credential-stuffing attempts. Shipping may be acceptable only if compensating controls are added immediately.",
      risks: [
        "Brute-force attacks",
        "Credential stuffing",
        "Account lockout abuse"
      ],
      principle: "Defense in depth",
      learnMore: "If you ship, immediate mitigations should include rate limiting, bot detection, logging, and strong MFA coverage."
    }
  },
  {
    id: 3,
    category: "embedded_iot",
    difficulty: "beginner",
    title: "Unsigned Firmware Update",
    text: "An IoT device supports remote updates over an encrypted connection, but the firmware image itself is not digitally signed.",
    answers: {
      correct: "do_not_ship",
      explanation: "Encryption alone is not enough. Without firmware signing, a malicious or unauthorized image could still be accepted under some conditions.",
      risks: [
        "Malicious firmware installation",
        "No integrity verification",
        "Device compromise at scale"
      ],
      principle: "Cryptographic integrity and secure update",
      learnMore: "Secure update requires verifying that firmware is authentic and untampered, not just encrypting the transport path."
    }
  },
  {
    id: 4,
    category: "automotive",
    difficulty: "intermediate",
    title: "Telematics Debug Endpoint",
    text: "A connected vehicle backend includes a hidden debug endpoint for internal troubleshooting. It is not documented publicly, but it is reachable from the internet and protected only by a static token.",
    answers: {
      correct: "do_not_ship",
      explanation: "Internet-reachable debug interfaces with static secrets are a serious risk, especially for vehicle-connected services. Hidden is not the same as secure.",
      risks: [
        "Unauthorized backend access",
        "Static token compromise",
        "Vehicle fleet exposure through telematics"
      ],
      principle: "Secure by default and attack surface reduction",
      learnMore: "Debug capabilities should be removed, strongly isolated, or protected by robust authentication, authorization, and monitoring."
    }
  },
  {
    id: 5,
    category: "ai_security",
    difficulty: "beginner",
    title: "AI Assistant with Broad Internal Access",
    text: "A product team launches an AI assistant that can search internal documents across all departments. Access controls will be refined later after user feedback.",
    answers: {
      correct: "do_not_ship",
      explanation: "Broad access before authorization boundaries are defined creates serious data exposure risk. Access should be scoped before release.",
      risks: [
        "Cross-team data leakage",
        "Exposure of sensitive internal content",
        "Unauthorized retrieval through AI interface"
      ],
      principle: "Authorization and least privilege",
      learnMore: "AI interfaces can amplify access-control mistakes by making sensitive information easier to discover and summarize."
    }
  },
  {
    id: 6,
    category: "web_mobile",
    difficulty: "beginner",
    title: "MFA Delayed for Admin Portal",
    text: "The customer-facing app requires strong passwords, but the internal admin portal only uses username and password because MFA integration is behind schedule.",
    answers: {
      correct: "mitigate",
      explanation: "This should not be ignored. Admin portals are high-value targets. Shipping may be possible only with temporary compensating controls and urgent remediation.",
      risks: [
        "Admin account takeover",
        "Sensitive data exposure",
        "Privilege abuse"
      ],
      principle: "Protect high-value access paths",
      learnMore: "Temporary mitigations could include IP restrictions, short session lifetime, strong monitoring, and an immediate MFA rollout plan."
    }
  },
  {
    id: 7,
    category: "cloud_api",
    difficulty: "intermediate",
    title: "Production Data in Dev Analytics",
    text: "To improve dashboards quickly, engineers copy a subset of production customer data into a lower-security analytics environment used by developers.",
    answers: {
      correct: "do_not_ship",
      explanation: "Moving production data into a weaker environment creates unnecessary exposure and governance risk. Data minimization and environment separation matter.",
      risks: [
        "Sensitive data exposure",
        "Weaker environment controls",
        "Compliance and privacy issues"
      ],
      principle: "Data minimization and environment segregation",
      learnMore: "Use masked, synthetic, or tightly controlled data instead of copying real production data into lower-trust systems."
    }
  },
  {
    id: 8,
    category: "embedded_iot",
    difficulty: "intermediate",
    title: "Debug Port Left Enabled",
    text: "A smart device is ready for manufacturing, but a hardware debug interface remains enabled because service teams may need it during early field support.",
    answers: {
      correct: "mitigate",
      explanation: "Leaving debug enabled increases physical attack risk. Shipping may be acceptable only if access is strongly controlled and there is a plan to lock it down safely.",
      risks: [
        "Physical extraction of secrets",
        "Firmware tampering",
        "Privilege escalation through hardware access"
      ],
      principle: "Secure lifecycle and least functionality",
      learnMore: "If debug access is truly necessary, it should require strong authorization, be auditable, and be limited to controlled service workflows."
    }
  },
  {
    id: 9,
    category: "automotive",
    difficulty: "intermediate",
    title: "Mobile App Can Unlock Vehicle Without Additional Check",
    text: "A vehicle companion app allows remote unlock after standard account login, but there is no step-up verification for high-risk actions like unlocking or starting the car.",
    answers: {
      correct: "mitigate",
      explanation: "This is a risky design for a safety- and theft-relevant action. High-risk vehicle commands should have stronger verification and fraud controls.",
      risks: [
        "Unauthorized vehicle access",
        "Account takeover consequences become severe",
        "Abuse of remote vehicle functions"
      ],
      principle: "Risk-based authentication and secure command authorization",
      learnMore: "Sensitive actions should consider step-up verification, device trust, anomaly detection, and strong logging."
    }
  },
  {
    id: 10,
    category: "ai_security",
    difficulty: "intermediate",
    title: "AI Generates Security Advice Without Review",
    text: "A developer tool includes an AI feature that suggests security fixes directly to customers. The team knows the suggestions are usually right, but no review or warning is included.",
    answers: {
      correct: "mitigate",
      explanation: "AI-generated security guidance can be helpful but should not be presented as automatically safe or authoritative without checks and clear caution.",
      risks: [
        "Unsafe or incorrect remediation advice",
        "Over-trust in generated output",
        "Potential introduction of new vulnerabilities"
      ],
      principle: "Human oversight and trustworthy AI use",
      learnMore: "If shipped, the feature should include validation, warnings, traceability, and clear guidance for independent verification."
    }
  },
  {
    id: 11,
    category: "web_mobile",
    difficulty: "beginner",
    title: "Verbose Error Messages in Production",
    text: "A web application returns detailed stack traces and internal component names when requests fail. The team plans to clean this up after launch.",
    answers: {
      correct: "mitigate",
      explanation: "Detailed production errors can help attackers map the application, but this is often fixable quickly with compensating controls and an immediate remediation plan.",
      risks: [
        "Information disclosure",
        "Technology stack exposure",
        "Easier exploit development"
      ],
      principle: "Least information exposure",
      learnMore: "Production systems should provide user-safe error messages while preserving detailed diagnostics in protected logs."
    }
  },
  {
    id: 12,
    category: "web_mobile",
    difficulty: "intermediate",
    title: "Password Reset Tokens Never Expire",
    text: "The password reset flow works, but reset links remain valid indefinitely until used. Product wants to launch now and revisit token hardening in a later sprint.",
    answers: {
      correct: "do_not_ship",
      explanation: "Long-lived or non-expiring reset tokens create a dangerous account takeover risk. Account recovery paths are high-value targets and need strong controls before launch.",
      risks: [
        "Account takeover",
        "Stolen link reuse",
        "Weak recovery security"
      ],
      principle: "Secure authentication lifecycle",
      learnMore: "Password reset tokens should be short-lived, one-time use, and tightly bound to the intended recovery flow."
    }
  },
  {
    id: 13,
    category: "web_mobile",
    difficulty: "beginner",
    title: "User Uploads Accepted Without Type Validation",
    text: "A collaboration app lets users upload files, but the backend currently trusts the browser-provided content type and does not validate file type server-side.",
    answers: {
      correct: "mitigate",
      explanation: "This is risky because upload handling is a common attack path. Shipping may be acceptable only with immediate hardening, scanning, and strict validation.",
      risks: [
        "Malicious file upload",
        "Content-type spoofing",
        "Potential stored malware or script abuse"
      ],
      principle: "Input validation and safe file handling",
      learnMore: "Server-side validation, storage isolation, scanning, and safe content serving are important for upload features."
    }
  },
  {
    id: 14,
    category: "web_mobile",
    difficulty: "intermediate",
    title: "Session Cookies Missing Secure Flag on Some Paths",
    text: "Most of the application uses secure cookie settings, but a legacy area still issues session cookies without the Secure attribute under certain conditions.",
    answers: {
      correct: "do_not_ship",
      explanation: "Weak session handling in any part of the application can undermine the whole trust model. Session protection needs consistent enforcement before release.",
      risks: [
        "Session hijacking",
        "Inconsistent authentication protections",
        "Legacy path exploitation"
      ],
      principle: "Secure defaults and consistent session security",
      learnMore: "Authentication controls should be uniformly applied across legacy and modern paths to avoid weakest-link failures."
    }
  },
  {
    id: 15,
    category: "cloud_api",
    difficulty: "beginner",
    title: "Overly Broad Service Account",
    text: "A backend service account has full read and write access across multiple production databases because narrow scoping would take extra time before release.",
    answers: {
      correct: "do_not_ship",
      explanation: "Broad production access violates least privilege and significantly increases blast radius if the service is compromised.",
      risks: [
        "Excessive blast radius",
        "Unnecessary access to unrelated data",
        "Privilege misuse after compromise"
      ],
      principle: "Least privilege",
      learnMore: "Service accounts should have only the permissions needed for their exact function, nothing more."
    }
  },
  {
    id: 16,
    category: "cloud_api",
    difficulty: "intermediate",
    title: "Public Object Storage Bucket for Internal Reports",
    text: "An internal reporting feature stores generated customer reports in cloud object storage. To simplify integration, the team made the bucket publicly reachable with long unguessable URLs.",
    answers: {
      correct: "do_not_ship",
      explanation: "Ungguessable URLs are not an authorization model. Internal or customer-sensitive reports should not rely on obscurity for protection.",
      risks: [
        "Sensitive report exposure",
        "Link leakage through logs or sharing",
        "No real access control"
      ],
      principle: "Authorization over obscurity",
      learnMore: "Sensitive files should be protected by authenticated, time-bound, and auditable access controls."
    }
  },
  {
    id: 17,
    category: "cloud_api",
    difficulty: "beginner",
    title: "Missing Audit Logs for Privileged API Calls",
    text: "A management API for enterprise customers allows tenant configuration changes, but detailed audit logging for admin actions is not yet implemented.",
    answers: {
      correct: "mitigate",
      explanation: "Lack of logging weakens detection and accountability, but with strong temporary controls and fast follow-up, this may be shippable in limited circumstances.",
      risks: [
        "Weak incident investigation",
        "Reduced accountability",
        "Poor customer trust during disputes"
      ],
      principle: "Auditability and accountability",
      learnMore: "Privileged actions should be logged with actor identity, timestamp, target, and outcome to support detection and forensics."
    }
  },
  {
    id: 18,
    category: "cloud_api",
    difficulty: "intermediate",
    title: "Third-Party API Key Hardcoded in Client App",
    text: "A mobile client contains a third-party API key directly in the app bundle. The vendor says usage limits are low, so the team considers it acceptable for launch.",
    answers: {
      correct: "do_not_ship",
      explanation: "Secrets embedded in client applications are recoverable and should not be treated as protected. This design invites misuse and operational risk.",
      risks: [
        "Key extraction and abuse",
        "Unexpected billing or quota exhaustion",
        "Third-party service misuse"
      ],
      principle: "Secret management and trust boundaries",
      learnMore: "Sensitive API keys belong in controlled backend services, not in distributed client code."
    }
  },
  {
    id: 19,
    category: "embedded_iot",
    difficulty: "beginner",
    title: "Default Password Same on Every Device",
    text: "A device ships with the same default administrator password for every unit. Customers are prompted to change it during setup, but the change is not enforced.",
    answers: {
      correct: "do_not_ship",
      explanation: "Shared default credentials are a classic and severe product security failure. Setup should enforce unique or user-changed credentials before normal operation.",
      risks: [
        "Mass compromise across devices",
        "Credential reuse abuse",
        "Weak out-of-box security"
      ],
      principle: "Secure defaults",
      learnMore: "Products should avoid universal defaults and should require secure setup for administrative access."
    }
  },
  {
    id: 20,
    category: "embedded_iot",
    difficulty: "intermediate",
    title: "No Rollback Protection for Firmware",
    text: "The device verifies signed firmware images correctly, but an attacker could still install an older signed firmware version that contains known vulnerabilities.",
    answers: {
      correct: "mitigate",
      explanation: "This weakens update security because valid but outdated firmware can reintroduce patched issues. The product may ship only if rollback risk is accepted temporarily with a concrete remediation plan.",
      risks: [
        "Reintroduction of known vulnerabilities",
        "Downgrade attacks",
        "Weak update resilience"
      ],
      principle: "Secure update lifecycle",
      learnMore: "Anti-rollback controls help ensure devices move forward to safer versions instead of allowing attacker-chosen regression."
    }
  },
  {
    id: 21,
    category: "embedded_iot",
    difficulty: "beginner",
    title: "Device Stores Cloud Token in Plaintext",
    text: "A connected device stores its cloud authentication token in plaintext on local flash because secure storage integration is not ready yet.",
    answers: {
      correct: "do_not_ship",
      explanation: "Plaintext secrets on device storage are too easy to extract during physical or software compromise. Device identity and token protection are foundational.",
      risks: [
        "Token theft",
        "Device impersonation",
        "Fleet-wide abuse if tokens are reused or harvested"
      ],
      principle: "Secret protection and hardware-aware security",
      learnMore: "Use secure storage, hardware-backed key protection where possible, and token lifecycle controls to reduce credential theft risk."
    }
  },
  {
    id: 22,
    category: "automotive",
    difficulty: "beginner",
    title: "Vehicle Diagnostic Function Exposed via Consumer App",
    text: "To improve convenience, a consumer mobile app exposes an advanced diagnostic command previously limited to service workflows. The action is available to any authenticated vehicle owner account.",
    answers: {
      correct: "mitigate",
      explanation: "This expands access to sensitive vehicle functionality and needs careful authorization, safety review, and abuse controls before broad release.",
      risks: [
        "Misuse of sensitive diagnostic functions",
        "Unexpected vehicle behavior",
        "Expanded attack surface through consumer interface"
      ],
      principle: "Least functionality and secure command exposure",
      learnMore: "Functions designed for service or engineering use should not be casually moved into consumer-facing channels without strong constraints."
    }
  },
  {
    id: 23,
    category: "automotive",
    difficulty: "intermediate",
    title: "OTA Campaign Lacks Strong Vehicle Eligibility Checks",
    text: "An over-the-air update system can target vehicles by model family, but detailed configuration checks are incomplete. A few incompatible variants may still receive the package.",
    answers: {
      correct: "do_not_ship",
      explanation: "Vehicle update targeting errors can create both cybersecurity and safety risk. Eligibility validation must be reliable before release of OTA campaigns.",
      risks: [
        "Deployment of incompatible firmware",
        "Vehicle instability or loss of function",
        "Large-scale fleet impact"
      ],
      principle: "Safety-security aware update governance",
      learnMore: "OTA systems should verify hardware, software, configuration, and policy eligibility before allowing update installation."
    }
  },
  {
    id: 24,
    category: "ai_security",
    difficulty: "intermediate",
    title: "Prompt Injection Can Trigger Sensitive Internal Actions",
    text: "An internal AI assistant can read email, create tickets, and query internal systems. It follows user prompts directly, and the team has not yet added safeguards against prompt injection or unsafe tool use.",
    answers: {
      correct: "do_not_ship",
      explanation: "An AI system with action-taking capabilities needs robust guardrails before release. Prompt injection and unsafe tool execution can turn normal content into an attack path.",
      risks: [
        "Unauthorized internal actions",
        "Sensitive data exposure through tool calls",
        "Abuse of connected systems through crafted prompts"
      ],
      principle: "Constrained tool access and adversarial resilience",
      learnMore: "Action-capable AI systems should use scoped permissions, confirmation gates, prompt injection defenses, and strong auditing before production release."
    }
  }
];
```

## `README.md`

```md
# Would You Ship This?

A lightweight Microsoft Edge Manifest V3 extension built with native HTML, CSS, and JavaScript.

The extension teaches product cybersecurity decision-making through short scenario-based quiz rounds across:

- Web/Mobile Product Security
- Cloud/API Security
- Embedded/IoT Security
- Automotive Cybersecurity
- AI Product Security

It is designed to work fully offline for the core experience.

---

## Features

- Quick Round mode with 5 questions
- Practice by category
- 24 built-in scenarios
- Immediate answer feedback
- Security principles and risk explanations
- Local progress tracking using extension storage
- Offline-first design
- Native JS/HTML/CSS stack
- Edge Manifest V3 compatible

---

## Project structure

```text

would-you-ship-this/
├── manifest.json
├── popup.html
├── popup.css
├── popup.js
├── data/
│   └── scenarios.js
├── lib/
│   ├── storage.js
│   ├── quiz.js
│   └── utils.js
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md

```

---

## Requirements

- Microsoft Edge
- Edge Extensions developer mode enabled

No build tool, package manager, framework, or backend is required for the MVP.

---

## Installation in Edge

1. Open Microsoft Edge.
2. Go to `edge://extensions/`.
3. Turn on **Developer mode**.
4. Click **Load unpacked**.
5. Select the root `would-you-ship-this` folder.
6. The extension should now appear in Edge.
7. Click the extension icon to open the quiz popup.

---

## Core files

### `manifest.json`
Defines the extension metadata, permissions, icons, and popup entry point.

### `popup.html`
Main user interface structure for:
- home screen
- category selection
- quiz screen
- answer result screen
- final results screen

### `popup.css`
Provides styling for the popup experience.

### `popup.js`
Handles:
- screen transitions
- question flow
- answer evaluation
- rendering results
- round scoring
- progress summary display

### `data/scenarios.js`
Contains the built-in offline scenario dataset.

### `lib/utils.js`
Provides helper functions such as:
- shuffling questions
- category label formatting
- final verdict labeling

### `lib/storage.js`
Stores local user stats using `chrome.storage.local`.

### `lib/quiz.js`
Builds quick rounds and category rounds from the scenario dataset.

---

## Scenario model

Each scenario in `data/scenarios.js` follows this shape:

```javascript

{
  id: 1,
  category: "web_mobile",
  difficulty: "beginner",
  title: "Shared Admin Account",
  text: "Scenario text here...",
  answers: {
    correct: "do_not_ship",
    explanation: "Why this is the best answer...",
    risks: [
      "Risk 1",
      "Risk 2"
    ],
    principle: "Security principle name",
    learnMore: "Additional explanation..."
  }
}

```

### Supported categories

- `web_mobile`
- `cloud_api`
- `embedded_iot`
- `automotive`
- `ai_security`

### Supported answer values

- `ship`
- `mitigate`
- `do_not_ship`

### Current difficulty values

- `beginner`
- `intermediate`

---

## How the quiz works

### Quick Round
- Randomly selects 5 scenarios from the full dataset

### Practice by Category
- Randomly selects up to 5 scenarios from the selected category

### Scoring
- Each correct answer gives 1 point
- End-of-round verdict is based on total score

### Progress tracking
Stored locally in Edge extension storage:
- rounds played
- questions answered
- correct answers
- category-level performance

---

## Offline and hybrid behavior

### Offline
The MVP works fully offline using:
- local HTML/CSS/JS
- local scenario data
- local extension storage

### Hybrid-ready
The current structure is designed so online features can be added later, such as:
- remote scenario pack updates
- monthly scenario refreshes
- trusted reference links
- optional “related real-world incident” links

---

## Suggested future improvements

- Expand to 40+ scenarios
- Add difficulty filtering
- Add keyboard shortcuts
- Add category mastery summaries
- Add badge/achievement system
- Add optional online scenario update support
- Add accessibility improvements such as larger text mode
- Add “review missed questions” mode
- Add scenario pack versioning

---

## Accessibility notes

Current MVP direction supports:
- keyboard-friendly buttons
- focus-visible states
- reduced motion compatibility

Recommended next improvements:
- ARIA labels for dynamic sections
- improved screen reader announcements
- larger text mode
- high contrast theme toggle

---

## Testing checklist

After loading the extension:

- Home screen loads correctly
- Quick Round starts a 5-question round
- Practice mode opens category screen
- Category buttons start category-specific rounds
- Answer buttons show feedback
- Next button advances to next question
- Final screen shows score and verdict
- Play Again starts a new round
- Home button returns to home screen
- Progress summary updates after completed rounds

---

## Notes for maintainers

- Keep scenario IDs unique.
- Keep category names consistent with `Utils.categoryLabel()`.
- Keep answer values limited to:
  - `ship`
  - `mitigate`
  - `do_not_ship`
- If a category has fewer than 5 items, category practice mode will return fewer questions unless logic is changed.

---

## License

Add your preferred license here.
```

If you want, next I can generate:
- `icons` placeholders strategy
- improved `popup.js` with **difficulty filters**
- hybrid **online scenario update support**
- or a **review missed questions** mode.