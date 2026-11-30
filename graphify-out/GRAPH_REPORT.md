# Graph Report - student-bazaar  (2026-11-30)

## Corpus Check
- 93 files · ~58,585 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: .example 2, (none) 1, .css 1)

## Summary
- 390 nodes · 1057 edges · 16 communities (11 shown, 5 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 92 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b98e1efa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- frontend/package.json
- react
- App.jsx
- backend/package.json
- projectController.js
- Icons.jsx
- config/supabase.js
- NotesManagement.jsx
- AGENTS.md
- projectRoutes.js
- PaymentReview.jsx
- universityService.js
- roles.js
- Student Bazaar

## God Nodes (most connected - your core abstractions)
1. `Button()` - 52 edges
2. `react` - 45 edges
3. `AppRoutes()` - 33 edges
4. `react-router-dom` - 27 edges
5. `useAuth()` - 24 edges
6. `Student Bazaar` - 17 edges
7. `Badge()` - 15 edges
8. `Navbar()` - 14 edges
9. `isSupabaseConfigured` - 13 edges
10. `express` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Roles and Permissions` --references--> `protect()`  [INFERRED]
  README.md → backend/src/middleware/authMiddleware.js
- `Roles and Permissions` --references--> `restrictTo()`  [INFERRED]
  README.md → backend/src/middleware/authMiddleware.js
- `requireAdmin()` --calls--> `createSupabaseUserClient()`  [EXTRACTED]
  backend/src/routes/noteRoutes.js → backend/src/config/supabase.js
- `moderateProject()` --calls--> `sendAdminDecisionEmail()`  [EXTRACTED]
  backend/src/controllers/projectController.js → backend/src/services/adminNotificationService.js
- `App()` --calls--> `AppRoutes()`  [EXTRACTED]
  frontend/src/App.jsx → frontend/src/routes/AppRoutes.jsx

## Import Cycles
- None detected.

## Communities (16 total, 5 thin omitted)

### Community 0 - "frontend/package.json"
Cohesion: 0.08
Nodes (32): dependencies, axios@^1.6.8, react@^18.2.0, react-dom@^18.2.0, react-router-dom@^6.22.3, @supabase/supabase-js@^2.119.2, devDependencies, autoprefixer@^10.4.18 (+24 more)

### Community 1 - "react"
Cohesion: 0.10
Nodes (43): Badge(), NAV_ITEMS, Button(), UniversitySelect(), AcademicFilterBar(), CheckoutModal(), useAuth(), AdminProjectDetails() (+35 more)

### Community 2 - "App.jsx"
Cohesion: 0.39
Nodes (4): App(), AuthProvider(), CartContext, CartProvider()

### Community 3 - "backend/package.json"
Cohesion: 0.12
Nodes (21): dependencies, cors@^2.8.5, dotenv@^16.4.5, express@^4.19.2, morgan@^1.10.0, nodemailer@^10.6.1, @supabase/supabase-js@^2.39.8, ws@^8.23.0 (+13 more)

### Community 4 - "projectController.js"
Cohesion: 0.14
Nodes (19): createCustomRequest(), DELIVERABLE_EXTRA_PRICES, getAdminCustomRequestsQueue(), getMyCustomRequests(), getOpenRequestsFeed(), getSingleCustomRequest(), getUniversityPriceIncrease(), HIGH_TIER_UNIVERSITY_KEYWORDS (+11 more)

### Community 5 - "Icons.jsx"
Cohesion: 0.17
Nodes (21): ProjectCard(), Footer(), ArrowRightIcon(), BookOpenIcon(), CartIcon(), CreditCardIcon(), DashboardIcon(), FolderIcon() (+13 more)

### Community 6 - "config/supabase.js"
Cohesion: 0.06
Nodes (59): createSupabaseAuthClient(), createSupabaseUserClient(), isSupabaseAdminConfigured, isSupabaseConfigured, supabase, supabaseAdmin, getDashboardStats(), getMe() (+51 more)

### Community 7 - "NotesManagement.jsx"
Cohesion: 0.10
Nodes (27): FileTextIcon(), ImageIcon(), PencilIcon(), SearchIcon(), TrashIcon(), XIcon(), AuthContext, CATEGORIES (+19 more)

### Community 9 - "projectRoutes.js"
Cohesion: 0.22
Nodes (15): createProject(), deleteAdminProject(), getAdminModerationQueue(), getAdminProjectById(), getProjectBySlug(), getProjects(), getSellerProjects(), moderateProject() (+7 more)

### Community 10 - "PaymentReview.jsx"
Cohesion: 0.43
Nodes (6): formatDateTime(), methodLabel(), PaymentReview(), statusClass(), statusLabel(), adminService

### Community 13 - "Student Bazaar"
Cohesion: 0.06
Nodes (35): Administrator accounts, API Overview, Architecture, Backend, Backend: `backend/.env`, Backend returns `503 Supabase Auth is not configured`, Buyer accounts, CORS request blocked (+27 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Student Bazaar` connect `Student Bazaar` to `config/supabase.js`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Should `frontend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.0784313725490196 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `frontend/package.json`, `App.jsx`, `Icons.jsx`, `NotesManagement.jsx`, `PaymentReview.jsx`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10342342342342342 - nodes in this community are weakly interconnected._
- **Why does `Roles and Permissions` connect `config/supabase.js` to `Student Bazaar`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Should `backend/package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.11688311688311688 - nodes in this community are weakly interconnected._
- **Should `projectController.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._