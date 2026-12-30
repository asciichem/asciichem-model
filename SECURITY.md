# Security Policy

## Supported versions

The latest release of the contract receives security fixes. Older
releases are not maintained — upgrade to the latest version.

| Version | Supported |
|---|---|
| 0.x (latest) | yes |
| older than latest | no |

## Reporting a vulnerability

Please report security vulnerabilities privately through GitHub's
private vulnerability reporting:

<https://github.com/asciichem/asciichem-model/security/advisories/new>

Do not open a public issue, pull request, or discussion for a suspected
vulnerability.

Please include:

- a description of the vulnerability and its impact
- steps to reproduce, or a proof of concept
- the affected version(s) and environment
- any suggested remediation

We will acknowledge the report in the GitHub advisory thread, investigate
it, and coordinate a fix and disclosure with you. Please allow time for a
fix to be released before public disclosure.

## Scope

In scope:

- the LUTAML model definitions (`models/`) and the versioned JSON
  Schemas with their examples (`schemas/`)
- the generated TypeScript types (`schemas/v1/types/`)
- the maintainer scripts that generate and validate them
- the GitHub Actions workflows in this repository

Out of scope:

- the implementations that consume the contract (the `asciichem` gem,
  npm package, PyPI package and Rust crate) — report those to their own
  projects
- vulnerabilities in the transitive dependencies of the tooling
  (json_schemer, lutaml-model, rake) — report those to the upstream
  package maintainers (our scheduled dependency scan surfaces them here
  as well)
