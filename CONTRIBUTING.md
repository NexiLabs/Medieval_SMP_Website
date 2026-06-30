# Contributing to Medieval_SMP Website

Thank you for wanting to contribute.

## How to contribute

1. Fork the repository.
2. Create a branch.
3. Make your changes.
4. Test locally.
5. Open a pull request.

## Local setup

```bash
npm install
npm run dev -- --webpack

Code style

Keep pages mobile-friendly.

Keep the medieval theme consistent.

Use reusable components where possible.

Do not commit secrets, API keys, or service role keys.


Security

Do not submit vulnerabilities publicly. See SECURITY.md. EOF

cat > SECURITY.md <<'EOF'

Security Policy

Supported project

Medieval_SMP Website is actively maintained by Nexi Labs.

Reporting vulnerabilities

Please do not open public GitHub issues for security problems.

Report privately to the project owner or Nexi Labs staff.

Secrets

Never commit:

Supabase service role keys

Discord client secrets

Personal access tokens

Private webhooks

Database passwords


Only public frontend-safe keys may be used in client code. EOF

cat > CODE_OF_CONDUCT.md <<'EOF'

Code of Conduct

Our standard

Medieval_SMP is a community project. Contributors are expected to be respectful, constructive, and safe.

Not allowed

Harassment

Hate speech

Doxxing

Threats

Spam

Malicious code

Abuse of staff or contributors


Enforcement

Nexi Labs may remove contributions, block users, or restrict access if this code is violated. EOF

cat > ROADMAP.md <<'EOF'

Medieval_SMP Website Roadmap

Phase 1 — Foundation

[x] Next.js app

[x] Mobile medieval UI

[x] Multi-page website

[x] Supabase connection

[x] Admin dashboard

[x] News CMS

[x] Gallery manager

[x] Kingdom manager

[x] Events manager

[x] Suggestions

[x] SEO files

[x] GitHub repository


Phase 2 — Backend Completion

[ ] Media Library database

[ ] Support ticket database

[ ] Notification database

[ ] Backup snapshots

[ ] Realtime notifications

[ ] Advanced RLS policies


Phase 3 — Authentication

[ ] Discord OAuth test

[ ] Auto profile creation

[ ] Owner role assignment

[ ] Admin role system

[ ] Protected admin routes

[ ] Staff permissions


Phase 4 — Advanced Platform

[ ] Player profiles

[ ] Leaderboards

[ ] Realm dashboard

[ ] Analytics dashboard

[ ] Discord webhook integration

[ ] Interactive map

[ ] PWA support


Phase 5 — Deployment

[ ] Vercel deployment

[ ] Production environment variables

[ ] Live Discord redirect URL

[ ] Final security check EOF


## Add GitHub issue templates

```bash
cat > .github/ISSUE_TEMPLATE/bug_report.md <<'EOF'
---
name: Bug Report
about: Report a problem with the Medieval_SMP website
title: "[Bug]: "
labels: bug
assignees: ""
---

## What happened?

Describe the bug.

## Steps to reproduce

1.
2.
3.

## Expected result

What should have happened?

## Screenshots

Add screenshots if possible.

## Device

- Device:
- Browser:
- OS:

## Extra notes

Anything else?
