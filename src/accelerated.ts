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
  ebook: 'https://docs.google.com/document/d/1wC9mrQRzQw5j8XB9hLimPy3PtW4p79-g7Tj9WcXQqDY/copy', // CALLED. NOW WHAT? The Workbook: the full book with every phase, write-in boxes and checkboxes (Google Doc, makes her own copy)
  assessment: '', // Spiritual Marketplace Identity Assessment
};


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

// Weekly homework. An action that starts with "Submit: " gets a Turn it in button that opens the Submit Homework tab.
export const MODULES: Module[] = [
  {
    n: 1, phase: 'Month 1', title: 'Discovery and Purpose Birthing',
    unlocks: '2027-01-12T00:00:00-06:00', unlocksLabel: 'Tuesday, January 12, 2027',
    intro: 'Before you build anything, you need to know who God created you to be and who He sent you to serve. This month covers Phase 1: Discovery and Phase 2: Purpose Birthing in your workbook.',
    sessions: [
      { title: 'Welcome and Teaching: Discovery, Who God Created You to Be', date: 'Tuesday, January 12, 2027, at 6:00 PM Central', start: six('2027-01-12') },
      { title: 'Lab: Purpose Birthing, Five Layers Deep and Your Niche', date: 'Tuesday, January 19, 2027, at 6:00 PM Central', start: six('2027-01-19') },
    ],
    fpa: [
      { week: 'Week of January 12: Know Who You Are', actions: ['Attend the welcome and teaching on Zoom', 'Join the Telegram group and introduce yourself', 'Make your own copy of the workbook', 'Read Everything Is Birthed From Your Identity and the brain surgeon story', 'Check how you naturally serve: coach, mentor, consultant or advisor', 'Take your Spiritual Marketplace Identity Assessment with me in class', 'Write your results for all 4 core areas', 'Submit: your assessment results and your reflection'] },
      { week: 'Week of January 19: Consecrate Your Business', actions: ['Come to the lab', 'Write your prayer of consecration', 'Start the 7-Day Mindset Reset', 'Start the 21-Day Prayer Guide', 'Answer the Purpose Birthing Questions', 'Submit: your Purpose Birthing answers'] },
      { week: 'Week of January 26: Five Layers Deep', actions: ['Write your “I help” statement', 'Take it five layers deep', 'Choose your money zone', 'Make sure your result passes the Show Me Test', 'Keep praying through the 21-Day Prayer Guide', 'Submit: your five layers'] },
      { week: 'Week of February 2: Your Niche', actions: ['Write your niche statement five times and choose your final one', 'Share your niche statement with three women who fit your ideal client and ask, “Is this you?”', 'Post your niche statement in the Telegram group', 'Finish your Phase 1 and Phase 2 checklists', 'Submit: your final niche statement'] },
    ],
    walk: 'Your assessment results, your Purpose Birthing answers, your five layers and your niche statement.',
    resources: [
      { label: 'Your Spiritual Marketplace Identity Assessment', href: LINKS.assessment, note: 'We take it together in class' },
    ],
  },
  {
    n: 2, phase: 'Month 2', title: 'Build',
    unlocks: '2027-02-09T00:00:00-06:00', unlocksLabel: 'Tuesday, February 9, 2027',
    intro: 'Now we build the offer God gave you. You will study your ideal client, test your niche in the money zones and build an offer with clear weekly steps. This month covers Phase 3: Build in your workbook.',
    sessions: [
      { title: 'Teaching: Market Research, Your Ideal Client and the Money Zones', date: 'Tuesday, February 9, 2027, at 6:00 PM Central', start: six('2027-02-09') },
      { title: 'Lab: Build, Name and Price Your Offer', date: 'Tuesday, February 16, 2027, at 6:00 PM Central', start: six('2027-02-16') },
    ],
    fpa: [
      { week: 'Week of February 9: Know Your Client', actions: ['Attend the teaching on Zoom', 'Research your client at least one of three ways: past clients, Facebook groups or the AI prompt', 'Write down five things your client said, in her exact words', 'Fill in as much of your ideal client profile as you can', 'Submit: your ideal client profile'] },
      { week: 'Week of February 16: Test Your Niche', actions: ['Come to the lab', 'Write your niche again and your messaging sentence', 'Choose the money zone you serve in', 'Test your niche: health, wealth or relationships, and the Show Me Test', 'Submit: your messaging sentence and tested niche'] },
      { week: 'Week of February 23: Build Your Offer', actions: ['Fill in the Offer Builder: Point A, Point B and “so that she can”', 'Choose your length: 3, 4, 5 or 6 weeks', 'Plan each week: mini goal, steps and teaching points', 'Check that your offer lines up with your five layers, niche and money zone', 'Submit: your Offer Builder'] },
      { week: 'Week of March 2: Name It and Price It', actions: ['Write your promise sentence', 'Write three offer names and choose one', 'Price your offer by value and check it against 3 to 5 coaches', 'Put your offer on one page', 'Show it to one trusted woman and ask, “Do you understand what this is and who it is for?”', 'Finish your Phase 3 checklist', 'Submit: your offer on one page'] },
    ],
    walk: 'Your ideal client profile, your messaging, your tested niche and your offer on one page.',
    resources: [],
  },
  {
    n: 3, phase: 'Month 3', title: 'Launch',
    unlocks: '2027-03-09T00:00:00-06:00', unlocksLabel: 'Tuesday, March 9, 2027',
    intro: 'It’s time to launch in 21 days. Days 1 to 13 are the Amen Days, where you build attraction. Days 14 to 21 are your launch with my 4 P’s Launch Strategy: Pray, Plan, Post and Prosper. This month covers Phase 4: Launch, and you will read ahead in Establish Your Business.',
    sessions: [
      { title: 'Teaching: The Amen Days, Your Free Gift and Your Content', date: 'Tuesday, March 9, 2027, at 6:00 PM Central', start: six('2027-03-09') },
      { title: 'Lab: The 4 P’s Launch and How to Invite', date: 'Tuesday, March 16, 2027, at 6:00 PM Central', start: six('2027-03-16') },
    ],
    fpa: [
      { week: 'Week of March 9: Amen Days 1 to 7', actions: ['Attend the teaching on Zoom', 'Create your free gift from Week 1 of your offer', 'Set up your landing page and put the link in your bio', 'Fill in your 21-Day Launch Plan', 'Post every day using a type, a style and the format, ending with “Follow this page.”', 'Submit: your free gift and your 21-Day Launch Plan'] },
      { week: 'Week of March 16: Amen Days 8 to 13, Pray and Plan', actions: ['Come to the lab', 'Keep posting every day with “Follow this page.”', 'Pray: choose your launch scripture', 'Plan: set your open date (Day 14), your free live date and your close date (Day 21)', 'Write your invitation', 'Submit: your launch dates and your invitation'] },
      { week: 'Week of March 23: Launch Days 14 to 21', actions: ['Post: enrollment opens, and every post has one call to action to your offer', 'Host your free live', 'Prosper: follow up personally with everyone who shows interest', 'Keep your follow-up list', 'Submit: your follow-up list'] },
      { week: 'Week of March 30: Prosper', actions: ['Finish your follow-up and enroll your clients', 'Celebrate what God has done and thank Him for every yes', 'Submit: your launch results'] },
      { week: 'Week of April 6: After the Launch', actions: ['Fill in After the Launch: what worked, what you will change and your next launch date', 'Finish your Phase 4 checklist', 'Read ahead: Establish Your Business, for when you have consistent paying clients', 'Submit: your After the Launch review', 'The program ends Friday, April 9, 2027'] },
    ],
    walk: 'A live launch, your follow-up list, your first sales conversations and your next launch date.',
    resources: [],
  },
];

// Everything a member can turn in, in order, for the Submit Homework tab.
export const SUBMISSIONS: string[] = MODULES.flatMap((m) =>
  m.fpa.flatMap((w) => w.actions.filter((a): a is string => typeof a === 'string' && a.startsWith('Submit: '))
    .map((a) => `${m.phase}, ${w.week.split(':')[0]}: ${a.slice(8).replace(/^your /, '').replace(/^./, (c) => c.toUpperCase())}`)));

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
