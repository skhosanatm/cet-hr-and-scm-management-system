# HR & SCM Offline System

This is a self-contained, offline HR and Supply Chain Management system built with HTML, CSS, and JavaScript. It requires no web server, no domain, and no installation beyond opening the `index.html` file in a modern browser.

## Features

- Login functionality for both staff and managers
- HR leave request tracking
- Salary and allowance record keeping
- Task workflow with manager/staff back-and-forth comments and approval/rejection
- Supplier registration with SARS/VAT details
- Document uploads for supplier attachments
- Supplier RFQ, quotation, award counts and full supplier history view
- Email notification simulation for RFQ delivery to manager
- All data persists locally in browser `localStorage`

## How to Use

1. Open `index.html` in your browser.
2. Login with one of the sample accounts:
   - Manager: `manager1` / `Manager123`
   - Staff: `staff1` / `Staff123`
3. Use the HR tab for leave, salary, and task management.
4. Use the Supply Chain tab for supplier registration and RFQ tracking.

## Notes

- Attachments are stored in browser storage and can be opened directly while the page is loaded.
- The email notification feature is a simulated notification; a mail client may open using `mailto:` when requested.
- Data is saved locally in the browser and can be retained between sessions on the same device.
