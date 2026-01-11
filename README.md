# @acme/contracts

Canonical API contracts and shared type definitions for the ACME platform.

## Overview
This repository contains the source-of-truth definitions for cross-service request/response shapes used across ACME services.

## What lives here
- API contract definitions (e.g., HTTP schemas)
- Shared domain-facing types used by multiple services
- Compatibility and versioning guidance for evolving contracts

## How it’s used
Services should consume contract definitions from this package rather than duplicating schema definitions locally.

## Notes
- Follow semantic versioning for changes that impact consumers.
- Keep contract changes backward compatible when possible; document breaking changes.
