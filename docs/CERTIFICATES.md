# Certificates

The certificate data starts empty in `lib/data/certificates.ts`. Add only certificates that the client confirms are current and approved for public display.

Before any certificate image is committed, redact KRA PINs, ID numbers and signatures. Keep an unredacted copy outside the repository.

Example types to add only if held:

- NCA registration
- Tax compliance
- Business registration
- Insurance
- AGPO

Use an ISO date (`YYYY-MM-DD`) for `issuedDate` and `validUntil`. Supply accurate issuer, certificate number when suitable for publication, image alt text, and a public PDF path only when the file is available.
