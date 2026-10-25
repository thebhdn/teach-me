# Default preferences for every teaching workspace

These are the defaults. The learner's own file, `~/.claude/teach/PREFERENCES.md`, overrides them line by line.
Workspace `NOTES.md` only holds what is special to that topic.

## Language
- Simple English. Short sentences.
- Pronouns: they/them for the learner, unless they say otherwise.

## Setup of a new workspace
- Copy `style.css` and `quiz.js` into `./assets/`: from `~/.claude/teach/starter-assets/` when that file exists there,
  else from this skill's `starter-assets/`. Do not read other workspaces for them.
- Start every lesson from `lesson-template.html` (same lookup order). It shows every component in use.
- Save the course roadmap (lesson order, deep dives for later) as `./ROADMAP.md` and link it from `NOTES.md`.
- Ground lessons in the learner's real work. Ask which repos or systems the mission is about, find them on disk,
  and cite real files and lines.
- Workspace split: a field is learned first in one "general" workspace (a broad pass over every part, depth "enough to
  follow the real thing"), and later in separate deep-dive workspaces per subtopic. In a general workspace, do not go
  deep: name the deep dive and move on. Put the deep-dive list at the end of the roadmap.

## Labs
- Prefer labs in a container or VM, not on the host. Keep the lab files in `./assets/lab/`.
- Prepare the lab yourself, always. Ship every file it needs in `./assets/lab/`: a start script (`lab.sh` or
  `<lab>-up.sh`) that creates the whole environment in one command, its config files and manifests, and a cleanup
  script. The learner must never copy a config from a web page or install tools by hand.
- Pin every version (tools, images, providers) in the script, and download pinned CLI binaries into
  `./assets/lab/bin/` instead of relying on what the host has. The start script checks its prerequisites (container
  runtime running, free memory, `/dev/kvm` when VMs are needed) and fails with a clear message.
- Every lab ships `./assets/lab/cleanup.sh` that removes everything the lab created on the host, is safe to run twice,
  and prints what it removed. Run it yourself after testing the lab. Every lesson with a lab ends its `.run` block with
  a "clean up" step that runs the script, with real expected output. Extend the same script when a lab is added.
- Labs use the lightest real setup that shows the idea, not the learner's production stack. Heavy real systems appear
  only as code and config examples in the lesson text, cited by file and line.
- Run the lab end to end yourself before shipping the lesson (start script, every step, cleanup), and paste the real
  output. If a lab is too heavy to run here, say so before writing the lesson, never ship it untested.

## Lessons
- 15-20 minutes. One win, stated at the top in a `.goal` box.
- Many snippets. Every snippet uses the `.snip` component: header (what it is, who writes it), numbered markers
  `<b class="n">`, one note per marker, and a "Why it matters" line. Never a bare `<pre>` with no notes.
  For long output lines put markers at the line start and use `<pre class="wrap">`.
- Every lesson has at least one inline SVG diagram (`svg.dg` classes, unique marker id prefix per svg), every arrow
  labelled with what travels on it. When a headless browser is available, screenshot the lesson before shipping
  (for example `chromium --headless --screenshot`), in light and dark if colors matter, and look at the image.
- Every hands-on block uses the `.run` component: what you are doing, before you start, numbered steps each with the
  exact command and real expected output, a table of failure messages and their meaning, and one line on what it proves.
  Never give bare commands.
- Every step in a `.run` block explains itself. Per step, in this order:
  - `<p class="why"><b>Why this step:</b>`: what the step tests or builds, and how it links to the lesson's win or a
    figure. For a "predict first" step, state the question here.
  - the command block.
  - `<ul class="cmds">`: one item per command (or per group of similar lines): what it does, and what each new flag means.
  - the expected output (`pre.expect`).
  - `<p class="look"><b>Read the output:</b>`: which lines or fields to look at, what they mean, and what the result
    proves. If the command prints nothing, say how to check that it worked.
  - `<p class="real"><b>In real life:</b>` (when it fits): where this is used in real systems, or why anyone would run it.
    Required for any step that changes a setting just to show an effect.
- Practice at the end: a mix of `.quiz-q`, `.order` and `.recall` from `quiz.js`, plus a `.score` line. Quiz answers have
  the same length; vary the position of the right one.
- End with the `.ask` box (ask the teacher, report the score) and `nav.lessons` links.
- Open the lesson for the learner: `xdg-open` on Linux, `open` on macOS.

## Workouts
- Only when the learner starts one explicitly with `/teach workout ...`, as its own session, separate from lessons.
- Never suggest, offer or mention a workout in a lesson, at the end of a lesson, or in chat after a lesson.
