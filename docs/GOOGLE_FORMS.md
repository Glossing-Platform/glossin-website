# Setting up the two Google Forms

The website links to two Google Forms. Create them in GLOSSIN's Google account, then paste each
form's share link into `GOOGLE_FORMS` in `src/lib/site.ts` (or send the links to whoever maintains the
site). Until a link is set, its button on the site says the form opens soon.

**For both forms:**

- **Settings → Responses:** turn on *Collect email addresses* (choose *Responder input*, so people
  don't need a Google account), and leave *Limit to 1 response* off so no sign-in is required.
- **Responses → Link to Sheets:** so the GLOSSIN team can sort and track replies.
- **Description:** add a link to an ASL video of the form, signed and captioned, once it's recorded.
- **Make questions required** where marked (required).

---

## Form 1: Create with GLOSSIN: application

**Title:** Create with GLOSSIN: apply

**Description:** GLOSSIN helps hearing and Deaf children learn to read, and every story is signed in ASL by a Deaf
storyteller. Every application is read by a person. It takes about five minutes.

| # | Question | Type | Options | Required |
| --- | --- | --- | --- | --- |
| 1 | What do you do? | Multiple choice | ASL storyteller (ASL interpreters and Deaf community members) · Illustrator · Creative designer (marketing and partnerships) · Game developer or designer · Animator | Yes |
| 2 | Your name | Short answer | | Yes |
| 3 | City and state | Short answer | | No |
| 4 | Link to your work, reel or a signed sample | Short answer (validation: text is a URL) | | No |
| 5 | Storytellers: how long a story can you sign? | Multiple choice | Up to 10 sentences · Picture books (up to 30 pages) · Longer books (up to 100 pages) · I'm not a storyteller | Yes |
| 6 | Certifications you hold (each earns bonus points in review) | Checkboxes | The full list below, every role together | No |
| 7 | Anything else we should know? | Paragraph | | No |
| 8 | Consent | Checkboxes (one box) | I agree that GLOSSIN keeps this application to review it. I can ask for it to be deleted at any time. | Yes |

**Question 6 options, with the proposed points.** Keep the points out of the form; reviewers add them
from this table. They're proposed until confirmed.

| Role | Certification | Points |
| --- | --- | --- |
| ASL storyteller | RID certification (NIC or CDI) | 20 |
| ASL storyteller | ASLTA or ASL teaching certification | 15 |
| ASL storyteller | Children's storytelling or performance credit | 10 |
| ASL storyteller | Deaf education or early-childhood experience | 10 |
| Illustrator | Degree or certificate in illustration or art | 10 |
| Illustrator | Published children's book credit | 15 |
| Illustrator | Accessibility training (for example WCAG) | 5 |
| Illustrator | Worked with Deaf or disabled creators | 5 |
| Creative designer | Degree or certificate in marketing or design | 10 |
| Creative designer | Nonprofit or education campaign experience | 10 |
| Creative designer | Accessibility training (for example WCAG) | 5 |
| Creative designer | ASL skills | 10 |
| Game developer or designer | Unity or Unreal certification | 10 |
| Game developer or designer | Shipped a children's game | 15 |
| Game developer or designer | Accessibility training for games | 10 |
| Game developer or designer | ASL skills | 10 |
| Animator | Degree or certificate in animation | 10 |
| Animator | Animated a children's book or series | 15 |
| Animator | Sign language animation or motion-capture work | 15 |
| Animator | ASL skills | 10 |

Tip: write the options as "Role: certification" (for example "ASL storyteller: RID certification (NIC or
CDI)") so one checkbox list covers every role.

**Confirmation message:** Thank you. The GLOSSIN team reads every application and will reply by email.

---

## Form 2: Contact GLOSSIN

**Title:** Contact GLOSSIN

**Description:** Families, schools, publishers, Deaf organizations, researchers and funders: tell us who you are and
what you'd like to talk about. We reply by email.

| # | Question | Type | Options | Required |
| --- | --- | --- | --- | --- |
| 1 | Your name | Short answer | | Yes |
| 2 | Organization | Short answer | | No |
| 3 | What would you like to talk about? | Multiple choice | My family wants an invitation · A school, library or early-intervention pilot · An ASL edition of our books · Deaf community partnership · Research or a university project · Funding or sponsorship · Capture days · Something else | Yes |
| 4 | Message | Paragraph | | Yes |
| 5 | Consent | Checkboxes (one box) | I agree that GLOSSIN keeps this message to reply to me. I can ask for it to be deleted at any time. | Yes |

**Confirmation message:** Thank you. We'll reply by email.

---

## Children

Neither form is for children. Families ask for an invitation through the Contact form; the app collects
children's details later, with a parent's consent.

## Booklet order (`GOOGLE_FORMS.bookletOrder`)

Used on /revive-learning/booklets. Replaces the old "Email us to order" link on revivelearning.org.

1. Your name (short answer, required)
2. Email (short answer, required, email validation)
3. Which booklet? (checkboxes, required): Pre-K Sight Word Booklet ($5.99) · Kindergarten Sight Word Booklet ($5.99)
4. How many of each? (short answer)
5. Shipping address (paragraph, required)
6. Anything else? (paragraph)

Confirmation message: "Thank you. We'll email you a secure payment link and shipping details."
Never ask for card details in the form.

## Free reading evaluation (`GOOGLE_FORMS.readingEvaluation`)

Used on /revive-learning (#evaluation) and by the sight-word check.

1. Parent or guardian name (short answer, required)
2. Email (short answer, required, email validation)
3. Phone (short answer, optional)
4. Child's grade (dropdown, required): Pre-K · K · 1 · 2 · 3 · 4 · 5 · 6
5. Child's first name or nickname (short answer, optional)
6. What worries you about their reading? (paragraph)
7. Best days and times to talk (paragraph)
8. Would you like the evaluation in ASL? (multiple choice): Yes · No

Confirmation message: "Thank you. We'll email you to set a time."
