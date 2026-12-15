# Stage 2 listing requirements — owner decisions, 15 December 2026

This is a design requirement, not permission to activate listings, registrations,
contact disclosure, uploads, production infrastructure or live data collection.

## Listing and contact
- Require a listing agent's legal name, personal photograph, ID or passport copy and mobile number. Personal photo and identity documents are private records only.
- Obtain explicit consent to publication of designated listing details and disclosure of the listing contact number on request.
- Display listing agent name; hide telephone number initially. A prospective buyer or tenant can select "Contact listing agent" without registration to reveal the number and call or use WhatsApp.
- Implement server-side contact disclosure with abuse controls; do not embed hidden numbers in initial HTML or public listing API payloads. No live contact analytics until privacy and retention approval.
- Do not publish identity verification badges or imply identity, ownership, land rights or authority to advertise have been certified. Document receipt is not verification.
- Require the agent to declare authority to advertise. Provide reporting and suspension mechanisms.

## Optional local area information
Accept separate seller-provided free-text fields for chief (Hosi/Kgosi/Inkosi),
induna/headman, traditional authority, municipal area, locally recognised area,
section/ward, alternative village names, public landmarks and road access.
Do not require matching official records. Allow omission without preventing
publication; preserve municipal and traditional geography as distinct systems.
Index these fields for future listing search, separately from the official
location directory; do not insert unverified names into authoritative geography.
Label all fields as listing-agent supplied. Never infer approval or endorsement.
Reject private third-party contact details and identity numbers in public fields.

Suggested guidance: Providing additional local information can improve the
credibility and discoverability of your listing and help people familiar with
the community identify the area.

## Release gates
Approve privacy notice, lawful basis, retention/deletion, access controls,
hosting jurisdiction and legal wording before collecting real records.
Private documents require restricted storage, encryption, access logging and
tested authorisation. No public URLs or document metadata in public responses.
No changes to existing customary-authority approval rules are authorised here.

## Acceptance tests for future functional listing phase
- Every local field can be omitted; unofficial names remain accepted and searchable.
- No public identity image, ID/passport number, document or verification badge.
- Contact number absent from initial response; disclosed only on explicit request.
- No buyer registration required for contact; abuse limits enforced.
- No implication of authority endorsement or independently verified geography.
- No personal data collected in the current read-only prototype.
