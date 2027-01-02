/* Lets Claude Code see the skills of this project.

   The skills are in .agents/skills, where Antigravity and other agents read them. Claude Code only looks in
   .claude/skills, so each skill gets a short pointer there. The pointer has the same name and description, and sends
   the reader to the real file, so there is one copy to edit. (Links between folders would be simpler, but Git on
   Windows does not make them.)

   npm run skills:sync            writes the pointers again, and takes away those whose skill is gone
   npm run skills:sync -- --check changes nothing, and fails if something is out of step */
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

/* Claude Code has its own /code-review, and a project skill with that name would hide it. */
const OWN_IN_CLAUDE = ['code-review'];
const MADE = '<!-- Made by `npm run skills:sync`. Edit the file named below, not this one. -->';
const from = new URL('./skills/', import.meta.url), to = new URL('../.claude/skills/', import.meta.url), check = process.argv.includes('--check');
const read = url => fs.existsSync(url) ? fs.readFileSync(url, 'utf8').replace(/^\uFEFF/, '').replace(/\r/g, '') : '';
const folders = url => fs.existsSync(url) ? fs.readdirSync(url, {withFileTypes: true}).filter(d => d.isDirectory()).map(d => d.name).sort() : [];
const wrong = [], changed = [], wanted = new Map();

for (const name of folders(from)) {
  const text = read(new URL(name + '/SKILL.md', from)), head = text.match(/^---\n([\s\S]*?)\n---\n/)?.[1], field = key => head?.match(new RegExp('^' + key + ':\\s*(.+)$', 'm'))?.[1].trim().replace(/^(["'])(.*)\1$/, '$2');
  if (!head) { wrong.push(`${name}: SKILL.md is missing or has no --- block at the top`); continue; }
  if (field('name') !== name) wrong.push(`${name}: its name is "${field('name')}". It must be the name of the folder`);
  const about = field('description') || ''; if (about.length < 20 || about.length > 1024) wrong.push(`${name}: the description has ${about.length} characters. It needs 20 to 1024`);
  if (/: /.test(about) && !/^description:\s*["'>|]/m.test(head)) wrong.push(`${name}: the description has a colon and a space, so it needs quotes`);
  for (const [, link] of text.replace(/```[\s\S]*?```|`[^`\n]*`/g, '').matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)/g)) if (!fs.existsSync(new URL(link, new URL(name + '/', from)))) wrong.push(`${name}: links to ${link}, which is not there`);
  if (!OWN_IN_CLAUDE.includes(name)) wanted.set(name, `---\n${head}\n---\n${MADE}\n\nRead \`.agents/skills/${name}/SKILL.md\` from the top folder of the project now, and follow it. Links in it start from \`.agents/skills/${name}/\`. Commands and paths such as \`dist/\` start from the top folder.\n`);
}
for (const [name, text] of wanted) { const file = new URL(name + '/SKILL.md', to); if (read(file) === text) continue; changed.push(name); if (!check) { fs.mkdirSync(new URL(name + '/', to), {recursive: true}); fs.writeFileSync(file, text); } }
/* Only pointers made here are taken away. A skill someone wrote straight into .claude/skills stays, and is named. */
for (const name of folders(to)) if (!wanted.has(name)) {
  if (!read(new URL(name + '/SKILL.md', to)).includes(MADE)) { wrong.push(`${name}: is only in .claude/skills. Move it to .agents/skills so that every agent has it`); continue; }
  changed.push(name + ' (gone)'); if (!check) fs.rmSync(fileURLToPath(new URL(name + '/', to)), {recursive: true});
}
if (check && changed.length) wrong.push('out of step, run `npm run skills:sync`: ' + changed.join(', '));
console.log(wrong.length ? wrong.join('\n') : check ? `${wanted.size} skills, all in step.` : `${wanted.size} skills for Claude Code, ${changed.length} written: ${changed.join(', ') || 'none'}`);
process.exitCode = wrong.length ? 1 : 0;
