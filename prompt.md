# TerraVue — Interaction, Scroll & Motion Refinement

## 0. CRITICAL INSTRUCTION

This is an **existing working repository**.

**DO NOT rebuild the application.**

**DO NOT change the existing project structure.**

**DO NOT replace CesiumJS.**

**DO NOT introduce a new frontend framework.**

**DO NOT rewrite the application from scratch.**

The current Cesium Earth is already working correctly and must remain working.

The purpose of this task is a **surgical UX / interaction / visual refinement pass** on the existing implementation.

Before touching code:

1. Inspect the entire repository.
2. Understand the current component structure.
3. Understand how the Cesium viewer is initialized.
4. Understand the current CSS/design system.
5. Identify where the search bar, location presets, top controls, Earth section, and Cesium input handling are implemented.
6. Identify the existing global stylesheet and layout system.
7. Identify any existing scroll handlers, wheel handlers, camera handlers, or animation logic.
8. Preserve all existing working functionality.

Use the existing repository architecture wherever possible.

Do not create duplicate components or duplicate styling systems.

---

# 1. CURRENT WORKING FEATURES — PRESERVE THESE

The current prototype already has:

* Working Cesium 3D Earth
* Working Earth imagery
* Working Earth rotation
* Working Earth zoom
* Working camera interaction
* Location search / preset locations
* Camera fly-to
* Location markers
* Global View control
* Select Region control
* Map Layers control
* Existing TerraVue content and structure

These are the baseline.

**Do not break any of them.**

The current Earth rendering is NOT the problem.

The problem is mainly the interaction model, readability, visual hierarchy, and motion behavior.

---

# 2. PRIMARY GOAL

Transform the current experience into a polished, professional geospatial product with the following interaction model:

## Initial state

The website behaves like a normal webpage.

Mouse wheel / trackpad:

**SCROLLS THE WEBPAGE**

It must NOT immediately zoom the Cesium globe.

---

## Earth activation

When the user reaches the Earth section and **clicks the Earth**:

The Earth enters:

**EARTH EXPLORATION MODE**

The Earth should become slightly more prominent visually.

At this point:

Mouse wheel over the Earth:

**ZOOMS THE EARTH**

Mouse drag:

**ROTATES / NAVIGATES THE EARTH**

The user can explore the globe normally.

---

## Exit Earth exploration

When the user exits Earth interaction mode:

The page returns to:

**NORMAL WEBPAGE SCROLLING**

The user must never feel trapped inside the Cesium viewer.

Use a natural exit mechanism such as:

* clicking outside the Earth interaction region
* pressing Escape
* an unobtrusive exit control

Use whichever approach integrates best with the existing architecture.

---

# 3. IMPORTANT — DO NOT CHANGE THE PAGE STRUCTURE

The existing page structure and content are valuable.

Do NOT rebuild the UI into a different website.

We want the current structure to remain recognizable.

The requested change is primarily:

**HOW THE USER MOVES THROUGH THE PAGE**

and

**HOW THE EARTH BECOMES INTERACTIVE**

not a complete redesign.

Preserve the current sections and content.

---

# 4. HERO / WEBSITE LOGO EXPERIENCE

When the website first opens, the user should immediately understand the product.

The website name:

# TERRAVUE

must appear **above the Earth** in a refined, highly aesthetic way.

This should NOT look like a generic navbar logo.

It should feel like a product identity.

Suggested hierarchy:

```text
TERRAVUE

GEOSPATIAL INTELLIGENCE

Turning Earth observation into actionable intelligence.
```

The title should be:

* large
* elegant
* restrained
* highly readable
* professionally spaced
* centered or intentionally positioned according to the existing design

Do not use:

* cheesy glow
* excessive neon
* huge gradients
* cartoon-style animation
* excessive letter movement

---

# 5. LOGO / HERO SCROLL ANIMATION

The logo/hero should participate in the webpage scroll.

Desired experience:

### PAGE LOAD

The user sees:

```text
                 TERRAVUE
          GEOSPATIAL INTELLIGENCE
     Turning Earth observation into
       actionable intelligence.

                   ↓

             INTERACTIVE EARTH
```

The Earth is below the title.

---

## As the user scrolls downward

The TERRAVUE hero should smoothly transition away / reduce in prominence.

Do NOT abruptly disappear.

Use a controlled sequence such as:

1. TERRAVUE title subtly reduces in scale.
2. Supporting subtitle fades slightly.
3. Hero spacing compresses.
4. Earth section moves into focus.
5. Earth becomes the visual centerpiece.

The animation should be driven by scroll position and should feel intentional.

Use:

* opacity
* transform
* spacing
* subtle blur if appropriate

Avoid dramatic 3D logo effects.

---

# 6. EARTH SECTION

The Earth section must feel like the main product experience.

The globe should be:

* large
* visually dominant
* centered
* given enough vertical breathing room
* clearly separated from surrounding content

The Earth should not feel like a tiny map embedded inside a dashboard.

---

# 7. INITIAL EARTH STATE

When the page first loads:

Cesium is in a **PASSIVE / PAGE-SCROLL state**.

This means:

* browser scrolling works normally
* mouse wheel does not zoom Cesium
* page can move naturally
* Earth remains visually interactive-looking but not yet in exploration mode

Do not make the globe appear disabled.

It should simply feel like:

> "Click Earth to explore."

Add a subtle visual affordance near the Earth:

```text
CLICK EARTH TO EXPLORE
```

This should not be a huge floating banner.

Keep it subtle and professional.

---

# 8. CLICKING THE EARTH

When the user clicks the Earth:

Enter:

## EARTH EXPLORATION MODE

The transition should be smooth.

Possible visual changes:

* Earth section slightly expands vertically
* Earth becomes slightly larger
* surrounding spacing increases
* subtle border or glow around the active viewport
* small status indicator changes from:

`EARTH VIEW`

to:

`EARTH EXPLORATION ACTIVE`

Do NOT aggressively scale the Cesium canvas.

Prefer expanding/emphasizing the section itself.

The effect should resemble entering an immersive exploration viewport.

---

# 9. EARTH EXPLORATION MODE

When active:

### Mouse wheel

→ Cesium zoom

### Mouse drag

→ Cesium navigation / rotation

### Normal Cesium interaction

→ remain functional

The user should be able to explore:

Global → continent → country → city

without fighting the interface.

---

# 10. SCROLL INTERACTION IMPLEMENTATION

Do not hack this purely with CSS.

Implement an intentional interaction state.

Conceptually:

```text
earthInteractionActive = false
```

### When false

```text
Browser scroll:
ACTIVE

Cesium wheel zoom:
DISABLED / PASSIVE
```

### When true

```text
Browser page scroll:
SUSPENDED OVER EARTH

Cesium wheel zoom:
ACTIVE
```

Use Cesium's supported camera/input mechanisms.

Avoid brittle global `preventDefault()` behavior.

Be extremely careful with:

* wheel event propagation
* passive listeners
* pointer events
* Cesium ScreenSpaceEventHandler
* React lifecycle
* cleanup on unmount

Do not create a page-wide wheel lock.

The rest of the website must still scroll naturally.

---

# 11. EARTH EXIT BEHAVIOR

The user must be able to leave Earth exploration mode.

Preferred behavior:

### Option A

Click outside the active Earth viewport.

### Option B

Press `Escape`.

### Option C

Use a tiny:

`EXIT EXPLORATION`

control.

Use whichever produces the cleanest UX.

When exited:

```text
earthInteractionActive = false
```

and normal webpage scrolling resumes.

---

# 12. SEARCH BAR — FIX CURRENT READABILITY PROBLEMS

The current search bar has serious readability problems.

The text entered by the user is not clearly visible.

The current/main city in the suggestions can appear white against a light background.

This must be fixed systematically.

Do NOT patch only the text color.

Inspect:

* input background
* input text color
* placeholder color
* suggestion background
* suggestion text
* active suggestion
* selected suggestion
* hover state
* focus state
* category label
* description
* icon color
* border
* opacity
* z-index

The search component needs a consistent contrast hierarchy.

Example:

```text
LOCATION NAME
strong white/light text

CATEGORY
muted but readable text

DESCRIPTION
secondary readable text
```

Ensure the typed text is always clearly visible.

---

# 13. LOCATION SUGGESTIONS

The current location list is also visually inconsistent.

Fix the entire suggestion panel.

Requirements:

* strong readable city name
* readable category
* readable description
* readable icon
* clean spacing
* clear hover state
* clear selected state
* no text washed out by the background
* no accidental transparency

The Earth/starfield must never visually compete with important UI text.

Use a deliberate panel surface behind the suggestions.

---

# 14. TOP CONTROLS

The following controls currently have inconsistent styling:

* MAP LAYERS
* GLOBAL VIEW
* SELECT REGION

Make them visually belong to the same control system.

Requirements:

* consistent height
* consistent typography
* consistent icon sizing
* consistent padding
* consistent border
* consistent background
* consistent hover state
* consistent active state
* clean horizontal spacing
* correct z-index

Do not make them huge.

Do not turn them into generic rounded SaaS buttons.

They should feel like compact professional geospatial controls.

---

# 15. MAP LAYERS

Preserve the existing Map Layers functionality.

Do not redesign its architecture.

Only improve:

* readability
* placement
* spacing
* active state
* layering
* contrast

If its menu is overlaying the wrong elements, fix the z-index hierarchy.

---

# 16. REGION SELECTION

Preserve the existing Select Region functionality.

Do not rewrite how geographic selection works unless required for compatibility with the new interaction mode.

It must continue to work after Earth exploration mode is activated.

Important:

```text
PAGE MODE
↓
scroll

EARTH MODE
↓
camera interaction

REGION SELECTION
↓
selection interaction
```

These states must not conflict.

---

# 17. Z-INDEX / LAYERING AUDIT

Perform a proper stacking-context audit.

Current UI problems suggest that some elements may be competing for layering.

Verify the hierarchy of:

1. Cesium canvas
2. Earth visual effects
3. webpage content
4. Earth controls
5. Search interface
6. Location suggestions
7. Region controls
8. Header/logo
9. Modals/popovers

No Cesium content should visually cover critical UI.

No transparent layer should make text unreadable.

---

# 18. TYPOGRAPHY

Preserve the current project's typography system if one exists.

If it is already using a professional font, continue using it.

Do not introduce a new font unnecessarily.

Improve:

* size hierarchy
* weight
* line height
* letter spacing
* readability

The TERRAVUE title should feel premium.

Body text should remain comfortable to read.

Controls should be compact and crisp.

---

# 19. MOTION DESIGN PRINCIPLES

All animations should feel:

* smooth
* deliberate
* restrained
* fast enough to feel responsive
* slow enough to communicate state changes

Use consistent easing.

Avoid:

* bouncing
* overshooting
* dramatic zooms
* unnecessary parallax
* excessive glow
* animation everywhere

The Earth itself is already visually impressive.

Do not fight it with excessive UI animation.

---

# 20. PERFORMANCE

Do not recreate the Cesium Viewer because of React state changes.

The existing Cesium viewer must remain initialized efficiently.

Ensure:

* viewer initializes once
* camera handlers do not duplicate
* wheel handlers do not duplicate
* event listeners are cleaned up
* no animation loop is accidentally duplicated
* React re-renders do not recreate Cesium resources

---

# 21. RESPONSIVE BEHAVIOR

Primary target:

Desktop / laptop.

Verify at:

* 1366×768
* 1440×900
* 1920×1080

The main purpose is the SIH presentation.

Ensure:

* TERRAVUE hero remains readable
* Earth remains large
* search bar does not overflow
* top controls remain aligned
* location suggestions remain readable
* no controls are pushed off-screen

---

# 22. DO NOT TOUCH

Do NOT implement:

* backend
* PostgreSQL
* PostGIS
* Sentinel-2
* Copernicus
* STAC
* AI
* Python
* FastAPI
* authentication
* reports
* new mapping libraries
* replacement of CesiumJS

Those are future phases.

This task is strictly:

**EXPERIENCE + INTERACTION + MOTION + READABILITY**

---

# 23. IMPLEMENTATION PLAN

Follow this order.

## Phase 1 — Repository analysis

Before editing anything:

* inspect repo
* inspect components
* inspect CSS
* inspect Cesium integration
* inspect current event handlers
* inspect current layout
* inspect current scroll behavior

Do not write code yet.

Create a concise internal implementation plan.

---

## Phase 2 — Fix readability

First fix:

* search input
* search placeholder
* location suggestions
* city names
* category labels
* descriptions
* top controls

Verify visually.

Do NOT change page structure.

---

## Phase 3 — Implement page scroll

Change the interaction model so:

### Initial state

Mouse wheel → webpage scroll

Cesium wheel → inactive

Do not break Earth rotation.

---

## Phase 4 — Implement Earth exploration activation

Click Earth:

```text
PASSIVE
   ↓
ACTIVE
```

Active state should:

* slightly enlarge/emphasize Earth section
* enable Cesium camera wheel zoom
* preserve rotation
* show subtle active-state feedback

---

## Phase 5 — Implement Earth exit

Provide a clean way to leave exploration mode.

After exit:

```text
ACTIVE
 ↓
PASSIVE
```

Normal page scrolling resumes.

---

## Phase 6 — Implement hero/logo motion

Only after the interaction system works.

Hero:

```text
GEOAI
GEOSPATIAL INTELLIGENCE
tagline
```

As user scrolls:

* title transitions
* subtitle fades
* spacing compresses
* Earth becomes dominant

Do this with scroll-position-driven animation.

---

## Phase 7 — Visual polish

Now perform a professional-design review.

Look for:

* uneven spacing
* excessive elements
* poor hierarchy
* weak contrast
* awkward animation
* controls that feel generic
* elements that look AI-generated
* excessive glassmorphism
* unnecessary borders
* inconsistent corner radius
* inconsistent shadows

Remove rather than add wherever possible.

---

# 24. BROWSER TEST PLAN

After implementation, actually open the current application in the browser.

Test:

### Test A — Initial page

* GEOAI title visible above Earth
* subtitle readable
* page feels like a webpage
* Earth visible below

### Test B — Normal scrolling

Scroll using mouse wheel.

Expected:

**PAGE MOVES**

The Earth must NOT zoom.

### Test C — Reach Earth

Scroll down.

Expected:

Earth section enters focus naturally.

### Test D — Activate Earth

Click directly on Earth.

Expected:

* subtle expansion/emphasis
* active state shown
* Cesium interaction enabled

### Test E — Earth zoom

Scroll over Earth.

Expected:

Earth zooms.

The browser must not unexpectedly jump down the page.

### Test F — Earth rotation

Drag Earth.

Expected:

normal Cesium rotation/navigation.

### Test G — Exit

Press Escape or use exit mechanism.

Expected:

Earth interaction disabled.

### Test H — Page scrolling again

Scroll.

Expected:

normal webpage scrolling.

### Test I — Search

Type text into search.

Expected:

typed text clearly visible.

Select Chennai.

Expected:

city name readable.

Camera flies correctly.

### Test J — Controls

Test:

* Global View
* Select Region
* Map Layers

All must be readable and visually consistent.

### Test K — Region selection

Select a region.

Expected:

existing functionality continues to work.

### Test L — Resize

Test desktop viewport sizes.

Expected:

no major overlap.

### Test M — Console

Check browser console.

Fix avoidable errors introduced by this task.

---

# 25. FINAL RULE

When this task is complete:

**DO NOT ADD ANY OTHER FEATURES.**

The goal is NOT to make the application bigger.

The goal is to make the existing application feel:

* polished
* deliberate
* immersive
* premium
* professional
* geospatial
* presentation-ready

The final user journey should feel like:

```text
OPEN GEOAI
      ↓
SEE BEAUTIFUL GEOAI TITLE
      ↓
SCROLL DOWN
      ↓
REACH EARTH
      ↓
CLICK EARTH
      ↓
EARTH BECOMES INTERACTIVE
      ↓
SCROLL TO ZOOM
      ↓
DRAG TO ROTATE
      ↓
SEARCH LOCATION
      ↓
SELECT REGION
      ↓
ANALYZE REGION
```

**Preserve the existing repository. Preserve the working Cesium globe. Change the experience, not the architecture.**
