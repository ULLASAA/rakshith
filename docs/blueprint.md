# **App Name**: NEP TimetableAI

## Core Features:

- Data Model Definition: Define TypeScript interfaces and Firestore collection structure for courses, faculty, rooms, timeslots, and constraints according to NEP 2020 guidelines. This includes fields like course type, credits, faculty expertise, room capacity, and hard/soft constraints.
- AI Timetable Generation: A Firebase Cloud Function (Node.js) using a Genetic Algorithm to generate timetables.  A chromosome represents a full weekly schedule. The fitness function penalizes clashes like faculty double-booking or room overlaps.  The best solution is written back to Firestore asynchronously, taking into account bucket system (e.g. Minor electives running only on Monday at 10 am, and Wednesday at 10 am; and skill courses only on Friday at 2 pm).
- Admin Dashboard: A React-based admin dashboard with Tailwind CSS for managing the AI-generated timetable.
- Drag and Drop Interface: A Drag-and-drop interface (using dnd-kit or similar) for admins to tweak the AI-generated schedule manually.
- Clash Alert System: A visual "Clash Alert" component highlights conflicts in red if a manual move creates a conflict, providing real-time feedback to the admin.
- Smart Substitution Tool: A module to find a replacement faculty member if the primary faculty is absent. This tool checks for expertise match, unavailable days and timeslot availability. A schedule administrator can decide whether or not to incorporate the tool's suggestions into the published schedule.
- Firestore Integration: Real-time synchronization of timetable data with Firestore, ensuring data consistency and accessibility across the application.

## Style Guidelines:

- Primary color: Indigo (#4F46E5) for a professional and academic feel.
- Background color: Light gray (#F9FAFB), providing a clean and neutral backdrop.
- Accent color: Teal (#14B8A6) to highlight interactive elements and alerts.
- Body and headline font: 'Inter' sans-serif for a clean, modern, objective look.
- Code font: 'Source Code Pro' for displaying configuration data.
- Use minimalist icons from a consistent set to represent different course types and actions.
- Subtle animations to provide feedback on drag-and-drop actions and data updates.