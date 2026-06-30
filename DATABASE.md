# Database Documentation

Medieval_SMP uses Supabase PostgreSQL.

## Core Tables

- profiles
- kingdoms
- kingdom_members
- news
- gallery
- events
- suggestions
- analytics

## Planned Tables

- media_library
- support_tickets
- notifications
- backup_snapshots
- audit_logs
- site_settings

## Security

Row Level Security should be enabled on all public tables.

Public users should only be allowed to:

- Read published public content
- Submit suggestions
- Submit support tickets

Authenticated staff should be allowed to manage:

- News
- Gallery
- Kingdoms
- Events
- Suggestions
- Tickets
- Media
- Settings

## Important

Never expose the Supabase service role key in frontend code.
