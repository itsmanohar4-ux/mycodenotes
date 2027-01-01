// My Code Notes - Cloudflare Worker
// Needs: a KV namespace bound as NOTES, and a secret named PASSCODE

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function page({ name = "", code = "", error = "", notice = "", editing = false, names = [] }) {
  const help = editing
    ? `<p>You are viewing a saved program.</p>
<ul>
 <li><b>To use it:</b> click <b>Copy code</b>, then paste it into Jupyter with Ctrl+V. No passcode needed.</li>
 <li><b>To change it:</b> edit the code, type the passcode and click <b>Save changes</b>.</li>
</ul>`
    : `<p>Share code between computers without WhatsApp or email.</p>
<ul>
 <li><b>To get code:</b> click its name under <b>Saved programs</b> at the bottom.</li>
 <li><b>To upload code:</b> follow the 3 steps below.</li>
</ul>`;

  const saved = names.length
    ? `<p>Click a name to open it.</p><ul class="programs">${names.map(n => `<li><a href="/s/${esc(n)}">${esc(n)}</a></li>`).join("")}</ul>`
    : `<p>Nothing is saved yet. Your first upload will appear here.</p>`;

  const html = `<!doctype html>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>My Code Notes</title>
<style>
 :root{--bg:#f3f5fb;--card:#fff;--text:#1d2233;--muted:#626a80;--line:#d8ddeb;--accent:#4f46e5;--accent2:#7c3aed;--danger:#c62828;--field:#fafbff}
 html.dark{color-scheme:dark;--bg:#0f111a;--card:#181b28;--text:#e8eaf4;--muted:#9aa1b9;--line:#2c3145;--accent:#8b85ff;--accent2:#b88cff;--danger:#ff7b7b;--field:#11131e}
 *{box-sizing:border-box}
 body{font-family:system-ui,'Segoe UI',sans-serif;max-width:860px;margin:auto;padding:24px 16px 48px;line-height:1.6;background:var(--bg);color:var(--text);transition:background .25s,color .25s}
 h2{font-size:28px;margin:0 0 16px}
 h2 a{text-decoration:none;background:linear-gradient(90deg,var(--accent),var(--accent2));-webkit-background-clip:text;background-clip:text;color:transparent}
 h3{margin:20px 0 4px}
 a{color:var(--accent)}
 body>ul:not(.programs){background:var(--card);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:12px;padding:14px 16px 14px 34px}
 form{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:8px 20px 20px;box-shadow:0 8px 24px rgba(20,20,60,.08)}
 label{display:block;font-weight:600;margin:16px 0 6px}
 small{display:block;color:var(--muted);margin-bottom:8px}
 input,textarea{background:var(--field);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-size:15px;transition:border-color .2s,box-shadow .2s}
 input{width:100%;max-width:320px}
 textarea{width:100%;height:45vh;font:14px/1.55 Consolas,monospace;white-space:pre}
 input:hover,textarea:hover{border-color:var(--accent)}
 input:focus,textarea:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px rgba(99,102,241,.3)}
 button{font:600 14px system-ui,sans-serif;padding:10px 18px;margin:8px 8px 0 0;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--text);cursor:pointer;transition:transform .15s,box-shadow .15s,background .2s,color .2s}
 button:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(20,20,60,.18);border-color:var(--accent)}
 button:active{transform:translateY(0);box-shadow:none}
 button:focus-visible,a:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
 form button:not([type]):not([name]){background:linear-gradient(90deg,#4f46e5,#7c3aed);color:#fff;border-color:transparent}
 form button:not([type]):not([name]):hover{filter:brightness(1.12)}
 button[name=delete]{color:var(--danger);border-color:var(--danger)}
 button[name=delete]:hover{background:#c62828;color:#fff;border-color:#c62828}
 #theme{float:right;margin:4px 0 0;border-radius:999px}
 .programs{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px}
 .programs a{display:block;padding:14px 16px;background:var(--card);border:1px solid var(--line);border-radius:12px;text-decoration:none;font-weight:600;overflow-wrap:anywhere;transition:transform .15s,box-shadow .15s,border-color .2s}
 .programs a:hover{transform:translateY(-3px);border-color:var(--accent);box-shadow:0 8px 20px rgba(20,20,60,.15)}
 .msg{padding:12px 16px;border-radius:10px;border:1px solid}
 .error{background:#fde8e8;color:#8a0f0f;border-color:#f3b4b4}
 .ok{background:#e6f6e6;color:#155c15;border-color:#b5e0b5}
 html.dark .error{background:#3d181c;color:#ffd5d5;border-color:#7a2e35}
 html.dark .ok{background:#15331c;color:#d3f5d3;border-color:#2c6b3a}
 @media (prefers-reduced-motion:reduce){*{transition:none!important;transform:none!important}}
</style>
<script>
// Use the saved choice; otherwise follow the computer's setting
let saved = null;
try { saved = localStorage.getItem('theme'); } catch {}
if (saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.add('dark');
</script>
<button type="button" id="theme"></button>
<h2><a href="/">My Code Notes</a></h2>
${editing ? `<p><a href="/">&larr; Back to all programs</a></p>` : ""}
${notice ? `<p class="msg ok" role="status">${esc(notice)}</p>` : ""}
${error ? `<p class="msg error" role="alert">${esc(error)}</p>` : ""}
${help}
<form method="post">
 ${editing ? `<h3>Program: ${esc(name)}</h3>`
   : `<label for="name">Step 1: Give your program a name</label>
 <input id="name" name="name" value="${esc(name)}" placeholder="example: prog1" required>
 <small>Use letters, numbers, - or _ only. No spaces.</small>`}
 <label for="code">${editing ? "Code" : "Step 2: Paste your code"}</label>
 <textarea id="code" name="code" spellcheck="false" placeholder="Click here and press Ctrl+V" required>
${esc(code)}</textarea>
 <label for="passcode">${editing ? "Passcode (only to save or delete)" : "Step 3: Enter the passcode and save"}</label>
 <input id="passcode" type="password" name="passcode" autocomplete="off" required>
 <small>Ask the site owner for it.</small>
 <button>${editing ? "Save changes" : "Save program"}</button>
 <button type="button" id="copy">Copy code</button>
 ${editing ? `<button name="delete" value="1" onclick="return confirm('Delete this program for everyone? This cannot be undone.')">Delete program</button>` : ""}
</form>
${editing ? "" : `<h3>Saved programs</h3>${saved}`}
<script>
const themeButton = document.getElementById('theme');
const label = () => themeButton.textContent =
  document.documentElement.classList.contains('dark') ? 'Light mode' : 'Dark mode';
themeButton.onclick = () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  label();
};
label();
const box = document.getElementById('code');
box.addEventListener('keydown', e => {
  if (e.key === 'Tab' && !e.shiftKey) {
    e.preventDefault();
    box.setRangeText('    ', box.selectionStart, box.selectionEnd, 'end');
  }
});
document.getElementById('copy').onclick = async e => {
  const b = e.target;
  if (!box.value) { b.textContent = 'Nothing to copy yet'; }
  else try { await navigator.clipboard.writeText(box.value); b.textContent = 'Copied! Now press Ctrl+V in Jupyter'; }
  catch { box.select(); b.textContent = 'Code selected. Press Ctrl+C'; }
  setTimeout(() => b.textContent = 'Copy code', 3000);
};
</script>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/s\/([A-Za-z0-9_-]{1,40})$/);
    if (!match && url.pathname !== "/") return new Response("Not found", { status: 404 });

    let name = match ? match[1] : "";
    let code = "";
    if (match) {
      code = await env.NOTES.get(name);
      if (code === null) return new Response(
        `No program named "${name}" was found. Check the spelling. If it was just saved, wait 1 minute and refresh. Home page: ${url.origin}/`,
        { status: 404 });
    }
    const editing = Boolean(match);
    let error = "";
    const done = url.searchParams.get("done");
    const notice = done === "saved" ? "Saved. To open it on another computer, type this page's address into the browser."
      : done === "deleted" ? "The program was deleted." : "";

    if (request.method === "POST") {
      const form = await request.formData();
      if (!editing) name = String(form.get("name") || "").trim();
      code = String(form.get("code") || "").replace(/\r\n/g, "\n").replace(/\t/g, "    ");

      if (!env.PASSCODE || form.get("passcode") !== env.PASSCODE) error = "Not done: the passcode is wrong. Type it again.";
      else if (editing && form.get("delete")) {
        await env.NOTES.delete(name);
        return Response.redirect(url.origin + "/?done=deleted", 303);
      } else if (!/^[A-Za-z0-9_-]{1,40}$/.test(name)) error = "Not saved: the name can use only letters, numbers, - and _ (no spaces).";
      else if (code.length > 500000) error = "Not saved: the code is too long.";
      else if (!editing && (await env.NOTES.get(name)) !== null) error = "Not saved: this name is already used. Choose another, such as prog2.";
      else {
        await env.NOTES.put(name, code);
        return Response.redirect(`${url.origin}/s/${name}?done=saved`, 303);
      }
    }

    const names = editing ? [] : (await env.NOTES.list()).keys.map(k => k.name);
    return page({ name, code, error, notice, editing, names });
  }
};
