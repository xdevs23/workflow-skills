---
name: securing-access
description: Write code that grants access, handles identity, consent or secrets, or controls outgoing data
---

- Fail closed. Deny all access for unknown, missing or malformed identities. Never reveal in a
  refusal that a hidden resource exists
- Check permissions by exact identifier
- Never let defaults open access or share an identity. Never ship default passwords, root shells,
  automatic logins or seeds, UUIDs or keys shared across installations
- Leave per-installation security values without defaults
- Store security records (password hashes, encrypted blobs) alongside the algorithm and parameters
  used to create them. Verify parameters against minimums before trusting them
- Make secrets unprintable by wrapping them in types with redacted display and debug output. Strip
  secrets from diagnostics before truncating
- Never disable transport security. Add private certificate authorities to the trust store instead
  of skipping verification
- Enforce authority and consent separately. Authority checks whether a caller may access a
  resource. Consent checks whether a person agreed to the action
- Never let consent grant authority, count authority as consent or let automatic approval grant
  access
- Select outgoing data with an explicit field allowlist
