# Novel-OS | AI-Assisted Novel Writing System

## Your system for structured, AI-assisted novel writing.

Novel-OS transforms AI writing agents from confused assistants into productive writing partners. With structured workflows that capture your writing style, genre conventions, and story development process, Novel-OS gives your AI agents the context they need to help you write compelling fiction—consistently and efficiently.

Use it with:

✅ Claude Code, Cursor, or any other AI writing tool.

✅ New novel projects or existing manuscripts.

✅ Full novels, short stories, or any fiction writing project.

✅ Any genre or writing style.

---

## Why use Novel-OS?

Stop wrestling with AI that writes inconsistent prose or loses track of your story. Novel-OS transforms writing agents from confused assistants into trusted creative partners who understand your story, characters, and writing style.

3 reasons why authors use Novel-OS:

### 1. Complete Creative Context

Unlike basic AI setups, Novel-OS provides three layers of context that work together:

- **Standards** - Your writing style, genre conventions, and narrative techniques
- **Novel** - Your story premise, character arcs, themes, and creative decisions  
- **Manuscripts** - Detailed outlines, scene breakdowns, and writing tasks

The result: AI writes prose that sounds like you wrote it—maintaining your voice, character consistency, and story coherence.

### 2. Structured Writing Process

Novel-OS replaces random prompting and inconsistent output with a proven creative workflow. It automatically:

- Creates comprehensive story outlines before writing begins
- Breaks novels into manageable scenes and writing tasks
- Maintains character consistency and plot continuity
- Tracks writing progress and milestones

The difference: Complete novels faster with clear structure and consistent quality—not endless cycles of rewriting and story fixes.

### 3. Your Voice, Your Way

Novel-OS is completely yours to customize. Define your writing style, create genre-specific guidelines, and adapt every workflow to match your creative process. No rigid templates or prescribed methods—just markdown files you control. Works seamlessly with any AI tool or writing environment you choose.

The result: Your AI writing partner finally feels like a skilled collaborator—thinking your way, following your style, and creating at your standards.

## The Three Layers of Novel Context

Novel-OS works by layering creative context—just like you'd brief a human writing partner. Each layer builds on the previous one, creating a complete picture of how you craft stories.

### Layer 1: Your Writing Standards

Your standards define how you write fiction. Your style. Your voice. Your techniques. Your genre preferences. The writing quality you expect in every scene. These include:

- **Writing Style** — Your narrative voice, POV preferences, and prose style
- **Genre Guides** — Conventions and techniques for your chosen genres
- **Narrative Techniques** — Your approach to character development, pacing, and structure

Your standards documentation lives in your user profile and are referenced from every novel project. Set once, use everywhere, override as needed:
- **Unix/Linux/macOS**: `~/.novel-os/standards/...`
- **Windows**: `%USERPROFILE%\.novel-os\standards\...`

### Layer 2: Your Novel

At the novel level, we document what story you're telling, why you're telling it, who it's for, and the overall creative vision. This includes:

- **Premise** — What you're writing, for whom, and why it matters
- **Writing Plan** — Story phases, milestones, and completion targets
- **Decisions** — Key creative and structural choices (with rationale)
- **Novel-specific style** — Voice and approach specific to this story

Novel documentation lives in your project (`.novel-os/novel/`) and gives AI agents the full picture of your creative vision.

### Layer 3: Your Manuscripts

Throughout your novel's development, you'll create detailed outlines and writing plans. Each manuscript represents your complete story structure, which guides the actual writing process. Each manuscript includes:

- **Story Outline** — Plot structure, character arcs, scene breakdown
- **Character Profiles** — Detailed character development and relationships
- **Writing Tasks** — Scene-by-scene writing plan with clear objectives

Manuscripts live in dated folders inside your project (`.novel-os/manuscripts/2025-01-15-mystery-novel/`) and guide AI agents through structured writing sessions.

With all three layers in place, your AI agent has everything needed: how you write (Standards), what you're writing (Novel), and what to write next (Manuscripts). No more inconsistent prose, no more lost plot threads—just compelling fiction that sounds like you wrote it.

## Install Novel-OS

Getting started with Novel-OS is a two-step process:

### 1. Base Installation

Everyone starts here. Choose the installation method for your operating system:

#### For Unix/Linux/macOS:

```bash
curl -sSL https://raw.githubusercontent.com/forsonny/book-os/main/setup.sh | bash
```

#### For Windows:

**Option 1 - PowerShell (Recommended):**
```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/forsonny/book-os/main/setup.ps1" -OutFile "setup.ps1"
.\setup.ps1
```

**Option 2 - Command Prompt:**
```cmd
curl -o setup.bat https://raw.githubusercontent.com/forsonny/book-os/main/setup.bat
setup.bat
```

The PowerShell version includes enhanced error handling, progress indicators, and built-in verification.

This installs the core Novel-OS framework to your user profile with writing standards and instruction templates:
- **Unix/Linux/macOS**: `~/.novel-os/`  
- **Windows**: `%USERPROFILE%\.novel-os\`

**Important**: Customize the standards files in your Novel-OS installation to match your writing preferences after installation.

### 2. Tool-Specific Setup

#### Claude Code Setup

**For Unix/Linux/macOS:**
```bash
curl -sSL https://raw.githubusercontent.com/forsonny/book-os/main/setup-claude-code.sh | bash
```

**For Windows:**

*PowerShell (Recommended):*
```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/forsonny/book-os/main/setup-claude-code.ps1" -OutFile "setup-claude-code.ps1"
.\setup-claude-code.ps1
```

*Command Prompt:*
```cmd
curl -o setup-claude-code.bat https://raw.githubusercontent.com/forsonny/book-os/main/setup-claude-code.bat
setup-claude-code.bat
```

This enables these commands in Claude Code:
- `/plan-novel`
- `/create-outline`
- `/write-scenes`
- `/analyze-manuscript`

#### Cursor Setup

First, navigate to your novel project's root folder, then:

**For Unix/Linux/macOS:**
```bash
curl -sSL https://raw.githubusercontent.com/forsonny/book-os/main/setup-cursor.sh | bash
```

**For Windows:**

*PowerShell (Recommended):*
```powershell
Invoke-WebRequest -Uri "https://raw.githubusercontent.com/forsonny/book-os/main/setup-cursor.ps1" -OutFile "setup-cursor.ps1"
.\setup-cursor.ps1
```

*Command Prompt:*
```cmd
curl -o setup-cursor.bat https://raw.githubusercontent.com/forsonny/book-os/main/setup-cursor.bat
setup-cursor.bat
```

This enables these commands in Cursor:
- `@plan-novel`
- `@create-outline`
- `@write-scenes`
- `@analyze-manuscript`

### Verify Your Installation

After installation, verify everything is working correctly:

**Unix/Linux/macOS:**
```bash
# Basic verification (if available)
ls ~/.novel-os/
```

**Windows:**

*PowerShell (Recommended):*
```powershell
.\verify-installation.ps1
```

*Command Prompt:*
```cmd
verify-installation.bat
```

The verification script checks all installed files, validates directory structure, and provides troubleshooting guidance if issues are found.

## Using Novel-OS

### Setting Your Writing Standards

Before starting any novel, customize your global writing standards:

**Unix/Linux/macOS:**
- Edit your writing style: `~/.novel-os/standards/writing-style.md`
- Edit narrative techniques: `~/.novel-os/standards/narrative-techniques.md`
- Edit genre guides: `~/.novel-os/standards/genre-guides/[genre]-style.md`

**Windows:**
- Edit your writing style: `%USERPROFILE%\.novel-os\standards\writing-style.md`
- Edit narrative techniques: `%USERPROFILE%\.novel-os\standards\narrative-techniques.md`
- Edit genre guides: `%USERPROFILE%\.novel-os\standards\genre-guides\[genre]-style.md`

💡 Pro tip: Be specific about your preferences! The more detailed your standards, the more consistent your AI's writing assistance.

### Starting a New Novel

Begin a fresh novel project with the `@plan-novel` command:

```plaintext
@plan-novel

I want to write a literary fiction novel about a woman who inherits her grandmother's bookshop
Key themes: family legacy, small-town community, second chances
Target readers: Adult literary fiction readers who enjoy character-driven stories
Writing style: Third person limited, lyrical prose, present tense
```

Your AI agent will:
- ✅ Create `.novel-os/novel/` structure
- ✅ Generate premise.md with story vision
- ✅ Create a structured writing plan
- ✅ Document all creative decisions
- ✅ Set up your preferred writing style

### Adding Novel-OS to Existing Manuscripts

Have an existing novel in progress? Use the `@analyze-manuscript` command:

```plaintext
@analyze-manuscript

I want to install Novel-OS in my existing novel project
```

Your AI agent will:
- 🔍 Analyze your current manuscript structure
- 📊 Detect your writing style and genre
- 📝 Create documentation reflecting what's already written
- ✅ Add completed chapters to "Phase 0" in the writing plan

### Planning Your Story

Ready to outline a new story? Use the `@create-outline` command:

```plaintext
@create-outline

Let's create a detailed outline for my mystery novel set in 1920s Chicago
```

Your AI agent will:
- 📋 Create a Story Outline Document
- 🎭 Develop character profiles and arcs
- 🏗️ Design world-building specifications (if needed)
- 📝 Break down story into scenes and writing tasks

### Writing Scenes

Time to write! Start your writing session:

```plaintext
@write-scenes

Write the opening scene where the detective discovers the first clue
```

Your AI agent will:
- 📝 Follow your writing style exactly
- 🎭 Maintain character voice consistency
- 📖 Advance plot according to outline
- ✅ Update writing progress as you go
- 🔊 Notify when writing session is complete

## Workflow Examples

#### Example 1: Monday Writing Session

```plaintext
What's next on the writing plan?
```

Your AI agent checks `.novel-os/novel/writing-plan.md` and suggests the next unwritten scene or chapter.

#### Example 2: Character Development

```plaintext
@create-outline

I need to develop the relationship between my protagonist and her estranged sister
```

Even for character work, your AI agent creates a structured plan with clear writing objectives.

#### Example 3: Continuing Yesterday's Work

```plaintext
@write-scenes

Continue where we left off with Chapter 5
```

Your AI agent reads the writing tasks and picks up exactly where you stopped.

## Best Practices

### Writing Standards
- **Be Specific About Voice**: "Third person limited with lyrical prose" vs. "good writing"
- **Define Character Consistency**: Include dialogue patterns and personality traits
- **Set Genre Expectations**: Clear guidelines for your chosen genre conventions

### Story Planning
- **Review Outlines Carefully**: The planning phase determines writing quality
- **Character Development First**: Strong characters drive compelling plots
- **Trust the Structure**: Follow your outline but allow for creative discoveries

### Writing Sessions
- **Focus on Single Scenes**: Complete one scene fully before moving to the next
- **Maintain Consistency**: Let AI help track character details and plot threads
- **Review and Refine**: Use prose review agents to maintain quality

### Know When to Revise
- **Outline Issues**: Better to revise structure than force bad scenes
- **Character Problems**: Fix character inconsistencies in planning, not prose
- **Plot Holes**: Address story logic during outline phase

## Troubleshooting

- **AI not matching your style?**: Check your writing standards are specific enough with examples
- **Inconsistent characters?**: Review character profiles and add more detail about voice and behavior
- **Plot getting off track?**: Return to story outline and clarify story goals and structure
- **Scenes too long/short?**: Adjust scene structure guidelines in your writing standards

## What's Included

After installation, you'll have:

**Unix/Linux/macOS:**
```plaintext
~/.novel-os/
├── standards/
│   ├── writing-style.md           # Your narrative voice and prose style
│   ├── narrative-techniques.md    # Story structure and character development
│   └── genre-guides/              # Genre-specific writing conventions
│       ├── literary-fiction.md
│       ├── mystery-thriller.md
│       └── fantasy-sci-fi.md
└── instructions/
    ├── plan-novel.md              # AI instructions to initialize a novel
    ├── create-outline.md          # AI instructions to plan stories
    ├── write-scenes.md            # AI instructions to coordinate writing sessions
    ├── write-scene.md             # AI instructions to write individual scenes
    └── analyze-manuscript.md      # AI instructions to work with existing novels
```

**Windows:**
```plaintext
%USERPROFILE%\.novel-os\
├── standards\
│   ├── writing-style.md           # Your narrative voice and prose style
│   ├── narrative-techniques.md    # Story structure and character development
│   └── genre-guides\              # Genre-specific writing conventions
│       ├── literary-fiction.md
│       ├── mystery-thriller.md
│       └── fantasy-sci-fi.md
└── instructions\
    ├── plan-novel.md              # AI instructions to initialize a novel
    ├── create-outline.md          # AI instructions to plan stories
    ├── write-scenes.md            # AI instructions to coordinate writing sessions
    ├── write-scene.md             # AI instructions to write individual scenes
    └── analyze-manuscript.md      # AI instructions to work with existing novels
```

Your novel projects will contain:

```plaintext
your-novel/
├── .novel-os/
│   ├── novel/                     # Created by plan-novel
│   │   ├── premise.md             # Story vision and themes
│   │   ├── premise-lite.md        # Condensed premise for AI context
│   │   ├── writing-style.md       # Novel-specific style guide
│   │   ├── writing-plan.md        # Writing phases and milestones
│   │   └── decisions.md           # Creative decision log
│   └── manuscripts/               # Created by create-outline
│       └── 2025-01-15-story-name/
│           ├── story-outline.md   # Complete story structure
│           ├── story-outline-lite.md # Condensed outline for AI context
│           ├── sub-specs/
│           │   ├── character-profiles.md
│           │   └── world-building.md
│           └── tasks.md           # Scene-by-scene writing plan
```

---

## Created for Authors by Authors

Novel-OS is adapted from Agent-OS, created by Brian Casel at Builder Methods. This Novel-OS version is specifically designed for fiction writers who want to harness AI assistance while maintaining creative control and consistent quality.

Start writing better fiction with AI assistance today! 📚✨
