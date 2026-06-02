// Voice-call practice scenarios. Each "customer" speaks a short, natural line,
// and the trainee must say a spoken reply that hits the required points.
//
// Fields:
//   gender   – selects a male/female synthesized voice
//   mood     – flavors the caller (calm / worried / frustrated / cheerful)
//   line     – the opening line the customer speaks
//   openers  – alternate opening lines for variety (one is picked at random)
//   mustInclude / niceToHave – keywords used to score the trainee's reply
//   passLine / failLine – what the customer says back after a good/poor reply
//   passHint – coaching shown on the result screen

export const callScenarios = [
  {
    id: "C-1",
    name: "Mia",
    gender: "female",
    mood: "worried",
    provider: "Yahoo Mail",
    topic: "Locked out of account",
    line: "Hi, um, I can't get into my Yahoo email. It keeps saying my password is wrong but I know it's right. Can you help me?",
    openers: [
      "Hi, um, I can't get into my Yahoo email. It keeps saying my password is wrong but I know it's right. Can you help me?",
      "Hello? Yeah, I'm totally locked out of my Yahoo account. The password just won't work and I have an important email to send. What do I do?",
      "Hey, so every time I try to log in to Yahoo it rejects my password. I'm getting really stressed, can you get me back in?",
    ],
    mustInclude: ["reset", "recovery"],
    niceToHave: ["sorry", "verify", "incognito"],
    passLine: "Oh thank you so much, that actually makes sense. I'll try the reset right now.",
    failLine: "Hmm, okay, but I'm still not sure how I actually get back in. Can you explain that part?",
    passHint:
      "Empathize, then walk them through a secure password reset using their recovery options.",
  },
  {
    id: "C-2",
    name: "Leo",
    gender: "male",
    mood: "frustrated",
    provider: "Gmail",
    topic: "Hacked account",
    line: "Hey, I think someone hacked my Gmail. There are weird emails being sent from my account. What should I do?",
    openers: [
      "Hey, I think someone hacked my Gmail. There are weird emails being sent from my account. What should I do?",
      "Listen, my Gmail is sending spam to all my contacts and I never did that. I think I've been hacked. Help me out here.",
      "Something's really wrong — there are logins from another country on my Gmail. Did someone break into my account?",
    ],
    mustInclude: ["password", "sign out"],
    niceToHave: ["two-factor", "2-step", "forwarding", "sorry"],
    passLine: "Okay, changing the password now and signing everyone else out. That's a relief, thank you.",
    failLine: "That doesn't really stop them though, does it? What do I actually do first?",
    passHint:
      "Reassure them, then have them change the password and sign out other sessions first.",
  },
  {
    id: "C-3",
    name: "Grace",
    gender: "female",
    mood: "frustrated",
    provider: "Yahoo Mail",
    topic: "Wrong billing charge",
    line: "Hello, I cancelled my Mail Plus subscription but you charged me again. I'd really like a refund please.",
    openers: [
      "Hello, I cancelled my Mail Plus subscription but you charged me again. I'd really like a refund please.",
      "Hi, I'm pretty annoyed honestly — I cancelled Mail Plus last month and there's another five ninety-nine charge on my card. I want it refunded.",
      "Yeah, you billed me for a subscription I already cancelled. Can you sort out a refund?",
    ],
    mustInclude: ["refund", "cancel"],
    niceToHave: ["sorry", "confirmation", "business days"],
    passLine: "Great, as long as it's refunded and won't happen again, I'm happy. Thanks for sorting it.",
    failLine: "Okay but when do I actually get my money back? I need to know it won't be charged again.",
    passHint:
      "Apologize, confirm the refund with a timeframe, and make sure it won't be billed again.",
  },
  {
    id: "C-4",
    name: "Noah",
    gender: "male",
    mood: "calm",
    provider: "Gmail",
    topic: "Deleted emails",
    line: "Hi there, I accidentally deleted some important emails yesterday. Is there any way to get them back?",
    openers: [
      "Hi there, I accidentally deleted some important emails yesterday. Is there any way to get them back?",
      "Hey, I think I deleted a few emails I really needed. Is it possible to recover them?",
      "Quick question — I cleared out some mail by mistake. Can I still get those messages back?",
    ],
    mustInclude: ["trash", "restore"],
    niceToHave: ["30 days", "bin", "inbox"],
    passLine: "Oh perfect, I see the Trash folder. That's so much easier than I thought. Thanks!",
    failLine: "Right, but where would they even be now? How do I bring them back?",
    passHint:
      "Reassure them and explain how to restore from Trash within the 30-day window.",
  },
  {
    id: "C-5",
    name: "Ava",
    gender: "female",
    mood: "worried",
    provider: "Outlook",
    topic: "Mailbox full",
    line: "Hey, people say their emails to me are bouncing back. I think my mailbox might be full. How do I fix it?",
    openers: [
      "Hey, people say their emails to me are bouncing back. I think my mailbox might be full. How do I fix it?",
      "Hi, I'm not receiving any new mail and senders get an error. Is my Outlook mailbox out of space?",
      "Something's off — nobody's emails are reaching me anymore. I think I'm out of storage. Can you help?",
    ],
    mustInclude: ["delete", "storage"],
    niceToHave: ["trash", "upgrade", "large"],
    passLine: "Got it, I'll clear out the big ones and empty the trash. That makes sense, thank you.",
    failLine: "Okay, but how do I actually free up the space? Walk me through it.",
    passHint:
      "Explain the full mailbox, then offer to free space by deleting large mail or upgrading storage.",
  },
  {
    id: "C-6",
    name: "Daniel",
    gender: "male",
    mood: "calm",
    provider: "Gmail",
    topic: "Set up 2-step verification",
    line: "Hi, a friend told me I should turn on two-step verification for my Gmail. How do I set that up, and is it worth it?",
    openers: [
      "Hi, a friend told me I should turn on two-step verification for my Gmail. How do I set that up, and is it worth it?",
      "Hey, I want to make my Gmail more secure. Should I enable that two-factor thing, and how?",
      "Quick one — how do I switch on two-step verification, and what happens if I lose my phone?",
    ],
    mustInclude: ["2-step", "settings"],
    niceToHave: ["authenticator", "backup codes", "security", "phone"],
    passLine: "Awesome, I'll head to Security settings and set it up. Good to know about the backup codes too.",
    failLine: "Okay but where do I actually turn it on? And what if I lose my phone later?",
    passHint:
      "Send them to Security settings, recommend an authenticator app, and mention saving backup codes.",
  },
  {
    id: "C-7",
    name: "Sofia",
    gender: "female",
    mood: "cheerful",
    provider: "Yahoo Mail",
    topic: "Add an email signature",
    line: "Hi! I'd love to add a professional signature with my name and title to the bottom of my emails. How do I do that?",
    openers: [
      "Hi! I'd love to add a professional signature with my name and title to the bottom of my emails. How do I do that?",
      "Hello! Can you help me set up an automatic signature in Yahoo? I want my name and job title on every email.",
      "Hey there, how do I add one of those signatures that goes at the end of my emails automatically?",
    ],
    mustInclude: ["settings", "signature"],
    niceToHave: ["writing email", "more settings", "test"],
    passLine: "Perfect, I found the settings and turned on my signature. Thanks, that was easy!",
    failLine: "Hmm, I'm not seeing where to do that. Which menu do I open?",
    passHint:
      "Guide them to Settings → More Settings → Writing email → Signature, and suggest a test email.",
  },
  {
    id: "C-8",
    name: "Marcus",
    gender: "male",
    mood: "frustrated",
    provider: "Outlook",
    topic: "Emails going to spam",
    line: "My clients keep telling me my emails land in their spam folder and it's hurting my business. How do I fix this?",
    openers: [
      "My clients keep telling me my emails land in their spam folder and it's hurting my business. How do I fix this?",
      "Hey, everything I send seems to go straight to people's junk folders. It's really frustrating. What can I do?",
      "Honestly this is costing me work — my emails keep getting filtered as spam. How do I stop that?",
    ],
    mustInclude: ["not junk", "contacts"],
    niceToHave: ["spf", "dkim", "reputation", "links"],
    passLine: "Okay, I'll ask my clients to mark me as not junk and add me to their contacts. That's a good start, thanks.",
    failLine: "But what can I do on my end right now to actually fix it?",
    passHint:
      "Lead with the fast win — recipients mark 'Not junk' and add you to contacts — then mention SPF/DKIM.",
  },
];

export const moodMeta = {
  calm: { label: "Calm", variant: "secondary" },
  cheerful: { label: "Cheerful", variant: "success" },
  worried: { label: "Worried", variant: "default" },
  frustrated: { label: "Frustrated", variant: "destructive" },
};

// Pick a random opener for replay variety, falling back to the default line.
export function pickOpener(scenario) {
  const list = scenario.openers?.length ? scenario.openers : [scenario.line];
  return list[Math.floor(Math.random() * list.length)];
}
