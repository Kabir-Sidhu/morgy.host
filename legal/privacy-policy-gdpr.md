# Privacy Policy

**Effective Date / Last Updated:** December 23, 2026

**Morgy Host** ("**Morgy Host**," "**we**," "**us**," or "**our**") is an unincorporated Discord bot and developer container hosting service accessible at `https://morgy.host` and `https://dash.morgy.host` (collectively, the "**Service**").

This Privacy Policy explains how we collect, use, share, store, and protect personal information across our worldwide user base—including residents of the **United States** (state privacy laws including CCPA/CPRA), the **European Economic Area (EEA) and United Kingdom** (GDPR / UK GDPR), and **India** (Digital Personal Data Protection Act, 2023 — DPDP Act).

- **Notice to European Users (EEA & UK):** See the **Notice to European Users** section below for lawful bases, cross-border transfers, and GDPR rights.
- **Notice to U.S. State Residents:** See the **U.S. State Privacy Rights Notice** below.
- **Notice to Indian Residents:** See the **Notice to India Users (DPDP Act)** below.
- **Cookies & Consent:** See our [Cookie & Tracking Notice](/legal/cookies).
- **Hosted Bot Data (Processor Role):** When you host a Discord bot that stores personal data of other individuals, our [Data Processing Addendum (DPA)](/legal/dpa) applies.

---

## 1. Personal Information We Collect

### A. Information You Provide to Us
- **Account & Contact Data:** Email address, username, hashed password, and any optional profile fields you submit when registering on `dash.morgy.host` (powered by PteroCA and Pterodactyl).
- **Communications Data:** Messages, bug reports, billing inquiries, abuse/DMCA notices, or support emails sent to `support@morgy.host`.
- **Transactional & Billing Metadata:** Plan selection, order numbers, subscription status, billing country/postal details, and payment confirmation tokens. **Full payment card numbers and bank details are collected and processed directly by Stripe**—we do not receive or store full card numbers.
- **Hosted Content & Container Data:** Files, source code, `.env` secrets, SQLite/databases, and runtime stdout logs you upload to or generate inside your hosting container (located on our EU node in Lauterbourg, France). *Note: Please do not store Restricted Data (IDs, card numbers, health data, biometrics) in hosted containers.*

### B. Information From Third-Party Sources *(If/When Enabled)*
- **OAuth Login Providers (Active / Optional):** When you sign in or register using **Discord OAuth** or **Google OAuth**, we receive identifiers you authorize (such as your Discord/Google user ID, verified email address, display name, and—for Discord—account creation date derived from your user ID to enforce minimum account age against alt accounts). When you approve Discord's `guilds.join` scope, our bot may automatically add your Discord account to the Morgy Host Discord server.
- **Infrastructure & Payment Partners:** Abuse notices, fraud signals, payment success/failure/chargeback statuses from **Stripe**, and threat/traffic telemetry from **Cloudflare** or **Contabo**.

### C. Automatically Collected Data
- **Device & Network Data:** IP address (including login and registration IP history), browser type/version, operating system, screen/device type, language settings, referring URL, approximate geographic region (derived from IP address), VPN/proxy classification signals (via `proxycheck.io`), and a salted one-way **device/browser fingerprint hash** (derived from standard browser/canvas/WebGL/screen properties) collected to prevent alt accounts, temp-mail abuse, and reward fraud—alongside Cloudflare, PteroCA/Pterodactyl logs, and **Google Analytics**.
- **Online Activity Data:** Pages visited, session duration, clicks, navigation paths, and dashboard activity logs (e.g., server start/stop/file edits).
- **Advertising & Tracking Data *(Planned / As Enabled)*:** Cookies, device identifiers, ad-impression metrics, and consent signals used by **Google AdSense** or other advertising partners (subject to opt-in consent via a certified CMP where required, e.g., EEA/UK/Switzerland).
- **Mellowtel Technical Signals *(Only If Opted In)*:** If you voluntarily opt into **Mellowtel** (e.g., via a future extension/integration), Mellowtel processes a random device identifier and an **anonymized/hashed IP address** solely for security, country-level routing, rate limiting, and abuse prevention. Mellowtel does not collect your browsing history, cookies, or personal identity. We may receive aggregate/account-level participation metrics to calculate discretionary rewards. See our [MellowTel & Monetization Disclosure](/legal/mellowtel).

**What We Do NOT Intentionally Collect:** Government-issued IDs (we do not perform ID checks), biometric data, precise GPS location, or sensitive health data.

---

## 2. Tracking & Other Technologies

Our automatic data collection uses cookies, HTML5 `localStorage`, and third-party scripts (Cloudflare, Google Analytics, and planned advertising tags). See our [Cookie & Tracking Notice](/legal/cookies) for full details, opt-out links, and consent controls.

**No AI/ML Model Training:** We do **not** use your personal information, support emails, or hosted bot code/data to train, fine-tune, or improve artificial intelligence or machine learning models (ours or third parties').

---

## 3. How We Use Your Personal Information

We use personal information to:

1. **Service Delivery & Operations:** Create and manage your `dash.morgy.host` account, provision/run containers in France, enforce single-account (no-alt) limits, process payments via Stripe, send transactional/service emails (password resets, billing notices, security alerts), and respond to support requests.
2. **Security, Abuse Prevention & Compliance:** Protect infrastructure via Cloudflare DDoS mitigation, detect alt accounts and reward fraud, investigate AUP/DMCA/DSA reports, enforce our [Terms of Service](/legal/terms), respond to lawful requests from authorities, and comply with tax/accounting laws.
3. **Analytics & Service Improvement:** Understand traffic and site usability using **Google Analytics** ([Learn more / opt out](https://tools.google.com/dlpage/gaoptout)).
4. **Advertising & Monetization:** Display contextual or interest-based advertisements (such as **Google AdSense** — see [How Google uses information from partner sites](https://policies.google.com/technologies/partner-sites)), manage sponsorships/affiliate links, and operate optional/reward-linked **Mellowtel** monetization.
5. **De-identified / Aggregate Statistics:** Generate aggregated, non-identifiable usage statistics (e.g., total active containers or regional load). We will not attempt to re-identify de-identified data.

---

## 4. Data Retention

We follow the default retention behavior of our hosting stack and keep personal information only as long as reasonably necessary:

- **Panel Activity Logs (Pterodactyl default):** Automatically pruned after **90 days** (`APP_ACTIVITY_PRUNE_DAYS=90`), provided queue/cron pruning runs as configured.
- **Server Backups (Pterodactyl default):** Backups do **not** have a fixed global day-based expiry; retention is bounded by each server's allowed **backup slot limit** (creating a new backup beyond the slot limit automatically deletes the oldest backup). Users should maintain independent off-site backups.
- **Account & Container Data:** Retained while your account or server remains active. Upon termination, expiration, or account deletion request, containers and associated files are deleted on a commercially reasonable schedule (subject to legal holds, active abuse investigations, or encrypted infrastructure backups cycling out).
- **Billing, Abuse & Tax Records:** Stripe and internal invoice/audit records related to payments, disputes, chargebacks, or enforcement actions (including alt-account/ban records) are retained as needed for legal, tax, accounting, and fraud-prevention obligations.

---

## 5. How We Share Your Personal Information

We do **not** sell your personal information for money. We share data only with the following categories of recipients:

| Recipient / Category | Location | Purpose |
| :--- | :--- | :--- |
| **Contabo GmbH** | Lauterbourg, France (EU) / Germany | Upstream VPS / bare-metal hosting and local container storage |
| **Cloudflare, Inc.** | United States / Global Edge | DNS, reverse proxy, TLS, WAF, and DDoS protection |
| **Stripe, Inc.** | United States / Global | Payment processing, billing, tax records, and fraud prevention ([Stripe Privacy Policy](https://stripe.com/privacy)) |
| **Google LLC (Google Analytics)** | United States / Global | Website usage analytics ([Google Privacy Policy](https://policies.google.com/privacy)) |
| **Google LLC (Google AdSense) & Ad Partners** *(planned)* | United States / Global | Displaying ads and (with consent where required) personalized ads ([Partner Sites Disclosure](https://policies.google.com/technologies/partner-sites)) |
| **Mellowtel** *(only if opted in)* | United States / Global | Optional/reward-linked bandwidth-sharing monetization ([Mellowtel Privacy Policy](https://www.mellowtel.com/privacy-policy)) |
| **Discord Inc. / Google LLC OAuth** *(future, if enabled)* | United States / Global | Optional third-party single sign-on |
| **Authorities & Legal Advisors** | Global (U.S., EU/France, India) | Compliance with valid subpoenas, court orders, DSA/CSAM reporting, tax/legal obligations, and protecting rights/safety |
| **Business Transferees** | As applicable | If Morgy Host incorporates into a legal entity, merges, restructures, or transfers assets |

---

## 6. Your General Choices

- **Access, Update, or Delete Account:** Update basic info in `dash.morgy.host` or email `support@morgy.host` to request account closure/deletion.
- **Marketing Emails:** Unsubscribe via the link in any non-transactional marketing email (transactional account/billing/security emails will still be sent).
- **Cookies & Ads:** Use our cookie consent banner/CMP (where shown), browser controls, [Google Analytics Opt-out](https://tools.google.com/dlpage/gaoptout), [Google My Ad Center](https://myadcenter.google.com/), and NAI/DAA/EDAA opt-outs detailed in our [Cookie & Tracking Notice](/legal/cookies).
- **Mellowtel Opt-Out:** Toggle off in the extension/integration UI or visit [https://www.mellow.tel/user-control](https://www.mellow.tel/user-control).
- **Do Not Track (DNT):** We do not currently respond to legacy browser DNT signals, though we honor valid **Global Privacy Control (GPC)** signals where required by applicable U.S. state law.
- **Linked OAuth Accounts (if enabled later):** Revoke Morgy Host access from your Discord or Google account settings.

---

## 7. Security

We rely on reasonable technical and organizational measures—including HTTPS/TLS encryption, Cloudflare edge/DDoS protection, hashed passwords, role-based access controls, and isolated Linux containers hosted in Contabo's Lauterbourg, France facility. However, no internet service or hosting environment is 100% secure, and we cannot guarantee absolute security.

---

## 8. International Data Transfers

- **Server Hosting Location:** Our current primary server node is physically located in **Lauterbourg, France (European Union)** via Contabo GmbH.
- **Administrative & Vendor Access:** Morgy Host is operated by unincorporated founders located in **India** and the **United States**, and several subprocessors (Cloudflare, Stripe, Google) are headquartered in the **United States**. As a result, personal information may be accessed from or transferred to the U.S., India, or other countries outside your jurisdiction, where privacy laws may differ from those in your home country. See the **Notice to European Users** section below for GDPR transfer safeguards.

---

## 9. Children's Privacy (18+ Only)

The Service is strictly intended for individuals **18 years of age or older**. We do not perform government ID checks and do not knowingly collect personal information from anyone under 18 (including children under 13 under COPPA or under 16 under GDPR). If you believe someone under 18 has registered or provided personal data, email **support@morgy.host** and we will promptly terminate the account and delete the associated data.

---

## 10. U.S. State Privacy Rights Notice

This section applies to residents of U.S. states with applicable consumer privacy laws (including **California (CCPA/CPRA), Colorado, Connecticut, Virginia, Texas, Oregon, Montana, Utah, Nevada**, and similar state laws), to the extent those laws apply to Morgy Host.

### Your Rights
Depending on your state, you may request to:
- **Know / Access** the categories and specific pieces of personal information collected about you;
- **Correct** inaccurate personal information;
- **Delete** personal information (subject to statutory exceptions such as tax/security/fraud records);
- **Opt out of "sales," "sharing," or targeted advertising** (while we do not sell data for money, third-party interest-based ad networks like Google AdSense may qualify as "selling" or "sharing" under some state laws);
- **Non-discrimination** for exercising your rights; and
- **Appeal** a denied request by replying to our decision email or writing to `support@morgy.host` with subject `"Privacy Appeal"`.

We do **not** engage in automated decision-making/profiling producing legal or similarly significant effects, and we do **not** intentionally collect or process Sensitive Personal Information to infer characteristics about you. We do **not** have actual knowledge that we sell or share personal information of consumers under 16.

### Exercising Your Rights & Verification
Email **support@morgy.host** with the subject `"Privacy Request"`. We may ask for verification matching your account email (and, for authorized agents, proof of signed permission or power of attorney). For targeted advertising opt-outs, we also honor valid **Global Privacy Control (GPC)** browser signals where required by law.

### Summary of Personal Information Practices (Current & Past 12 Months)

| Category | CCPA Statutory Category | Purposes | Disclosed for Business Purposes | "Sold" / "Shared" (Ad-Tech Definition) |
| :--- | :--- | :--- | :--- | :--- |
| Contact & Account Data (email, username) | Identifiers | Account setup, service delivery, support, abuse/no-alt enforcement | Contabo, Cloudflare, Stripe | None |
| Billing Metadata (order ID, amount, country) | Commercial Information | Payments, taxes, chargeback defense | Stripe | None |
| IP Address, Browser, Device IDs | Identifiers; Internet/Network Activity | Security/DDoS, analytics, ad delivery (if enabled) | Cloudflare, Google Analytics, Mellowtel (if opted in) | Planned Google AdSense / ad partners (with opt-out/consent) |
| Pages Viewed, Session Logs | Internet/Network Activity | Analytics, troubleshooting, security | Google Analytics, Contabo | Planned Google AdSense / ad partners (with opt-out/consent) |
| Hosted Bot Files / Support Messages | Audio/Electronic/Other Submitted Content | Hosting service delivery & support | Contabo | None |

### State-Specific Notes
- **California "Shine the Light" (Cal. Civ. Code § 1798.83):** California residents may email `support@morgy.host` with `"Shine the Light Request"`, name, mailing address, and residency confirmation for info about third-party direct-marketing disclosures.
- **Nevada (NRS Chapter 603A):** Nevada residents may email `support@morgy.host` to opt out of any potential future sale of covered information for monetary consideration (we do not currently engage in such sales).
- **Texas (TDPSA):** If interest-based advertising is enabled, third-party ad networks may receive pseudonymous online identifiers subject to your opt-out controls.

---

## 11. Notice to European Users (EEA, UK & Switzerland)

This section applies to individuals located in the **EEA, United Kingdom, or Switzerland**.

- **Data Controller:** Morgy Host (contact: **support@morgy.host**). For personal data processed *inside your hosted Discord bots*, **you** are the Controller and Morgy Host acts as a **Processor** under our [DPA](/legal/dpa).
- **DPO / Art. 27 Representative:** We have not appointed a formal Data Protection Officer or EU/UK Art. 27 Representative at this stage; please send all European privacy inquiries directly to **support@morgy.host**.

### Lawful Bases for Processing (GDPR Art. 6)

| Purpose | Data Categories | Lawful Basis |
| :--- | :--- | :--- |
| Service delivery & account/server hosting | Contact, account, billing metadata, hosted bot data, device/IP | **Contractual Necessity** |
| Security, DDoS protection, no-alt & fraud detection | IP/network data, account identifiers, activity logs | **Legitimate Interests** (protecting service/users) & **Compliance with Law** |
| Website analytics (Google Analytics) | Device data, online activity, approximate location | **Consent** (for optional cookies in EEA/UK/CH) / **Legitimate Interests** (aggregate stats where permitted) |
| Advertising & interest-based ads (planned) | Online identifiers, cookies, ad interaction data | **Consent** (via Google-certified CMP / IAB TCF before dropping ad cookies) |
| Mellowtel bandwidth sharing (if opted in) | Random device ID, anonymized/hashed IP | **Consent** (explicit standalone opt-in) |
| Legal compliance, tax, DSA/CSAM/abuse handling | Account, billing, logs, abuse reports | **Compliance with Law** & **Legitimate Interests** |
| De-identified / aggregate reporting | Aggregate non-personal stats | **Legitimate Interests** |

### Your GDPR / UK GDPR Rights
You may request to: **Access**, **Rectify** (correct), **Erase** (delete), **Port** (machine-readable copy), **Restrict** processing, **Object** (to legitimate-interest processing or direct marketing), and **Withdraw Consent** at any time (without affecting prior lawful processing).

Submit requests to **support@morgy.host**. You also have the right to lodge a complaint with your local supervisory authority:
- **France (where our EU node is located):** CNIL — [https://www.cnil.fr](https://www.cnil.fr)
- **EEA Data Protection Authorities:** [EDPB Member Directory](https://www.edpb.europa.eu/about-edpb/about-edpb/members_en)
- **United Kingdom:** Information Commissioner's Office (ICO), Wycliffe House, Water Lane, Wilmslow, Cheshire SK9 5AF — [https://ico.org.uk](https://ico.org.uk) — Tel. +44 303 123 1113

### Transfers Outside Europe
While our primary hosting node is in **France (EU)**, Morgy Host's operators access administrative data from **India** and/or the **United States**, and subprocessors such as **Cloudflare, Stripe, and Google** operate in the **United States**. Neither India nor the U.S. generally holds an unrestricted EU adequacy decision (though certain U.S. vendors participate in the **EU-U.S. Data Privacy Framework**). Where transfers occur outside Europe without an applicable adequacy decision, we rely on appropriate safeguards such as the **European Commission Standard Contractual Clauses (SCCs)**, the **UK International Data Transfer Addendum**, or (where narrowly applicable) explicit consent or contractual necessity. Contact `support@morgy.host` for details.

---

## 12. Notice to India Users (DPDP Act, 2023)

If you are located in India, Morgy Host processes your digital personal data in line with applicable provisions of India's **Digital Personal Data Protection Act, 2023 (DPDP Act)** as implemented:
- You have the right to request a **summary of personal data processed** and identities of entities with whom it is shared, **correction/updating/erasure** of your personal data, **withdrawal of consent** (with comparable ease to giving consent), and **grievance redressal**.
- **Grievance Officer / Contact:** Email **support@morgy.host** with subject `"DPDP Grievance"` (we will acknowledge and respond promptly in accordance with applicable statutory timelines).

---

## 13. Changes & Contact

We may update this Privacy Policy at any time by posting the revised version with an updated effective date. Continued use after changes take effect constitutes acknowledgment of the updated Privacy Policy.

**Contact Us:**
- **Email:** **support@morgy.host**
- **Mailing Address:** Available upon verified legal request via `support@morgy.host` *(formal physical address to be published prior to commercial launch)*.

---

*Adapted from the [General Legal Privacy Policy (GDPR Enhanced) template](https://github.com/General-Legal/legal-templates) (CC0 1.0 Universal), customized for Morgy Host (incl. India DPDP Act, MellowTel, Contabo France node, Cloudflare, Stripe, Google Analytics/AdSense, and Pterodactyl/PteroCA retention). Provided for informational/operational use and does not constitute legal advice.*
