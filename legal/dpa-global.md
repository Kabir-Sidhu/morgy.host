# Data Processing Addendum (Global)

**Effective Date:** December 23, 2026

This Data Processing Addendum (including its annexes, this "**DPA**") forms part of the **Morgy Host Terms of Service** (`https://morgy.host/legal/terms`) (the "**Agreement**") between the customer using Morgy Host's hosting services ("**Customer**") and **Morgy Host** ("**Provider**"), each a "**Party**" and collectively the "**Parties**." This DPA applies solely to the extent Provider Processes Personal Data on Customer's behalf (for example, Discord user IDs, messages, or application databases stored inside Customer's hosted bot containers) subject to Applicable Data Protection Laws.

---

## 1. Definitions

- **Affiliate** means any entity that directly or indirectly controls, is controlled by, or is under common control with the subject entity.
- **Applicable Data Protection Laws** means the privacy, data protection, and data security laws applicable to Provider's Processing of Personal Data under the Agreement, including, to the extent applicable, the State Privacy Laws, GDPR, and Swiss FADP.
- **Controller** means the entity that, alone or jointly with others, determines the purposes and means of Processing Personal Data (including any "business" or "controller" under CCPA or other State Privacy Laws).
- **Customer Data** means information provided or made available by or on behalf of Customer to Provider for Processing on Customer's behalf to perform the Services (including hosted bot files, logs, and databases).
- **Data Subject** means the identified or identifiable natural person to whom Personal Data relates.
- **EEA** means the European Economic Area.
- **FADP** means the Swiss Federal Act on Data Protection of 25 September 2020 (in force from 1 September 2023).
- **FDPIC** means the Swiss Federal Data Protection and Information Commissioner.
- **GDPR** means: (i) EU GDPR (Regulation (EU) 2016/679); and/or (ii) UK GDPR (as retained under the European Union (Withdrawal) Act 2018 and UK Data Protection Act 2018).
- **Information Security Incident** means a breach of Provider's security resulting in the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to Personal Data in Provider's possession, custody, or control. It excludes unsuccessful attempts such as pings, port scans, failed logins, or DDoS attacks that do not compromise Personal Data.
- **Personal Data** means Customer Data that constitutes "personal data," "personal information," or "personally identifiable information" under Applicable Data Protection Laws (excluding business contact data of Customer or data Provider collects independently, such as account/billing/analytics data governed by Morgy Host's Privacy Policy).
- **Process / Processing** means any operation performed on Personal Data by Provider for Customer under the Agreement (e.g., storage, retrieval, transmission, deletion).
- **Processor** means the entity that Processes Personal Data on behalf of the Controller (including "service provider" or "contractor" under CCPA).
- **Restricted Transfer** means an EU, UK, or Swiss transfer of Personal Data outside the EEA, UK, or Switzerland to a territory lacking an adequacy decision where transfer safeguards are required under Chapter V of the GDPR / FADP.
- **SCCs** means the Standard Contractual Clauses approved by European Commission Implementing Decision (EU) 2021/914.
- **Security Measures** means the measures described in Annex 4.
- **Services** means the Discord bot and container hosting services described in the Agreement.
- **State Privacy Laws** means applicable comprehensive U.S. state data privacy laws and regulations currently in effect.
- **Subprocessors** means third parties engaged by Provider to Process Personal Data in relation to the Services (listed in Annex 5).
- **Supervisory Authority** means the relevant regulatory body enforcing Applicable Data Protection Laws (including EU Member State DPAs such as France's CNIL, the UK ICO, and the Swiss FDPIC).
- **UK Transfer Addendum** means ICO Addendum B.1.0 to the EU SCCs.

---

## 2. Duration and Scope of DPA

This DPA remains in effect for as long as Provider Processes Personal Data on Customer's behalf.
- Processing subject to GDPR / UK GDPR / FADP is governed by **Annex 2 (European Annex)**.
- Processing subject to U.S. State Privacy Laws is governed by **Annex 3 (State Privacy Laws Annex)**.

## 3. Customer Instructions

Provider will Process Personal Data only in accordance with Customer's documented instructions—including this DPA, the Agreement, and Customer's actions inside the `dash.morgy.host` control panel. Processing details are set out in **Annex 1**. Requests outside the standard Services require a mutually signed written amendment.

## 4. Security

- **Security Measures:** Provider maintains reasonable technical and organizational measures as set out in **Annex 4**, proportionate to the nature of the hosting Services, and may update them without materially reducing overall protection.
- **Confidentiality:** Authorized personnel with access to Personal Data are bound by confidentiality obligations.
- **Information Security Incidents:** Provider will notify Customer without undue delay upon becoming aware of a confirmed Information Security Incident affecting Personal Data, sharing available details and mitigation steps. Notification is not an acknowledgment of fault or liability. Customer remains solely responsible for any statutory notifications to Supervisory Authorities or Data Subjects.
- **Customer Responsibilities & Assessment:** Customer is solely responsible for securing its bot code, Discord tokens, SFTP/panel credentials, configuring appropriate encryption/security inside its container, and **maintaining independent backups of Personal Data**. Customer confirms it has reviewed the Services and Security Measures and deems them appropriate for its intended use.

## 5. Data Subject Rights

Taking into account the nature of container hosting, Provider will provide reasonable, technically feasible assistance to help Customer respond to Data Subject Requests (any work beyond standard self-service controls may be billed at reasonable rates quoted in advance). If Provider receives a Data Subject Request relating to Customer's bot data, Provider will promptly forward it to Customer (unless prohibited by law) and advise the requester to contact Customer directly.

## 6. Customer Responsibilities & Restricted Data Ban

Customer warrants that:
1. It has provided all required privacy notices and obtained all required consents and lawful bases (e.g., GDPR Arts. 6, 9, 12–14) for all Personal Data uploaded to or processed by its hosted bots; and
2. **Customer Data does NOT contain Restricted Data:** government ID numbers/SSNs, HIPAA/health/medical data, biometric data, financial account credentials, PCI payment card data, tax returns, passwords to third-party accounts (other than credentials needed solely to run Customer's bot), personal data of children under 16 collected unlawfully, or special categories of data under GDPR Art. 9.

## 7. Subprocessors

Customer generally authorizes Provider to engage the **Subprocessors listed in Annex 5** (currently **Contabo GmbH** in Lauterbourg, France, and **Cloudflare, Inc.** for edge security/DNS; **Stripe, Inc.** handles Customer billing metadata as an independent/payment processor). Provider will bind Subprocessors to written data-protection obligations substantially comparable to this DPA and remains responsible for Subprocessors' compliance. Provider will provide notice (by updating Annex 5 and/or emailing Customer's registered email) before adding or replacing a Subprocessor processing Customer Data. Customer may object in writing to `support@morgy.host` within **15 days** on reasonable data-protection grounds; if unresolved, Customer's sole remedy is to terminate the affected Service (without penalty beyond amounts already owed).

## 8. Audits

Up to once per year (or where required by a Supervisory Authority), upon at least 2 weeks' prior written request describing scope and subject to a customary NDA, Customer may request reasonable documentation demonstrating compliance with this DPA. Where independent third-party reports (e.g., from upstream infrastructure provider Contabo or Cloudflare) address the controls, Customer agrees to accept such documentation in lieu of direct inspection. Any audit is at Customer's sole expense and must not disrupt operations or jeopardize other customers' security/confidentiality.

## 9. Return and Deletion

Upon termination or deletion of a container/account ("**Cessation Date**"), Customer should export any needed data prior to deletion via SFTP or the control panel. Within **30 days** following Cessation Date (or earlier upon self-service deletion or termination for AUP violation), Provider will cease Processing Personal Data (except necessary deletion/archiving) and delete or anonymize residual copies to the extent technically feasible, unless retention is required by applicable law.

## 10. Artificial Intelligence & Automated Processing

Provider will **not** use Customer Personal Data to train, fine-tune, develop, or improve any AI or machine learning model (whether Provider's or a third party's), and prohibits Subprocessors from doing so without written authorization.

## 11. Miscellaneous

- **Conflicts:** In the event of conflict regarding Processing of Personal Data, order of precedence is: (1) applicable SCCs, (2) this DPA, (3) the Agreement.
- **Liability Cap:** Subject to non-waivable third-party beneficiary provisions of applicable SCCs, aggregate liability under this DPA is subject to the liability exclusions and cap set forth in Section 9 of the Agreement (`Terms of Service`).
- **Notices & Amendments:** Provider may update this DPA on written notice solely to maintain compliance with Applicable Data Protection Laws without materially reducing protections. Notices to Provider: **support@morgy.host**.
- **Acceptance:** By accepting the Morgy Host Terms of Service and using the Services to Process Personal Data, both Parties agree to be bound by this DPA (countersigned PDF copies for enterprise compliance available on written request to `support@morgy.host`).

---

## Annex 1 — Data Processing Details

- **Provider / Data Importer:** Morgy Host *(unincorporated hosting project)*
- **Address:** Available upon verified legal request via `support@morgy.host` *(physical address to be added prior to commercial launch)*
- **Data Protection Contact:** Morgy Host Privacy Contact — **support@morgy.host**
- **Provider Activities:** Operating Discord bot and lightweight developer container hosting (primarily on EU infrastructure in Lauterbourg, France).
- **Role:** Processor (or Subprocessor, as applicable)
- **Customer / Data Exporter:** The individual or entity bound by the Terms of Service
- **Categories of Data Subjects:** End-users of Customer's Discord bots/apps and Customer's authorized collaborators.
- **Categories of Personal Data:** As chosen by Customer (typically Discord user IDs, usernames, message content/logs, timestamps, configuration/application data, and IP addresses handled by Customer's bot).
- **Sensitive Categories of Data:** **None permitted** (Restricted Data prohibited under Section 6).
- **Frequency / Nature / Purpose / Duration:** Ongoing automated hosting/storage/transmission strictly as initiated by Customer to operate Customer's bots for the duration of the Service plus post-cessation deletion period (Section 9).
- **Transfers to Subprocessors:** As listed in Annex 5.

---

## Annex 2 — European Annex (GDPR, UK GDPR & Swiss FADP)

1. **Instructions:** Provider will notify Customer if an instruction appears to infringe GDPR; Customer remains responsible for lawful basis and compliance of its instructions.
2. **DPIAs & Consultations:** Provider will give reasonable, technically feasible assistance (at Customer's reasonable cost) for DPIAs/prior consultations under GDPR Arts. 35–36 strictly relating to Provider's Processing.
3. **Restricted Transfers (SCCs Incorporated by Reference):**
   - **EU Restricted Transfers:** European Commission SCCs (Decision (EU) 2021/914) apply (Module Two for Controller→Processor; Module Three for Processor→Processor). Clause 7 docking omitted; Clause 9(a) Option 2 (general written authorization, 15 days notice); Clause 11 optional text omitted; **Clause 17 governing law: Ireland**; **Clause 18 courts: Ireland**. Annex I populated from Annex 1 above; Annex II from Annex 4 below.
   - **UK Restricted Transfers:** SCCs as varied by the UK Transfer Addendum (Tables 1–3 from Annex 1/Annex 4; Table 4 ticked `'Data Importer'`; Part 2 Mandatory Clauses incorporated).
   - **Swiss Restricted Transfers:** SCCs adapted for FADP (references to GDPR/EU/Supervisory Authority read as FADP/Switzerland/FDPIC; Clause 18(c) Swiss court rights preserved).
4. **Operational Clarifications:** Provider supplies executed SCCs on substantiated request; Customer handles third-party controller notifications under Clause 10(a) and Data Subject notices under Clause 15.1(a); deletion certification provided on written request.

---

## Annex 3 — State Privacy Laws Annex (U.S.)

To the extent U.S. State Privacy Laws (including CCPA/CPRA, CPA, CTDPA, VCDPA, TDPSA) apply to Personal Data processed on Customer's behalf, Provider acts as a **service provider / processor / contractor** and will not: (a) "sell" or "share" such Personal Data; (b) retain, use, or disclose it outside the specific business purpose of providing the Services or outside the direct business relationship; or (c) combine it with other personal data except as expressly permitted by law. Provider certifies it understands and will comply with these restrictions and will notify Customer if it can no longer meet them.

---

## Annex 4 — Security Measures

- **Infrastructure & Encryption:** Hosted in Contabo GmbH's Lauterbourg, France data center (physical access controls, environmental protection); HTTPS/TLS encryption for web panel and APIs; SFTP/SSH encryption for file transfers.
- **Logical Segregation & Access:** Container isolation via Docker/Pterodactyl Wings; unique user accounts, CSRF protection, and industry-standard password hashing; least-privilege admin access.
- **Network Security & DDoS:** DNS, firewalling, and DDoS mitigation via Cloudflare and Contabo.
- **Logging & Resilience:** Pterodactyl activity logs (default 90-day auto-prune); configurable per-server backup slots (oldest overwritten when slot limit reached); incident response and patch maintenance on host OS and panel software as reasonably feasible.

---

## Annex 5 — List of Subprocessors

| Subprocessor | Location(s) | Description of Processing / Services Performed |
| :--- | :--- | :--- |
| **Contabo GmbH** | Lauterbourg, France (EU) / Germany | Primary VPS/bare-metal server infrastructure and container data storage |
| **Cloudflare, Inc.** | United States / Global Edge | DNS routing, reverse proxy, TLS termination, WAF, and DDoS protection |
| **Stripe, Inc.** *(billing only)* | United States / Global | Payment processing and invoicing metadata for Customer's Morgy Host subscription (does not access Customer's hosted bot databases) |

---

*Adapted from the [General Legal Global Data Processing Addendum template](https://github.com/General-Legal/legal-templates) (CC0 1.0 Universal), customized for Morgy Host. Provided for informational/operational use and does not constitute legal advice.*
