// The Visible & Launched™ 6-Month Cohort: schedule and monthly content.
// The cohort portal, the calendars and the roadmap all read from this one file.
// To update a month, edit it here. Empty links show "Coming soon" in the portal.

export const PORTAL = {
  // Private portal link. Not shown anywhere on the website. Send it in the welcome email.
  path: '/cohort-portal-d2ff0835/',
  // Private welcome page. Stripe opens it after a cohort payment. Not linked anywhere on the website.
  welcome: '/cohort-welcome-b74afb6e/',
  // The private online community. Paste the link between the quotes.
  // Trainings and labs meet live by video inside the community. There is no Zoom.
  community: '',
};

export type Session = {
  id: string; // short id used for checkmarks
  kind: 'intro' | 'training' | 'lab';
  title: string;
  date: string; // e.g. 'Tuesday, January 12, 2027'
  start: string; // ISO with Central offset
  end: string;
  time: string; // shown to members
  replay?: string; // training replay link
};

export type Month = {
  n: number;
  name: string; // 'January 2027'
  phase: string;
  focus: string;
  intro: string;
  milestone: string; // what she walks away with
  sessions: Session[];
  lab: string[]; // lab instructions checklist
  bring: string[]; // what to bring to the lab
  fpa: { week: string; actions: string[] }[]; // faith-performing actions, by week
  pdfs: { label: string; href: string }[];
};

const T = '5:00 to 6:40 PM Central';
const L = '5:00 to 8:30 PM Central';

export const MONTHS: Month[] = [
  {
    n: 1, name: 'January 2027', phase: 'Identity', focus: 'Your Spiritual Identity',
    intro: 'Before you build anything, you need to know who God made you to be and who He sent you to serve.',
    milestone: 'Your Spiritual Identity Profile: your archetype, gifts, story and ideal client, all in one place.',
    sessions: [
      { id: 's1', kind: 'intro', title: 'Welcome and Preparation Teaching', date: 'Tuesday, January 12, 2027', start: '2027-01-12T17:00:00-06:00', end: '2027-01-12T18:15:00-06:00', time: '5:00 to 6:15 PM Central', replay: '' },
      { id: 's2', kind: 'lab', title: 'Co-Working Lab: Your Identity', date: 'Tuesday, January 19, 2027', start: '2027-01-19T17:00:00-06:00', end: '2027-01-19T20:30:00-06:00', time: L },
    ],
    bring: ['Your full Which Daughter Are You? assessment results', 'Your journal or notes app', 'A list of everything you have done in ministry, paid or unpaid'],
    lab: ['Name your Spiritual Daughter Archetype and your top spiritual gifts', 'Write your testimony in 5 to 7 sentences', 'List the 3 things people ask you to help with most', 'Draft who you are called to serve: who she is, what she struggles with and what she needs most', 'Put it all together in your Spiritual Identity Profile'],
    fpa: [
      { week: 'Week of January 12', actions: ['Attend the welcome and preparation teaching', 'Join the private online community and introduce yourself', 'Take your full Which Daughter Are You? assessment', 'Write your 6-month vision and pray over it'] },
      { week: 'Week of January 19', actions: ['Come to the co-working lab', 'Write down your spiritual gifts and your story', 'Turn your years of ministry and leadership into a list of what you are an expert in'] },
      { week: 'Week of January 26', actions: ['Finish your ideal client profile', 'Submit your Spiritual Identity Profile in the Submit tab'] },
    ],
    pdfs: [],
  },
  {
    n: 2, name: 'February 2027', phase: 'Purpose', focus: 'Your Flagship Offer',
    intro: 'Now you turn who you are into what you offer.',
    milestone: 'Your Flagship Offer Blueprint: your offer name, promise, format, price and message.',
    sessions: [
      { id: 's3', kind: 'training', title: 'Training: The Problem You Solve and Your Flagship Offer', date: 'Tuesday, February 2, 2027', start: '2027-02-02T17:00:00-06:00', end: '2027-02-02T18:40:00-06:00', time: T, replay: '' },
      { id: 's4', kind: 'lab', title: 'Co-Working Lab: Price and Message', date: 'Tuesday, February 16, 2027', start: '2027-02-16T17:00:00-06:00', end: '2027-02-16T20:30:00-06:00', time: L },
    ],
    bring: ['Your Spiritual Identity Profile', 'Your notes from the February training', 'Your offer name ideas'],
    lab: ['Write your offer name and the promise it delivers', 'Choose your offer format: group, one-on-one or course', 'Set a price you can say without shrinking', 'Write your brand statement and your bio', 'Choose your 3 content pillars'],
    fpa: [
      { week: 'Week of February 2', actions: ['Attend the training', 'Name the problem you are called to solve', 'Map her transformation, from where she is now to where God is taking her'] },
      { week: 'Week of February 9', actions: ['Draft your flagship offer: name, promise and outcome', 'Say your offer out loud to one person and write down what they ask'] },
      { week: 'Week of February 16', actions: ['Come to the co-working lab', 'Set your price and practice saying it with confidence'] },
      { week: 'Week of February 23', actions: ['Finish your brand statement, bio and 3 content pillars', 'Submit your Flagship Offer Blueprint in the Submit tab'] },
    ],
    pdfs: [],
  },
  {
    n: 3, name: 'March 2027', phase: 'Build', focus: 'Your Program',
    intro: 'This month, you build the program your clients will go through.',
    milestone: 'Your program outline, client onboarding and business foundation, ready to deliver.',
    sessions: [
      { id: 's5', kind: 'training', title: 'Training: Your Program Framework and Curriculum', date: 'Tuesday, March 2, 2027', start: '2027-03-02T17:00:00-06:00', end: '2027-03-02T18:40:00-06:00', time: T, replay: '' },
      { id: 's6', kind: 'lab', title: 'Co-Working Lab: Client Experience and Business Foundation', date: 'Tuesday, March 16, 2027', start: '2027-03-16T17:00:00-05:00', end: '2027-03-16T20:30:00-05:00', time: L },
    ],
    bring: ['Your Flagship Offer Blueprint', 'Your program phases or modules', 'Your business documents, if you have them (LLC, EIN, bank account)'],
    lab: ['Break your transformation into clear phases or modules', 'Outline each lesson, session and exercise', 'Plan your onboarding and welcome message', 'Check off your business basics: LLC, business bank account, client agreement, and refund and privacy policies'],
    fpa: [
      { week: 'Week of March 2', actions: ['Attend the training', 'Break your transformation into phases or modules'] },
      { week: 'Week of March 9', actions: ['Outline every lesson, session and exercise', 'Choose how you will deliver it'] },
      { week: 'Week of March 16', actions: ['Come to the co-working lab', 'Plan your client onboarding, welcome message and workbook'] },
      { week: 'Week of March 23', actions: ['Set up one business basic you are missing', 'Submit your program outline in the Submit tab'] },
    ],
    pdfs: [],
  },
  {
    n: 4, name: 'April 2027', phase: 'Build', focus: 'Your Sales and Visibility',
    intro: 'Now you build the way people find you, trust you and buy from you.',
    milestone: 'Your sales page, checkout, email follow-up, free gift and 30-day content plan, all ready to launch.',
    sessions: [
      { id: 's7', kind: 'training', title: 'Training: Your Sales Page, Checkout and Follow-Up', date: 'Tuesday, April 6, 2027', start: '2027-04-06T17:00:00-05:00', end: '2027-04-06T18:40:00-05:00', time: T, replay: '' },
      { id: 's8', kind: 'lab', title: 'Co-Working Lab: Content and Your Free Gift', date: 'Tuesday, April 20, 2027', start: '2027-04-20T17:00:00-05:00', end: '2027-04-20T20:30:00-05:00', time: L },
    ],
    bring: ['Your Flagship Offer Blueprint and program outline', 'Your sales page draft', 'Your 3 content pillars'],
    lab: ['Finish your sales page: who it is for, what it promises and why now', 'Connect your checkout and booking calendar', 'Write your welcome emails', 'Build your 30-day content plan', 'Create your free guide or quiz'],
    fpa: [
      { week: 'Week of April 6', actions: ['Attend the training', 'Write the first draft of your sales page'] },
      { week: 'Week of April 13', actions: ['Connect your checkout, booking calendar and welcome emails'] },
      { week: 'Week of April 20', actions: ['Come to the co-working lab', 'Plan 30 days of content using your 3 pillars'] },
      { week: 'Week of April 27', actions: ['Create your free gift and set up your email list', 'Submit your sales page link in the Submit tab'] },
    ],
    pdfs: [],
  },
  {
    n: 5, name: 'May 2027', phase: 'Launch', focus: 'Your Offer',
    intro: 'This is the month you open the doors.',
    milestone: 'Your first launch completed and your first clients enrolled.',
    sessions: [
      { id: 's9', kind: 'training', title: 'Training: Your Launch Plan and Sales Conversations', date: 'Tuesday, May 4, 2027', start: '2027-05-04T17:00:00-05:00', end: '2027-05-04T18:40:00-05:00', time: T, replay: '' },
      { id: 's10', kind: 'lab', title: 'Co-Working Lab: Launch Week', date: 'Tuesday, May 18, 2027', start: '2027-05-18T17:00:00-05:00', end: '2027-05-18T20:30:00-05:00', time: L },
    ],
    bring: ['Your launch calendar', 'Your discovery call script', 'Your list of people to invite'],
    lab: ['Post your launch content for the day', 'Follow up with everyone who showed interest', 'Practice your discovery call with a partner', 'Send your invitations'],
    fpa: [
      { week: 'Week of May 4', actions: ['Attend the training', 'Map your launch calendar and choose your live launch event'] },
      { week: 'Week of May 11', actions: ['Learn your discovery call script', 'Write how you will answer the top 3 objections'] },
      { week: 'Week of May 18', actions: ['Come to the co-working lab', 'Launch week: post, host your event, follow up and invite'] },
      { week: 'Week of May 25', actions: ['Close enrollment and welcome your new clients', 'Write down what worked and submit your launch results'] },
    ],
    pdfs: [],
  },
  {
    n: 6, name: 'June 2027', phase: 'Launch', focus: 'Serve, Grow and Sustain',
    intro: 'Now you serve your clients well and build a business that keeps growing.',
    milestone: 'Testimonials, a plan for repeat clients, and your 12-month growth plan.',
    sessions: [
      { id: 's11', kind: 'training', title: 'Training: Serve With Excellence and Clients Who Buy Again', date: 'Tuesday, June 1, 2027', start: '2027-06-01T17:00:00-05:00', end: '2027-06-01T18:40:00-05:00', time: T, replay: '' },
      { id: 's12', kind: 'lab', title: 'Co-Working Lab: Your 12-Month Growth Plan and Celebration', date: 'Tuesday, June 15, 2027', start: '2027-06-15T17:00:00-05:00', end: '2027-06-15T20:30:00-05:00', time: L },
    ],
    bring: ['Your launch results', 'Testimonials you have gathered', 'Your income goals for next year'],
    lab: ['Map your next 12 months of offers, content and income goals', 'Plan your next offer and the path that keeps clients growing with you', 'Celebrate how far God has brought you'],
    fpa: [
      { week: 'Week of June 1', actions: ['Attend the training', 'Deliver your program with care for your first clients'] },
      { week: 'Week of June 8', actions: ['Ask for testimonials and gather your results'] },
      { week: 'Week of June 15', actions: ['Come to the co-working lab', 'Finish your 12-month growth plan'] },
      { week: 'Week of June 22', actions: ['Submit your 12-month growth plan', 'Stay connected in the community. You have 6 more months with us.'] },
    ],
    pdfs: [],
  },
];

export const SESSIONS = MONTHS.flatMap((m) => m.sessions.map((s) => ({ ...s, month: m.n, phase: m.phase })));
