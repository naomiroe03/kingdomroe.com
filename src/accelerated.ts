// The 90-Day Accelerated Launch Cohort: terms, schedule and private links.
// The enroll page, the client agreement and the members' portal all read from this one file.
// To change a date, a price or a term, edit it here.
import { ACCELERATED as A, EMAIL } from './site';

// Private pages. Not linked anywhere on the website and hidden from search.
export const PRIVATE = {
  // The client agreement. The welcome email links here after someone pays.
  agreement: '/90-day-agreement-5e8b21c7/',
  // The members' portal. Only emails that paid and signed the agreement can open it.
  portal: '/90-day-portal-a7c3e19d/',
};

// Paste links between the quotes when they are ready. Empty links show "Coming soon".
export const LINKS = {
  zoom: '',
  telegram: '',
  welcomeVideo: '', // YouTube, Vimeo or Loom link for the welcome and instructions video
  ebook: 'https://docs.google.com/document/d/1q2p6e7J6QB5MJL4d2Aafg8OWnNiJAVtdn-9tG5JGOv8/copy', // Called. Now What? fillable eBook with the workbook at the back (Google Doc, makes her own copy)
  schedule: 'https://docs.google.com/document/d/1ZKHzv_JpsC7jH57GZZ7FoZfreLIPnAmTnV2NS3cxHkE/copy', // Your Class and Homework Schedule (Google Doc, makes her own copy)
  assessment: '', // Spiritual Marketplace Identity Assessment
};

// The Called. Now What? worksheets as Google Docs. The /copy link gives each member her own copy to type in.
// They live in Naomi's Drive folder "90-Day Cohort Worksheets (Called. Now What?)".
const doc = (id: string) => `https://docs.google.com/document/d/${id}/copy`;
export const WORKSHEETS = {
  identity: { label: 'Workbook Section 1: Your Spiritual and Marketplace Identity (Chapter 1)', href: doc('1G96NdqKaPdM0ZimeSn7oSeBKc9Y4jSAoFpCrM2S4gM0') },
  mindset: { label: 'Workbook Section 2: Prayer, Consecration and the Mindset Reset (Chapter 2)', href: doc('17_wiD61Cah0a-Xo983VuDPg1paZ5jm0SZMl7VPXkLsY') },
  purpose: { label: 'Workbook Section 3: Purpose Birthing (Chapter 3)', href: doc('1HYRUkqKKzVJhwWFmB5UqVvaD9tm6U8ePJLOtFhwwgFQ') },
  infrastructure: { label: 'Workbook Section 8: Establishing and Protecting Your Business (Chapter 8)', href: doc('1SleEh15gj9bxFqfd9or7k2JlvTOngNENAsRDHnSt5zU') },
  rhythm: { label: 'Workbook Section 4: Goals, Value Pricing and Your Operating Rhythm (Chapter 4)', href: doc('1V08FU2zIfKnpNem_g601nwbq8NuneZlk6duNv671D3Q') },
  program: { label: 'Workbook Section 5: Your Signature Coaching Program (Chapter 5)', href: doc('13ZNDWfAPu_kIuMAqU2G59Pnd9v03N4WgU3LDKkhUsKM') },
  content: { label: 'Workbook Section 6: Amen to Opt-In™ (Chapter 6)', href: doc('1_YcY1dLdTDEYVxAZehbrQODH4BuQMD_vsFJkGrbKYNE') },
  launch: { label: 'Workbook Section 7: Launching Your Offer (Chapter 7)', href: doc('19790UqpV0BJN2Nhn82Ge2-MdmNjrcXxBU8W0hJv1EyY') },
  review: { label: 'Bonus: Implementation Review and Accountability Tracker', href: doc('1z0AH0L4kU78TLQ94j-mfpfE9cse2k97w_KFD5cxyo_c') },
};
const W = WORKSHEETS;

export const TERMS_VERSION = 'December 17, 2026';

// What the payment plans cost. Used on the enroll page, the agreement and the welcome email.
export const PLANS = {
  full: { label: 'Pay in Full', total: '$997', schedule: [['Due on signing up', '$997']] },
  monthly: {
    label: 'Pay Monthly (automatic payments)',
    total: '$1,072',
    schedule: [
      ['$97 deposit, due when you enroll', '$97'],
      ['January 1, 2027 (charged automatically)', '$325'],
      ['February 1, 2027 (charged automatically)', '$325'],
      ['March 1, 2027 (charged automatically)', '$325'],
    ],
  },
  january: {
    label: 'Pay Monthly (enrolled January 6 to 10)',
    total: '$1,072',
    schedule: [
      ['Due when you enroll: your $97 deposit and January payment of $325', '$422'],
      ['February 1 to 5, 2027', '$325'],
      ['March 1 to 5, 2027', '$325'],
    ],
  },
  scholarship: { label: 'Scholarship', total: '$0', schedule: [['Scholarship: no payment due', '$0']] },
} as const;

// The program list. Shown on the enroll page and in the agreement.
export const INCLUDED = [
  'Starts Tuesday, January 12, 2027, at 6:00 PM Central, and runs 90 days',
  'Monthly teaching and labs on Zoom',
  'Access to your full Spiritual Marketplace Identity Assessment',
  'A private group chat with like-minded women',
  'Hands-on coaching with me, with questions welcome daily in the group',
];

export const PROMISE = 'In 90 days, you will launch an aligned offer, create content that attracts the right audience, and start making sales.';

// Extra services. Not included. Clients book these with Naomi.
export const ADDONS = [
  ['Website build', 'I build your website and collect and connect all of your links.', '$500'],
  ['Content Pillars One-Sheet', 'Email me an overview of what you do. I will request what I need from you, then create your content profile, your three content pillars and your brand profile on one sheet.', '$97'],
  ['Called & Visible™ Strategy Session', 'A 60-minute one-on-one strategy session with me.', '$298'],
];

export type Session = { title: string; date: string; start: string };
export type Module = {
  n: number;
  phase: string;
  title: string;
  unlocks: string; // ISO date and time, Central
  unlocksLabel: string;
  intro: string;
  sessions: Session[];
  fpa: { week: string; actions: (string | { text: string; href: string })[] }[];
  walk: string;
  resources: { label: string; href: string; note?: string }[];
};

const six = (d: string) => `${d}T18:00:00-06:00`;

export const MODULES: Module[] = [
  {
    n: 1, phase: 'Month 1', title: 'Foundation',
    unlocks: '2027-01-12T00:00:00-06:00', unlocksLabel: 'Tuesday, January 12, 2027',
    intro: 'Before you build anything, you need to know who God made you to be, what He placed in your hands and who He sent you to serve. This month covers Chapters 1 to 3 and Workbook Sections 1 to 3.',
    sessions: [
      { title: 'Welcome and Teaching: Your Spiritual and Marketplace Identity (Chapters 1 and 2)', date: 'Tuesday, January 12, 2027, at 6:00 PM Central', start: six('2027-01-12') },
      { title: 'Lab: Purpose Birthing and Your Niche (Chapter 3)', date: 'Tuesday, January 19, 2027, at 6:00 PM Central', start: six('2027-01-19') },
    ],
    fpa: [
      { week: 'Week of January 12', actions: ['Attend the welcome and teaching on Zoom', 'Join the Telegram group and introduce yourself', 'Take your Spiritual Marketplace Identity Assessment with me in class', 'Read Chapter 1 and complete Workbook Section 1: Your Spiritual and Marketplace Identity', 'Read Chapter 2 and start Workbook Section 2: Prayer, Consecration and the Mindset Reset', 'Start your 7-Day Mindset Reset and the 21-Day Prayer Guide'] },
      { week: 'Week of January 19', actions: ['Come to the lab', 'Read Chapter 3 and work through Workbook Section 3: Purpose Birthing', 'Write your purpose story and your “I help...” statement'] },
      { week: 'Week of January 26', actions: ['Finish Workbook Section 2 and keep praying through the 21-Day Prayer Guide', 'Finish Workbook Section 3: choose your marketplace territory from the 3 money zones, then complete the Five Layers Deep Questionnaire, the Show Me Test and the Aligned Niche Formula'] },
      { week: 'Week of February 2', actions: ['Share your purpose statement in the Telegram group', 'Review Workbook Sections 1 to 3 and come ready for Month 2'] },
    ],
    walk: 'Your identity, your purpose story, your niche and your “I help...” statement.',
    resources: [
      W.identity,
      W.mindset,
      W.purpose,
      { label: 'Your Spiritual Marketplace Identity Assessment', href: LINKS.assessment, note: 'We take it together in class' },
    ],
  },
  {
    n: 2, phase: 'Month 2', title: 'Client Attraction',
    unlocks: '2027-02-09T00:00:00-06:00', unlocksLabel: 'Tuesday, February 9, 2027',
    intro: 'Now we build the offer God gave you, set up your business and create the content that leads the right people to it. This month covers Chapters 4, 5, 8 and 6 and Workbook Sections 4, 5, 8 and 6.',
    sessions: [
      { title: 'Teaching: Build Your Aligned Offer (Chapters 4 and 5)', date: 'Tuesday, February 9, 2027, at 6:00 PM Central', start: six('2027-02-09') },
      { title: 'Lab: Your Offer and Your Content Pillars (Chapter 6)', date: 'Tuesday, February 16, 2027, at 6:00 PM Central', start: six('2027-02-16') },
    ],
    fpa: [
      { week: 'Week of February 9', actions: ['Attend the teaching on Zoom', 'Read Chapter 4 and complete Workbook Section 4: Goals, Value Pricing and Your Operating Rhythm', { text: 'Set your revenue goal with the Coaching Revenue Potential Calculator', href: '/revenue-calculator-c41b7e2a/' }, 'Read Chapter 5 and complete Workbook Section 5: outline your signature coaching program, its steps and goals, and set your price'] },
      { week: 'Week of February 16', actions: ['Come to the lab', 'Read Chapter 6 and start Workbook Section 6: Amen to Opt-In™', 'Create your 3 content pillars and learn my Amen to Opt-In™ content strategy'] },
      { week: 'Week of February 23', actions: ['Read Chapter 8 and complete Workbook Section 8: Establishing and Protecting Your Business', 'Set up your business basics: your digital tools, LLC, business bank account, client agreement and policies'] },
      { week: 'Week of March 2', actions: ['Finish Workbook Section 6', 'Post consistently using your content pillars', 'Create your free gift'] },
    ],
    walk: 'Your offer, your price, your business basics and your content plan.',
    resources: [W.rhythm, { label: 'Coaching Revenue Potential Calculator', href: '/revenue-calculator-c41b7e2a/' }, W.program, W.infrastructure, W.content],
  },
  {
    n: 3, phase: 'Month 3', title: 'Launch',
    unlocks: '2027-03-09T00:00:00-06:00', unlocksLabel: 'Tuesday, March 9, 2027',
    intro: 'It’s time to launch with my 4 P’s Launch Strategy: Pray, Plan, Post and Prosper. This month covers Chapter 7, Workbook Section 7 and the tools in Chapter 8.',
    sessions: [
      { title: 'Teaching: The 4 P’s Launch Strategy (Chapter 7)', date: 'Tuesday, March 9, 2027, at 6:00 PM Central', start: six('2027-03-09') },
      { title: 'Lab: Your Sales Page, Checkout and Launch Content (Chapters 7 and 8)', date: 'Tuesday, March 16, 2027, at 6:00 PM Central', start: six('2027-03-16') },
    ],
    fpa: [
      { week: 'Week of March 9', actions: ['Attend the teaching on Zoom', 'Read Chapter 7 and start Workbook Section 7: Launching Your Offer', 'Pray and plan your launch calendar'] },
      { week: 'Week of March 16', actions: ['Come to the lab', 'Use the tools in Chapter 8 to build your sales page, checkout and booking link', 'Create your launch content in Workbook Section 7'] },
      { week: 'Week of March 23', actions: ['Finish your sales page, checkout and booking link', 'Get your launch content ready to post'] },
      { week: 'Week of March 30', actions: ['Post: your launch campaign goes live', 'Invite people to your offer'] },
      { week: 'Week of April 6', actions: ['Prosper: follow up, enroll clients and celebrate', 'Finish Workbook Section 7', 'The program ends Friday, April 9, 2027'] },
    ],
    walk: 'A live launch and your first sales conversations.',
    resources: [W.launch, W.infrastructure, W.review],
  },
];

// The terms. Shown on the enroll page (public) and in the client agreement (signed).
export const TERMS: [string, string][] = [
  ['The Program', `The ${A.name} (the “Program”) is offered by Naomi Roe LLC, doing business as Kingdom Roe Coaching &amp; Consulting. The Program runs from ${A.begins} to ${A.ends} and includes monthly teaching and labs held live on Zoom, a private Telegram group for conversations and support with Naomi Shaffer, access to your Spiritual Marketplace Identity Assessment, the Called. Now What? eBook and access to the Kingdom Roe members’ portal. Dates and times may change, and we will let you know as soon as possible if a session must be rescheduled.`],
  ['Your Investment and Payment Commitment', `The regular investment for the Program is ${A.originalPrice}. The sale investment is ${A.price} when paid in full, or $1,072 on the monthly payment plan. The Program is not a pay-as-you-go program. By enrolling, you commit to the full investment. If you choose the payment plan, your remaining payments are still due, even if you stop participating or leave the Program early, except as the cancellation terms below allow.`],
  ['Payment Options', `<strong>Pay in Full:</strong> ${A.price}, paid when you enroll. Klarna, Afterpay and Affirm are available at checkout.<br><strong>Pay Monthly with Automatic Payments (enroll by January 5, 2027):</strong> a $97 deposit when you enroll, then $325 charged automatically to the card you enroll with on January 1, February 1 and March 1, 2027. After the March 1 payment, the plan ends and there are no more charges. If you enroll January 1 to 5, your first $325 payment is charged when you enroll, and your next two payments are charged automatically one month apart.<br><strong>Pay Monthly (enroll January 6 to 10, 2027):</strong> because you are enrolling after January 5, your first payment is $422, which includes your $97 deposit and your January payment of $325. Then $325 is due February 1 to 5 and $325 is due March 1 to 5, 2027. You will receive an email with a link to pay before each of these payments is due.<br>Enrollment closes ${A.enrollmentCloses}.`],
  ['Scholarships', `If you received a scholarship, Naomi Roe LLC covers your investment and no payment is due from you. The payment sections of this agreement do not apply to you. A scholarship has no cash value and cannot be transferred to anyone else. All other terms of this agreement apply.`],
  ['Automatic Payments and Due Dates', `Automatic payments are charged on the 1st of the month. If an automatic payment does not go through, you have until the 5th of that month to pay it. If you are not on automatic payments, your payment is due between the 1st and the 5th of the month. If a payment is not received by the 5th, your access to the live Zoom sessions, the Telegram group and the members’ portal may be paused until your payment is made. The full balance remains due.`],
  ['Add-On Services', `These services are not included in the Program. You may add them at any time by letting Naomi know, and she will book them with you: a website build, including collecting and connecting all of your links ($500); a Content Pillars One-Sheet with your content profile, three content pillars and brand profile ($97), which you request by emailing Naomi an overview of what you do; and the Called & Visible™ Strategy Session, a 60-minute one-on-one strategy session with Naomi ($298). Add-on services are paid separately when they are booked.`],
  ['Digital Products and Portal Access', `Upon payment, you receive access to the Kingdom Roe members’ portal and the digital products in it. Because digital products can be accessed and downloaded right away, they cannot be returned.`],
  ['Cancellation Within 3 Days', `You may cancel within three (3) calendar days of your payment date. Because of the immediate access to digital products and the administrative costs of enrollment, a non-refundable portion of twenty-five percent (25%) to forty percent (40%) of the amount paid will be retained by Naomi Roe LLC. Any refund issued will be the amount paid, minus the retained portion. The $97 deposit is non-refundable.`],
  ['Cancellation After 3 Days', `After the three (3) day cancellation period, all refunds are at the sole discretion of Naomi Roe LLC. A request for a refund before the Program start date must be made in writing. Naomi Roe LLC will respond by email or schedule a call to review the request. Any approved refund remains subject to the retained portion described above.`],
  ['Loss of Access', `Upon cancellation, your access to the members’ portal and all products in it will end within twenty-four (24) hours.`],
  ['How to Cancel', `Email <a href="mailto:${EMAIL}">${EMAIL}</a> with “Cancel” in the subject line. Your cancellation date is the date Naomi Roe LLC receives your email.`],
  ['Earnings Disclaimer', `Any income or earnings you receive is based upon your experience, expertise and work ethic. Earning potential and amount is not promised or guaranteed. Kingdom Roe Coaching &amp; Consulting, Naomi Roe LLC and Naomi Shaffer do not promise that you will earn a specific amount of income, gain a specific number of clients or reach a specific result. Testimonials and examples are the experiences of others and are not a promise of your results.`],
  ['Coaching, Not Therapy, Legal or Financial Advice', `I am a consultant and a coach. I am not a psychologist or a licensed therapist, and I am not a lawyer or a financial advisor. Anything that calls for therapy, please take to a licensed therapist. For anything concerning your finances or legal matters, please seek a qualified financial advisor or lawyer. Everything taught in this Program is a suggestion. Your results are created by your own work ethic and are not guaranteed. You are responsible for your own decisions, actions and results.`],
  ['Christian Coaching', `I am a Christian coach. I use biblical content and Christian spiritual practices, such as prayer and Scripture, in my coaching. By signing, you agree to receive coaching that includes them. Naomi Shaffer is a licensed pastor and minister. Any ministry counseling or emotional support offered is spiritual in nature and is received at your own discretion.`],
  ['Your Participation', `You agree to attend live sessions or review the replays, complete your Faith-Performing Actions, and take part in the Telegram group with honor and respect. Your results depend on the work you put in.`],
  ['Our Content Belongs to Us', `All Program materials, including teachings, the eBook, worksheets, templates, recordings, the portal and the name ${A.name}, belong to Naomi Roe LLC. They are for your personal use only. You may not copy, record, share, sell, teach or create products from them without written permission.`],
  ['Community and Confidentiality', `Please keep what other members share confidential, and treat everyone with respect. Anyone who is disruptive or disrespectful may be removed from the Program and the community without a refund.`],
  ['Governing Law', `This agreement is governed by the laws of the State of Mississippi. Any dispute will be brought in the state or federal courts located in or serving Lowndes County, Mississippi. Before filing any claim, you agree to first contact us in writing and allow thirty (30) days to resolve it in good faith.`],
  ['Entire Agreement', `This agreement, your receipt, the terms shown at checkout and the <a href="/terms/" target="_blank" rel="noopener">Terms of Use</a> are the entire agreement between you and Naomi Roe LLC. If any part is found to be invalid, the rest remains in full effect.`],
  ['Your Electronic Signature', `You confirm that you are at least 18 years old. Checking the box below and typing your name counts as your electronic signature, which Mississippi law recognizes under the Uniform Electronic Transactions Act.`],
];
