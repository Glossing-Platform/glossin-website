# Create with GLOSSIN: collecting applications

The application form on `/create/#apply` is filled in on the site. It sends each application to a
small Google Apps Script web app, which:

1. adds a row to the **Applications** tab of a Google Sheet in GLOSSIN's Google account, and
2. emails the team that a new application arrived.

Nothing is stored on GitHub. Until the web app's URL is set in `FORM_ENDPOINTS.creatorApplication`
(`src/lib/site.ts`), the page shows the Google Form button instead (or "opens soon").

## One-time setup (about 5 minutes)

1. Signed in to GLOSSIN's Google account, create a new Google Sheet named
   **GLOSSIN Talent Applications**.
2. In the Sheet: **Extensions → Apps Script**. Delete what's there and paste the script below. Save.
3. Optional: **Project Settings → Script properties → Add**: `NOTIFY_EMAIL` = the address (or
   comma-separated addresses) that should get an email for each application. Without it, the email
   goes to the Google account that owns the script.
4. **Deploy → New deployment → Select type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click **Deploy**, approve the permissions (Sheets + send email as you), and copy the
     **Web app URL** (it ends in `/exec`).
5. Put that URL in `FORM_ENDPOINTS.creatorApplication` in `src/lib/site.ts` and push to `main`.
   The Pages deploy publishes it.

If you change the script later, use **Deploy → Manage deployments → Edit → New version** so the URL
stays the same.

## Columns

Received · Role · Name · Email · City and state · Link · Story length · Certifications ·
Bonus points (claimed) · Notes · Page · Status

*Bonus points (claimed)* is added up in the visitor's browser from the proposed point table in
`ROLES`. Reviewers confirm it against proof before approval. *Status* starts as `New`; change it to
`Reviewing`, `Asked for more`, `Approved` or `Declined` as you go.

## Script

```javascript
// GLOSSIN talent applications → this Google Sheet + an email to the team.
const SHEET = "Applications";
const HEADERS = ["Received", "Role", "Name", "Email", "City and state", "Link", "Story length",
  "Certifications", "Bonus points (claimed)", "Notes", "Page", "Status"];
const ROLES = { storyteller: "ASL storyteller", illustrator: "Illustrator", designer: "Creative designer",
  game: "Game developer or designer", animator: "Animator" };
const LENGTHS = { short: "Up to 10 sentences", picture: "Picture books (up to 30 pages)",
  long: "Longer books (up to 100 pages)" };

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return reply({ ok: true }); // honeypot: quietly drop bots
    const clean = (v, n) => String(v || "").replace(/^[=+\-@]/, "'$&").slice(0, n); // no sheet formulas
    if (!ROLES[d.role] || !clean(d.name, 120).trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email || "") || d.consent !== true)
      return reply({ ok: false, error: "missing fields" });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS).setFrozenRows(1);
    const certs = (Array.isArray(d.certifications) ? d.certifications : []).map((c) => clean(c, 120));
    const row = [new Date(), ROLES[d.role], clean(d.name, 120), clean(d.email, 200), clean(d.location, 120),
      clean(d.link, 500), LENGTHS[d.storyLength] || "", certs.join("; "), Math.min(Number(d.bonusPoints) || 0, 100),
      clean(d.notes, 2000), clean(d.page, 300), "New"];
    sh.appendRow(row);
    lock.releaseLock();

    const to = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL") || Session.getEffectiveUser().getEmail();
    MailApp.sendEmail({
      to,
      replyTo: d.email,
      subject: "New GLOSSIN application: " + ROLES[d.role] + " — " + row[2],
      body: HEADERS.slice(1, 10).map((h, i) => h + ": " + row[i + 1]).join("\n") + "\n\nSheet: " + ss.getUrl(),
    });
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: "server" });
  }
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
```
