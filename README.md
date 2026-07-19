**One click can hand someone a credential they never owned.**
Most Privileged Access Management programs pass their technical audits — vaulting works, rotation works, session recording works. The gap that doesn't show up on a vault health check is whether the person who can rotate a credential is the person who's actually accountable for it. That gap is a governance defect, not a tooling defect, and it scales with the size of the estate.

**The problem**, plainly
Where the control actually breaks down.

A PAM platform enforces whatever permission structure it's given — nothing more. When any user who can onboard a Windows, Unix, database, or LDAP account into a safe they control is also automatically granted the right to trigger a password change on it, the platform can't distinguish "I administer this account" from "I found this account and put it in my safe." Both look identical to the vault. The only place that distinction can live is in a system of record that tracks who actually owns what — which is exactly the role a CMDB already plays for every other IT asset, just not yet for privileged accounts.
