# Hiii Sage Connect: clickable MVP prototype

Static, no build step, no backend. Open `index.html` (or serve the folder).
All data is demo data stored in the browser's localStorage. "Reset demo data" is in the account menu.

Roles (one-tap demo buttons on the login screen, or the account menu to switch live):
- Attendee: register, consent per field, QR ticket, vendor directory, matches, floor map, meeting requests
- Vendor: scan (simulated + live camera in Chrome), auto-saved leads with consented fields only, notes/tags/dictation, offline queue + sync, duplicate detection, CSV export
- Admin: approvals, check-in, vendors/booths/sponsors, announcements, stats, activity log, CSV exports

Typed logins (password `demo`): attendee@demo.com, vendor@demo.com, admin@demo.com

To link from the marketing site, point the "Login" button at `/sage-connect/`.
