# WDLA administration

Open `/admin` and use the email and password configured in the server environment. The sign-in screen uses the same login endpoint a custom design can use.

## Local preview

Use `npm run dev -- -H 127.0.0.1 -p 3027` and visit http://127.0.0.1:3027/admin. The ignored `.env.development.local` file on this machine contains the local owner credentials. Use test data only. With `WDLA_LOCAL_PREVIEW=true` in development, forms, preferences, sessions, members, and drafts use unencrypted JSON under `.wdla-local`. Outgoing messages are simulated. Use a single dev process. Preview records do not migrate to Atlas.

## Going live

1. Confirm the database name with the Atlas owner. Set `MONGODB_URL` and optionally `MONGODB_DB`. The default is the URI database or `wdla`. Ask for access for the development and hosting networks and a database user with read/write permissions on this database.
2. Disable `WDLA_LOCAL_PREVIEW` in `.env.development.local` to test Atlas locally. Restart Next.js. Production always uses MongoDB. Set new, private `WDLA_ADMIN_EMAIL_LOGIN` and `WDLA_ADMIN_PASSWORD` values on the host. Use a unique random password of at least 12 characters. Serve over HTTPS. Set `UNSUBSCRIBE_SECRET` and `NEXT_PUBLIC_SITE_URL`.
3. Supply SMTP settings or `RESEND_API_KEY`, a verified `EMAIL_FROM`, and `WDLA_ADMIN_EMAIL` for notifications. Test with authorised recipients. Check the provider logs for delivery. An accepted message can still bounce.
4. Verify a test enquiry appears in both the submissions directory and MongoDB. Check any existing production unsubscribe records in the former JSON store before switching over. Import existing opt-outs into `email_preferences` if needed. The local workspace had no old list.
5. Use `npm run build` to produce standalone output. Inject runtime secrets separately. Use the hosting platform's rate limits for login and public submissions. Benchmark with the chosen hosting and Atlas tiers before setting a capacity target.

## Summit agenda

Open /admin/agenda or Website (CMS) and choose Summit agenda. Content editors can edit the existing days, schedule groups, sessions and breaks. Preview works without saving. Save draft keeps changes private. Publish updates both Home and Programme on the next page load. Content viewers can preview without saving. The public API only returns published data.

## Adding registrations and partners

Open Registrations or Partnerships and choose Add registration or Add partner. Staff need full submissions access. These forms reuse the public interest and partnership enquiry forms. Confirm consent before submitting. New entries start in review, send the standard emails and record the staff email in createdBy. They do not grant tickets or publish partners.

Run `npm.cmd run db:status` in PowerShell to check the configured MongoDB database and see aggregate counts. For details in MongoDB Compass, connect privately using MONGODB_URL and open wdla, then form_submissions. Filter by formType or sourcePath. Keep the connection string private.

## Operations

- Counts represent submissions. Multiple registrations from one address count separately. The dashboard shows six calendar months. Configure KPI targets under KPI Monitor.
- Confirm a registration by opening its details, selecting confirmed and saving. Reopen it to send a confirmation. Verify the transfer against the bank statement in Payments and enter its reference and amount, for example KES 2500. Generate a QR ticket and download or send it before closing the drawer. Replacing a ticket invalidates the previous code. Attendance accepts an image or the ticket code and rejects repeat entry.
- Website allows separate drafts for 20 built-in pages and existing custom pages. New page creation is paused. The hero stays first. Edit its title, image path, button and description. Use an existing image path under /images. Drag other sections or use the arrows. Add introductory copy to built-in sections and add or remove custom sections. Publish updates the current environment for the next page load. Existing component internals, legal copy and registration steps remain in code.
- Access & Roles lets a Super Admin generate single-use invitation links (valid for 48 hours, shared manually), change roles and disable users. The bootstrap account is managed with environment variables.

## API

Requests that change data use JSON and a matching Origin header. Login accepts email and password and sets an eight-hour HttpOnly session cookie. The admin API is under `/api/admin`.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | /auth/login, /auth/logout | Start or end a session |
| GET | /auth/me | Current member, access and preview mode |
| GET, PATCH | /dashboard | Metrics and targets |
| GET | /registrations, /partnerships, /submissions | Directories |
| POST | /registrations, /partnerships | Staff submissions using the public form payload |
| PATCH | /submissions/{id} | Status and internal notes |
| POST | /confirmations | Send confirmation with optional ticket |
| GET, PATCH | /payments | Review and verify transfers |
| POST | /tickets/generate | Issue or replace QR |
| GET, POST | /attendance (GET), /attendance/check-in (POST) | List attendees and record entry |
| GET | /reports | Aggregate data for CSV reports |
| GET, POST, PATCH | /users | List, create and update accounts |
| GET, PATCH | /roles | Read or change permissions |
| GET, DELETE | /content/pages | List pages or delete custom pages. DELETE uses ?page=pages/slug and an empty JSON object and removes both draft and published versions |
| POST | /auth/accept | Redeem an invitation |
| GET, PATCH | /agenda | Read and save the agenda draft |
| POST | /agenda/publish | Publish all days |
| GET, PATCH | /content?page=home | Read and save a draft |
| POST | /content/publish?page=home | Publish supplied sections |

Public routes include GET /api/content?page=home, POST /api/forms/submit, GET and POST /api/unsubscribe, and GET /api/health. Health reports process uptime only.

### CSV exports

Export CSV downloads the filtered directory immediately. It does not change the automatic count.
MongoDB tracks separate batches of 100 registrations and 100 partnership or sponsorship enquiries, including existing unassigned records and CMS entries. Each matching submission checks for complete batches and retries failed deliveries to WDLA_ADMIN_EMAIL. Inspect csv_exports for status and attempts. Automatic exports require MongoDB transactions and are disabled in local preview.
