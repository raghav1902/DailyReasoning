/* Reads a page aloud. The text is taken from the screen, so in Hindi it is the Hindi text. Signs become words first,
 * because a voice skips them or reads them wrongly. Browsers have a voice of their own; the Android page has none, so
 * the app's SpeechPlugin uses the voice of the phone. */

const DEVANAGARI = /[\u0900-\u097F]/;
/* [sign, English, Hindi]. Longer signs come first. */
const SIGNS = [
  [/₹\s?([\d,.]*\d)/g, ' $1 rupees ', ' $1 रुपये '], [/(\d)\s*%/g, '$1 percent ', '$1 प्रतिशत '], [/km\/h\b/g, ' kilometres per hour ', ' किलोमीटर प्रति घंटा '], [/m\/s\b/g, ' metres per second ', ' मीटर प्रति सेकंड '],
  [/²/g, ' squared ', ' का वर्ग '], [/³/g, ' cubed ', ' का घन '], [/√/g, ' square root of ', ' वर्गमूल '], [/[×✕]/g, ' times ', ' गुणा '], [/÷/g, ' divided by ', ' भागा '],
  // A time, and then a ratio.
  [/\b(\d{1,2}):00\b/g, "$1 o'clock", '$1 बजे'], [/\b(\d{1,2}):([0-5]\d)(?=\s*[AaPp]\.?[Mm]\b)/g, '$1 $2', '$1 $2'],
  [/(\d)\s*:\s*(?=\d)/g, '$1 to ', '$1 अनुपात '], [/(\d)\s*\/\s*(?=\d)/g, '$1 by ', '$1 बटा '], [/\s\/\s/g, ' divided by ', ' भागा '],
  [/≠/g, ' is not equal to ', ' बराबर नहीं '], [/≤/g, ' is less than or equal to ', ' से कम या बराबर '], [/≥/g, ' is greater than or equal to ', ' से अधिक या बराबर '],
  [/=/g, ' equals ', ' बराबर '], [/\s[−–-]\s|−/g, ' minus ', ' घटा '], [/\s?\+\s?/g, ' plus ', ' धन '], [/<(?=\s?[\dA-Za-z])/g, ' is less than ', ' से कम '], [/>(?=\s?[\dA-Za-z])/g, ' is greater than ', ' से अधिक '],
  [/\s?⁄\s?/g, ' over ', ' बटा '], [/\s?\^\s?/g, ' to the power ', ' की घात '],
  [/[→⇒]/g, ', ', ', '], [/_{2,}|…{1,}/g, ' blank ', ' रिक्त स्थान '], [/°/g, ' degrees ', ' डिग्री '], [/½/g, ' half ', ' आधा '], [/¼/g, ' one fourth ', ' एक चौथाई '], [/¾/g, ' three fourths ', ' तीन चौथाई '], [/⅓/g, ' one third ', ' एक तिहाई '], [/⅔/g, ' two thirds ', ' दो तिहाई '], [/[•·|]/g, ', ', ', ']
];
export function spoken(text, hindi = DEVANAGARI.test(text)) {
  let t = ' ' + text + ' ';
  for (const [sign, en, hi] of SIGNS) t = t.replace(sign, hindi ? hi : en);
  return t.replace(/\s+/g, ' ').replace(/\s+([,.?!।])/g, '$1').replace(/([,.])\1+/g, '$1').trim();
}
/* Short pieces, each in one language. A browser stops a long text in the middle. */
export function pieces(blocks) {
  return blocks.flatMap(b => (b.match(/[^.?!।\n]+(?:\.(?=\d)[^.?!।\n]*)*[.?!।]*/g) || []).map(s => s.trim()).filter(s => /[\p{L}\p{N}]/u.test(s)))
    .map(s => ({ text: spoken(s), lang: DEVANAGARI.test(s) ? 'hi-IN' : 'en-IN' }))
    .reduce((out, p) => { const last = out.at(-1); if (last && last.lang === p.lang && last.text.length + p.text.length < 160) last.text += (/[.?!।,]$/.test(last.text) ? ' ' : '. ') + p.text; else out.push({ ...p }); return out; }, []);
}
/* The words of a question or a lesson step, in reading order. Pictures, buttons and marks for the eye are left out. */
const PARTS = '.drillPassage,.qCode,.refTable caption,.refTable tr,.drillQ,.examPrompt,.examText,.qResultHead strong,.methodSteps li,.methodText,.lessonStep h1,.lessonStep h2,.lessonStep p,.lessonStep li,.lessonStep .stepAnswer,.formulaRuleRow,.lessonStep code';
export function wordsOf(root) {
  const nodes = [...root.querySelectorAll(PARTS)].filter(n => !n.closest('.qFoot,.qTools,svg,[hidden]') && !n.parentElement.closest(PARTS));
  return nodes.map(n => {
    const copy = n.cloneNode(true);
    for (const x of copy.querySelectorAll('svg,[aria-hidden="true"],button')) x.remove();
    // A drawn fraction has nothing between its two halves, and a raised figure looks like the one before it.
    for (const x of copy.querySelectorAll('.fx>span:first-child')) x.after(' ⁄ ');
    for (const x of copy.querySelectorAll('sup')) x.textContent = { 2: '²', 3: '³' }[x.textContent.trim()] || '^' + x.textContent;
    for (const x of copy.querySelectorAll('.fxLine,.formulaRuleRow>strong')) x.after('. ');
    for (const x of copy.querySelectorAll('td,th,br,small')) x.after(' , ');
    return copy.textContent.replace(/\s+/g, ' ').trim();
  }).filter((t, i, all) => t && t !== all[i - 1]);
}

const plugin = () => globalThis.Capacitor?.Plugins?.Speech || null;
const isApp = () => !!globalThis.Capacitor?.isNativePlatform?.();
export const canRead = () => isApp() ? !!plugin() : 'speechSynthesis' in globalThis;
let turn = 0, done = null;
export const reading = () => !!done;
export function stop() {
  turn++;
  const end = done; done = null;
  if (isApp()) plugin()?.stop?.().catch(() => {}); else globalThis.speechSynthesis?.cancel();
  end?.();
}
/* `onEnd` runs once: when everything was read, or when it was stopped. False when this phone has no voice. */
export async function read(blocks, { rate = 1, onEnd = () => {} } = {}) {
  stop();
  const list = pieces(blocks), mine = ++turn;
  if (!list.length || !canRead()) return false;
  done = onEnd;
  const one = ({ text, lang }) => isApp() ? plugin().speak({ text, lang, rate }) : new Promise((ok, no) => {
    const u = new SpeechSynthesisUtterance(text), voices = speechSynthesis.getVoices();
    u.lang = lang; u.rate = rate;
    // The closest voice: of the same country, or else of the same language.
    u.voice = voices.find(v => v.lang.replace('_', '-') === lang) || voices.find(v => v.lang.startsWith(lang.slice(0, 2))) || null;
    u.onend = ok; u.onerror = e => ['canceled', 'interrupted'].includes(e.error) ? ok() : no(Error(e.error));
    speechSynthesis.speak(u);
  });
  try {
    for (const p of list) { if (mine !== turn) return true; await one(p); }
  } catch { if (mine === turn) { stop(); return false; } }
  if (mine === turn) { const end = done; done = null; end?.(); }
  return true;
}
