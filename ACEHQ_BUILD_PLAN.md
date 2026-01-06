# AceHQ Build Plan - AI Agent Instructions
## Complete Implementation Guide

**Project:** AceHQ - Minimalist creative community platform  
**Tech Stack:** Nuxt 3 + @nuxt/content v2 + TailwindCSS + Netlify  
**Status:** Ready to build (base Nuxt install exists)

---

## 1. PROJECT OVERVIEW

### Vision
AceHQ is a platform for young creatives building interesting projects that solve problems, scratch itches, or push boundaries of creativity. The site is intentionally minimal, fast, and content-focused.

### Core Pages
1. **Homepage** - Hero landing with "Browse Projects" CTA
2. **Projects** - Gallery of projects (each title links directly to live project)
3. **About** - Mission, values, how to join
4. **Blog** - Updates and community stories

### Design Philosophy
- Minimal, clean, typography-first design
- No project detail pages (projects link directly to external sites)
- Static generation on Netlify
- Fast performance (Lighthouse >90)
- Mobile-responsive
- One-way content (blog)

---

## 2. INITIAL SETUP

### Dependencies to Install
```bash
npm install @nuxt/content
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Directory Structure to Create
```
acehq/
├── pages/
│   ├── index.vue
│   ├── about.vue
│   ├── projects.vue
│   └── blog/
│       ├── index.vue
│       └── [...slug].vue
├── components/
│   ├── Header.vue
│   ├── Footer.vue
│   ├── ProjectCard.vue
│   └── BlogCard.vue
├── content/
│   ├── projects/
│   ├── blog/
│   └── pages/
├── layouts/
│   └── default.vue
├── assets/
│   └── css/
│       └── main.css
├── public/
│   └── logo.svg
├── netlify.toml
└── tailwind.config.ts
```

### Configuration Files to Create

1. **tailwind.config.ts** - Configure TailwindCSS with:
   - Content paths pointing to components, layouts, pages
   - Theme extending with accent color (placeholder: `#[YOUR_BRAND_COLOR]`)
   - Empty plugins array

2. **nuxt.config.ts** - Configure Nuxt with:
   - `@nuxt/content` module
   - CSS import for `~/assets/css/main.css`
   - PostCSS plugins (tailwindcss, autoprefixer)
   - Content sources configuration
   - Nitro prerender configuration

3. **netlify.toml** - Configure Netlify deployment with:
   - Build command: `npm run build`
   - Publish directory: `.output/public`
   - NODE_VERSION: 18
   - HTTP redirects and security headers

4. **assets/css/main.css** - Create with:
   - `@tailwind base` directive
   - `@tailwind components` directive
   - `@tailwind utilities` directive
   - Custom component classes using @layer
   - Container-max utility (max-w-4xl mx-auto px-6)
   - Button styles (btn, btn-primary, btn-secondary)

---

## 3. COMPONENTS TO BUILD

### Header Component
Location: `components/Header.vue`

Build a header with:
- Logo/site name on the left (links to home)
- Navigation on the right with links to: Projects, About, Blog
- Border bottom for visual separation
- Responsive layout (flex layout, gaps between items)
- Hover state on nav links (opacity transition)

### Footer Component
Location: `components/Footer.vue`

Build a footer with:
- Copyright text (year should be dynamic)
- Three links: Discord, Twitter, Email
- Links open in new tab (target="_blank", rel="noopener noreferrer")
- Centered text layout
- Border top for visual separation
- Muted text color

### ProjectCard Component
Location: `components/ProjectCard.vue`

Build a card that:
- Receives a project object prop with: title, description, creator, status, categories, url
- Title is a clickable link to project.url (opens in new tab)
- Shows status badge in top-right
- Shows description text
- Shows creator name on bottom left
- Shows category tags on bottom right
- Has hover state (border color change, shadow increase)
- Use TailwindCSS for styling

### BlogCard Component
Location: `components/BlogCard.vue`

Build a card that:
- Receives a post object prop
- Shows post title as clickable link to `/blog/{slug}`
- Shows author and formatted date
- Shows post description or excerpt
- Has "Read More →" link
- Border bottom (list separator style)
- Use TailwindCSS for styling

### Default Layout
Location: `layouts/default.vue`

Build a layout that:
- Renders Header at top
- Renders slot content in middle (flex-1 to push footer down)
- Renders Footer at bottom
- Uses min-h-screen flex flex-col to ensure footer sticks to bottom
- Imports Header and Footer components

---

## 4. PAGES TO BUILD

### Homepage
Location: `pages/index.vue`

Build with:
- Centered hero section with 32py vertical padding
- H1 heading "AceHQ" (6xl font size, bold)
- Subtitle text about young folks building things
- Primary button linking to /projects with text "Browse Projects"
- All text centered
- Use container-max utility for width constraint

### Projects Page
Location: `pages/projects.vue`

Build with:
- H1 heading "Projects"
- Query all content from 'projects' folder using @nuxt/content
- Map the data to ensure proper structure (title, description, creator, status, categories, url)
- Display projects in a grid (1 column mobile, 2 columns desktop)
- Use ProjectCard component to render each project
- Sort projects by date descending

### About Page
Location: `pages/about.vue`

Build with:
- Query and render ContentDoc from `/pages/about`
- Apply prose styling (dark:prose-invert for dark mode)
- Max-width constraint (max-w-3xl)
- Centered layout with container-max

### Blog Index Page
Location: `pages/blog/index.vue`

Build with:
- H1 heading "Blog"
- Query all posts from 'blog' folder
- Sort by date descending
- Conditional rendering: show posts if any exist, otherwise show "No posts yet" message
- Use BlogCard component for each post
- Max-width constraint (max-w-3xl)

### Blog Post Detail Page
Location: `pages/blog/[...slug].vue`

Build with:
- Extract slug from route params
- Query specific post content by slug
- Display back link to /blog
- Show post title as H1
- Show author, formatted date, and reading time (estimate based on word count)
- Render ContentDoc for post content
- Apply prose styling (dark:prose-invert for dark mode)
- Handle 404 if post not found
- Include previous/next post navigation (optional enhancement)

---

## 5. CONTENT TO CREATE

### Create Content Structure
```bash
mkdir -p content/projects
mkdir -p content/blog
mkdir -p content/pages
```

### About Page Content
Location: `content/pages/about.md`

Create markdown file with:
- Heading "About AceHQ"
- Section "What We Do" - 2-3 sentences describing the community
- Section "Why AceHQ Exists" - 1-2 paragraphs explaining philosophy
- Section "Our Values" - 5 bullet points with core values
- Section "How to Join" - CTAs for Discord, Email, Project submission
- Section "The Team" - Brief mention of founder

### Project Files
Location: `content/projects/[project-slug].md`

Create 5 markdown files (one for each project):

**1. MyProClubs**
- Title: "MyProClubs"
- Description: "Tournament platform for EA FC Pro Clubs, connecting competitive players and organizing leagues"
- Creator: "Adewale Abati"
- Status: "live"
- Categories: ["web", "gaming", "community"]
- URL: "https://myproclubs.com"
- Date: "2024-01-15"

**2. Bravo Trashe Gaming (BTG)**
- Title: "Bravo Trashe Gaming (BTG)"
- Description: "Gaming community platform for esports and competitive gaming"
- Creator: "Adewale Abati"
- Status: "in-progress"
- Categories: ["gaming", "community", "esports"]
- URL: "https://btg.gg"
- Date: "2025-06-01"

**3. AceHQ Platform**
- Title: "AceHQ Platform"
- Description: "Minimalist platform for creatives to showcase and discover innovative projects"
- Creator: "Adewale Abati"
- Status: "live"
- Categories: ["web", "design", "nuxt"]
- URL: "https://acehq.xyz"
- Date: "2026-01-04"

**4. Creator Streaming Toolkit**
- Title: "Creator Streaming Toolkit"
- Description: "Open-source streaming setup guide and tools for content creators"
- Creator: "Adewale Abati"
- Status: "completed"
- Categories: ["tools", "content-creation", "open-source"]
- URL: "https://github.com/acekydtv/streaming-toolkit"
- Date: "2025-03-10"

**5. AI Agent Framework**
- Title: "AI Agent Framework"
- Description: "Lightweight framework for building autonomous AI agents with MCP"
- Creator: "Adewale Abati"
- Status: "in-progress"
- Categories: ["ai", "frameworks", "open-source"]
- URL: "https://github.com/acekydtv/ai-agent-framework"
- Date: "2025-11-20"

### Blog Post Files
Location: `content/blog/[post-slug].md`

Create 2 markdown files:

**1. Welcome Post**
- Title: "Welcome to AceHQ"
- Author: "Adewale Abati"
- Date: "2026-01-04"
- Description: "Introducing AceHQ - a platform for young creatives building interesting things"
- Content: 2-3 paragraphs explaining what AceHQ is, why it exists, and call to action to join Discord

**2. Launch Post**
- Title: "Launching MyProClubs - Competitive EA FC Made Simple"
- Author: "Adewale Abati"
- Date: "2024-01-20"
- Description: "The story behind building MyProClubs - a tournament platform for EA FC Pro Clubs"
- Content: 3-4 sections explaining the problem, solution, and what's next for the project

---

## 6. DEPLOYMENT SETUP

### Netlify Configuration Steps

1. **GitHub Setup:**
   - Ensure repo is on GitHub with proper .gitignore (node_modules, .output, .nuxt, .env)

2. **Netlify Connection:**
   - Connect repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `.output/public`
   - Set NODE_VERSION environment variable to 18
   - Deploy

3. **Custom Domain:**
   - Configure domain in Netlify settings
   - Set DNS records or use Netlify nameservers
   - SSL certificate auto-generates

### Environment Variables (Optional)
Create .env file with:
- DISCORD_INVITE_URL
- CONTACT_EMAIL

---

## 7. BUILD PHASES

### Phase 1: Setup (Complete before moving to Phase 2)
- [ ] Install @nuxt/content and TailwindCSS
- [ ] Create all configuration files
- [ ] Create directory structure
- [ ] Set up global CSS

### Phase 2: Components (Complete before moving to Phase 3)
- [ ] Build Header.vue
- [ ] Build Footer.vue
- [ ] Build ProjectCard.vue
- [ ] Build BlogCard.vue
- [ ] Build default.vue layout

### Phase 3: Pages (Complete before moving to Phase 4)
- [ ] Build pages/index.vue (homepage)
- [ ] Build pages/projects.vue (projects list)
- [ ] Build pages/about.vue (about page)
- [ ] Build pages/blog/index.vue (blog list)
- [ ] Build pages/blog/[...slug].vue (blog detail)

### Phase 4: Content (Complete before moving to Phase 5)
- [ ] Create content/pages/about.md
- [ ] Create 5 project markdown files
- [ ] Create 2 blog post markdown files

### Phase 5: Testing & Deployment
- [ ] Test locally: npm run dev
- [ ] Test mobile responsiveness
- [ ] Test all links (internal and external)
- [ ] Run Lighthouse audit
- [ ] Build production: npm run build
- [ ] Deploy to Netlify
- [ ] Verify live site functionality

---

## 8. KEY REQUIREMENTS

### Functional Requirements
- Homepage has prominent "Browse Projects" CTA
- Project titles link directly to external URLs (no detail pages)
- Blog posts support markdown formatting
- Dark mode support via Tailwind's dark: prefix
- Mobile responsive design
- Fast load time (<2 seconds)

### Code Quality
- Use TypeScript where applicable
- Proper component props with interfaces
- Semantic HTML structure
- Accessibility best practices (alt text, labels, contrast)
- No console errors or warnings

### Performance
- Lighthouse Performance score >90
- Static generation on Netlify
- Optimized CSS (Tailwind purging)
- Minimal JavaScript

---

## 9. CUSTOMIZATION NOTES

### To Change Brand Color
Edit tailwind.config.ts accent color and update all component references

### To Add More Projects
Create new file in content/projects/ with proper frontmatter (title, description, creator, status, categories, url, date)

### To Add Blog Posts
Create new file in content/blog/ with proper frontmatter (title, author, date, description)

### To Update Copy
Edit content/pages/about.md and component text in respective Vue files

---

## 10. SUCCESS CHECKLIST

- [ ] Site loads in <2 seconds
- [ ] All pages accessible and functioning
- [ ] Project links open correct external URLs in new tabs
- [ ] Blog posts render markdown correctly
- [ ] Mobile layout is responsive and readable
- [ ] Lighthouse score >90
- [ ] No console errors or warnings
- [ ] Site deployed to Netlify
- [ ] Custom domain configured
- [ ] All social links functional

---

**Ready to build. Let's go! 🚀**
