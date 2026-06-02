// Multiple-choice quiz covering policy, tone, and troubleshooting.

export const quizQuestions = [
  {
    id: "q1",
    category: "Security",
    question:
      "A customer says their account was hacked. What is the FIRST action you should guide them to take?",
    options: [
      "Run an antivirus scan on their computer",
      "Change the password and sign out all other sessions",
      "Contact their bank",
      "Delete all suspicious emails",
    ],
    correct: 1,
    explanation:
      "Containment comes first. Changing the password and signing out other sessions immediately cuts off the attacker's access. Everything else follows.",
  },
  {
    id: "q2",
    category: "Account Access",
    question:
      "A user is locked out and asks you to just tell them their password. What do you do?",
    options: [
      "Read the password to them so they can sign in faster",
      "Explain you can't see passwords and guide them through a secure reset",
      "Ask them to email the password they think it is",
      "Reset it to a default and share that",
    ],
    correct: 1,
    explanation:
      "Support agents can never see or share plain-text passwords. The correct path is always a secure self-service reset or verified recovery.",
  },
  {
    id: "q3",
    category: "Tone",
    question:
      "An angry customer writes entirely in CAPS demanding you 'fix it NOW.' The best response:",
    options: [
      "Match their urgency with caps to show you're taking it seriously",
      "Tell them to calm down before you can help",
      "Acknowledge their frustration, apologize, and provide a real solution",
      "Forward them to a different department",
    ],
    correct: 2,
    explanation:
      "Empathize first, never mirror anger, and resolve in the same message. Deflecting an already-frustrated customer makes it worse.",
  },
  {
    id: "q4",
    category: "Security",
    question:
      "Which step is most commonly MISSED when securing a compromised account?",
    options: [
      "Changing the password",
      "Checking for malicious mail forwarding/filter rules",
      "Enabling 2-Step Verification",
      "Signing out other devices",
    ],
    correct: 1,
    explanation:
      "Attackers often add an auto-forwarding rule so they keep reading mail even after the password changes. Always inspect filters and forwarding.",
  },
  {
    id: "q5",
    category: "Billing",
    question:
      "A customer was wrongly charged after cancelling. What should your reply include?",
    options: [
      "An apology only",
      "A refund with a clear timeframe, confirmation the plan is cancelled, and written confirmation",
      "A suggestion to dispute it with their bank",
      "A request to re-subscribe first",
    ],
    correct: 1,
    explanation:
      "Own the error, refund it, give a realistic timeframe (5–7 business days), confirm it won't recur, and put it in writing.",
  },
  {
    id: "q6",
    category: "Deliverability",
    question:
      "A small-business owner's emails go to recipients' spam. The fastest-impact tip is:",
    options: [
      "Immediately set up SPF and DKIM",
      "Tell them to stop emailing",
      "Have recipients mark the message 'Not junk' and add them to contacts",
      "Switch email providers",
    ],
    correct: 2,
    explanation:
      "Recipient engagement ('Not junk' + add to contacts) trains the filter fastest. SPF/DKIM matter but take longer to set up and propagate.",
  },
  {
    id: "q7",
    category: "Account Access",
    question:
      "A user lost their recovery phone and insists it's a work emergency. You should:",
    options: [
      "Hand over the account because it's urgent",
      "Refuse and close the ticket",
      "Try other recovery options, then use identity verification before restoring access",
      "Ask for their password",
    ],
    correct: 2,
    explanation:
      "Urgency is not proof of ownership. Exhaust recovery options, then verify identity with ownership signals. Verification protects the real owner.",
  },
  {
    id: "q8",
    category: "How-To",
    question:
      "How long does deleted mail typically stay in Trash before permanent deletion?",
    options: ["24 hours", "7 days", "30 days", "Forever until manually emptied"],
    correct: 2,
    explanation:
      "Most providers keep deleted mail in Trash/Bin for 30 days, so recently deleted emails are usually recoverable within that window.",
  },
  {
    id: "q9",
    category: "Security",
    question:
      "Which 2FA method should you recommend first when possible?",
    options: [
      "SMS text codes",
      "An authenticator app",
      "Email codes",
      "Security questions",
    ],
    correct: 1,
    explanation:
      "Authenticator apps resist SIM-swap attacks, making them stronger than SMS. Always remind users to save backup codes too.",
  },
  {
    id: "q10",
    category: "Tone",
    question:
      "What is the correct order when writing a support reply?",
    options: [
      "Solve the problem, then apologize if there's room",
      "Empathize/acknowledge first, then provide the solution",
      "Quote policy first, then decide whether to help",
      "Ask for more information before saying anything reassuring",
    ],
    correct: 1,
    explanation:
      "Empathy first, solution second. Acknowledging the customer's experience before fixing it is what separates good support from robotic support.",
  },
];
