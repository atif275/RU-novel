# RU Novel – Complete Website Overview

**Document Version:** 1.0  
**Last Updated:** March 2025  
**Format:** Professional (Word-compatible)

---

## Table of Contents

1. [Overall Project Overview](#1-overall-project-overview)
2. [Page-by-Page Breakdown](#2-page-by-page-breakdown)
3. [Buttons & Actions](#3-buttons--actions)
4. [Navigation Flow](#4-navigation-flow)
5. [Components Overview](#5-components-overview)
6. [State Management](#6-state-management)
7. [API Integration](#7-api-integration)
8. [UI/UX Behavior](#8-uiux-behavior)
9. [Special Features](#9-special-features)
10. [Document Notes](#10-document-notes)

---

## 1. Overall Project Overview

### 1.1 What the Website Does

**RU Novel** is a web-based platform for reading and publishing online fiction (novels, stories, and serialized content). It functions as both a reader-facing library and a creator-facing publishing hub. Users can browse and read fiction, follow authors, manage reading lists, and—if registered as authors—submit and manage their own stories. Administrators and moderators have access to dashboards for content moderation, user management, and platform configuration.

### 1.2 Purpose and Main Features

- **Reading Platform:** Browse fiction by genre, rating, trending status, completion status, and advanced search filters. Read chapters online with a dedicated chapter reader, leave reviews, rate stories, and interact via comments.
- **Author Tools:** Submit new fiction (with cover image, synopsis, genres, tags, and first chapter). Submit additional chapters to existing fiction. Access an author dashboard to view submissions, manage fictions, take notes, and participate in Writathon events.
- **User Accounts:** Create accounts (email/password or OAuth via Google/Facebook). Manage profile, notifications, external logins, two-factor authentication, and private messaging (inbox, sent, drafts, trash).
- **Community:** Forums for discussions, member list, support tickets, suggestions, and knowledge base articles.
- **Premium & Monetization:** Premium subscription (via YooMoney), advertisements, author-focused ad options, and donation features.
- **Admin & Moderation:** Admin dashboard for user management, submission approval/rejection, suggestions/tickets, UTM tags, borders, advertising, and transactions.
- **Support:** Knowledge base with extensive documentation, support tickets, report forms (bug, ad, user interaction), and a global chatbot widget for quick support.

---

## 2. Page-by-Page Breakdown

### 2.1 Home Page

| Attribute | Details |
|-----------|---------|
| **Route** | `/` |
| **Purpose** | Landing page showing featured content, hero banner, fiction lists (recommended, popular, rising stars, latest updates, best ongoing, best completed), and site navigation. |
| **Layout** | HomePage (header + navbar), HomePageContent (hero, sections), Footer, PostFooter |
| **UI Sections** | Hero banner/carousel; Recommended section; Popular This Week; Rising Stars; Latest Updates; Best Ongoing; Best Completed; Footer links; Post-footer content |

### 2.2 Authentication Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Login** | `/login` | Sign in via email/password or OAuth (Google, Facebook). | Minimal; centered form, social buttons |
| **Register** | `/register` | Create new account (email, password). | Minimal; registration form |
| **Forgot Password** | `/forgot-password` | Request password reset email. | Minimal; email input form |
| **Reset Password** | `/reset-password` or `/reset-password/:token` | Set new password using reset token. | Minimal; password form |
| **Google Account Setup** | `/google/account` | Complete profile for new OAuth users (e.g., username, avatar). | Minimal; configuration form |
| **Facebook Account Setup** | `/facebook/account` | Same as Google for Facebook OAuth. | Minimal; configuration form |
| **Signup Configuration** | `/signup/configuration` | Post-registration configuration. | Minimal; setup form |
| **Error** | `/error` | Placeholder error page (e.g., Microsoft login not implemented). | Minimal; error message |

### 2.3 Fiction Browsing Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Fiction List** | `/fictions` | General fiction listing. | HomePage, FictionList, Footer, PostFooter |
| **Best Rated** | `/fictions/best-rated` | Highest-rated fictions. | Same |
| **Trending** | `/fictions/trending` | Trending fictions. | Same |
| **Ongoing Popular** | `/fictions/active-popular` | Popular ongoing fictions. | Same |
| **Complete** | `/fictions/complete` | Completed fictions. | Same |
| **Popular This Week** | `/fictions/weekly-popular` | Weekly popular. | Same |
| **Latest Updates** | `/fictions/latest-updates` | Recently updated. | Same |
| **Newest** | `/fictions/new` | Newest fictions. | Same |
| **Rising Stars** | `/fictions/rising-stars` | Rising stars list. | Same |
| **Writathon** | `/fictions/writathon` | Writathon event fictions. | Same |
| **Search** | `/fictions/search`, `/fictions/advanced/search` | Search and advanced search. | Same |
| **Fiction Detail** | `/fiction/:id/:title` | Single fiction page: synopsis, stats, chapters, reviews, side panel. | HomePage, Fiction, Footer, PostFooter |
| **Chapter Reader** | `/fiction/:fictionId/:fictionTitle/chapter/:chapterId/:chapterTitle` | Read chapter content with navigation. | HomePage, Chapter, Footer, PostFooter |

### 2.4 Community & Support Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Forums** | `/forums` | Forum home (threads, categories). | HomePage, ForumsPage, Footer, PostFooter |
| **Member List** | `/user/memberlist` | List of site members. | Same |
| **Knowledge Base** | `/support/knowledgebase` | Support index. | Content-focused |
| **Knowledge Base Articles** | `/support/knowledgebase/*` | 30+ articles (ratings, rules, discovery, search, author dashboard, chapters, reviews, premium, reporting, etc.). | Content-focused |
| **Suggestions** | `/support/suggestions` | Community suggestions. | HomePage or content |
| **Status** | `/support/status` | Site status page. | Content-focused |
| **Contact Email** | `/contact/email` | Contact form. | Minimal |
| **Report Comment** | `/report/comment` | Report a comment. | Form |
| **Ads for Authors** | `/ads/author` | Author advertising info. | Content |

### 2.5 User Account Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Profile** | `/profile` | User profile view. | HomePage, Profile, Footer, PostFooter |
| **Account Overview** | `/account` | Account settings hub. | Same |
| **Profile Info** | `/account` (messages view) | Account options. | Same |
| **Change Email** | `/account/changeemail` | Change email form. | Same |
| **Change Password** | `/account/changepassword` | Change password form. | Same |
| **Two-Factor Auth** | `/account/twofactorauthentication` | 2FA management. | Same |
| **External Logins** | `/account/externallogins` | Link/unlink Google/Facebook. | Same |
| **Download Account** | `/account/download` | Request account data. | Same |
| **Delete Account** | `/account/delete` | Delete account flow. | Same |
| **Notifications** | `/account/notifications` | Notification preferences. | Same |
| **Signature** | `/account/signature` | Edit forum/message signature. | Same |
| **Reviews** | `/my/reviews` | User's reviews. | Same |
| **Follows** | `/my/follows` | Followed fictions/authors. | Same |
| **Favorites** | `/my/favorites` | Favorited fictions. | Same |
| **Read Later** | `/my/readlater` | Read-later list. | Same |
| **History** | `/my/history` | Reading history. | Same |
| **Comments** | `/my/comments` | User's comments. | Same |
| **Bookshelf** | `/bookshelf` | Personal bookshelf. | Same |
| **User CP** | `/my/usercp` | User control panel. | Same |
| **Notification Threads** | `/notifications/threads` | Notification threads. | Same |
| **Notification List** | `/notifications/list` | Notification list. | Same |

### 2.6 Messaging Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Compose** | `/private/send` | Compose new private message. | HomePage, Compose, Footer, PostFooter |
| **Inbox** | `/private/1` | Received messages. | Same |
| **Sent Items** | `/private/2` | Sent messages. | Same |
| **Drafts** | `/private/3` | Draft messages. | Same |
| **Trashcan** | `/private/4` | Deleted messages. | Same |
| **Messages Hub** | `/messages` | Messages overview. | Same |

### 2.7 Author Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Author Dashboard** | `/author-dashboard` | Author control panel: submissions, notes, Writathon, invitations, submit fiction, fictions list. | Sidebar + Header + content + Footer |
| **Submit Chapter** | `/submit-chapter/:fictionId` | Add new chapter to a fiction. | Header + form |

### 2.8 Admin Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Admin Dashboard** | `/admin-dashboard` | Admin control panel: submissions, notes, UTM tags, employees, advertising, transactions, borders. | AdminSidebar + AdminHeader + content |
| **Admin Account** | `/admin/account` | Admin account options. | AdminPageHeader + content |
| **Admin Messages** | `/admin/messages` | Admin messages overview. | Same |
| **Admin Inbox** | `/admin/private/1` | Admin inbox. | Same |
| **Admin Sent** | `/admin/private/2` | Admin sent items. | Same |
| **Admin Drafts** | `/admin/private/3` | Admin drafts. | Same |
| **Admin Trash** | `/admin/private/4` | Admin trash. | Same |
| **Admin Fiction** | `/admin/fiction/:id/:title` | Moderation view of fiction. | AdminPageHeader + content |
| **Admin Chapter** | `/admin/fiction/:fictionId/:fictionTitle/chapter/:chapterId/:chapterTitle` | Moderation view of chapter. | Same |
| **Submission Fiction** | `/submission/fiction/:id/:title` | Submission review view. | AdminFiction |

### 2.9 Premium & Support Tickets

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| **Premium** | `/premium` | Premium subscription info and purchase. | HomePage + content + Footer |
| **Manage Subscription** | `/manage-subscription` | Manage existing subscription. | Same |
| **Support Tickets** | `/support/ticket` | List support tickets. | Content (login required) |
| **New Ticket** | `/support/new-ticket` | Create new support ticket. | Form |
| **Create Idea** | `/create/idea` | Submit suggestion/idea. | Form (login required) |
| **Comments/Reply** | `/comments`, `/reply` | Comment/reply flows. | Content |

### 2.10 Legal & Policy Pages

| Page | Route | Purpose |
|------|-------|---------|
| **Terms of Service** | `/tos` | Terms of service. |
| **Privacy Policy** | `/privacypolicy` | Privacy policy. |
| **Cookie Policy** | `/cookiepolicy` | Cookie policy. |
| **DMCA** | `/dmca` | DMCA information. |

### 2.11 Report Pages (Knowledge Base)

| Page | Route | Purpose |
|------|-------|---------|
| **Report Bug** | `/support/knowledgebase/report-a-bug` | Report a bug. |
| **Report Ad** | `/support/knowledgebase/report-an-ad` | Report an advertisement. |
| **Report Interaction** | `/support/knowledgebase/report-a-user-interaction` | Report user interaction. |
| **Site Loading Slowly** | `/support/knowledgebase/site-loading-slowly` | Report slow loading. |

---

## 3. Buttons & Actions

### 3.1 Global Header (Top Bar)

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| RU Novel Logo | Top left | Navigate to `/` | — |
| Read (dropdown) | Navbar | Expand reading lists menu | — |
| Best Rated | Read dropdown | Navigate to `/fictions/best-rated` | — |
| Trending | Read dropdown | Navigate to `/fictions/trending` | — |
| Ongoing Fictions | Read dropdown | Navigate to `/fictions/active-popular` | — |
| Complete | Read dropdown | Navigate to `/fictions/complete` | — |
| Popular This Week | Read dropdown | Navigate to `/fictions/weekly-popular` | — |
| Latest Updates | Read dropdown | Navigate to `/fictions/latest-updates` | — |
| Newest Fictions | Read dropdown | Navigate to `/fictions/new` | — |
| Rising Stars | Read dropdown | Navigate to `/fictions/rising-stars` | — |
| Writathon | Read dropdown | Navigate to `/fictions/writathon` | — |
| Search | Read dropdown | Navigate to `/fictions/search` | — |
| Write | Navbar | Author → `/author-dashboard`; Admin/Mod → `/admin-dashboard`; Guest → `/login` | — |
| Forums | Navbar | Navigate to `/forums` | — |
| Member List | Navbar | Navigate to `/user/memberlist` | — |
| Support (dropdown) | Navbar | Expand support menu | — |
| Knowledge Base | Support dropdown | Navigate to `/support/knowledgebase` | — |
| Suggestions | Support dropdown | Navigate to `/support/suggestions` | — |
| Community Help | Support dropdown | Navigate to `/forums` | — |
| Support Tickets | Support dropdown | Navigate to `/support/ticket` (redirect to login if guest) | — |
| Status | Support dropdown | Navigate to `/support/status` | — |
| Premium | Navbar | Navigate to `/premium` | — |
| Search input | Right side of navbar | Enter query, submit | Redux `setSearchQuery`, navigate to `/search` |
| Advanced Search icon | Beside search | Navigate to `/fictions/advanced/search` | — |
| Notifications (bell) | Top right | Navigate to `/private/1` | — |
| Messages (envelope) | Top right | Toggle messages dropdown | `POST /api/header/messages` (fetch recent) |
| Avatar + username | Top right (logged in) | Open profile dropdown | — |
| My Profile | Profile dropdown | Navigate to `/profile` | — |
| Dashboard | Profile dropdown | Navigate to `/author-dashboard` or `/admin-dashboard` | — |
| Inbox | Profile dropdown | Navigate to `/private/1` | — |
| Follow List | Profile dropdown | Navigate to `/my/follows` | — |
| Read Later | Profile dropdown | Navigate to `/my/readlater` | — |
| Favorites | Profile dropdown | Navigate to `/my/favorites` | — |
| History | Profile dropdown | Navigate to `/my/history` | — |
| Settings | Profile dropdown | Navigate to `/account` | — |
| Log Out | Profile dropdown | Clear tokens, Redux logout, navigate to `/` | `setLogout`, clear `authtoken`, `userEmail`, `adminLogin` |
| Log In | Top right (guest) | Navigate to `/login` | — |

### 3.2 Home Page Content

| Element | Location | Action | API / State |
|---------|----------|--------|-------------|
| Learn More | Hero banner | Navigate to feature/info page | — |
| Fiction cards | Featured sections | Navigate to `/fiction/:id/:title` | — |
| See more links | Section footers | Navigate to relevant `/fictions/*` route | — |
| Carousel arrows/dots | Hero carousel | Change slide | Local state |

### 3.3 Login Page

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Sign in with Google | Social area | Redirect to `/auth/google` | OAuth |
| Sign in with Facebook | Social area | Redirect to `/auth/facebook` | OAuth |
| Sign in with Microsoft | Social area | Navigate to `/error` | — |
| Email field | Form | Input email | Local state |
| Password field | Form | Input password | Local state |
| Sign In | Form | Submit login | `POST /api/login`; store `authtoken`, `userEmail`; Redux `setUser`, `setEmail`, `setIsAuthenticated`; redirect to `/admin-dashboard` or `/` |
| Forgot your password? | Form link | Navigate to `/forgot-password` | — |
| Create a new account | Form link | Navigate to `/register` | — |

### 3.4 Author Dashboard – Submit Fiction

| Control / Button | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Cover image upload | Top of form | File input → upload to Firebase | `imageURL` state |
| Title input | Form | Set fiction title | `formData.title` |
| Synopsis | TinyMCE editor | Set synopsis | `formData.synopsis` |
| Genre checkboxes | Form | Select genres (required) | `formData.genres` |
| Genre info (?) | Each genre | Show description on hover | `title` attribute |
| Tag checkboxes | Form | Select tags (required) | `formData.tags` |
| Tag info (?) | Each tag | Show description on hover | `title` attribute |
| Content warnings | Form | Select warnings | `formData.warnings` |
| Chapter title | Form | Set first chapter title | `formData.chapters[0].title` |
| Chapter content | TinyMCE editor | Set first chapter content | `formData.chapters[0].content` |
| Fanfiction checkbox | Form | Mark as fanfiction | `ownershipProof` |
| Manual Release checkbox | Form | Manual release flag | `manualRelease` |
| Submit | Form bottom | Validate and submit | `POST /api/submissions/add`; toast; redirect to `/` |

### 3.5 Submit Chapter

| Control / Button | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Chapter title | Form | Set chapter title | Local state |
| Chapter content | TinyMCE editor | Set chapter content | Local state |
| Submit | Form | Submit chapter | `POST /api/chapters/add` or `POST /api/bookthreads/update-chapter` |

### 3.6 Fiction Detail Page

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Star rating | Side panel | Rate fiction | `POST /api/book/:bookName/rate` |
| Favorite | Side panel | Add/remove favorite | `POST /api/user/favorite`, `POST /api/user/removefavorite` |
| Follow | Side panel | Follow/unfollow | `POST /api/user/follow`, `POST /api/user/unfollow` |
| Read Later | Side panel | Add/remove read later | `POST /api/user/readlater`, `POST /api/user/removereader` |
| Not Interested | Side panel | Mark not interested | `POST /api/user/notinterested`, `POST /api/user/removeNotInterested` |
| Chapter links | Chapters section | Navigate to chapter reader | — |
| Review form Submit | Reviews section | Submit review | `POST /api/reviews` |
| Review upvote | Review card | Upvote review | `POST /api/reviews/:reviewId/upvotes` |
| Review downvote | Review card | Downvote review | `POST /api/reviews/:reviewId/downvotes` |
| Delete review | Review card (owner) | Delete own review | `DELETE /api/reviewss/:reviewId` |

### 3.7 Chapter Reader Page

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Previous chapter | Banner | Navigate to previous chapter | — |
| Next chapter | Banner | Navigate to next chapter | — |
| Fiction link | Banner | Navigate to fiction detail | — |
| Add comment | Comments section | Submit comment | `POST /api/commentsss` |
| Reply | Comment | Reply to comment | `POST /api/comments/:commentId/reply` |
| Report | Comment/Reply | Report comment | `POST /api/comments/:commentId/rep` |
| Continue reading | Content | Record progress | `POST /api/user/reading` |

### 3.8 Admin Dashboard

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Block Users | User management | Block selected users | `POST /api/block-users` |
| Unblock Users | User management | Unblock users | `POST /api/unblock-users` |
| Add User | User management | Create user | `POST /api/add-users` |
| Update User | User management | Update user info | `PUT /api/update-userinfo/:id` |
| Delete Users | User management | Bulk delete | `POST /api/delete-users` |
| Approve submission | Submissions | Approve fiction | `POST /api/submissions/approve/:id` |
| Reject submission | Submissions | Reject fiction | `POST /api/submissions/reject/:id` |
| Delete tickets | Suggestions/Tickets | Delete selected | `POST /api/delete/tickets` |
| Delete suggestions | Suggestions/Tickets | Delete selected | `POST /api/delete/suggestions` |
| Create Ad | Advertising | Add advertisement | `POST /api/advertisment` |
| Update Ad | Advertising | Update ad | `PUT /api/update/ads` |
| Delete Ad | Advertising | Remove ad | `PUT /api/delete/ads` |
| Add Border | Borders | Add profile border | `POST /api/add-border` |
| Delete Border | Borders | Remove border | `DELETE /api/delete-border/:id` |
| Create UTM Tag | UTM Tags | Create tag | `POST /api/utm-tags` |
| Update UTM Tag | UTM Tags | Update tag | `PUT /api/utm-tags/:id` |
| Delete UTM Tag | UTM Tags | Delete tag | `DELETE /api/utm-tags/:id` |
| Sign Out | Admin header | Logout, navigate to `/` | Same as user logout |

### 3.9 Messaging (Inbox, Sent, Drafts, Trash)

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Compose | Menu/header | Navigate to `/private/send` | — |
| Message row click | List | Open message | — |
| Mark as read | Message | Update status | `PUT /api/messages/status` |
| Move to trash | Message | Change status | `PUT /api/messages/status` |
| Delete | Message | Remove message | `DELETE /api/messages/:subject` |
| Send | Compose form | Send message | `POST /api/messages` |

### 3.10 Support Tickets & Reports

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Create ticket | Ticket page | Navigate to `/support/new-ticket` | — |
| Submit ticket | New ticket form | Create ticket | `POST /api/ticket` |
| Submit report | Report bug/ad/interaction forms | Submit report | `POST /api/report` |

### 3.11 Chatbot (Global)

| Button / Element | Location | Action | API / State |
|------------------|----------|--------|-------------|
| Floating button | Bottom right | Toggle chat window | Local state `isOpen` |
| Close (X) | Chat header | Close chat | `setIsOpen(false)` |
| Send | Input area | Send message | Local state; after 500 ms adds placeholder bot reply (no API) |

---

## 4. Navigation Flow

### 4.1 User Movement Between Pages

- **Public users (guests)** can browse home, fiction lists, fiction detail, chapter reader, forums, member list, knowledge base, support suggestions, status, legal pages, and ads. They cannot access private messages, author dashboard, support tickets (create), or premium purchase flows without logging in.
- **Logged-in users** gain access to profile, account settings, private messages, follows, favorites, read later, history, bookshelf, support tickets, suggestions (create idea), and premium.
- **Authors** can access the author dashboard, submit fiction, and submit chapters.
- **Admins/Moderators** can access the admin dashboard and admin-specific routes (account, messages, fiction moderation, etc.).

### 4.2 Protected Routes

| Route Type | Condition | Redirect if Not Met |
|------------|-----------|---------------------|
| Admin dashboard | `isAdmin` (admin or moderator, active) | Navigate to `/login` |
| Support ticket, new ticket, create idea, comments, reply | Logged-in user | Message: "You need to be logged in" or redirect to login |
| Premium, manage subscription | Logged-in user | Redirect to login in some flows |
| Author dashboard | Author (or admin/mod) | Redirect to login if not authenticated |
| Admin routes (`/admin/*`) | Admin or moderator | Redirect to login |

### 4.3 Redirect Logic

- **After login:** Admin/moderator with active status → `/admin-dashboard`; others → `/`.
- **After logout:** All users → `/`.
- **OAuth callback (returning user):** `/?email=...` (auto-login on load).
- **OAuth callback (new user):** `/google/account` or `/facebook/account` for profile setup.
- **Force logout:** `forceLoggedOut` in localStorage prevents auto-login; user must sign in again.

---

## 5. Components Overview

### 5.1 Layout Components

| Component | Purpose | Used In |
|-----------|---------|---------|
| **HomePage** | Main header + navbar for public/author views | Home, fiction list, fiction detail, chapter, forums, member list, account pages |
| **PageHeader** | Alternative header | Some routes |
| **AdminHeaders / AdminPageHeader** | Admin-specific header | Admin dashboard, admin account, admin messages, admin fiction, admin chapter |
| **Navbar** | Main navigation (Read, Write, Forums, Support, Premium, Search) | Inside HomePage |
| **Footer** | Site footer | Most public and user pages |
| **PostFooter** | Additional footer content | Same as Footer |

### 5.2 Home Page Components

| Component | Purpose | Used In |
|-----------|---------|---------|
| **HpContainer** | Home page container | HomePageContent |
| **HpBanner** | Hero banner/carousel | HomePageContent |
| **HpAd1, HpAd2** | Advertisement slots | HomePageContent, Fiction |
| **RecommendedSection** | Recommended fictions | HomePageContent |
| **PopularThisWeek** | Popular this week list | HomePageContent |
| **RisingStars** | Rising stars list | HomePageContent |
| **LatestUpdates** | Latest updates list | HomePageContent |
| **BestOngoing, BestCompleted** | Best ongoing/completed lists | HomePageContent |

### 5.3 Fiction & Chapter Components

| Component | Purpose | Used In |
|-----------|---------|---------|
| **FnBanner** | Fiction page banner | Fiction |
| **ChBanner** | Chapter page banner | Chapter |
| **AdminChBanner** | Admin chapter banner | AdminChapter |
| **FnContainer, InnerContainer** | Layout wrappers | Fiction, Chapter |
| **Info** | Fiction info (synopsis, metadata) | Fiction |
| **Statistics** | Fiction statistics | Fiction |
| **SidePanel** | Rating, favorite, follow, read later, not interested | Fiction |
| **ChaptersPagination** | Chapter list with pagination | Fiction |
| **AdminChaptersPagination** | Admin chapter list | AdminFiction |
| **ReviewForm** | Submit review form | Fiction |
| **ReviewCard** | Display single review | Fiction |
| **AuthorInfo** | Author information | Fiction |
| **AuthorProfile** | Author profile section | Chapter |
| **ChCommentData** | Chapter comments | Chapter |
| **Reading** | Chapter content reader | Chapter |
| **OthersAlsoLiked** | Related fictions | Fiction |

### 5.4 Author & Admin Dashboard Components

| Component | Purpose | Used In |
|-----------|---------|---------|
| **SubmitFiction** | Submit new fiction form | AuthorDashboardPage |
| **SubmitChapter** | Submit chapter form | `/submit-chapter/:fictionId` |
| **Submissions** | Author submission list | AuthorDashboardPage |
| **AdminSubmissions** | Admin submission list | AdminDashboardPage |
| **AuthorFictions** | Author's fictions list | AuthorDashboardPage |
| **AdminDashboard** | Admin dashboard content | AdminDashboardPage |
| **AdminManageBorders** | Manage profile borders | AdminDashboardPage |
| **AdminUTMTags** | Manage UTM tags | AdminDashboardPage |
| **AdminManageEmployees** | User management | AdminDashboardPage |
| **AdminTransaction** | Subscription/transaction actions | AdminDashboardPage |
| **Advertising** | Ad management | AdminDashboardPage |
| **Notes** | Dashboard notes | AuthorDashboardPage, AdminDashboardPage |
| **Sidebar** | Author dashboard sidebar | AuthorDashboardPage |
| **AdminSidebar** | Admin dashboard sidebar | AdminDashboardPage |

### 5.5 Shared Components

| Component | Purpose | Used In |
|-----------|---------|---------|
| **Message** | Messages dropdown in header | Header, AdminHeaders |
| **Chatbot** | Floating chat widget | App (all routes) |
| **ReportBug** | Report bug form | ReportBugPage |

---

## 6. State Management

### 6.1 Technology

- **Redux** via `@reduxjs/toolkit`
- **redux-persist** with `localStorage` for persistence

### 6.2 Store Structure

- Single slice: `userData`

### 6.3 Key State Fields

| State | Purpose |
|-------|---------|
| `barsClick` | Navbar toggle (mobile) |
| `theme` | `'light'` or `'dark'` |
| `user` | Current user object |
| `isAuthenticated` | Auth status |
| `email`, `userEmail` | User email |
| `searchQuery` | Search input |
| `searchResults` | Search results |
| `comments`, `commentsArray`, `commentsData` | Comment data |
| `comBox`, `comData`, `comObj`, `reply` | Comment form/thread state |
| `length` | Comment-related length |
| `currentPage`, `totalPages`, `itemsPerPage` | Pagination |
| `booksTouched`, `booksDes` | Book-related UI state |
| `tickets`, `ticketArr` | Support ticket data |
| `title` | Page/title state |

### 6.4 Key Actions

`setUser`, `setBarsClick`, `setTheme`, `setEmail`, `setIsAuthenticated`, `setLogout`, `setSearchQuery`, `setSearchResults`, `setComments`, `setCommentsArray`, `setTitle`, `setCommentsData`, `setCommentBox`, `setComData`, `setLength`, `setComObj`, `setReply`, `setBooksTouched`, `setBooksDes`, `setTickets`, `setUserEmail`, `setTicketsArr`

### 6.5 Persisted Data

- `authtoken` – JWT (localStorage)
- `userEmail` – User email (localStorage)
- `forceLoggedOut` – Flag to prevent auto-login (localStorage)
- Redux state – Persisted via redux-persist

---

## 7. API Integration

### 7.1 Base URL

- `http://localhost:5001` (backend)

### 7.2 Auth Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/login` | POST | Login with email/password |
| `/api/createUser` | POST | Register new user |
| `/api/forgot-password` | POST | Request password reset |
| `/api/reset-password` | POST | Reset password with token |
| `/api/token` | POST | Refresh user data by email |
| `/auth/google`, `/auth/google/callback` | GET | Google OAuth |
| `/auth/facebook`, `/auth/facebook/callback` | GET | Facebook OAuth |
| `/auth/google/link`, `/auth/facebook/link` | GET | Link external accounts |
| `/api/unlink-google`, `/api/unlink-facebook` | PUT | Unlink external accounts |
| `/account/externalloginconfirmation` | POST | Complete OAuth profile (avatar upload) |
| `/logout` | GET | Logout |

### 7.3 User Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/users/:email` | GET, POST | Get/update user |
| `/api/userss/:email` | GET | Full user data |
| `/api/usersss/:email` | GET | User with lists |
| `/api/userssssss/:authorName` | GET | Author by username |
| `/api/users` | GET | Users by role (admin) |
| `/api/block-users`, `/api/unblock-users` | POST | Block/unblock users |
| `/api/add-users`, `/api/delete-users` | POST | Add/delete users |
| `/api/update-userinfo/:id` | PUT | Update user info |

### 7.4 Books / Fictions

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/books` | GET, POST | List/search books |
| `/api/books/:id` | GET | Book by id |
| `/api/booksss/:id` | GET | Book (submission) by id |
| `/api/books/:fictionId/chapters/:chapterId` | GET | Chapter (BookThread) |
| `/api/booksss/:fictionId/chapters/:chapterId` | GET | Chapter (Submission) |
| `/api/bookOne` | POST | Find book by id |
| `/api/bookthreads/:title` | GET | BookThread by title |
| `/api/book/:bookName/update-ratings` | GET | Update ratings |
| `/api/book/:bookName/rate` | POST | Submit rating |
| `/api/book/:bookName/getrate` | GET | Get user rating |
| `/api/book/:title/increment-views` | POST | Increment view count |

### 7.5 Submissions

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/submissions` | GET | All submissions |
| `/api/submissions/author/:username` | GET | Submissions by author |
| `/api/submissions/add` | POST | Add submission (image upload) |
| `/api/submissions/approve/:id` | POST | Approve submission |
| `/api/submissions/reject/:id` | POST | Reject submission |
| `/api/submit-fiction` | POST | Submit fiction (BookThread) |

### 7.6 Reviews

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/reviews` | GET, POST | Get/create reviews |
| `/api/reviews/:reviewId/upvotes` | POST | Upvote review |
| `/api/reviews/:reviewId/downvotes` | POST | Downvote review |
| `/api/reviewss/:reviewId` | DELETE | Delete review |
| `/api/reviews/usersss/:username` | GET | Reviews by user |

### 7.7 User Lists

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/user/favorite`, `/api/user/removefavorite` | POST | Add/remove favorite |
| `/api/user/follow`, `/api/user/unfollow` | POST | Follow/unfollow |
| `/api/user/readlater`, `/api/user/removereader` | POST | Read later |
| `/api/user/notinterested`, `/api/user/removeNotInterested` | POST | Not interested |
| `/api/user/reading` | POST | Record reading progress |
| `/api/users/:email/unfavorite`, `unfollow`, `remove`, `stopReading` | POST | Remove from lists |

### 7.8 Comments

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/commentsss` | POST | Create comment |
| `/api/commentssss` | GET | Get comments |
| `/api/comments/:commentId/reply` | POST | Reply to comment |
| `/api/comments/:commentId/rep` | POST | Report comment |
| `/api/comments/:commentId/reply/:replyId/rep` | POST | Report reply |
| `/api/commentss/usersss/:username` | GET | Comments by user |
| `/api/comment/box`, `/api/comment/save` | POST | Comment box/save |
| `/api/idea`, `/api/newIdea` | POST | Create idea/suggestion |
| `/api/load/comments`, `/api/load/search` | GET, POST | Load comments |
| `/api/comments/follow`, `/api/comments/followlist` | POST | Follow comments |

### 7.9 Messages

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/messages` | POST | Send message |
| `/api/messages/:recipient` | GET | Inbox |
| `/api/messages/sent/:username` | GET | Sent items |
| `/api/messages/drafts/:username` | GET | Drafts |
| `/api/messages/trashcan/:username` | GET | Trash |
| `/api/messages/status` | PUT | Update status |
| `/api/messages/:subject` | DELETE | Delete message |
| `/api/header/messages` | POST | Header message notifications |

### 7.10 Admin

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/count/suggestions`, `tickets`, `fictions`, `users` | GET | Dashboard counts |
| `/api/load/recent/suggestions`, `tickets` | GET | Recent items |
| `/api/delete/tickets`, `/api/delete/suggestions` | POST | Delete items |
| `/api/utm-tags` | GET, POST | UTM tags |
| `/api/utm-tags/:id` | PUT, DELETE | Update/delete UTM tag |
| `/api/borders` | GET | Get borders |
| `/api/add-border` | POST | Add border |
| `/api/delete-border/:id` | DELETE | Delete border |
| `/api/advertisment`, `/api/ads` | GET, POST | Advertisements |
| `/api/update/ads`, `/api/delete/ads` | PUT | Update/delete ads |

### 7.11 Subscription (YooMoney)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/create-payment` | POST | Create payment |
| `/api/payment-success` | POST | Payment success callback |
| `/api/manage-subscription` | POST | Manage subscription |
| `/api/subscriptionn` | POST | Subscription operations |

### 7.12 Miscellaneous

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/top` | GET | Sort/top items |
| `/api/report` | POST | Submit report |
| `/api/ticket`, `/api/find/ticket` | POST | Create/find support ticket |
| `/api/members`, `/api/members-list` | GET | Members |
| `/api/search-users` | GET | Search users |
| `/get-notes/:username` | GET | Get notes |
| `/save-notes` | POST | Save notes |
| `/api/chapters/add` | POST | Add chapter |
| `/api/bookthreads/update-chapter` | POST | Update chapter |
| `/api/fictions/:username` | GET | User's fictions |
| `/api/update-email` | PUT | Update email |
| `/update-border/:username` | PUT | Update user border |
| `/api/level/borders`, `/api/premium/borders` | GET | Level/premium borders |

---

## 8. UI/UX Behavior

### 8.1 Responsive Design

- **Breakpoints (Tailwind):** `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)
- **Navbar:** Desktop (`lg:block`) vs mobile (`lg:hidden`) with hamburger/toggle
- **Fiction layout:** Desktop 70/30 split; mobile stacks vertically
- **Search bar:** Full width on mobile; aligned right on desktop
- **Chatbot:** Fixed bottom-right; chat window `max-w-[calc(100vw-3rem)]` on small screens

### 8.2 Themes

- **Light/Dark:** Toggle via Redux `theme`
- **Header:** Dark `bg-[#131313]` or light `bg-white`
- **Navbar:** Dark `bg-[#181818]` or `bg-navbar-bg`
- **Content:** Dark `bg-black`/`bg-[#1e1e1e]` or light `bg-gray-200`/`bg-white`
- **Footer:** Dark or gray variants

### 8.3 Animations

- **AOS (Animate On Scroll):** Scroll-triggered animations
- **Chatbot:** `slideUp` for chat panel open; `fadeIn` for new messages; hover scale/rotate on floating button
- **General:** `transition-colors`, `transition-all`, `hover:scale` on buttons/cards
- **Footer:** Social icon flip on hover

### 8.4 Libraries

- **Tailwind CSS** – Styling
- **FontAwesome** – Icons
- **AOS** – Scroll animations
- **Slick Carousel** – Carousels
- **Ant Design** – Some forms, notifications
- **MUI** – UI components
- **react-toastify** – Toasts
- **SweetAlert2** – Dialogs
- **Formik + Yup** – Form handling
- **TinyMCE** – Rich text (synopsis, chapter content)
- **Firebase** – Image storage

---

## 9. Special Features

### 9.1 Chatbot Widget

- **Location:** Fixed bottom-right on all routes
- **Behavior:** Green circular button opens chat window. User can type and send messages. After 500 ms, a placeholder bot reply is shown. No backend or streaming; frontend-only mock.

### 9.2 Rich Text Editing

- **TinyMCE** used for synopsis and chapter content in submission forms. Supports formatting, images, etc.

### 9.3 OAuth Integration

- Google and Facebook OAuth for login and account linking. New users land on configuration page; returning users auto-login via token.

### 9.4 Premium Subscriptions

- **YooMoney** integration for payment creation, success callback, and subscription management.

### 9.5 ResizeObserver Handling

- Custom error handler suppresses "ResizeObserver loop completed with undelivered notifications" (related to TinyMCE/layout).

### 9.6 Firebase Storage

- Used for cover images and other uploads (e.g., OAuth avatar).

---

## 10. Document Notes

- This document is intended for direct use in Word or similar editors.
- Copy the content and apply heading styles as needed.
- For detailed implementation, refer to the source code in `frontend/src` and `backend`.
- Routes and endpoints may evolve; verify against the current codebase when needed.

---

*End of RU Novel – Complete Website Overview*
