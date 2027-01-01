# Contributing

Thank you for helping. This guide covers every `keepverse` repository except
the two forks, `marinara-engine` and `vcmi`, which also keep their own rules.

## Where to start

| You want to | Go to |
|---|---|
| Report a bug, ask, or suggest an idea | [Open an issue here](https://github.com/keepverse/gestatome-workspace/issues/new/choose). We move it if it belongs elsewhere |
| Change game rules, saves or the server | `gk-core` |
| Change the game's screens | `gk-web` |
| Add or edit a world, unit or item | `gk-data` |
| Edit names and text | `gk-content` |
| Add art or effects | `gk-assets` |
| Work on sessions, narration or the book | `gestatome` |

Good first work: placeholder art, a small content pack, a confusing step in
the [setup guide](docs/setup.md), or a test that fails on Linux but passes on
Windows.

Small fixes can go straight to a pull request. For anything that changes how
the game plays or how parts connect, open an issue first, so you do not
build something we cannot take.

## Make a change

1. Set up the parts you need with the [setup guide](docs/setup.md).
2. Fork the repository and create a branch from `main`.
3. Read that repository's `AGENTS.md`. It is short, and it applies to people
   as well as to coding agents.
4. Make one change. Add a test when behavior changes, and run the tests that
   cover it.
5. Open a pull request. Say what changes for the player or developer, and
   what you ran.

A change that spans repositories needs one pull request in each. Link them,
and say which goes first.

## What we look for

- **The engine decides, the AI narrates.** No game rule or number lives in a
  prompt.
- **English** in code and documentation. Text a player sees goes through the
  locale files.
- **Only what you may share.** No files extracted from commercial games, no
  explicit content, no secrets or real save files. Name the source and
  license of anything you did not make.
- **AI tools are fine.** You are responsible for the result: understand it,
  test it, and describe it in your own words.

Some repositories have checks that already fail on `main`. You are not
expected to fix those. Say so in the pull request if you hit one.

## Review

One maintainer reviews everything, so a reply can take a week or more. A
polite reminder after that is welcome. Pull requests are merged into `main`,
and their branches are then deleted.

Your contribution is licensed under the license of the repository it goes
into. There is no agreement to sign. Everyone here follows the
[code of conduct](CODE_OF_CONDUCT.md).
