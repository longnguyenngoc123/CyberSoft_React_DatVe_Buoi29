# Cyberlearn Cinema — Tailwind CSS version

This folder contains the same ticket-booking components converted from the original `ticket.css` stylesheet to Tailwind utility classes.

## Included files
- `index.jsx`, `Header.jsx`, `SeatMap.jsx`, `Seat.jsx`, `BookingSummary.jsx`: UI components using Tailwind classes.
- `slice.js`, `data.json`: original Redux slice and seat data, unchanged.

## Setup notes
- Make sure Tailwind CSS is already installed and configured in your React project.
- Replace the original component files with these versions (or copy the classes into your existing files).
- The `import './ticket.css'` line has been removed from `index.jsx`; you can remove the old `ticket.css` file if nothing else uses it.
- Keep your existing Redux store setup and component entry point. Adjust relative import paths if you place these files in a different folder.
