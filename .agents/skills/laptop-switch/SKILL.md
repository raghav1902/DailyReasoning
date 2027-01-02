---
name: laptop-switch
description: Move DailyReasoning work between laptops. Use it on a new or freshly reset laptop, when setup or tools are missing, when the user says they are changing laptop or finishing for the day, or asks whether everything is saved.
---

# Laptop switch

Only what is pushed to GitHub reaches the other laptop. Chats, memory of an agent, files outside the project and unpushed work stay behind.

## Leaving a laptop

1. **See what would be lost**: `git status --short -uall`, `git stash list`, and `git log --branches --not --remotes --oneline`. Tell the user in one line: "N files are only on this laptop."
2. **Is another agent at work here?** `find . \( -path ./node_modules -o -path ./.git \) -prune -o -type f -mmin -10 -print` lists what changed in the last ten minutes. If that was not you, wait for the user to say that it is finished.
3. **Run the tests** with `app-testing`. Failing work can be saved too, but on a branch, and the note says what fails.
4. **Find the secrets.** They stay off GitHub, and the user carries them over privately, so name each one that exists: `git status --short --ignored` shows `.env`, `server/data/` and upload keys (`*.jks`, `*.keystore`). Look in the list from step 1 for `google-services.json` and for keys inside files: git does not hold those back. Add files by name, not with `git add -A`.
5. **Write where things stand** at the top of "Remaining / Pending Work" in `PROJECT_CONTEXT.md`: what is half done, the next step, what fails. Five lines at most, and take out what is finished.
6. **Commit and push, after the user says yes.** Group the commits by subject, and push with `git push -u origin <branch>`. Done when the three commands of step 1 print nothing. Tell the user the branch and the last commit: the other laptop needs both.

## Arriving on a laptop

1. `git clone`, or `git fetch` if it is there. Go to the branch that the user names, or show the newest ones with `git branch -r --sort=-committerdate`, then `git pull`. With local changes in the way, show them to the user. Do not throw them away.
2. Check the tools, and name only the missing ones:

| Needed for | Tool | Check |
| --- | --- | --- |
| Everything | Node 22 or newer | `node -v` |
| Looking at screens | Google Chrome | `look.mjs` says if it is missing |
| The Android app | Node 24 or newer: Capacitor 9 refuses an older one | `node -v` |
| The Android app | The packages | `npm ci`, which leaves `package-lock.json` alone |
| The Android app | Java 21, and the Android SDK named in `android/variables.gradle` | `java -version`, and `ANDROID_HOME` or `android/local.properties` |

   Java and the Android SDK are large, and the SDK has a licence to accept. Ask before installing them.
3. `npm run skills:sync -- --check`. It proves that Claude Code has the skills that Antigravity has (only `code-review` is left out, because Claude Code has its own).
4. `node .agents/skills/app-testing/scripts/run-tests.mjs`. Its result is the baseline for this laptop.
5. Read "Remaining / Pending Work" in `PROJECT_CONTEXT.md`, and tell the user in a few lines where the work stopped and what is next.

Done when the tests gave the same result as on the old laptop, or you can say why not.

## Keep know-how in the project

When the user says "always", "from now on" or "remember", it belongs in `AGENTS.md` or in the skill it is about, not only in the memory of one agent on one laptop. After adding or renaming a skill, run `npm run skills:sync`.
