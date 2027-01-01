# Security

**Do not open a public issue for a vulnerability.** Send it through the
[private report form](https://github.com/keepverse/gestatome-workspace/security/advisories/new),
whichever `keepverse` repository it concerns. Include what an attacker could
do, the steps to reproduce it, and the commit you tested. Leave out real API
keys, save files and chat logs.

We fix problems on `main` only, because there are no releases yet. One
maintainer handles reports, so expect a first answer within about two weeks.

The game server listens on `127.0.0.1` and has no login. Exposing it to a
network is not supported. A way for a web page or a content pack to misuse it
is a vulnerability, and we want to hear about it.

Problems that also exist in the original Marinara Engine or VCMI should be
reported to those projects too.
