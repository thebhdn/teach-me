# teach-me

A personal teacher inside Claude Code. Type `/teach <any topic>` and Claude:

1. Asks **why** you want to learn it, and writes that down as your mission.
2. Finds trusted sources (docs, papers, talks) instead of guessing.
3. Writes short **HTML lessons** (15-20 min) with diagrams, real code from your repos, a hands-on lab and a quiz.
4. Remembers what you already know, so the next lesson starts at the right level.
5. Runs **workouts** on demand to refresh old topics, spaced over time so they stick.

Everything lives as plain files in the folder you run it in. You can read, print, or commit them.

## Install

In Claude Code:

```
/plugin marketplace add thebhdn/teach-me
/plugin install teach-me@teach-me
```

Done. Update later with `/plugin marketplace update teach-me`.

No plugins? One line instead (gives you a plain `/teach` skill, run it again to update):

```bash
curl -fsSL https://raw.githubusercontent.com/thebhdn/teach-me/main/install.sh | bash
```

## Use

Make one folder per topic and start Claude Code there:

```bash
mkdir -p ~/learn/<topic> && cd ~/learn/<topic> && claude
```

Then:

| You type | What happens |
|---|---|
| `/teach <topic>` | First time: a few questions about your goal, then lesson 1. |
| `/teach` | Next lesson, picked from what you already know. |
| `/teach <subtopic>` | A lesson on exactly that. |
| `/teach workout` | Practice the topic that is most overdue. |
| `/teach workout <subtopic>` | Practice one topic. |

If you installed the plugin, the command may show as `/teach-me:teach` in the menu. It is the same skill.

Ask questions in the chat at any time during a lesson. Claude is the teacher.

## What you get in the folder

```
MISSION.md            why you learn this, and what "done" looks like
ROADMAP.md            lesson order
RESOURCES.md          trusted sources
NOTES.md              notes for the teacher
lessons/0001-*.html   lessons, open in a browser
reference/*.html      cheat sheets
learning-records/     what you have shown you know
workouts/             practice pages and LOG.md (what is due)
assets/               shared style, quiz widget, lab scripts
```

## Make it yours

Put your own rules in `~/.claude/teach/PREFERENCES.md`. They win over the
[defaults](plugins/teach-me/skills/teach/DEFAULT-PREFERENCES.md) and survive updates.
See [examples/PREFERENCES.example.md](examples/PREFERENCES.example.md). You can also just tell Claude during a session
("shorter lessons please") and it saves the rule there for you.

To change the look of lessons, put your own `style.css`, `quiz.js` or `lesson-template.html` in
`~/.claude/teach/starter-assets/`.

## Credits

Based on the `teach` skill from [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).
This version adds workouts, labs, preferences and a shared component library for lessons.

## License

[MIT](LICENSE)
