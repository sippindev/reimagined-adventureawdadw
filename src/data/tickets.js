// Realistic customer support training tickets for email providers (Yahoo, Gmail, etc.)
// Each ticket includes an ideal response, coaching tips, and keywords used to
// give the trainee lightweight automated feedback on their drafted reply.

export const tickets = [
  {
    id: "T-1042",
    provider: "Yahoo Mail",
    channel: "Email",
    priority: "high",
    category: "Account Access",
    customer: "Priya Raman",
    subject: "Locked out — 'invalid password' but I know it's right",
    body: `I keep getting an "invalid password" error when I try to sign in to my Yahoo Mail, but I am 100% certain I'm typing the right password. I'm now completely locked out and I have an important email I need to send TODAY. Please help me ASAP, this is really stressful.`,
    idealResponse: `Hi Priya,

I'm sorry for the stress this is causing — let's get you back into your account today.

When a correct password is rejected, it's usually one of three things: an extra space or caps-lock, a recent password change you may not have completed, or a temporary security lock after several attempts. Let's rule them out:

1. Try signing in from a private/incognito browser window to avoid saved-password conflicts.
2. Use the "Forgot password" link to send a reset code to your recovery phone or email — this also clears any temporary lock.
3. If you don't have access to your recovery options, reply here and I'll start an identity-verification check so we can restore access safely.

I'll keep this ticket open and watch for your reply. We'll get this sorted.

Best,
[Your name]
Yahoo Mail Support`,
    tips: [
      "Lead with empathy — acknowledge the stress before jumping to steps.",
      "Give a short reason WHY this happens; it builds trust and reduces repeat contacts.",
      "Offer a clear, numbered path and a safety net if recovery options fail.",
      "Never ask the customer to send their password in plain text.",
    ],
    keywords: ["reset", "forgot password", "recovery", "incognito", "verify"],
    pitfalls: ["asking for password", "blaming the customer"],
  },
  {
    id: "T-1067",
    provider: "Gmail",
    channel: "Chat",
    priority: "urgent",
    category: "Security",
    customer: "Marcus Webb",
    subject: "I think my account was hacked",
    body: `Someone sent weird emails from my Gmail to all my contacts and I see logins from a country I've never been to. I'm scared they have my bank info. What do I do?!`,
    idealResponse: `Hi Marcus,

Thank you for flagging this quickly — acting now makes a real difference. Let's secure your account step by step:

1. Change your password immediately to something new and unique (Settings → Security → Password).
2. Go to Security → "Your devices" and sign out of any session or device you don't recognize.
3. Turn on 2-Step Verification so a stolen password alone can't get in.
4. Review Settings → Filters and Forwarding to make sure the attacker didn't add a rule to auto-forward your mail.
5. If any financial account shares this password, change those too and contact that bank directly.

Once you've changed the password and signed out other sessions, the intruder loses access right away. I'll stay with you here — tell me once step 1 is done and we'll continue together.

You're doing the right thing.
[Your name]
Gmail Support`,
    tips: [
      "Prioritize containment: password change + sign out other sessions come first.",
      "Always check for malicious forwarding rules — attackers leave them behind.",
      "Recommend 2-Step Verification as the durable fix.",
      "Reassure without over-promising about their bank — direct them to the bank too.",
    ],
    keywords: [
      "change password",
      "sign out",
      "2-step",
      "two-factor",
      "forwarding",
      "filters",
      "devices",
    ],
    pitfalls: ["panic language", "ignoring forwarding rules"],
  },
  {
    id: "T-1090",
    provider: "Yahoo Mail",
    channel: "Email",
    priority: "normal",
    category: "Billing",
    customer: "Eleanor Shaw",
    subject: "Charged for Yahoo Mail Plus but I cancelled",
    body: `I cancelled my Yahoo Mail Plus subscription last month, yet I was just charged $5.99 again. I'd like a refund and to make sure this never happens again. Thank you.`,
    idealResponse: `Hi Eleanor,

I'm sorry for the unexpected charge — I understand how frustrating that is, and I'll make it right.

I've reviewed your subscription and confirmed the $5.99 charge. Here's what I'm doing:

1. I've submitted a refund for the $5.99 — it typically appears on your statement within 5–7 business days.
2. I've verified the subscription is now fully cancelled, so you won't be billed again.

It looks like the earlier cancellation didn't fully process, which is on us. You'll receive a confirmation email for both the refund and the cancellation shortly.

Is there anything else I can help with?

Warm regards,
[Your name]
Yahoo Mail Support`,
    tips: [
      "Acknowledge the billing error and take ownership rather than deflecting.",
      "State concrete actions and realistic timeframes (5–7 business days).",
      "Confirm the root cause is resolved so it won't recur.",
      "Promise a written confirmation — billing issues need a paper trail.",
    ],
    keywords: ["refund", "cancelled", "5-7 business days", "confirmation"],
    pitfalls: ["no timeframe", "no ownership"],
  },
  {
    id: "T-1101",
    provider: "Gmail",
    channel: "Email",
    priority: "low",
    category: "How-To",
    customer: "Tomás Herrera",
    subject: "How do I get my old emails back after deleting them?",
    body: `Hi, I accidentally deleted a bunch of emails from a few days ago. Is there any way to get them back? I'm not very technical so simple steps would help a lot.`,
    idealResponse: `Hi Tomás,

Good news — recently deleted emails are usually recoverable, and the steps are simple:

1. On your computer, open Gmail and click "Trash" (also called "Bin") in the left menu. You may need to click "More" to see it.
2. Gmail keeps deleted mail in Trash for 30 days, so your emails from a few days ago should be there.
3. Check the box next to the emails you want, then click "Move to" and choose "Inbox" (or any folder you like).

That's it — they'll be back in your inbox right away. If you don't see them in Trash, reply here and we'll look further together.

Happy to help!
[Your name]
Gmail Support`,
    tips: [
      "Match the customer's stated skill level — plain, numbered, jargon-free steps.",
      "Set the right expectation: Trash holds deleted mail for 30 days.",
      "Offer a follow-up path if the simple fix doesn't work.",
      "Keep the tone warm and encouraging for non-technical users.",
    ],
    keywords: ["trash", "bin", "30 days", "move to", "restore"],
    pitfalls: ["too technical", "no 30-day expectation"],
  },
  {
    id: "T-1125",
    provider: "Outlook",
    channel: "Chat",
    priority: "normal",
    category: "Deliverability",
    customer: "Dana Kim",
    subject: "Emails I send are going to people's spam folders",
    body: `My clients keep telling me my emails land in their spam/junk folder. It's hurting my small business. How can I fix this?`,
    idealResponse: `Hi Dana,

That's a real business problem and we can definitely improve it. Spam placement usually comes down to sender reputation and how recipients interact with your mail. Here's what helps most:

1. Ask your clients to mark a recent email as "Not junk" and add your address to their contacts — this trains their filter quickly.
2. Avoid spam-trigger habits: ALL CAPS subject lines, lots of links, or large attachments in a first email.
3. If you send from a custom domain, set up SPF and DKIM authentication (your domain host can help) — this proves your mail is legitimate.
4. Keep your contact list clean and avoid messaging people who never opted in.

Start with step 1 for your active clients — it has the fastest impact. Want me to walk you through checking your domain's SPF/DKIM?

Best,
[Your name]
Support`,
    tips: [
      "Frame it around their goal (reaching clients), not just the technical cause.",
      "Give the quickest-win action first (recipient marks 'Not junk').",
      "Mention SPF/DKIM for custom domains but offer to guide, not overwhelm.",
      "End with an offer to go deeper — keeps the door open.",
    ],
    keywords: ["not junk", "contacts", "spf", "dkim", "reputation"],
    pitfalls: ["only technical", "no quick win"],
  },
  {
    id: "T-1138",
    provider: "Yahoo Mail",
    channel: "Email",
    priority: "high",
    category: "Account Access",
    customer: "Robert Fields",
    subject: "Lost access to my recovery phone number",
    body: `I changed phone carriers and lost my old number, which was my recovery number for Yahoo. Now I can't receive the verification code to sign in. I really need this account for work.`,
    idealResponse: `Hi Robert,

Thanks for explaining the situation — losing a recovery number is common after switching carriers, and we have a path forward.

1. First, try the "Forgot password" flow and look for a secondary option such as a recovery email address or security questions, if you set one up.
2. If a recovery email is available, we'll send the code there instead of the old phone.
3. If no recovery options work, we can start an account-recovery verification. This asks details only the true owner would know (account creation timing, frequent contacts, folder names) to confirm ownership before restoring access.

Because this is a work account, let's prioritize it. Reply with which recovery options you currently see and I'll guide you to the fastest route. Once you're back in, I'll help you add your new phone number so this doesn't happen again.

Best,
[Your name]
Yahoo Mail Support`,
    tips: [
      "Validate the situation and normalize it — reduces customer anxiety.",
      "Walk through alternate recovery options before manual verification.",
      "Explain that identity verification protects them, not just policy.",
      "Close the loop: update the recovery number once access is restored.",
    ],
    keywords: ["recovery email", "security questions", "verification", "new phone"],
    pitfalls: ["instant account handover", "no prevention step"],
  },
  {
    id: "T-1150",
    provider: "Gmail",
    channel: "Email",
    priority: "urgent",
    category: "Tone",
    customer: "Angela Boateng",
    subject: "This is the THIRD time I've contacted you!!!",
    body: `I have now emailed you THREE times about my storage being full and nobody has helped me. This is absolutely ridiculous and I'm about to switch to another provider. Sort it out NOW.`,
    idealResponse: `Hi Angela,

You're right to be frustrated — contacting us three times without a resolution isn't the experience we want for you, and I'm sorry. I'm going to personally see this through.

Your account is at its storage limit, which can block new emails from arriving. Here's how we'll free up space today:

1. In Gmail, use the search box and type "has:attachment larger:10M" to find your biggest emails, then delete the ones you don't need.
2. Empty Trash and Spam — deleted mail still counts against storage until those are cleared.
3. If you'd rather keep everything, upgrading storage adds space instantly; I can send you the options.

Tell me which approach you prefer and I'll guide you step by step. I've flagged this ticket so it stays with me until it's fully resolved.

Sincerely,
[Your name]
Gmail Support`,
    tips: [
      "Acknowledge the repeated contacts and apologize sincerely — don't get defensive.",
      "Take personal ownership ('I'll see this through') to rebuild trust.",
      "Give an actual solution in the same message; an angry customer wants action, not another deflection.",
      "Stay calm and professional even though the message is in caps.",
    ],
    keywords: ["storage", "larger:10m", "empty trash", "upgrade", "ownership"],
    pitfalls: ["matching their anger", "another redirect", "defensive tone"],
  },
  {
    id: "T-1164",
    provider: "Yahoo Mail",
    channel: "Chat",
    priority: "normal",
    category: "How-To",
    customer: "Sofia Lindqvist",
    subject: "How do I set up an email signature?",
    body: `Hi! I'd like to add a professional signature with my name and job title to the bottom of my emails automatically. How do I do that in Yahoo Mail?`,
    idealResponse: `Hi Sofia,

Great idea — a signature makes every email look polished, and it's quick to set up:

1. Click the Settings gear icon (top right), then choose "More Settings."
2. Select "Writing email" from the left menu.
3. Turn on the toggle under "Signature," then type your name, job title, and any contact details in the box.
4. Your changes save automatically — send yourself a test email to see how it looks.

Tip: keep signatures to a few short lines so they read well on phones too.

Anything else I can help you set up?

Cheers,
[Your name]
Yahoo Mail Support`,
    tips: [
      "Confirm the goal positively before diving in.",
      "Give precise menu names so the customer can follow without screenshots.",
      "Add a 'send yourself a test' verification step.",
      "Offer one small pro tip (mobile-friendly length) for extra value.",
    ],
    keywords: ["settings", "more settings", "writing email", "signature", "test email"],
    pitfalls: ["vague directions", "no verification step"],
  },
];

export const priorityMeta = {
  urgent: { label: "Urgent", variant: "destructive" },
  high: { label: "High", variant: "default" },
  normal: { label: "Normal", variant: "secondary" },
  low: { label: "Low", variant: "outline" },
};
