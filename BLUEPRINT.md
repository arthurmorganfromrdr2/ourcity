# ourcity — The Directorate
## Project blueprint | v0.1 | Planning only

### 1. Purpose
A local-first, gamified personal organizer presented as an explorable alternate-history city. Its purpose is to make everyday responsibilities, learning, creative work and long-term planning easier to remember and manage. The city is optional navigation, not a prerequisite for productivity.

### 2. Visual direction
Near-black navy (#030710), deep navy (#060E1C), panels (#0C192C), steel blue (#203C60), white (#E4EAF3), sparse signal red (#A32B36). Cyberpunk terminals, realistic monumental architecture, classified paper dossiers and dark government interiors. Time-based daylight/sunset/night city with manual override. Use licensed non-AI assets where practical; Pinterest and Google are discovery sources, not licenses. Fictional military imagery is decorative only. Adjustable text, contrast, reduced motion and graphics quality.

### 3. Navigation and city
Default aerial 3D city; optional street exploration. Hybrid navigation with direct department menu, universal search, quick-add inbox and persistent notification bar. Buildings open to functional panels occupying roughly 70% of the view, with room scenery behind or alongside. No walking required indoors. Custom buildings, floors, rooms and boards can be relocated; furniture uses fixed slots with interchangeable appearances. Data survives relocation and removal of scenery. Desktop gets larger workspaces; mobile gets compact panels and a lightweight map fallback.

### 4. Department directory
| Location | Functions |
|---|---|
| The Directorate (presidential office) | Home dashboard, expandable daily briefing, tasks, calendar, maintenance, goals, quick notes, XP, deadlines, announcements, weather; draggable widgets and presets |
| Kremlin | Personnel registry, nested subsystems, communications, assembly, statistics, archives |
| Central Operations Command | Tasks, quests, calendar, routines, inbox, education, recreation, R&D and strategic planning floors |
| Cathedral of Records | Scroll of Doom notebooks and reference library |
| Central Medical Hospital | Personal maintenance, appointments, sensory accommodations and quick assistance/reference plans; not a medical or emergency service |
| Ministry of Abundance | Inventory, storage locations, photos, borrowed items, replacement lists; fictional exaggerated statistics separate from accurate records |
| Intelligence Bureau (location TBD) | Research dossiers, sources, saved links, notes, reading lists |
| Central Railway Station | District travel, newspaper, radio, clocks and language immersion |
| Custom buildings | User-created rooms, notebooks, databases and boards |

### 5. Personnel and communications
Alphabetical master registry with editable avatars, names, pronouns, optional roles, interests, notes, custom fields, boundaries, relationships, images and documents. Manually assigned frequent-fronter, hyperfixation and subsystem tags can overlap. Nested subsystem groups, favorites and archives. No live front tracking or automatic inference. Dossier themes: aged paper, cyber intelligence, retro terminal and dark archive; PNG/JPG backgrounds, opacity, accents, fonts and rearrangeable sections. Manual messages, shared notices, profile/group-linked reminders, polls, suggestions and decision records. Statistics reflect only manually entered data. Private by default; demo uses fictional records only.

### 6. Operations and main dashboard
Daily directives, weekly operations, monthly campaigns, lifetime objectives, side quests, maintenance orders and unassigned inbox. Editable recurring tasks, checklists, priorities, deadlines, calendar events and reminders. Quick-add saves immediately without requiring classification. Main board doubles as low-energy interface: essentials, next action, dismiss/reschedule and direct access to reference notes. Persistent in-app notification strip; optional OS notifications subject to permissions and platform limitations. Tasks shown in multiple views are the same record.

### 7. Strategic Planning Bureau
Deep basement planning complex with multiple physical bulletin boards per room and subject-specific floors. Proposed master, scientific, creative, career/financial and personal development floors; all movable. Dark navy bulletin surface with optional cork, paper, whiteboard or chalkboard skins. Infinite canvas, drag/resize, pan/zoom, sticky notes, arrows, threads, frames, images, documents, freehand drawing, checklists, undo/redo and autosave. Cross-board links, mirrored editable notes and dependencies work across floors/buildings. Move a note or board without breaking links. Convert notes into quests; link research and calendar entries. Time horizons from today to lifetime, plus unscheduled dreams. Example topics: science, engineering, art, music, technology and languages.

### 8. Scroll of Doom
Tabbed notebooks, sections and pages; rich text, images, tables, checklists, links, search and autosave. User-written advice cards, reminders, reflections, decision support and personal reference instructions for difficult or low-energy days. Optional profile/group associations. Hospital quick-assistance buttons link to these pages. No diagnosis or automatic interpretation of personal experiences.

### 9. Custom databases
Unlimited user-created databases within practical storage limits. Gallery, table, board, calendar and list views of the same records. Custom properties, covers, tags, sorting, filters, templates, nested pages and relations. Calendar requires a date property; board grouping requires a suitable property. Multiple databases per room/building. Research, education, recreation, inventory and R&D can reuse this system.

### 10. RPG and chores
NPCs offer real-life chore checklists, not simulated chores: dishes, laundry, room cleaning, vacuuming, cat litter, cat food and water. Self-reported completion; no proof required. All normal tasks, quests and goal milestones can earn rewards. Lifetime XP is permanent; civic/social credits are spendable cosmetic currency. Five departmental progression tracks: operations, science, education, creativity and civic maintenance. Hybrid rank/branch unlocks, medals and furniture collections. Proposed lifetime ranks: Chieftain, Warlord, Regent, Monarch, Emperor, Sovereign, Immortal, Deity; final threshold tentatively 1,000,000 XP for multi-year progression. Tune rewards after testing; no double rewards, negative credits, punishment, compulsory streaks or essential features locked behind rank. Basic furniture customization available immediately.

### 11. Education, research and recreation
Classes, assignments, study sessions, certifications and optional grades. German primary, Russian secondary; vocabulary, spaced repetition, grammar notes, reading assistance, optional pronunciation audio, text NPC dialogues and adjustable immersion. Essential navigation remains readable. R&D project notebooks, milestones, references and conceptual diagrams. Recreation includes watchlists, hobbies, music/art projects and optional activity suggestions. Music playback deferred.

### 12. Living city
Boris the bear rides a unicycle in a tutu approximately every two minutes while the city is active; no required interaction. Chore NPCs, a few absurd fictional Russian banners with optional translations, and minimal additional lore initially. Railway station has optional travel animation, newspaper stand and radio box. Real news from permitted RSS/API sources, source names, dates, links and short permitted summaries; target refresh 15–30 minutes, not guaranteed. Clearly separate fictional municipal satire from actual news. German news prioritized for language practice. Radio supports permitted streams or text-to-speech where available; volume and mute controls. No autoplay requirement. News/radio depend on provider availability and licensing.

### 13. Technical proposal (not configured)
React + TypeScript, Vite, PWA, Supabase authentication/Postgres/storage, Vercel hosting, Three.js/React Three Fiber for 3D. Evaluate a maintained canvas editor with compatible license. IndexedDB for offline cache and pending changes; service worker for app shell. Backend authorization per user, HTTPS, private file buckets, no service secrets in client code. Explicit sync state, conflict handling, retry queue, export/import, trash recovery and backups. Sensitive records excluded from logs and repository. Do not claim encryption beyond what is implemented and verified. Local-only demo data is not equivalent to cloud backup.

### 14. Proposed data architecture
Stable IDs and ownership for records; visual locations are separate from content. Entities: users, buildings, rooms, furniture slots, profiles, groups, memberships, messages, polls, tasks, recurrence, events, notifications, notebooks, sections, pages, databases, properties, records, boards, nodes, edges, placements, attachments, XP ledger, credit ledger, unlocks, preferences. A mirrored note has one canonical content record and multiple placements. Reward ledger uses unique completion identifiers. Deleting scenery moves content to an unassigned directory. Database migrations versioned and tested before release.

### 15. Development roadmap
1. Core shell: responsive dark UI, navigation, dashboard, quick-add, persistence, backup/export; configure authentication and sync separately.
2. Organization: profiles/groups, tasks/calendar, notebooks, database views, maintenance, reminders.
3. Planning: canvas, linked notes, board relocation, research and goal connections.
4. City and rewards: 3D map, interiors, fixed furniture slots, progression and chore NPCs.
5. Living city: news, radio, language practice, banners, Boris and optional atmosphere.

Assignment MVP recommendation (pending rubric/deadline): working dashboard, editable tasks, profile directory with fictional samples, notebooks, simple bulletin board, local persistence and clear README. Advanced features explicitly labeled planned until implemented. Do not present a prototype as a complete synchronized 3D application.

### 16. Acceptance checks
- Add/edit/complete tasks; reload and verify persistence.
- Create nested groups and profiles without tracking current fronting.
- Create and edit notebook pages and boards; verify links survive relocation.
- Confirm a task earns rewards only once and essential tools remain available.
- Test mobile and desktop, keyboard navigation, contrast and reduced motion.
- Once backend exists, test two-device sync, offline edits, conflict recovery, access isolation and backup restore.
- Once news exists, verify attribution, timestamps, error states and separation from satire.

### 17. Updates and assignment handoff
Repository name: ourcity. In-app title: The Directorate. Keep README, design, architecture, roadmap, changelog and database documentation in version control. Use branches, tests, migrations and deployment previews for updates. Keep private personal data and credentials out of GitHub. Use fictional demo content for school submission and disclose AI assistance according to assignment rules.

### 18. Open decisions and limitations
Assignment deadline/rubric, hosting budget, backend account setup, final rank thresholds, exact 3D asset sources, canvas library and news/radio providers remain undecided. Full 3D city, live feeds, secure sync and push notifications require implementation and testing. This file is a historical design specification; see README.md for implemented features and current limitations.

### Revision: Cathedral floors
Separate Resources & Reference Archive floor for links, books, articles, research papers and reference images; separate Scroll of Doom floor.

## v0.3 roadmap
Procedural 3D navigation prototype; future seasonal calendar with manual override, detailed licensed models, walking, animated Boris and traffic.
