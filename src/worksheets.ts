// The two Month 1 worksheets for the 90-Day Accelerated Launch Cohort.
// Built from Called. Now What? (Chapters 1 to 3) and The Purpose Birthing Process™.
// Each field id must stay the same once members start filling them in (answers are saved by id).

export type Field =
  | { type: 'text'; id: string; q: string; hint?: string; rows?: number }
  | { type: 'list'; id: string; q: string; hint?: string; count: number; placeholder?: string }
  | { type: 'checks'; id: string; q: string; hint?: string; options: string[]; other?: boolean }
  | { type: 'yesno'; id: string; q: string; hint?: string }
  | { type: 'rate'; id: string; q: string; hint?: string; rows: number; labels: [string, string] }
  | { type: 'note'; html: string }
  | { type: 'formula'; id: string; q: string; parts: string[]; before: string[] };

export type Section = { n: string; title: string; intro?: string; scripture?: string; fields: Field[] };

export type Sheet = {
  slug: string;
  title: string;
  month: string;
  week: string;
  unlocks: string; // ISO date the worksheet opens (same as its month)
  unlocksLabel: string;
  lead: string;
  principle: string;
  sections: Section[];
  ready: string[];
  close: string;
};

export const IDENTITY: Sheet = {
  slug: 'identity-worksheet',
  title: 'Daughter’s Identity Worksheet',
  month: 'Month 1: Foundation',
  week: 'Week of January 19',
  unlocks: '2027-01-12T00:00:00-06:00',
  unlocksLabel: 'Tuesday, January 12, 2027',
  lead: 'Who has God called me to be in the marketplace? What gifts, wisdom and experience has He placed in my hands?',
  principle: 'Who you are influences how you serve. Before we decide what you should sell, we must understand what you have to work with.',
  sections: [
    {
      n: '1',
      title: 'Who God Says I Am',
      scripture: '“Having then gifts differing according to the grace that is given to us, let us use them.” Romans 12:6',
      intro: 'Before you look at what anyone else is selling, settle who you are. Your identity comes first. Your business comes from it.',
      fields: [
        { type: 'list', id: 'id_scriptures', q: 'Write three scriptures that tell you who you are in Christ.', count: 3, placeholder: 'Scripture and what it says about me' },
        { type: 'text', id: 'id_heard', q: 'What has God spoken over your life about your calling? Write down any word, dream, prophecy or prompting you have received.' },
        { type: 'text', id: 'id_comparison', q: 'Whose business have you been trying to copy? What did you see them doing that made you feel like you had to do the same?', hint: 'Be honest. This is where we stop building someone else’s business.' },
      ],
    },
    {
      n: '2',
      title: 'Take Inventory',
      intro: 'List everything you carry. Nothing you have lived is wasted.',
      fields: [
        {
          type: 'checks', id: 'id_gifts', q: 'My spiritual gifts', hint: 'Check every gift you see operating in your life.',
          options: ['Prophecy', 'Teaching', 'Exhortation (encouragement)', 'Wisdom', 'Knowledge', 'Discernment', 'Faith', 'Leadership', 'Administration', 'Serving', 'Giving', 'Mercy', 'Hospitality', 'Intercession', 'Evangelism', 'Shepherding'],
          other: true,
        },
        { type: 'list', id: 'id_talents', q: 'My talents and natural abilities', hint: 'What do you do well without trying hard? Organizing, writing, speaking, styling, cooking, listening, planning, teaching, encouraging...', count: 5 },
        { type: 'list', id: 'id_training', q: 'My degrees, certifications and training', count: 4 },
        { type: 'list', id: 'id_work', q: 'My work experience', hint: 'Every job counts, even the ones you did not love.', count: 4 },
        { type: 'list', id: 'id_ministry', q: 'Every place I have served in ministry', hint: 'Leading, teaching, mentoring, praying, speaking, serving.', count: 4 },
      ],
    },
    {
      n: '3',
      title: 'My Story and My Results',
      intro: 'Your story is part of your qualification. The seasons God brought you through are often the very thing you are called to walk someone else through.',
      fields: [
        { type: 'text', id: 'id_story', q: 'What is the hardest season God has brought you through? What did you overcome?' },
        { type: 'text', id: 'id_results', q: 'Who have you already helped? What changed for them because of you?', hint: 'Think about friends, family, coworkers, church members and clients. Write what they could do after you helped them.' },
        { type: 'text', id: 'id_asked', q: 'What do people already come to you for, without you asking?' },
      ],
    },
    {
      n: '4',
      title: 'Narrow to Your Top 5',
      intro: 'Look back over everything you wrote. Circle the five things that come up again and again. Look for where your gift, your talent and your experience line up.',
      fields: [
        { type: 'list', id: 'id_top5', q: 'My top 5', count: 5 },
        {
          type: 'rate', id: 'id_confidence', q: 'Take the Confidence Test', rows: 5, labels: ['Still learning', 'I do this effortlessly'],
          hint: 'Rate each of your top 5. What do you do effortlessly? The answer points to your purpose.',
        },
      ],
    },
    {
      n: '5',
      title: 'How I Am Equipped to Serve',
      intro: 'You may discover that what you have been calling coaching is actually consulting, or that your strongest ability is building strategy, not only giving encouragement.',
      fields: [
        {
          type: 'note',
          html: '<ul><li><b>Coach:</b> asks questions and guides you to your own answers and action.</li><li><b>Mentor:</b> shares what they have lived so you can follow the path they walked.</li><li><b>Consultant:</b> looks at the problem and tells you, or does for you, what needs to be fixed.</li><li><b>Advisor:</b> gives expert counsel on a specific decision when you need it.</li></ul>',
        },
        { type: 'checks', id: 'id_role', q: 'Which one sounds most like you right now?', options: ['Coach', 'Mentor', 'Consultant', 'Advisor'] },
        { type: 'text', id: 'id_role_why', q: 'Why? Give an example of how you have served someone this way.' },
      ],
    },
    {
      n: '6',
      title: 'Prayer, Consecration and Your Mindset Reset',
      scripture: '“Be not conformed to this world: but be ye transformed by the renewing of your mind.” Romans 12:2',
      intro: 'You can have the knowledge, the experience and the gifts and still struggle with the confidence to enter the marketplace. We are preparing the person before we build the business.',
      fields: [
        {
          type: 'checks', id: 'id_beliefs', q: 'Which of these thoughts have tried to stop you?',
          options: ['I feel guilty charging for what God gave me.', 'I am not qualified enough yet.', 'People will think I am only after money.', 'I do not have time.', 'Nobody will buy from me.', 'I have to know everything before I start.', 'I am afraid of being seen.'],
          other: true,
        },
        { type: 'text', id: 'id_truth', q: 'Now replace each one with the truth. What does God’s Word say instead?' },
        { type: 'text', id: 'id_commit', q: 'My prayer and consecration commitment for these 90 days', hint: 'When will you pray? What will you lay down? What will you say yes to?' },
      ],
    },
    {
      n: '7',
      title: 'My Identity Statement',
      intro: 'Put it all together in one statement you can read out loud every morning.',
      fields: [
        {
          type: 'formula', id: 'id_statement', q: 'Fill in your statement.',
          before: ['I am a Daughter of the King. God has equipped me with', 'and', '. Through what I have lived, I can help', 'with'],
          parts: ['my top gift', 'my top skill or experience', 'who I am called to serve', 'what I help them do'],
        },
      ],
    },
  ],
  ready: [
    'Who God says you are',
    'The gifts, talents, training and experience you carry',
    'Your top 5',
    'How you are equipped to serve: coach, mentor, consultant or advisor',
    'The beliefs you are laying down',
  ],
  close: 'Bring this worksheet to our lab on Tuesday, January 26, 2027. We will use it to birth your purpose.',
};

export const PURPOSE: Sheet = {
  slug: 'purpose-worksheet',
  title: 'Purpose Birthing Worksheet',
  month: 'Month 1: Foundation',
  week: 'Week of January 26',
  unlocks: '2027-01-12T00:00:00-06:00',
  unlocksLabel: 'Tuesday, January 12, 2027',
  lead: 'Purpose is what’s already inside of you and what you do effortlessly. You don’t have to invent it. You have to birth it.',
  principle: 'What’s in your hand + the problem you overcame + the steps that carried you across = the purpose you were born to birth.',
  sections: [
    {
      n: '1',
      title: 'Identify the Friction',
      intro: 'Every true offer is rooted in a real problem you believe should not continue as it is.',
      fields: [
        { type: 'text', id: 'pb_frustrate', q: '1. What type of people, systems or environments consistently frustrate you?' },
        { type: 'text', id: 'pb_upsets', q: '2. What specifically upsets you about how this group operates or is currently supported?', hint: 'Do not spiritualize. Be direct.' },
      ],
    },
    {
      n: '2',
      title: 'Name the Core Problem',
      fields: [
        { type: 'text', id: 'pb_problem', q: '3. What is the number one problem these people are actually facing? What is missing, misunderstood, mismanaged or repeatedly unresolved?', hint: 'This problem, not just your gifting, becomes the foundation of your work.' },
      ],
    },
    {
      n: '3',
      title: 'Confirm You Carry the Solution',
      fields: [
        { type: 'yesno', id: 'pb_have', q: '4. Do you have a solution to this problem?' },
        { type: 'yesno', id: 'pb_overcame', q: '5. Have you personally faced and overcome this problem?', hint: 'If you haven’t overcome it yet, it may not be your assignment yet.' },
      ],
    },
    {
      n: '4',
      title: 'Trace Your Steps',
      intro: 'Where you once lacked, the steps you took and the solution you found. Those steps become your framework, your offer and your content.',
      fields: [
        { type: 'list', id: 'pb_steps', q: '6. What steps carried you from the problem to the solution? List 3 to 5 key stages.', count: 5, placeholder: 'Step' },
      ],
    },
    {
      n: '5',
      title: 'Define Your Solution',
      fields: [
        { type: 'text', id: 'pb_solution', q: '7. What do you now understand, embody or lead others through with confidence?' },
      ],
    },
    {
      n: '6',
      title: 'Choose Your Money Zone',
      intro: 'Your territory is the broader area where the problem you solve lives. Your spiritual gift does not decide your territory. The problem you solve and the result your client wants decide it.',
      fields: [
        { type: 'checks', id: 'pb_zone', q: 'Which money zone does your problem live in?', options: ['Health', 'Wealth', 'Relationships'] },
        { type: 'text', id: 'pb_zone_why', q: 'Why does your problem belong there? Who is the specific person inside that zone?', hint: 'A calling is broad. A niche is specific. You need both.' },
      ],
    },
    {
      n: '7',
      title: '“So They Can Do What?” Five Layers Deep',
      intro: 'Words like confidence, healing, clarity and transformation matter, but they are hard for a client to picture. Every time you name a benefit, ask yourself: So they can do what? Keep going until you reach something your client can see.',
      fields: [
        { type: 'list', id: 'pb_layers', q: 'Start with the result you first think of, then answer “So they can do what?” four more times.', count: 5, placeholder: 'So they can...' },
      ],
    },
    {
      n: '8',
      title: 'The Show Me Test',
      intro: 'Imagine your client just finished working with you, and someone asks them to show what they accomplished. Your teaching is the vehicle. Their desired result is the destination.',
      fields: [
        { type: 'text', id: 'pb_show', q: 'What could they show? A completed plan, a new skill, a new routine, a written strategy, a system or measurable progress?' },
      ],
    },
    {
      n: '9',
      title: 'Write Your “I Help” Statement',
      intro: 'Your niche statement is not your biography. It tells someone who you serve, what problem you address and what result you help them reach. Write it five to ten times. Each version should get more specific.',
      fields: [
        {
          type: 'formula', id: 'pb_ihelp', q: 'The Aligned Niche Formula',
          before: ['I help', 'who struggle with', 'achieve', 'in', ', even if'],
          parts: ['specific audience', 'specific problem', 'tangible result', 'time frame', 'existing obstacle'],
        },
        { type: 'list', id: 'pb_drafts', q: 'Rewrite it. Keep the version that is clearest to someone who does not know you.', count: 5, placeholder: 'I help...' },
        { type: 'text', id: 'pb_final', q: 'My “I help” statement', rows: 3 },
      ],
    },
  ],
  ready: [
    'The problem you are called to solve',
    'The process that developed you',
    'The solution you now carry',
    'The person you are uniquely positioned to serve',
  ],
  close: 'This is where your story stops being personal and becomes strategic. Share your “I help” statement in our Telegram group, and bring this worksheet to class. In Month 2, we turn it into your offer.',
};

export const SHEETS = [IDENTITY, PURPOSE];
