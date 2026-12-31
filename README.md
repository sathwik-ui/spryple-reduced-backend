# Spryple backend (reduced-screen version)

The API for the reduced-screen frontend. One Node.js process, one port. It also serves the chat bot at `/botApi`.

## Deploy

1. Install Node.js 18 or newer.
2. `npm ci`
3. Copy `.env.example` to `.env` and fill it in (table below). Never commit `.env`.
4. `node server.js`

It has started when it prints `Server Started on port 7375 | DB <host> | jobs off`.
To keep it running, use pm2 or a service: `pm2 start server.js --name spryple-backend`.

## What to fill in

| Setting | What it is |
| --- | --- |
| `ENV_MASTER_KEY` | Key that opens the `ENC(...)` values. Get it from Rishikesh with the other secrets. |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` | The database server. Empty host and port use the address for `SPRYPLE_DB` in `config/databaseConnection.js`. |
| `SPRYPLE_DB_SCHEMA` | Main schema. Empty uses the default for `SPRYPLE_DB`. |
| `SPRYPLE_DB` | `qa`, `preprod` or `production`. Also picks which AWS keys are used. |
| `AWS_ACCESS_KEY_ID_*`, `AWS_SECRET_ACCESS_KEY_*` | Only the pair for the chosen `SPRYPLE_DB`. |
| `SMTP_PASSWORD` | Password of the no-reply mailbox. |
| `SPRYPLE_ENCRYPTION_KEY` | Must be the key already in use, or existing encrypted data cannot be read. |
| `JWT_SECRET` | Signs login tokens. A long random value. If another service checks the same tokens, use its value. |
| `BIOMETRIC_DB_PASSWORD` | Only for the biometric attendance import. |
| `SPRYPLE_PORT` | Port to listen on. Default 7375. |
| `SPRYPLE_JOBS` | `off` stops scheduled emails, notifications and attendance jobs. If it is missing, they run. Only one server per database should run them. |
| `APP_URL` | Address of the website, used for links in emails. |

## Notes

- The server speaks plain HTTP. Put nginx or a load balancer with a certificate in front for HTTPS.
- Open the port only to the load balancer, and let the server reach the database port.
- `fcm_settings.json` (phone notifications) is not in the repo. Without it the server still runs.
- Creating a new client company needs the `mysql` command line client and loads `DB_Script/database_script.sql`. Check that this script is up to date first.
- `server-new.js` and the other `*-new.js` files are not used by `server.js`.
- `bot/dev-server*.js` are for local testing only. Do not run them on a server.

Tests: `npm test`
