# Oakridge Roleplay — Staff Management Bot

Private Discord management bot for Oakridge Roleplay. This repository uses the uploaded oakridge-bot.zip as its architectural and visual reference: Oakridge branding, persistent SQLite storage, slash commands, interactive configuration and staff history.

## Requirements
- Node.js 22.13 or newer (uses built-in node:sqlite)
- Discord application and bot token
- Bot invited with bot and applications.commands scopes
- Server Members intent enabled if role assignment is required

## Setup
1. Clone this repository.
2. Copy .env.example to .env.
3. Set DISCORD_TOKEN, CLIENT_ID and GUILD_ID. The default guild ID is the Oakridge ID in the reference ZIP.
4. Add ERLC_API_KEY for live ER:LC server information.
5. Run npm install.
6. Run npm run deploy to register guild slash commands.
7. Run npm start.

Never commit .env, bot tokens or API keys. Data is stored in data/oakridge.db; back it up before upgrades.

## First-time configuration
Run /config as a server administrator. Configure management, HR, Senior HR, staff, leave, host, warning and strike roles, then select log, feedback, application and session channels. The Discover page scans existing names and suggests matches. Discovery is read-only: it never creates, deletes, renames, reorders or assigns roles/channels by itself.

Put the bot's highest role above every role it needs to assign. Configure only roles the bot is permitted to manage.

## Commands
| Command | Purpose |
|---|---|
| /config | Interactive roles, channels, feature switches and read-only discovery |
| /staff add | Add a staff member |
| /staff promote, demote | Record rank changes and reasons |
| /staff remove, terminate, retire | Staff lifecycle records |
| /staff profile, history, list | Personnel records and roster |
| /infraction issue | Warning 1–3, Strike 1–3, or Termination |
| /infraction list | View discipline history |
| /infraction void | HR / Senior HR / administrators void a record without deleting it |
| /giveaway create, end, reroll | Giveaway entry and winner selection |
| /application submit, accept, deny, list | Staff application workflow |
| /erlc info | Live ER:LC server information (requires API key) |
| /session start, shutdown, full, low | Session status and announcements |
| /feedback | Submit staff feedback |
| /shift start, end, status, hours | Staff time tracking |\n| /loa request, end, list | Leave requests with manager approval buttons |
| /note add, list | Private staff notes |
| /help | Command reference |

Management actions require the configured Management, HR or Senior HR role, or Administrator permission. Voiding infractions is restricted to HR, Senior HR or administrators.

## Audit and data behaviour
- Voided infractions retain the original record, voiding actor, time and reason.
- Staff changes and private notes are recorded in staff history.
- Giveaway entries are unique per user and giveaway.
- Role discovery is advisory; settings change only when an administrator selects a role or channel.

## Deployment note
This is a clean Oakridge implementation based on the uploaded reference ZIP. Test in a private staging server before production use, especially role hierarchy, API access and channel permissions.
