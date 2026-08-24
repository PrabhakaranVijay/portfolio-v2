# Portfolio v2 — Design System

## 1. Design Direction

A developer-first AI Engineer portfolio inspired by the visual language of Firecrawl, Vercel, and Linear.

Core principles:

- Technical
- Minimal
- Futuristic
- High contrast
- Motion-driven
- Fast and readable
- Personal rather than a clone of any reference site

The portfolio should feel like an engineer's product site rather than a traditional resume.

---

## 2. Brand Concept

### Light Mode

Firecrawl-inspired visual identity:

- Warm white background
- Black typography
- Orange as the primary accent
- Subtle orange glow and technical animation
- Clean, editorial layout

### Dark Mode

AI / infrastructure-inspired visual identity:

- Near-black background
- White typography
- Electric cyan accent
- Cyan particle/network glow
- Technical, futuristic atmosphere

The layout, typography, spacing, and animation language should remain consistent between modes.

Only the color system and visual atmosphere change.

---

# 3. Color System

## Light Mode

| Token | Hex | Usage |
|---|---|---|
| `--background` | `#FAFAF8` | Main page background |
| `--surface` | `#FFFFFF` | Cards, panels, elevated areas |
| `--surface-elevated` | `#F5F5F2` | Secondary surfaces |
| `--foreground` | `#111111` | Primary text |
| `--foreground-muted` | `#666666` | Secondary text |
| `--border` | `#E7E7E4` | Borders and dividers |
| `--accent` | `#FF5A1F` | Primary orange |
| `--accent-hover` | `#E94A12` | Hover/active orange |
| `--accent-soft` | `#FFF0E9` | Soft orange backgrounds |
| `--code` | `#242424` | Code and technical text |

### Light Mode Feel

`Warm White + Black + Fire Orange`

Orange should be an accent, not the dominant page color.

---

## Dark Mode

| Token | Hex | Usage |
|---|---|---|
| `--background` | `#050708` | Main page background |
| `--surface` | `#0D1112` | Cards and panels |
| `--surface-elevated` | `#14191B` | Elevated components |
| `--foreground` | `#F5F7F8` | Primary text |
| `--foreground-muted` | `#8B949E` | Secondary text |
| `--border` | `#21282B` | Borders and dividers |
| `--accent` | `#00E5FF` | Primary cyan |
| `--accent-bright` | `#67F3FF` | Highlight/hover |
| `--accent-glow` | `#00B8D4` | Animation/glow |
| `--code` | `#DDE3E6` | Code and technical text |

### Dark Mode Feel

`Near Black + White + Electric Cyan`

Cyan should appear primarily in interactive elements, diagrams, gradients, particles, and important highlights.

---

# 4. Typography

## Primary Font

Use a modern geometric/sans-serif font.

Recommended:

- Geist
- Inter
- Manrope

Preferred:

**Geist**

## Monospace Font

For technical content:

- Geist Mono
- JetBrains Mono

Preferred:

**Geist Mono**

---

# 5. Typography Scale

## Hero

### Eyebrow

- Font: Mono
- Size: 12–14px
- Letter spacing: 0.08em
- Uppercase
- Accent color

### Main Heading

Desktop:

- 72–96px
- Weight: 600–700
- Line height: 0.95–1.05

Tablet:

- 56–72px

Mobile:

- 42–52px

The hero heading should be short and memorable.

Example:

> AI ENGINEER  
> BUILDING SYSTEMS  
> THAT THINK.

Do not use excessive text in the hero.

---

# 6. Layout

## Overall

Maximum content width:

`1200–1280px`

Horizontal padding:

Desktop:
`32–48px`

Tablet:
`24–32px`

Mobile:
`20px`

Use generous vertical spacing.

---

# 7. Navigation

Minimal navigation.

Example:

```text
PRABHAKARAN.V

Projects
Experience
Lab
About

GitHub
Contact
```

Navigation should remain visually quiet.

The CTA should use the current theme accent.

---

# 8. Hero Section

The hero is the most important visual section.

Structure:

```text
[ small technical label ]

AI ENGINEER
BUILDING SYSTEMS
THAT THINK.

Short description about building
production AI systems, RAG pipelines,
backend infrastructure and developer tools.

[ View Projects ]   [ GitHub ]

             animated background
             network / particles
             grid / technical lines
```

The background animation should extend behind the hero.

---

# 9. Animated Background

## Concept

The background should represent:

- AI systems
- Data flow
- Neural networks
- Distributed infrastructure
- APIs
- Retrieval pipelines
- Connections between components

Avoid generic "space" or random particle effects.

## Visual Elements

Use a combination of:

1. Fine grid
2. Small particles
3. Connected nodes
4. Flowing lines
5. Subtle noise
6. Gradient glow
7. Mouse interaction

---

# 10. Background Animation — Light Mode

Primary visual:

**Orange technical network**

Use:

- Very subtle gray grid
- Small orange particles
- Thin orange connection lines
- Soft orange radial glow
- Low opacity

The animation should remain subtle enough that text is always dominant.

Suggested opacity:

```text
Grid:          5–8%
Particles:     30–60%
Lines:         10–25%
Glow:          10–20%
```

---

# 11. Background Animation — Dark Mode

Primary visual:

**Electric cyan AI network**

Use:

- Almost invisible grid
- Cyan nodes
- Cyan connection lines
- Soft cyan glow
- Very subtle animated noise

Suggested opacity:

```text
Grid:          5–10%
Particles:     30–70%
Lines:         10–30%
Glow:          10–25%
```

Avoid making the entire screen glow cyan.

---

# 12. Motion Principles

Animations should feel intelligent and technical.

### Recommended

- Slow particle movement
- Smooth node connections
- Subtle parallax
- Cursor interaction
- Text reveal
- Section fade-in
- Gradient movement
- Hover transitions

### Avoid

- Excessive bouncing
- Fast flashing
- Large distracting animations
- Constant text movement
- Heavy video backgrounds
- Animation on every element

Motion should communicate the system rather than distract from it.

---

# 13. Interaction

## Cursor

Desktop only.

The background can react subtly to cursor position.

Possible effects:

- Nearby particles move slightly
- Network connections become brighter
- Glow follows cursor
- Grid distortion

Keep the effect subtle.

---

# 14. Buttons

## Primary Button

Light:

```text
Background: #FF5A1F
Text:       #FFFFFF
```

Dark:

```text
Background: #00E5FF
Text:       #050708
```

Use rounded corners around:

`8–12px`

Hover:

- Slight brightness increase
- 1–2px translate
- Soft accent shadow/glow

---

# 15. Cards

Cards should not look like generic SaaS cards.

Use:

- Thin borders
- Subtle backgrounds
- Large spacing
- Technical metadata
- Minimal shadows

Example:

```text
┌─────────────────────────────────────┐
│ RAG PLATFORM                    ↗   │
│                                     │
│ Production-grade multimodel         │
│ retrieval system                    │
│                                     │
│ Python  FastAPI  Chroma  LLM        │
│                                     │
│ ───────────────────────────────     │
│ 2026                                │
└─────────────────────────────────────┘
```

---

# 16. Projects Section

Projects should be treated as products.

Each project should communicate:

1. What it is
2. Why it exists
3. Architecture
4. Technologies
5. Your contribution
6. Result

Recommended visual:

```text
PROJECT
↓
Large visual / architecture
↓
Description
↓
Tech stack
↓
GitHub / Live Demo
```

Prioritize high-value projects.

---

# 17. Featured Projects

Potential project categories:

### Production RAG

Show:

```text
Documents
   ↓
Ingestion
   ↓
Chunking
   ↓
Embeddings
   ↓
Vector DB
   ↓
Retriever
   ↓
Reranker
   ↓
LLM
   ↓
Response
```

### Agentic AI

Show:

```text
User
 ↓
Agent
 ├── Tool
 ├── Memory
 ├── Retrieval
 └── Planner
 ↓
Response
```

### Homelab / Infrastructure

Show:

```text
Internet
    ↓
Router
    ↓
Firewall
    ↓
Services
 ├── AI
 ├── Dev
 ├── Storage
 └── Monitoring
```

Architecture diagrams should be part of the visual identity.

---

# 18. Skills

Do not create a giant logo wall.

Organize skills around systems.

Example:

```text
AI / ML
LLMs
RAG
Agents
Embeddings
Evaluation

Backend
Python
FastAPI
APIs
Databases

Infrastructure
Docker
Linux
Cloud
Networking

Developer Tools
Git
GitHub
CI/CD
Automation
```

---

# 19. About Section

Keep it short.

Focus on:

- What you build
- What you are learning
- What problems interest you
- Your engineering philosophy

Avoid a long autobiography.

---

# 20. Engineering / Lab Section

This should be a distinctive part of the portfolio.

Possible title:

> THE LAB

Show:

- Homelab
- Servers
- AI infrastructure
- Experiments
- New technologies
- Side projects

This section can use a more technical dashboard-like visual language.

---

# 21. GitHub Section

Use GitHub as evidence of activity rather than decoration.

Show:

- Contribution graph
- Selected repositories
- Stars
- Recent projects
- Technology distribution

Keep it visually consistent with the rest of the site.

---

# 22. Footer

Minimal.

```text
PRABHAKARAN.V

AI Engineer
Building systems that think.

GitHub
LinkedIn
Email

© 2026
```

---

# 23. Theme Switching

Theme switch should be smooth.

Light:

```text
WHITE
BLACK
ORANGE
```

Dark:

```text
BLACK
WHITE
CYAN
```

Do not change:

- Layout
- Typography
- Component structure
- Spacing
- Navigation
- Content

Only change:

- Colors
- Glow
- Background animation colors
- Surface contrast

---

# 24. Accessibility

Minimum requirements:

- WCAG AA contrast where practical
- Keyboard navigation
- Visible focus states
- Reduced-motion support
- Semantic HTML
- Proper heading hierarchy
- Alt text for meaningful images

When:

```text
prefers-reduced-motion: reduce
```

disable or greatly reduce particle and background movement.

---

# 25. Performance

The animated background must not compromise page performance.

Target:

- 60 FPS where possible
- Lazy-load heavy visuals
- Avoid large background videos
- Use Canvas/WebGL only where justified
- Pause animations when the tab is hidden
- Respect reduced-motion preferences
- Keep the initial page lightweight

The portfolio should feel fast before it feels impressive.

---

# 26. Responsive Design

## Desktop

Use the full visual experience:

- Animated background
- Large typography
- Mouse interaction
- Architecture visuals

## Tablet

Reduce:

- Particle density
- Animation complexity
- Typography scale

## Mobile

Prioritize:

- Readability
- Performance
- Touch interaction

Disable expensive mouse-based effects.

Hero example:

```text
AI ENGINEER
BUILDING SYSTEMS
THAT THINK.

[ View Projects ]

[ GitHub ]
```

---

# 27. Visual Rules

### Do

- Use large whitespace
- Use strong typography
- Use technical diagrams
- Use subtle animation
- Use accent color intentionally
- Make projects the evidence
- Keep the UI minimal

### Don't

- Copy Firecrawl directly
- Use too many colors
- Use excessive gradients
- Add animation everywhere
- Use generic stock illustrations
- Create a huge skill cloud
- Turn the portfolio into a resume PDF on a webpage

---

# 28. Design Personality

The final portfolio should communicate:

```text
ENGINEER
     +
AI
     +
SYSTEMS
     +
EXPERIMENTATION
```

The visitor should immediately understand:

> "This person doesn't just use AI tools.
> They build AI systems."

---

# 29. Final Color Direction

## Light

```text
Background   #FAFAF8
Surface      #FFFFFF
Text         #111111
Muted        #666666
Border       #E7E7E4
Accent       #FF5A1F
```

## Dark

```text
Background   #050708
Surface      #0D1112
Text         #F5F7F8
Muted        #8B949E
Border       #21282B
Accent       #00E5FF
```

## Brand Relationship

```text
LIGHT MODE
      ↓
Firecrawl-inspired
      ↓
WHITE + ORANGE


DARK MODE
      ↓
AI / Infrastructure-inspired
      ↓
BLACK + CYAN
```

The orange and cyan are not competing brand colors.

They represent two visual modes of the same identity.
