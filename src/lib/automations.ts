// CRM & automation case studies, shown at /automation and /automation/<slug>.
//
// Honesty rules for this file (keep them when editing):
// - Only describe what was actually built. Anything planned or proposed goes in a step
//   or deliverable with status "concept" or "planned", and the page labels it that way.
// - No invented metrics, testimonials or client quotes. Outcomes are deliverables unless a
//   result was actually measured.
// - Do not publish a client's confidential methodology (e.g. scoring weights); describe it
//   at the level the client describes it publicly.

export type BuildStatus = "built" | "concept" | "planned";

export type FlowStep = {
  /** Short label shown in the architecture diagram node. */
  label: string;
  /** Tool or system that does this step. */
  tool: string;
  /** One line on what happens. */
  detail: string;
  status: BuildStatus;
};

export type AutomationCase = {
  slug: string;
  number: string;
  client: string;
  /** What the client does, in a few words. */
  industry: string;
  /** Cover line: the business problem in one sentence. */
  problem: string;
  /** Overall project status shown on the cover. */
  status: { label: string; tone: "built" | "concept" | "mixed" };
  kind: "Delivered project" | "Expansion opportunity" | "Solution concept";
  tools: string[];
  background: string[];
  challenge: string[];
  strategy: string[];
  /** One or more flows drawn as connected nodes. */
  architecture: { title: string; steps: FlowStep[] }[];
  /** Configuration details, grouped. */
  implementation: { title: string; items: string[]; status: BuildStatus }[];
  outcome: { text: string; status: BuildStatus }[];
  /** Related website case study, if any. */
  websiteSlug?: string;
  liveUrl?: string;
  image?: string;
};

export const automationCases: AutomationCase[] = [
  {
    slug: "kite-and-compass-marketing-automation",
    number: "01",
    client: "Kite & Compass",
    industry: "Maritime consultancy, Melbourne",
    problem:
      "Two kinds of subscriber, free and paid, needed to land in the right email list automatically, with no manual sorting.",
    status: { label: "Delivered and tested", tone: "built" },
    kind: "Delivered project",
    tools: ["WordPress", "Elementor Pro", "Elementor Forms", "Mailchimp", "Stripe", "Make"],
    background: [
      "Kite & Compass is a Melbourne maritime consultancy repositioning around Australia's offshore wind industry. It publishes quarterly market briefings for wind farm developers and vessel operators.",
      "The client asked for a rebuilt six-page website and a way to grow two briefing audiences: a free tier for verified industry contacts and a paid subscription tier.",
    ],
    challenge: [
      "The existing site ran on a basic website builder that could not handle a free sign-up path and a paid subscription path side by side.",
      "Free and paying subscribers had to end up in separate email lists, each with its own welcome message, without the client copying names between systems.",
      "Payments had to be handled securely by a payment provider, not by the website.",
    ],
    strategy: [
      "I recommended moving the site to WordPress with Elementor Pro, so forms, buttons and integrations could be built properly.",
      "Free sign-ups go from an on-site form straight into Mailchimp. Paid subscriptions go through a Stripe payment link, and a Make scenario adds each paying customer to Mailchimp.",
      "Two separate Mailchimp audiences with their own tags keep the tiers apart, so the client can send different briefings and follow-ups to each.",
    ],
    architecture: [
      {
        title: "Free briefing sign-up",
        steps: [
          {
            label: "Sign-up form",
            tool: "Elementor Forms",
            detail: "Visitor requests the free quarterly briefing on the website.",
            status: "built",
          },
          {
            label: "Free audience",
            tool: "Mailchimp",
            detail: "Contact is added to the Free audience and tagged “free”.",
            status: "built",
          },
          {
            label: "Welcome email",
            tool: "Mailchimp",
            detail: "Automatic thank-you and next-steps email for free subscribers.",
            status: "built",
          },
        ],
      },
      {
        title: "Paid subscription",
        steps: [
          {
            label: "Subscribe button",
            tool: "Elementor + Stripe",
            detail: "Button on the website opens the Stripe payment link for the paid tier.",
            status: "built",
          },
          {
            label: "Payment",
            tool: "Stripe",
            detail: "Stripe takes the payment securely.",
            status: "built",
          },
          {
            label: "Sync scenario",
            tool: "Make",
            detail: "Make picks up each completed Stripe payment.",
            status: "built",
          },
          {
            label: "Premium audience",
            tool: "Mailchimp",
            detail:
              "Customer is added to the Premium audience, tagged “premium”, and gets a welcome email.",
            status: "built",
          },
        ],
      },
    ],
    implementation: [
      {
        title: "Website",
        status: "built",
        items: [
          "Six-page rebuild on WordPress with Elementor Pro",
          "Separate sign-up paths for the free and paid briefings",
          "Stripe product link attached to the subscribe button",
        ],
      },
      {
        title: "Mailchimp",
        status: "built",
        items: [
          "Two audiences: Free and Premium",
          "Tags applied on entry: “free” and “premium”",
          "Welcome messages after sign-up (free) and after payment (premium)",
        ],
      },
      {
        title: "Make",
        status: "built",
        items: [
          "Scenario connecting Stripe payments to the Mailchimp Premium audience",
          "Chosen over a native plug-in so the paid flow stays separate from the free form and is easy to extend",
        ],
      },
    ],
    outcome: [
      {
        text: "Both paths tested end to end: form sign-ups and Stripe payments arrive in the correct Mailchimp audience with the right tag.",
        status: "built",
      },
      {
        text: "The client runs free and paid briefings from one Mailchimp account with no manual list sorting.",
        status: "built",
      },
      { text: "Website and automation handed over to the client.", status: "built" },
    ],
    websiteSlug: "kite-and-compass",
    liveUrl: "https://kiteandcompass.com.au",
    image: "/projects/kite-and-compass-1200.webp",
  },
  {
    slug: "rowan-and-rock-workforce-pilot",
    number: "02",
    client: "Rowan & Rock",
    industry: "Workforce performance consultancy, UK",
    problem:
      "A six-month workforce pilot needed confidential questionnaires, automatic scoring and progress reports, without a custom software build.",
    status: { label: "Delivered · refined after client testing", tone: "mixed" },
    kind: "Delivered project",
    tools: [
      "Questionnaire forms",
      "Workflow automation",
      "Email automation",
      "Spreadsheet calculations",
      "PDF reports",
    ],
    background: [
      "Rowan & Rock is a UK workforce performance consultancy working with boards and leadership teams. Its six-month programme measures performance across four pillars: Energy, Recovery, Resilience and Cognitive Performance, combined into the Rowan & Rock Index.",
      "For its first pilot with a client organisation, it needed the digital system behind the programme: questionnaires, scoring and reports for up to 100 employees.",
    ],
    challenge: [
      "Employees had to complete the same questionnaire at several points (month one, month three and month six) and only once per period.",
      "Answers had to be scored automatically using the client's own methodology, and each person's progress compared over time.",
      "Confidentiality was non-negotiable: individuals see only their own results, and the client organisation must never see individual answers or scores.",
    ],
    strategy: [
      "Instead of commissioning custom software for a pilot, I built the system from forms and automation workflows that the consultancy can run and adjust.",
      "Each questionnaire submission triggers a workflow that checks which period the participant is in, calculates their pillar scores and index, and produces their report.",
      "Reminder emails go out automatically when the third-month and sixth-month questionnaires open, and later reports compare results with earlier periods.",
    ],
    architecture: [
      {
        title: "Questionnaire to report",
        steps: [
          {
            label: "Questionnaire",
            tool: "Online form",
            detail: "Participant completes the confidential questionnaire (about 6–8 minutes).",
            status: "built",
          },
          {
            label: "Acknowledgement",
            tool: "Email automation",
            detail: "Participant gets an automatic confirmation.",
            status: "built",
          },
          {
            label: "Period check",
            tool: "Workflow automation",
            detail:
              "Workflow recognises returning participants and routes them to the month 1, 3 or 6 flow.",
            status: "built",
          },
          {
            label: "Scoring",
            tool: "Calculations",
            detail: "Answers converted to pillar scores and the overall index.",
            status: "built",
          },
          {
            label: "Report",
            tool: "PDF report",
            detail: "Individual report generated; later periods are compared with earlier ones.",
            status: "built",
          },
        ],
      },
      {
        title: "Programme schedule",
        steps: [
          {
            label: "Month 1",
            tool: "Baseline",
            detail: "First questionnaire and individual report.",
            status: "built",
          },
          {
            label: "Month 3 reminder",
            tool: "Email automation",
            detail: "Automatic email inviting participants to the second questionnaire.",
            status: "built",
          },
          {
            label: "Month 6 reminder",
            tool: "Email automation",
            detail: "Automatic email for the final questionnaire and comparison report.",
            status: "built",
          },
          {
            label: "Organisation report",
            tool: "Aggregate output",
            detail: "Anonymised, organisation-level results for senior leadership.",
            status: "planned",
          },
        ],
      },
    ],
    implementation: [
      {
        title: "Questionnaire",
        status: "built",
        items: [
          "Four pillar sections plus open-text questions",
          "Four response formats: 1–10 scales, frequency scales and sleep duration",
          "Confidentiality statement before the first question and on the thank-you screen",
        ],
      },
      {
        title: "Workflows",
        status: "built",
        items: [
          "Submission trigger with an acknowledgement email",
          "Returning-participant detection to route month 1, 3 and 6 submissions",
          "Scheduled reminder emails for the third and sixth month",
          "Scheduled data checks to control automation usage costs",
        ],
      },
      {
        title: "Scoring & reports",
        status: "built",
        items: [
          "Pillar scores and the overall 0–100 index calculated from the client's methodology",
          "Individual reports, with month 3 and month 6 compared against earlier results",
          "End-to-end test run with sample data, shared with the client as a PDF",
        ],
      },
    ],
    outcome: [
      {
        text: "Pilot system delivered: questionnaire, scoring, reminders and individual reports for up to 100 participants.",
        status: "built",
      },
      {
        text: "Refined after stakeholder testing, including fixes to the six-month calculation.",
        status: "built",
      },
      {
        text: "Organisation-level reporting for senior leadership is part of the pilot's planned scope.",
        status: "planned",
      },
    ],
    websiteSlug: "rowan-and-rock",
    liveUrl: "https://rowanandrock.com",
    image: "/projects/rowan-and-rock-1200.webp",
  },
  {
    slug: "smart-drone-academy-training-bookings",
    number: "03",
    client: "Smart Drone Academy",
    industry: "Drone flight training, US",
    problem:
      "Students booking private drone lessons needed to receive the right documents automatically, without the instructor emailing each one.",
    status: { label: "Booking flow built · enquiry system proposed", tone: "mixed" },
    kind: "Expansion opportunity",
    tools: ["WordPress", "Elementor", "Calendly", "PayPal (proposed)", "CRM (proposed)"],
    background: [
      "Smart Drone Academy offers private one-on-one drone flight training for youth and adults, taught by an FAA-certified instructor, with training equipment provided. It is a long-term client.",
      "It also works alongside Sky Smart Inspections, which offers aerial roof inspections.",
    ],
    challenge: [
      "Lesson bookings and pre-lesson paperwork were handled by hand: after each paid booking, the student needed a document sent to them.",
      "Enquiries from the website, bookings and payments lived in separate places, so following up with people who asked but did not book was manual.",
    ],
    strategy: [
      "First, automate what costs the instructor time on every lesson: a paid Calendly lesson booking that delivers the pre-lesson document automatically.",
      "Next, connect website enquiries, scheduling and payment into one pipeline, so every enquiry is tracked until it becomes a booked, paid lesson.",
    ],
    architecture: [
      {
        title: "Lesson booking (built)",
        steps: [
          {
            label: "Training page",
            tool: "WordPress + Elementor",
            detail: "Student reads about private training and chooses to book.",
            status: "built",
          },
          {
            label: "Book & pay",
            tool: "Calendly",
            detail: "Student picks a time and pays for the lesson in the booking flow.",
            status: "built",
          },
          {
            label: "Documents sent",
            tool: "Calendly",
            detail: "Confirmation email includes a link to the pre-lesson document automatically.",
            status: "built",
          },
        ],
      },
      {
        title: "Enquiry pipeline (proposed)",
        steps: [
          {
            label: "Enquiry form",
            tool: "Website",
            detail: "Questions about training captured as leads.",
            status: "concept",
          },
          {
            label: "CRM pipeline",
            tool: "CRM",
            detail: "Each enquiry tracked from new to booked.",
            status: "concept",
          },
          {
            label: "Follow-up",
            tool: "Email automation",
            detail: "Reminders to enquirers who have not booked yet.",
            status: "concept",
          },
          {
            label: "Payment",
            tool: "PayPal",
            detail: "Paid packages handled through PayPal.",
            status: "concept",
          },
        ],
      },
    ],
    implementation: [
      {
        title: "Built",
        status: "built",
        items: [
          "Private drone flight training page",
          "Calendly event for paid one-on-one lessons",
          "Pre-lesson document delivered by link in the booking confirmation",
        ],
      },
      {
        title: "Proposed next phase",
        status: "concept",
        items: [
          "Website enquiry form connected to a CRM pipeline",
          "Automatic follow-up for enquiries that have not booked",
          "PayPal payments linked to the booking record",
        ],
      },
    ],
    outcome: [
      {
        text: "Students who book a paid lesson receive their documents automatically, without the instructor emailing them.",
        status: "built",
      },
      {
        text: "Enquiry-to-payment pipeline designed and proposed as the next phase.",
        status: "concept",
      },
    ],
  },
  {
    slug: "sky-smart-inspections-smart-check",
    number: "04",
    client: "Sky Smart Inspections",
    industry: "Aerial roof inspections, Milwaukee",
    problem:
      "Turning one-off roof inspections into a yearly subscription with sign-up, payment and agreements handled online.",
    status: { label: "Solution concept", tone: "concept" },
    kind: "Solution concept",
    tools: [
      "WordPress",
      "Elementor",
      "Online agreement form",
      "PayPal (proposed)",
      "DocuSign (proposed)",
    ],
    background: [
      "Sky Smart Inspections uses FAA Part 107 drone pilots to inspect roofs for property owners, roofing contractors and salespeople, without ladders on the roof.",
      "It designed Smart Check, a yearly roof inspection plan with separate residential and commercial versions.",
    ],
    challenge: [
      "A subscription only works if signing up is easy: choose a plan, pay every year and sign the service agreement, all online.",
      "Residential and commercial customers needed different agreements, and the business did not use a form-submission service.",
    ],
    strategy: [
      "A Smart Check plan page lets customers compare residential and commercial plans and choose one.",
      "Yearly PayPal subscriptions handle recurring payment, and DocuSign agreements for each plan handle the paperwork.",
      "An online agreement form on the website, with a signature upload, gives the business a working way to collect signed terms straight away.",
    ],
    architecture: [
      {
        title: "Smart Check subscription",
        steps: [
          {
            label: "Plan page",
            tool: "WordPress + Elementor",
            detail: "Customer compares residential and commercial Smart Check plans.",
            status: "concept",
          },
          {
            label: "Yearly payment",
            tool: "PayPal",
            detail: "Customer subscribes to the yearly plan.",
            status: "concept",
          },
          {
            label: "Agreement",
            tool: "DocuSign",
            detail: "Customer signs the residential or commercial agreement.",
            status: "concept",
          },
          {
            label: "Inspections",
            tool: "Scheduling",
            detail: "Recurring inspections scheduled across the year.",
            status: "concept",
          },
        ],
      },
      {
        title: "Online agreement form",
        steps: [
          {
            label: "Agreement form",
            tool: "Embedded HTML form",
            detail: "Customer fills in details and address on the website.",
            status: "built",
          },
          {
            label: "Signature",
            tool: "Form upload",
            detail: "Customer uploads a signature and accepts the terms.",
            status: "built",
          },
          {
            label: "Email",
            tool: "Form service",
            detail: "Signed agreement emailed to the business inbox.",
            status: "built",
          },
        ],
      },
    ],
    implementation: [
      {
        title: "Built",
        status: "built",
        items: [
          "Terms-of-agreement form embedded in an Elementor page",
          "Customer details, address and signature upload",
          "Submissions delivered to the business email without a paid form account",
        ],
      },
      {
        title: "Concept",
        status: "concept",
        items: [
          "Smart Check plan page with residential and commercial plans",
          "Yearly PayPal subscriptions for each plan",
          "DocuSign agreements for residential and commercial customers",
          "Recurring inspection scheduling",
        ],
      },
    ],
    outcome: [
      {
        text: "Online agreement form built, so customers can sign terms from the website.",
        status: "built",
      },
      {
        text: "Subscription model, payment and e-signature workflow designed and presented as a concept.",
        status: "concept",
      },
    ],
  },
  {
    slug: "automated-lead-capture-and-management",
    number: "05",
    client: "Automated Lead Capture & Management",
    industry: "Solution blueprint for service businesses",
    problem:
      "Website enquiries sit in an inbox, nobody owns them, and slow replies lose jobs to faster competitors.",
    status: { label: "Solution concept", tone: "concept" },
    kind: "Solution concept",
    tools: [
      "Website form (WordPress, Wix or Shopify)",
      "CRM (HubSpot, GoHighLevel or Zoho)",
      "Make or n8n",
      "Email & SMS automation",
      "Calendly",
    ],
    background: [
      "Most service businesses I work with (clinics, consultancies, cleaning and home-service companies) get enquiries through a website contact form that sends an email to a shared inbox.",
      "This is the lead system I design for that situation: a blueprint I adapt to each business's CRM, team and booking process. It is presented here as a concept, not as a single client project.",
    ],
    challenge: [
      "Enquiries arrive as emails, so there is no single list of leads and no record of who replied or when.",
      "When several people share the inbox, it is unclear who owns each enquiry, and some never get a reply.",
      "Follow-up depends on someone remembering, so leads that do not book straight away are forgotten.",
    ],
    strategy: [
      "Every form submission creates a contact and a deal in the CRM automatically, tagged with the service and the page it came from.",
      "Assignment rules give each new lead an owner (by service, location or rotation) and notify that person immediately by email or SMS.",
      "The lead gets an instant reply, then a short follow-up sequence that stops as soon as they book or reply.",
    ],
    architecture: [
      {
        title: "Enquiry to booked call",
        steps: [
          {
            label: "Website form",
            tool: "WordPress · Wix · Shopify",
            detail: "Visitor submits an enquiry; hidden fields record the page and source.",
            status: "concept",
          },
          {
            label: "CRM record",
            tool: "HubSpot · GoHighLevel · Zoho",
            detail: "Contact and deal created in the pipeline, tagged by service.",
            status: "concept",
          },
          {
            label: "Lead assignment",
            tool: "CRM rules or Make",
            detail: "Owner set by service, location or round-robin.",
            status: "concept",
          },
          {
            label: "Notification",
            tool: "Email · SMS",
            detail: "Owner alerted instantly with the lead's details and a link to the record.",
            status: "concept",
          },
          {
            label: "Follow-up",
            tool: "Email & SMS sequence",
            detail:
              "Instant reply, then reminders with a booking link until the lead books or replies.",
            status: "concept",
          },
        ],
      },
    ],
    implementation: [
      {
        title: "Capture",
        status: "concept",
        items: [
          "Form fields mapped to CRM properties",
          "Source, landing page and service captured automatically",
          "Spam protection and duplicate-contact checks",
        ],
      },
      {
        title: "Pipeline & ownership",
        status: "concept",
        items: [
          "Pipeline stages: New → Contacted → Booked → Won / Lost",
          "Assignment by service, location or round-robin",
          "Instant owner notification by email or SMS",
        ],
      },
      {
        title: "Follow-up",
        status: "concept",
        items: [
          "Instant acknowledgement to the lead",
          "Short reminder sequence with a booking link",
          "Sequence stops automatically when the lead books or replies",
          "Weekly summary of new leads by source and stage",
        ],
      },
    ],
    outcome: [
      {
        text: "A reusable blueprint for turning website enquiries into tracked, owned, followed-up leads.",
        status: "concept",
      },
      {
        text: "Built for each client on the CRM they already use; parts of it run in the delivered projects above.",
        status: "concept",
      },
    ],
  },
  {
    slug: "client-onboarding-automation",
    number: "06",
    client: "Client Onboarding Automation",
    industry: "Solution blueprint for service businesses",
    problem:
      "New clients wait for the welcome email, paperwork gets chased by hand and nobody can see where each onboarding stands.",
    status: { label: "Solution concept", tone: "concept" },
    kind: "Solution concept",
    tools: [
      "CRM (HubSpot, GoHighLevel or Zoho)",
      "Onboarding form",
      "Make or n8n",
      "Task management",
      "Email automation",
    ],
    background: [
      "After a client signs or pays, small service businesses usually onboard them by hand: a welcome email, a form or questionnaire, and a list of internal tasks.",
      "This is the onboarding system I design for that stage, adapted to each business's tools. It is presented here as a concept, not as a single client project.",
    ],
    challenge: [
      "Welcome emails and forms go out late or inconsistently, depending on who is busy.",
      "Information the team needs arrives in scattered emails, so work starts late.",
      "There is no shared view of which clients are waiting on what.",
    ],
    strategy: [
      "Marking a deal as won (or a payment arriving) starts onboarding automatically.",
      "The client gets a welcome email with an onboarding form; their answers update the CRM record.",
      "Internal tasks are created for the team with due dates, and the client's onboarding status moves forward as each step completes.",
    ],
    architecture: [
      {
        title: "New client to active client",
        steps: [
          {
            label: "New customer",
            tool: "CRM deal won · payment",
            detail: "A won deal or a successful payment starts onboarding.",
            status: "concept",
          },
          {
            label: "Welcome email",
            tool: "Email automation",
            detail: "Personal welcome with what happens next and the onboarding form link.",
            status: "concept",
          },
          {
            label: "Onboarding form",
            tool: "Form → CRM",
            detail: "Client details and requirements saved to their CRM record.",
            status: "concept",
          },
          {
            label: "Task creation",
            tool: "Make · task manager",
            detail: "Internal tasks created and assigned with due dates.",
            status: "concept",
          },
          {
            label: "Status tracking",
            tool: "CRM pipeline",
            detail:
              "Onboarding stage updates as each step completes; reminders if the form is not returned.",
            status: "concept",
          },
        ],
      },
    ],
    implementation: [
      {
        title: "Client side",
        status: "concept",
        items: [
          "Welcome email sent within minutes of signing or paying",
          "Onboarding form with the questions the team actually needs",
          "Automatic reminder if the form is not completed",
        ],
      },
      {
        title: "Team side",
        status: "concept",
        items: [
          "Tasks created from a checklist template per service",
          "Owner and due dates assigned automatically",
          "Notification when the client completes the form",
        ],
      },
      {
        title: "Tracking",
        status: "concept",
        items: [
          "Onboarding stages: Welcome sent → Form received → In setup → Active",
          "One view of every client and what they are waiting on",
        ],
      },
    ],
    outcome: [
      {
        text: "A reusable blueprint so every new client gets the same prompt, complete onboarding.",
        status: "concept",
      },
      {
        text: "Adapted for each client on the CRM and task tools they already use.",
        status: "concept",
      },
    ],
  },
];

export const getAutomationCase = (slug: string) => automationCases.find((c) => c.slug === slug);
