RU Novel – Frontend Documentation
=================================

This document is a **concise, non‑repeating** description of:

- The main **pages (routes)** in the app.
- The different **account types**.
- The **buttons in the UI**, with:
  - **Where** they appear in the frontend (position/area).
  - The **link/route** they navigate to.
  - The **function** they perform.

You can copy this file into Word and keep the headings/tables.

---

1. Pages / Routes (High‑Level)
------------------------------

Routing is defined in `frontend/src/App.js` using React Router. There are ~100 `<Route>` entries. They group into:

- **Public / Guest pages**
  - `/` – Home page (hero banner, featured fictions, lists).
  - `/fictions/best-rated`, `/fictions/trending`, `/fictions/active-popular`, `/fictions/complete`, `/fictions/weekly-popular`, `/fictions/latest-updates`, `/fictions/new`, `/fictions/rising-stars`, `/fictions/writathon`, `/fictions/search`.
  - `/fiction/:id/:title` – Fiction detail.
  - `/fiction/:fictionId/:fictionTitle/chapter/:chapterId/:chapterTitle` – Chapter reader.
  - `/forums` – Forums.
  - `/user/memberlist` – Member list.
  - `/login`, `/register`, `/forgot-password`, `/reset-password/:token` – Auth pages.
  - `/tos`, `/privacypolicy`, `/cookiepolicy`, `/dmca` – Legal.
  - `/blog`, `/support/knowledgebase` and its sub‑articles, `/support/suggestions`, `/support/status`.
  - `/ads/author` – Ads for authors.

- **User account pages**
  - `/profile`, `/account` – Profile and account overview.
  - `/account/changeemail`, `/account/changepassword`, `/account/twofactorauthentication`,
    `/account/externallogins`, `/account/download`, `/account/delete`,
    `/account/notifications`, `/account/signature`.
  - `/my/follows`, `/my/favorites`, `/my/readlater`, `/my/history`, `/my/comments`.
  - Messaging: `/messages`, `/private/send`, `/private/1` (inbox), `/private/2` (sent),
    `/private/3` (drafts), `/private/4` (trash).
  - `/bookshelf`.

- **Author pages**
  - `/author-dashboard` – Author control panel (uses components like `AuthorDashboard` + `SubmitFiction`).
  - `/submit-chapter/:fictionId` – Submit chapter to a fiction.

- **Admin pages**
  - `/admin-dashboard` – Admin control panel.
  - `/admin/account`, `/admin/messages`, `/admin/private/1..4` – Admin-specific versions of account and messaging.
  - `/admin/fiction/:id/:title` and admin chapter routes – admin view of fictions/chapters.

- **Premium & Support**
  - `/premium`, `/manage-subscription` – Premium subscription and management.
  - `/support/ticket`, `/support/new-ticket` – Support tickets.
  - Several “report *” pages in the knowledge base (bug, ad, interaction).

---

2. Account Types
----------------

User records (backend `User` model) have:

- `role`: `"author"` (default), `"moderator"`, `"admin"`.
- `status`: `"active"` or `"blocked"`.

Effective account types:

- **Guest**
  - Not logged in (no `authtoken`).
  - Can browse public pages.
  - When they click actions that require login (e.g., Write, Support tickets), they are redirected to `/login`.

- **Author**
  - `role = "author"`, `status = "active"`.
  - Can use user account pages, messaging, bookshelf.
  - Can access `/author-dashboard`, submit fictions and chapters.

- **Moderator**
  - `role = "moderator"`.
  - Treated as admin for many protected routes (`isAdmin` checks in `App.js`).
  - Has dashboard and moderation tools.

- **Admin**
  - `role = "admin"`.
  - Has full admin dashboard, user management, ad and border management, suggestions/tickets, etc.

---

3. Buttons – Position, Link, Function
-------------------------------------

### 3.1 Global Header (top of almost all pages)

Component: `Header.js` + `Navbar.js`.

| Area / Position                 | Label / Icon         | Route / Action                       | Visible For                | Function                                                                 |
|---------------------------------|----------------------|--------------------------------------|----------------------------|--------------------------------------------------------------------------|
| Top left logo                   | RU Novel logo       | `/`                                  | Everyone                   | Go to home page.                                                         |
| Main nav – first item           | **Read** (dropdown) | See items below                      | Everyone                   | Show reading lists and search options.                                   |
| Read dropdown                   | Best Rated          | `/fictions/best-rated`               | Everyone                   | List best-rated fictions.                                                |
| Read dropdown                   | Trending            | `/fictions/trending`                 | Everyone                   | List trending fictions.                                                  |
| Read dropdown                   | Ongoing Fictions    | `/fictions/active-popular`           | Everyone                   | List ongoing popular fictions.                                           |
| Read dropdown                   | Complete            | `/fictions/complete`                 | Everyone                   | List completed fictions.                                                 |
| Read dropdown                   | Popular this week   | `/fictions/weekly-popular`           | Everyone                   | Weekly popular fictions.                                                 |
| Read dropdown                   | Latest Updates      | `/fictions/latest-updates`           | Everyone                   | Recently updated fictions.                                               |
| Read dropdown                   | Newest Fictions     | `/fictions/new`                      | Everyone                   | Newest fictions.                                                         |
| Read dropdown                   | Rising Stars        | `/fictions/rising-stars`             | Everyone                   | Rising stars fictions.                                                   |
| Read dropdown                   | Writathon           | `/fictions/writathon`                | Everyone                   | Writathon list/page.                                                     |
| Read dropdown                   | Search              | `/fictions/search`                   | Everyone                   | Advanced fiction search listing.                                         |
| Main nav                        | **Write**           | `/author-dashboard` or `/admin-dashboard` or `/login` | Logged-in author/admin/mod, or guest | If logged in: go to appropriate dashboard; if not, go to login.         |
| Main nav                        | Forums              | `/forums`                            | Everyone                   | Go to forums home.                                                       |
| Main nav                        | Member List         | `/user/memberlist`                   | Everyone                   | View list of site members.                                               |
| Main nav – Support dropdown     | Knowledge Base      | `/support/knowledgebase`             | Everyone                   | Open knowledge base index.                                               |
| Support dropdown                | Suggestions         | `/support/suggestions`               | Everyone                   | Suggestions section.                                                     |
| Support dropdown                | Community Help      | `/forums`                            | Everyone                   | Shortcut to forums for help.                                             |
| Support dropdown                | Support Tickets     | `/support/ticket` (login required)   | Logged-in users            | View/create support tickets (if guest, routed via handler to login).    |
| Support dropdown                | Status              | `/support/status`                    | Everyone                   | Show site/system status page.                                            |
| Main nav                        | Premium             | `/premium`                           | Everyone                   | Premium subscription info / purchase page.                               |
| Top-right (beside search)       | Notifications (bell)| `/private/1`                         | Logged-in users            | Open private messages (notifications) inbox.                             |
| Top-right (beside notifications)| Messages (envelope)| Toggle dropdown (no route)           | Logged-in users            | Show inline list of recent messages using `Message` component.           |
| Top-right profile area          | Avatar + username   | Dropdown menu                        | Logged-in users            | Open profile actions list (see below).                                   |
| Profile dropdown                | My Profile          | `/profile`                           | Logged-in users            | View personal profile page.                                              |
| Profile dropdown                | Dashboard           | `/author-dashboard` or `/admin-dashboard` | Logged-in users      | Go to Author / Admin / Moderator dashboard depending on role.           |
| Profile dropdown                | Inbox               | `/private/1`                         | Logged-in users            | Private message inbox.                                                   |
| Profile dropdown                | Follow List         | `/my/follows`                        | Logged-in users            | View fictions/authors you follow.                                        |
| Profile dropdown                | Read Later          | `/my/readlater`                      | Logged-in users            | View items pinned for later reading.                                     |
| Profile dropdown                | Favorites           | `/my/favorites`                      | Logged-in users            | View favourite fictions.                                                 |
| Profile dropdown                | History             | `/my/history`                        | Logged-in users            | Reading history.                                                         |
| Profile dropdown                | Settings            | `/account`                           | Logged-in users            | Account settings hub.                                                    |
| Profile dropdown                | Log Out             | Clears tokens + `/`                  | Logged-in users            | Log out of the site and return to home.                                  |
| Top-right (when logged out)     | Log In              | `/login`                             | Guests                     | Navigate to login page.                                                  |

Search bar:

| Area / Position           | Label / Icon     | Route / Action | Visible For | Function                                        |
|---------------------------|------------------|----------------|------------|-------------------------------------------------|
| Right side of navbar     | Search field     | `/search`      | Everyone   | Type title; on submit, set Redux search query and go to search result page. |

### 3.2 Home Page Content (within `/`)

Component: `HomePageContent.js` and nested cards.

| Position              | Element / Label | Route / Action                        | Function                                           |
|-----------------------|-----------------|----------------------------------------|----------------------------------------------------|
| Main hero banner      | Learn More      | To an info or feature page (see component props) | Show more details about the highlighted feature.  |
| Featured fiction cards| Title / cover   | `/fiction/:id/:title`                 | Open individual fiction detail.                    |
| “See more” style links| Various lists   | Appropriate `/fictions/*` routes      | Jump to the relevant fiction list page.            |

### 3.3 Auth Pages (Login / Register / Forgot Password)

Component: `LoginForm.js` under `Login.js`.

| Position          | Button / Link                   | Route / Action                               | Function                                                                 |
|-------------------|----------------------------------|----------------------------------------------|--------------------------------------------------------------------------|
| Social login area | Sign in with Google             | `http://localhost:5001/auth/google/callback` | Start Google OAuth login flow.                                          |
| Social login area | Sign in with Facebook           | `http://localhost:5001/auth/facebook/callback` | Start Facebook OAuth login flow.                                      |
| Social login area | Sign in with Microsoft          | `/error`                                     | Currently navigates to error placeholder.                               |
| Form area         | Sign In                         | POST `/api/login` then redirect              | Authenticate; set tokens; route to admin dashboard (if admin/mod) or `/`. |
| Form links        | Forgot your password?           | `/forgot-password`                           | Go to forgot password page.                                             |
| Form links        | Create a new account            | `/register`                                  | Go to registration page.                                               |

Registration / reset pages have standard **Submit** buttons that POST to `createUser`, `forgotPassword`, and `resetPassword` endpoints respectively.

### 3.4 Author Dashboard – Submit Fiction

Component: `SubmitFiction.js`, visible in `/author-dashboard`.

| Position        | Control / Button       | Route / Action                         | Function                                                                 |
|-----------------|------------------------|----------------------------------------|--------------------------------------------------------------------------|
| Cover image     | File input             | Upload to Firebase Storage             | Upload and set fiction cover image (`imageURL`).                         |
| Title           | Text input             | Updates local state                    | Set fiction title.                                                       |
| Synopsis        | TinyMCE editor         | Updates local `synopsis` state         | Write detailed synopsis in rich text.                                    |
| Genres section  | Genre checkboxes       | Updates `formData.genres`              | Choose one or more genres; required.                                     |
| Genres section  | `?` icons              | Native `title` text                    | Show description for each genre on hover.                                |
| Tags section    | Tag checkboxes         | Updates `formData.tags`                | Choose tags; required.                                                   |
| Tags section    | `?` icons              | Native `title` text                    | Show description for each tag on hover.                                  |
| Content warnings| Checkboxes             | Updates `formData.warnings`            | Select any relevant content warnings.                                    |
| Chapter title   | Text input             | Updates `formData.chapters[0].title`   | Set title of the first chapter.                                         |
| Chapter content | TinyMCE editor         | Updates `formData.chapters[0].content` | Write content of the first chapter.                                     |
| Fanfiction      | Checkbox               | `ownershipProof` flag                  | Mark story as fanfiction (uses someone else’s IP).                       |
| Manual Release  | Checkbox               | `manualRelease` flag                   | Indicate manual release handling.                                        |
| Submit button   | Submit                 | POST `http://localhost:5001/api/submissions/add` | Validate required fields; submit fiction & first chapter; on success toast + redirect to `/`. |

### 3.5 Author – Submit Chapter

Component: `SubmitChapter.js`, mounted at `/submit-chapter/:fictionId`.

| Position        | Control / Button   | Route / Action                 | Function                                                 |
|-----------------|--------------------|--------------------------------|----------------------------------------------------------|
| Chapter title   | Text input         | Local state                    | Set new chapter title.                                  |
| Chapter content | TinyMCE editor     | Local state                    | Write chapter content.                                  |
| Submit          | Button             | POST to chapter submit endpoint| Add chapter to a submission/fiction (subject to review).|

### 3.6 User Account & Messaging

Account overview pages (e.g. `/account`, `/profile`, `/account/*`) use standard buttons/links:

| Page / Section             | Button / Link                | Route / Action                      | Function                                               |
|----------------------------|------------------------------|-------------------------------------|--------------------------------------------------------|
| Account overview           | Change email                 | `/account/changeemail`             | Open change email form.                                |
|                            | Change password              | `/account/changepassword`          | Open change password form.                             |
|                            | Two-factor auth              | `/account/twofactorauthentication` | Manage 2FA options.                                    |
|                            | External logins              | `/account/externallogins`          | Link/unlink Google/Facebook accounts.                  |
|                            | Download account             | `/account/download`                | Request account data download.                         |
|                            | Delete account               | `/account/delete`                  | Start delete-account flow.                             |
|                            | Notification options         | `/account/notifications`           | Configure email/site notifications.                    |
|                            | Signature                    | `/account/signature`               | Edit forum/message signature.                          |
| Messaging (header or menu) | Compose                      | `/private/send`                    | New private message form.                              |
|                            | Inbox                        | `/private/1`                       | View received messages.                                |
|                            | Sent items                   | `/private/2`                       | View sent messages.                                    |
|                            | Drafts                       | `/private/3`                       | View draft messages.                                   |
|                            | Trashcan                     | `/private/4`                       | View deleted messages.                                 |

### 3.7 Admin Dashboard (High-Level Buttons)

Admin-specific components (like `AdminDashboardPage`, `AdminHeader`, `AdminHeaders`) expose more actions; exact UI is spread across multiple sub‑panels, but core buttons are:

| Area / Position      | Button / Link             | Route / Action                      | Function                                                             |
|----------------------|---------------------------|-------------------------------------|----------------------------------------------------------------------|
| Admin header top right| Hi, username / avatar   | Dropdown or sidebar                 | Access quick admin menu (messages, account, logout).                |
| Admin header         | Sign Out                  | Clears tokens, `forceLoggedOut`, `/`| Log out admin, return to home.                                      |
| User management panel| Add User                  | POST `/api/add-users`               | Create new user with given role/status.                             |
|                      | Update User               | PUT `/api/update-userinfo/:id`      | Edit existing user info.                                            |
|                      | Delete Users              | POST `/api/delete-users`            | Bulk delete selected users.                                         |
|                      | Block Users               | POST `/api/block-users`             | Block selected users by email.                                      |
|                      | Unblock Users             | POST `/api/unblock-users`           | Unblock selected users.                                             |
| Suggestions/Tickets  | Delete selected tickets   | POST `/api/delete/tickets`          | Remove selected support tickets.                                    |
|                      | Delete selected suggestions| POST `/api/delete/suggestions`      | Remove selected suggestions.                                        |
| Ads management       | Create Ad                 | POST `/api/advertisment`            | Add advertisement (id, title, image).                               |
|                      | Update Ad                 | PUT `/api/update/ads`               | Edit existing advertisement.                                        |
|                      | Delete Ad content         | PUT `/api/delete/ads`               | Clear title/image/link for ad slot.                                 |
| Borders management   | Add Border                | POST `/api/add-border`              | Add new profile picture border.                                     |
|                      | Delete Border             | DELETE `/api/delete-border/:id`     | Remove a border by id.                                              |

### 3.8 Support & Ticketing

| Page / Position              | Button / Link          | Route / Action                | Function                                                      |
|------------------------------|------------------------|-------------------------------|---------------------------------------------------------------|
| Support homepage             | Knowledgebase links    | `/support/knowledgebase/*`   | Open articles about ratings, reporting, etc.                  |
| Suggestions page             | Create idea            | `/create/idea` (requires login) | Create new suggestion/idea.                                |
| Ticket pages                 | Create support ticket  | `/support/new-ticket`        | Submit new support ticket when logged in.                     |
| KB report pages              | Report bug / ad / interaction | POST to matching backend endpoints | Submit various report types to staff.             |

---

4. How to Extend This Document
------------------------------

- To add **new pages**, append them to section **1. Pages / Routes**.
- To add **new buttons**, add new rows to the appropriate table in section **3** with:
  - Area/position.
  - Button label or icon.
  - Route or backend endpoint.
  - Short description of what it does and for which account types it is visible.

RU Novel – Project Documentation
================================

This document summarizes the structure and behavior of the RU Novel project. You can open this file directly in VS Code / Cursor, or copy it into Microsoft Word or Google Docs.

---

1. Pages / Routes Overview
--------------------------

Routing is defined in `frontend/src/App.js` using React Router. There are **about 100 distinct routes/pages** in the application. They fall into these main groups:

- **Public / Guest pages**
  - `/` – Home page (hero banner, featured content, listings).
  - `/fictions`, `/fictions/*` – Fiction lists (best-rated, trending, ongoing, complete, weekly popular, latest updates, new, rising stars, writathon, search).
  - `/fiction/:id/:title` – Fiction detail page.
  - `/fiction/:fictionId/:fictionTitle/chapter/:chapterId/:chapterTitle` – Chapter reading page.
  - `/forums`, `/user/memberlist` – Forums and member list.
  - `/login`, `/register`, `/forgot-password`, `/reset-password/:token` – Auth pages.
  - `/tos`, `/privacypolicy`, `/cookiepolicy`, `/dmca` – Legal/Policy pages.
  - `/blog`, `/support/knowledgebase/*`, `/support/suggestions`, `/support/status` – Knowledge base and blog.
  - `/ads/author` – Ads for authors.

- **User account pages**
  - `/profile`, `/account` – Profile and account overview.
  - `/account/changeemail`, `/account/changepassword`, `/account/twofactorauthentication`, `/account/externallogins`, `/account/download`, `/account/delete`, `/account/notifications`, `/account/signature`.
  - `/my/follows`, `/my/favorites`, `/my/readlater`, `/my/history`, `/my/comments`.
  - `/messages`, `/private/send`, `/private/1`, `/private/2`, `/private/3`, `/private/4` – Private messaging.
  - `/bookshelf` – Bookshelf.

- **Author-specific pages**
  - `/author-dashboard` – Author dashboard (main author control panel).
  - `/submit-chapter/:fictionId` – Submit chapter for a fiction.
  - Submission / statistics helpers via components like `SubmitFiction`, `SubmitChapter`, `FictionStat`, etc. (mounted inside dashboard).

- **Admin-specific pages**
  - `/admin-dashboard` – Admin dashboard.
  - `/admin/account`, `/admin/messages`, `/admin/private/1..4` – Admin views for account info and messages.
  - `/admin/fiction/:id/:title` and admin chapter routes for moderation.
  - Admin versions of inbox/drafts/trashcan (`AdminInbox`, `AdminDrafts`, `AdminTrashcan`).
  - Admin account options / profile options pages.

- **Premium and subscription pages**
  - `/premium`, `/manage-subscription` – Premium subscription and management.

- **Support & ticketing**
  - `/support/ticket`, `/support/new-ticket` – Support tickets.
  - Various report pages: `/support/knowledgebase/report-a-bug`, `/support/knowledgebase/report-an-ad`, `/support/knowledgebase/report-a-user-interaction`.

The exact count of `<Route>` elements in `App.js` is **100**, but some map to the same React component with different URL params.

---

2. Account Types
----------------

Accounts are stored in the backend `User` model (`backend/model/user.js` / `backend/src/models/user.js`) with fields:

- `role` – string, default `"author"`.
- `status` – `"active"` or `"blocked"`.

The front-end and backend use these effective account types:

- **Guest (not logged in)**
  - No `authtoken` in `localStorage`.
  - Redux `isAuthenticated = false`, `user` is empty.
  - Can view public pages (home, fictions, forums, KB) but:
    - Cannot submit fiction or chapters.
    - Cannot post comments, reviews, private messages.
    - `Write` button sends user to login.

- **Author (default user)**
  - `role === "author"` and `status === "active"`.
  - Can:
    - Access `/author-dashboard`.
    - Submit new fictions (`SubmitFiction` component inside dashboard).
    - Submit new chapters (`SubmitChapter`).
    - Manage their own fiction list, bookshelf, follows, favorites, read-later, history.
    - Use messaging, support tickets, suggestions.

- **Moderator**
  - `role === "moderator"` and `status === "active"`.
  - Treated similar to admin in many guards (e.g., `isAdmin` check in `App.js` considers admin or moderator).
  - Has elevated access to admin-style dashboards and moderation tools.

- **Admin**
  - `role === "admin"` and `status === "active"`.
  - Can:
    - Access `/admin-dashboard`.
    - View and edit admin-only panels (user management, suggestions, tickets counts, ads management, borders, etc.).
    - Use admin message views and admin versions of private message folders.
    - Block/unblock users, manage user roles and status, manage advertisements and borders.

Authentication flow:

- On login (`LoginForm.js`):
  - Frontend POSTs to `POST http://localhost:5001/api/login`.
  - On success, it sets:
    - `localStorage.authtoken`
    - `localStorage.userEmail`
    - Redux `user` and `email`.
  - If `role` is admin/moderator and `status` is active, it navigates to `/admin-dashboard`.
  - Otherwise, navigates to `/`.

- On app startup (`App.js`):
  - If both `authtoken` and `userEmail` exist and user was not force-logged-out, it:
    - Marks Redux as authenticated.
    - Calls `POST /api/token` to fetch full user data.

- On logout (main header, user dashboard header, admin headers):
  - Clears `authtoken`, `userEmail`, `adminLogin`.
  - Dispatches `setLogout(false)` which clears Redux `user` and `isAuthenticated`.
  - Sets `forceLoggedOut = '1'` to avoid unintended auto-login.
  - Navigates back to `/`.

---

3. Buttons and Their Functions – By Area & Account
--------------------------------------------------

Below is a practical grouping. It focuses on **visible navigation and action buttons**, not every small inline link inside text.

### 3.1 Global Header (`Header.js`, shown on most pages)

Visible for: **guest, author, moderator, admin**.

- **Logo (RU Novel)**  
  - Click → navigate to `/` (home page).

- **Navigation bar (in `Navbar.js`)**
  - **Read** (dropdown)
    - **Best Rated** → `/fictions/best-rated`
    - **Trending** → `/fictions/trending`
    - **Ongoing Fictions** → `/fictions/active-popular`
    - **Complete** → `/fictions/complete`
    - **Popular this week** → `/fictions/weekly-popular`
    - **Latest Updates** → `/fictions/latest-updates`
    - **Newest Fictions** → `/fictions/new`
    - **Rising Stars** → `/fictions/rising-stars`
    - **Writathon** → `/fictions/writathon`
    - **Search** → `/fictions/search`

  - **Write**  
    - If logged in as **author** → `/author-dashboard`.  
    - If logged in as **admin/moderator** → `/admin-dashboard`.  
    - If **not logged in** → `/login`.

  - **Forums** → `/forums`
  - **Member List** → `/user/memberlist`

  - **Support** (dropdown)
    - **Knowledge Base** → `/support/knowledgebase`
    - **Suggestions** → `/support/suggestions`
    - **Community Help** → `/forums`
    - **Support Tickets** → `/support/ticket` (if not logged in, clicks are redirected via handler to `/login`)
    - **Status** → `/support/status`

  - **Premium** → `/premium` (if not logged in, routed to `/login` first in some flows).

- **Search bar**
  - Text input: “Search title…”  
  - Submit button (magnifying glass icon) → sets Redux `searchQuery` and navigates to `/search`.

- **Notifications (bell icon)**  
  - Click → `/private/1` (or to admin equivalents for admin header components).

- **Messages (envelope icon)** – only visible when logged in  
  - Toggles messages dropdown (`Message` component) listing recent messages.

- **Profile dropdown (avatar + username) – logged-in only**
  - **My Profile** → `/profile`
  - **Author/Admin/Moderator Dashboard**  
    - Author → `/author-dashboard`  
    - Admin/Moderator → `/admin-dashboard`
  - **Inbox** → `/private/1`
  - **Follow List** → `/my/follows`
  - **Read Later** → `/my/readlater`
  - **Favorites** → `/my/favorites`
  - **History** → `/my/history`
  - **Settings** → `/account`
  - **Log Out** → logs out (clears tokens) and goes to `/`.

- **Log In button – guest only**
  - Replaces avatar and dropdown when not authenticated.
  - Click → `/login`.

### 3.2 Home Page (`HomePage.js` + `HomePageContent.js`)

Visible for: **all users**.

Main interactive buttons:

- **Hero “Learn More” / call-to-action buttons**  
  - Typically route to additional information pages or feature sections (exact links from `HomePageContent.js`).

- **Carousel navigation arrows / dots**  
  - Change featured fiction slides.

- **Item cards (fictions, updates, etc.)**
  - Clicking a title / cover → `/fiction/:id/:title` or relevant detail page.

### 3.3 Login & Register

#### Login page (`Login.js` + `LoginForm.js`)

- **Sign in with Google** → redirects to `http://localhost:5001/auth/google/callback` (OAuth).
- **Sign in with Facebook** → redirects to `http://localhost:5001/auth/facebook/callback`.
- **Sign in with Microsoft** → currently navigates to `/error`.
- **Email & Password fields** – standard form entries.
- **Sign In button**
  - Enabled only when validation passes.
  - On submit:
    - Calls `POST /api/login`.
    - On success, stores `authtoken`, `userEmail`, Redux `user`.
    - Redirects:
      - Admin / moderator / active user → `/admin-dashboard`.
      - Others → `/`.
    - On failure → shows error notification.
- **Forgot your password?** → `/forgot-password`
- **Create a new account** → `/register`

#### Register page (`SignUp` and related components)

- Standard registration fields + Submit → create user via backend `createUser`.
- Success: user becomes an **author** (`role: "author"`).

### 3.4 Author Dashboard (`AuthorDashboardPage.js` + `AuthorDashboard` / `SubmitFiction`)

Visible for: **author, admin, moderator** (but mainly for author).

Key sections and buttons:

- **“Submit your fiction” page (`SubmitFiction` component)**:
  - **Upload cover image** – file input → uploaded to Firebase Storage.
  - **Title** – text input.
  - **Synopsis** – TinyMCE editor (`Editor`).
  - **Genres** – multiple checkboxes; each with an info icon (`?`) showing description via `title` attribute.
  - **Tags** – multiple checkboxes with info icons.
  - **Content Warnings** – checkboxes.
  - **Chapter Title** – text input.
  - **Chapter Content** – TinyMCE editor.
  - **Fanfiction / manual release checkboxes** – optional.
  - **Submit** button
    - Disabled until required fields are filled (image, title, synopsis, at least one genre, at least one tag, chapter title, chapter content).
    - On click:
      - Validates fields; scrolls to first missing field if invalid.
      - Builds `FormData` with all fields, POSTs to `http://localhost:5001/api/submissions/add`.
      - On success: toast “Fiction submitted successfully!” and redirects to `/` after a delay.

- **“Submit chapter” (`SubmitChapter` component)**:
  - **Chapter Title** and **Chapter Content** editors.
  - **Submit** button → POST to backend to append chapter to existing fiction (through submission/review flow).

### 3.5 Admin Dashboard (`AdminDashboardPage.js` and associated components)

Visible for: **admin, moderator**.

Common buttons:

- **Sidebar / header actions** (exact layout depends on `AdminDashboardPage`):
  - **User Management buttons**
    - Block/Unblock user → call `blockUser` / `unblockUser` endpoints.
    - Add user → `addUser` endpoint, creating users with chosen role and status.
    - Update user details → `updateUser`.
    - Delete users → `deleteUsers`.
  - **Suggestions & Tickets**
    - View recent suggestions / tickets.
    - Count cards for suggestions, tickets, fictions, users (from `count*` endpoints).
    - Delete selected tickets and suggestions.
  - **Advertisements**
    - Add new ad → `advertisment` endpoint (title + image).
    - Update ad → `updateAds`.
    - Delete ad → `deleteAds`.
  - **Borders**
    - Get borders by tag (level/premium).
    - Add new border, update or delete borders.
  - **Messages**
    - View/send messages with various status (sent/draft/trash).
    - Update message status and delete messages.

- **Admin logout buttons** (in `AdminHeader`, `AdminHeaders`):
  - Behave like user logout but route back to `/` and clear admin tokens.

### 3.6 Account & Settings Pages

Visible for: **logged-in users** (mostly authors, but admin has dedicated admin versions).

From the main profile dropdown:

- **Account (`/account`)**
  - Buttons/links:
    - Change email → `/account/changeemail`
    - Change password → `/account/changepassword`
    - Two-factor authentication → `/account/twofactorauthentication`
    - External logins → `/account/externallogins`
    - Download account → `/account/download`
    - Delete account → `/account/delete`
    - Notification options → `/account/notifications`
    - Signature → `/account/signature`

- **Notification Threads / List**
  - `/notifications/threads` and `/notifications/list` – primarily navigation/listing, with links to thread details.

### 3.7 Messaging

Visible for: **logged-in users/admins**.

- **Messages menu**
  - Buttons for:
    - **Compose** (`/private/send`) – new message.
    - **Inbox** (`/private/1`) – incoming messages.
    - **Sent items** (`/private/2`).
    - **Drafts** (`/private/3`).
    - **Trashcan** (`/private/4`).
  - Each listing row includes buttons/links to:
    - Open message.
    - Change status (sent/draft/trash).
    - Delete message.

### 3.8 Support & Tickets

Visible for: **all users**; actions restricted to logged-in accounts.

- **Create support ticket (`/support/ticket`, `/support/new-ticket`)**
  - Form inputs for title, category, description, etc.
  - **Submit** button:
    - If logged in → POSTs to ticket endpoint and shows success.
    - If not logged in → text saying “You need to be logged in…” and no submission.

- **Report interaction / bug / ad pages**
  - Each page contains a structured form:
    - Email / username fields (autofilled for logged-in users).
    - Reason / description fields.
    - **Submit** button → calls respective `report*` backend endpoints.

---

4. Summary of Major Buttons & Behavior (Checklist Style)
--------------------------------------------------------

For quick reference, here are the **most important buttons** and their behavior:

- **Global**
  - `Logo` → `/`
  - `Read > *` → various `/fictions/*` lists.
  - `Write` → `/author-dashboard` (author) or `/admin-dashboard` (admin/mod) or `/login` (guest).
  - `Forums` → `/forums`
  - `Member List` → `/user/memberlist`
  - `Support > Knowledge Base` → `/support/knowledgebase`
  - `Support > Support Tickets` → `/support/ticket` (requires login).
  - `Premium` → `/premium`
  - `Search submit` → `/search`
  - `Notifications` (bell) → `/private/1`
  - `Profile > Log Out` → clear auth, go to `/`
  - `Log In` (top right) → `/login`

- **Auth**
  - `LoginForm > Sign In` → POST `/api/login` → `/admin-dashboard` or `/`
  - `LoginForm > Google / Facebook` → OAuth redirects → `/` or `/google/account` / `/facebook/account`
  - `Forgot password` button → `/forgot-password`
  - `Register` button → `/register`

- **Author**
  - `Submit Fiction > Submit` → POST `/api/submissions/add` → toast + redirect `/`
  - `Submit Chapter > Submit` → POST relevant chapter endpoint.

- **Admin**
  - `Admin dashboard` buttons for:
    - Blocking/unblocking users.
    - Adding/updating/deleting users.
    - Creating/updating/deleting ads and borders.
    - Managing suggestions and tickets.
  - `Admin headers > Sign Out` → clears auth and admin flags, go to `/`.

- **Support**
  - `Support ticket > Submit` → creates or updates ticket.
  - `Report bug / ad / interaction > Submit` → sends report to backend.

This document should give you (or anyone else) a solid understanding of:

- How many pages/routes exist and their broad categories.
- What account types exist and what they can do.
- Where the important buttons are and what actions they trigger.

You can now open this file in Word, reformat it, or extend it with screenshots as needed.

