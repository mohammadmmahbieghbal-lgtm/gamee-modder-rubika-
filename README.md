# Gamee Modder Rubika

Independent scaffold for a Rubika bot that may accept user-owned or authorized offline Android game APKs, apply permitted modifications, and return a rebuilt APK.

## Current status

- Cloudflare Worker scaffold: deployed separately at https://gamee-modder-rubika-api.mohammadmahdieghbal132.workers.dev
- `GET /health`: health/status only.
- `POST /webhook`: intentionally returns 501 until the official Rubika webhook contract and authentication are verified.
- APK upload, storage, processing, and Rubika file delivery are **not implemented or tested**.
- This repository does not deploy the Cloudflare Worker automatically.

## Planned architecture

1. Cloudflare Worker: authenticated webhook and request orchestration only.
2. Dedicated Cloudflare R2 bucket: temporary APK and output storage, after bucket access and permissions are verified.
3. GitHub Actions: isolated, manually controlled processing runner; later triggers must be authenticated and rate-limited.
4. Rubika Bot API: receive and send files only after official API behavior and upload limits are verified.

Workers are not intended to perform resource-intensive APK processing. Do not assume large-file support until end-to-end tests confirm it.

## Safety

- Process only APKs owned by the user or for which the user has permission.
- Never install or execute uploaded APKs; treat all uploads as untrusted input.
- Do not bypass payments, in-app purchases, server-side controls, licensing, or access restrictions.
- Keep bot tokens, API keys, and signing keys in platform secrets, never in source or README.
- Use a dedicated bucket and dedicated credentials. Do not connect this project to unrelated existing resources.

## Development status

This is a scaffold, not a working bot. Configure and test authentication, upload/download limits, storage lifecycle, isolated processing, signing, and delivery before enabling users.
