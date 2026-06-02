// Reference articles trainees can study before handling tickets.
// Written in the style of an internal support knowledge base.

export const knowledgeBase = [
  {
    id: "kb-password-reset",
    title: "Resetting a customer's password",
    provider: "All providers",
    category: "Account Access",
    summary:
      "The safe, standard flow for helping a user regain access when they can't sign in.",
    steps: [
      "Confirm the user is locked out vs. simply seeing a typo error (check caps lock, extra spaces).",
      "Direct them to the official 'Forgot password' link — never reset on their behalf without verification.",
      "A reset code goes to the recovery phone or email on file.",
      "If recovery options are unavailable, escalate to identity verification.",
      "After access is restored, prompt the user to review and update recovery info.",
    ],
    keyPolicies: [
      "Never ask a customer to share their password in plain text.",
      "Never bypass identity verification, even for urgent or work accounts.",
    ],
  },
  {
    id: "kb-compromised-account",
    title: "Handling a compromised (hacked) account",
    provider: "All providers",
    category: "Security",
    summary:
      "Containment-first checklist when a user reports unauthorized access.",
    steps: [
      "Change the password immediately to a new, unique value.",
      "Sign out all other sessions and remove unrecognized devices.",
      "Enable 2-Step Verification (two-factor authentication).",
      "Inspect Filters and Forwarding rules — attackers add auto-forwarding to keep reading mail.",
      "Advise updating any other accounts that shared the same password.",
    ],
    keyPolicies: [
      "Containment (password + session sign-out) always comes before clean-up.",
      "Always check for malicious forwarding rules — this is the most-missed step.",
    ],
  },
  {
    id: "kb-2fa",
    title: "Two-Step Verification (2FA) explained",
    provider: "All providers",
    category: "Security",
    summary:
      "How two-factor authentication works and how to help users enable it.",
    steps: [
      "2FA requires a second proof (a code or prompt) in addition to the password.",
      "Recommended methods: authenticator app > SMS code > backup codes.",
      "Guide users to Settings → Security → 2-Step Verification.",
      "Remind them to save backup codes somewhere safe in case they lose their phone.",
    ],
    keyPolicies: [
      "Recommend an authenticator app over SMS when possible (SIM-swap resistant).",
      "Always mention backup codes to prevent future lockouts.",
    ],
  },
  {
    id: "kb-billing-refund",
    title: "Processing subscription refunds",
    provider: "Paid tiers (Mail Plus, Workspace, etc.)",
    category: "Billing",
    summary: "When and how to issue a refund for a paid email plan.",
    steps: [
      "Verify the charge and the cancellation history on the account.",
      "If the charge was made after a valid cancellation, issue a full refund.",
      "Set expectations: refunds appear in 5–7 business days.",
      "Confirm the subscription is fully cancelled so it won't recur.",
      "Send a written confirmation of both the refund and cancellation.",
    ],
    keyPolicies: [
      "Take ownership of billing errors instead of deflecting to the bank.",
      "Always provide a refund timeframe and a written confirmation.",
    ],
  },
  {
    id: "kb-storage-full",
    title: "Freeing up a full mailbox",
    provider: "All providers",
    category: "How-To",
    summary:
      "Help users who can't receive mail because their storage is full.",
    steps: [
      "Explain that a full mailbox can block incoming mail.",
      "Use search operators to find large items, e.g. 'larger:10M' or 'has:attachment'.",
      "Empty Trash and Spam — deleted mail counts until those folders are cleared.",
      "Offer a storage upgrade as an alternative to deleting.",
    ],
    keyPolicies: [
      "Offer both a free fix (delete) and a paid fix (upgrade) — let the user choose.",
    ],
  },
  {
    id: "kb-deliverability",
    title: "Why emails land in spam",
    provider: "All providers",
    category: "Deliverability",
    summary:
      "Diagnose and improve messages that are filtered into junk folders.",
    steps: [
      "Ask recipients to mark the message 'Not junk' and add the sender to contacts.",
      "Avoid spam triggers: ALL CAPS subjects, excessive links, large first-contact attachments.",
      "For custom domains, set up SPF and DKIM authentication.",
      "Keep mailing lists clean and permission-based.",
    ],
    keyPolicies: [
      "Lead with the fastest win (recipient marks 'Not junk') before technical setup.",
    ],
  },
  {
    id: "kb-tone",
    title: "Tone & empathy guidelines",
    provider: "All providers",
    category: "Soft Skills",
    summary:
      "How to write replies that calm, reassure, and resolve.",
    steps: [
      "Open by acknowledging the customer's feelings before the fix.",
      "Mirror the customer's formality, never their anger.",
      "Use 'we'/'I' to take ownership; avoid 'you should have'.",
      "Give one clear next step and a path forward if it doesn't work.",
      "Close warmly and invite further questions.",
    ],
    keyPolicies: [
      "Never match an angry customer's tone — stay calm and professional.",
      "Empathize first, solve second; both are required, in that order.",
    ],
  },
  {
    id: "kb-recovery-verification",
    title: "Identity verification for account recovery",
    provider: "All providers",
    category: "Account Access",
    summary:
      "What to do when a user has lost all standard recovery options.",
    steps: [
      "Exhaust standard options first: recovery email, security questions, trusted device.",
      "If none work, begin identity verification using ownership signals.",
      "Ask details only the true owner knows: approximate creation date, frequent contacts, folder names.",
      "Never hand over an account on the strength of urgency alone.",
      "Once restored, help the user add fresh recovery options.",
    ],
    keyPolicies: [
      "Verification protects the real owner — explain it that way, never as red tape.",
      "Urgency is not proof of ownership.",
    ],
  },
];

export const kbCategories = [
  "All",
  "Account Access",
  "Security",
  "Billing",
  "How-To",
  "Deliverability",
  "Soft Skills",
];
