# Product intelligence — Stage 1 and 2

## Objective

Build nationally, pilot locally and use observed customer needs to guide development. Keep collection and reporting simple enough for one junior operations employee. Analytics supports decisions; it does not automatically change geography, prices, customer eligibility or authority records.

## Intentional search events (Stage 1)

Count a deliberate submitted search, not autocomplete requests, prefetches, refreshes, automated traffic or network retries. Deduplicate by event identifier. Record a result count and selection outcome where observable. Three distinct submitted search events within a rolling five-minute window in the same short-lived session trigger one search-friction episode; collapse overlapping windows into that episode until five minutes of inactivity. Repeated query submissions count even if the query is unchanged. Record whether results were empty, the same query was repeated, query wording changed, or a result was selected. Comparing several areas is not necessarily a failed search. Missing session correlation is unknown, not zero.

## Minimal event catalogue

Stage 1: search_submitted, search_results, area_selected, help_opened, correction_started/completed (when available), page_performance and technical_error.
Stage 2: listing_started/completed, listing_viewed/shared, filter_changed, enquiry_started/completed, registration_started/completed and report_started/completed, when those features exist.

Event fields: event ID, event type, coarse timestamp sufficient for sequence analysis, short-lived random session ID (no cross-device or persistent identity), route category, relevant public record ID, result count, broad device category and bounded performance/error categories where relevant. Accept only allowlisted fields and event types. Do not capture full URLs, referrers, form contents, private messages, credentials, phone numbers, identity numbers, precise location, fingerprints or persistent account identifiers. Prefer public location IDs and coarse query characteristics; unmatched search text is optional and must be bounded, screened for personal data and stored separately under approved restricted access and retention. Screening is imperfect; disable raw query retention by default. No third-party advertising trackers.

## Operational reporting

One weekly automated aggregate report: intentional searches, zero-result rate, repeated-search episodes, selection rate, missing-area demand, task completion, abandonment, shares, technical errors and page performance. Show counts and denominators; exclude bots and duplicate events where identifiable. Suppress small groups to reduce disclosure risk. Compare trends by broad geography where supported by public area IDs, never by individual customer. Rank opportunities by frequency, severity, strategic value and cost. Staff review exceptions and nominate improvements; external consultants assess interpretation at milestones.

## Delivery and acceptance

First deliver event definitions, synthetic fixtures and deterministic tests for rolling windows, deduplication, successful selection, missing sessions, zero results, autocomplete exclusion and privacy field rejection. No live collection in review prototype. Do not add a separate analytics service or production database without need and approval. Before activation, document purpose, lawful basis, notice/choice where applicable, retention, access, hosting, deletion and security controls. Keep security logs separate. Establish baselines before setting improvement targets. Executive approval is needed for unresolved privacy and infrastructure decisions, not ordinary prototype tests.
