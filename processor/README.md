# APK processor — planned

No APK processing implementation exists yet.

Future implementation requirements:
- Accept only user-owned or authorized APKs.
- Treat APKs as untrusted; never install or execute them.
- Run in an isolated, short-lived environment with strict CPU, memory, disk, and time limits.
- Validate archive structure and reject malformed or oversized inputs.
- Do not bypass licensing, payments, in-app purchases, server-side checks, or access controls.
- Keep signing keys and credentials out of the repository and logs.
- Verify output integrity and test end-to-end file delivery before enabling the bot.
