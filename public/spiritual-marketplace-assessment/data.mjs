// Spiritual Marketplace Identity Assessment: questions and results content.
// Shared by the assessment page and the website's results email (worker/assessment.js).
const NAMES = {CG:"The Church Girl", M:"The Mystic Daughter", C:"The Called Daughter"};
const SHORT = {CG:"Church Girl", M:"Mystic Daughter", C:"Called Daughter"};

const Q = [
 ["A woman from your church messages you: \"Can I pick your brain?\" You:",["Say yes right away and give her an hour for free. You'd feel bad charging her.","Send her something you created, like a guide or journal, that walks her through it.","Help her, and quietly wonder if you should be charging for this kind of time."],["CG","M","C"]],
 ["You post a video. It gets 40 likes and no messages. Your first thought is:",["\"My content isn't converting. I need a strategy.\"","\"At least it blessed someone.\"","\"Maybe I shouldn't have shared something so personal.\""],["C","CG","M"]],
 ["When you pray for someone, what usually happens?",["I see pictures, impressions or a vision of what's going on in her life.","I'm moved to help her in practical ways: a meal, a call, a ride.","I hear a clear word for her, or I know what God is saying about her future."],["M","CG","C"],1],
 ["Someone asks for your price. You:",["Freeze. You're not sure what your work is worth.","State it, then over-explain everything that's included.","Lower it before she even reacts."],["M","C","CG"]],
 ["Your ideal workday in your business looks like:",["Creating in quiet: designing, writing or making something beautiful","Leading a session, teaching a group or mapping out a strategy","Connecting with people: going live, answering comments, encouraging women"],["M","C","CG"]],
 ["Your dreams are usually:",["Instructions or warnings about what's coming","Vivid and symbolic. I often wake up needing to write them down.","Rare, and when I do dream, it's usually about the people I love"],["C","M","CG"],1],
 ["A friend invites you to help host a women's event. You offer to:",["Handle the decor, the flow and the hospitality","Design the flyers, journals or gift items","Teach a session and structure the program"],["CG","M","C"]],
 ["When you think about going live on camera, you feel:",["Ready, as long as I have something to teach","Excited to connect, but worried I'll ramble","Nervous. I'd rather let my work speak for me."],["C","CG","M"]],
 ["When you walk into a room, you usually:",["Notice who needs help and quietly start serving","Sense the atmosphere and what people are carrying","Notice who needs a word and what God wants to do"],["CG","M","C"],1],
 ["You have three business ideas. You:",["Start all three and finish none","Ask your friends which one they like best","Pick the one with the biggest impact, plan it out, then hesitate to launch"],["M","CG","C"]],
 ["A client cancels at the last minute for the third time. You:",["Let it go. You don't want to seem unkind.","Put a cancellation policy in place right away.","Feel it deeply and wonder if you did something wrong."],["CG","C","M"]],
 ["In church or ministry, you were usually the one who:",["Led, taught or prophesied from the front","Organized, served and made sure everything ran smoothly","Prayed with people at the altar and ministered healing"],["C","CG","M"],1],
 ["Which compliment do you hear most often?",["\"You see things in me nobody else sees.\"","\"You made it so clear. Now I know exactly what to do.\"","\"You always know what to say to lift me up.\""],["M","C","CG"]],
 ["Your biggest frustration in moving from ministry to business is:",["Feeling like charging makes my heart look less genuine","Not knowing if what I create is \"enough\" to sell","Doing so much for free that I'm exhausted"],["CG","M","C"]],
 ["When someone you love is sick or hurting, you:",["Pray with expectation for her healing","Intercede until God gives you a strategy","Show up with whatever she needs"],["M","C","CG"],1],
 ["If you had to sell one thing tomorrow, it would be:",["A digital or physical product I designed","A coaching session or strategy call","A Bible study group, a devotional or a community"],["M","C","CG"]],
 ["How do people usually find you right now?",["Through my leadership: people I've taught, mentored or led","Word of mouth at church or in my community","Through my creative work: something I made or posted"],["C","CG","M"]],
 ["How does God most often speak to you?",["Through Scripture, sermons and counsel from people I trust","Through a strong inner knowing or a prophetic word","Through dreams, visions and symbols"],["CG","C","M"],1],
 ["When you're overwhelmed in your business, you:",["Push through alone and take on more","Pull back and wait until you feel clear again","Keep serving everyone else and neglect your own work"],["C","M","CG"]],
 ["A brand asks you to promote its product to your audience. You:",["Love it. You already share products you believe in.","Ask about the strategy and what it means for your audience long term.","Pray about whether it aligns with your spirit."],["CG","C","M"]],
 ["Which spiritual practice feels most natural to you?",["Intercession and declaring the Word over situations","Serving, hospitality and praying with friends","Worship, stillness and waiting in His presence"],["C","CG","M"],1],
 ["Which platform feels most natural to you?",["LinkedIn or YouTube, where I can teach","TikTok or Instagram, where I can connect every day","Etsy or Pinterest, where my work can be found"],["C","CG","M"]],
 ["When God gives you an idea for your business, it usually comes:",["In a dream, a picture or a quiet knowing","While praying with or for someone","As a clear strategy or plan"],["M","CG","C"]],
 ["People most often come to you for:",["Insight into what they're feeling but can't name","Direction for their next season","Prayer and encouragement"],["M","C","CG"],1],
 ["Your biggest fear about being seen online is:",["That my church or family will think I've changed","That people will judge my past","That I'll be misunderstood or rejected again"],["CG","M","C"]],
 ["One year from now, your business feels successful if you have:",["A community of women who show up every week","A program that transforms clients and replaces my income","A shop or product line that sells while I create"],["CG","C","M"]],
 ["When you teach or share, your style is:",["Reflective and visual","Storytelling and testimony","Step-by-step and structured"],["M","CG","C"]],
 ["Why are you ready to move into the marketplace now?",["I've been leading for free long enough. It's time to build.","I'm ready to share what God has been creating in me.","I want to reach more women than my church walls can hold."],["C","M","CG"]]
];

const SHARED = "discerning of spirits, dreams and visions, and understanding of the Word";

const R = {
CG:{desc:"Social Seller / Pastor's Wife",
 identity:"There’s something familiar about you, like a warm hymn from childhood or the quiet peace of a Sunday morning. You have always been the dependable one. The encourager. The woman everyone calls when they need prayer, a listening ear or a word of hope. You are rooted in tradition, you love community, and you carry a heart that wants to do right by everyone. People naturally feel safe around you, drawn to your joy, your light and your sincere love for God.\n\nBut beneath that polished grace is a woman learning to find her voice. For too long, you’ve felt the pressure to meet the expectations of family, church and social circles, often putting others’ comfort before your calling. Yet God is inviting you into something deeper: a life of authenticity, not just approval.\n\nYou’re not just “the good girl.” You’re a Kingdom communicator. Your words, your life and your presence have the power to build up, shift atmospheres and point others back to the heart of the Father.\n\nIn the marketplace, that same heart becomes your greatest asset: women trust you, follow you and stay with you. Your work now is to turn that trust into an offer.",
 cats:[["Ministerial and Helps Gifts","helps, serving, hospitality and supporting leaders and ministries"],["Encouragement and Exhortation","lifting, strengthening and restoring hope in others"],["Prayer and Wisdom","prayer, intercession for the people you love, word of wisdom and teaching"]],
 gifts:"wisdom, dreams, encouragement and intercession",
 skills:"communication, hospitality, resourcefulness, organizing events and supporting leaders",
 crisis:["You give your time, wisdom and coaching away for free, because charging feels like it makes your heart look less genuine.","You post encouragement every day, but your content never invites anyone into an offer.","You lower your price before anyone even questions it.","You say yes to every request, and your own business gets whatever is left.","You wait for approval or permission before you move forward."],
 higher:["You charge with confidence, knowing that being paid honors your assignment.","You have one clear offer, and your content leads women straight to it.","You set boundaries with grace, so you can serve well without burning out.","You build a paid community of women who show up for you every week.","You lead from peace and alignment, not pressure and approval."],
 strengths:["Women trust you quickly and stay loyal","A natural community builder","A gifted storyteller whose testimony connects","Consistent and faithful, so people know they can count on you","An eye for warmth, beauty and welcoming spaces"],
 growth:["Pricing your work with confidence and without guilt","Setting boundaries around your time and your free help","Choosing one niche instead of helping everyone","Making clear invitations in your content","Trusting your own voice over the approval of others"],
 genius:"Making women feel seen and gathering them into community. When you encourage, people stay.",
 market:[
  ["Communication & Storytelling","Content creation, marketing, media","Copywriting, video content creation, podcasting","Social media content packages, scriptwriting, story-based marketing","Draft one piece of content sharing your testimony"],
  ["Healing & Encouragement","Coaching, wellness, mentorship","Spiritual mentor, life coach, wellness consultant","Support sessions, journaling programs, group encouragement calls","Offer a free mini-session or group call"],
  ["Faith-Based Mentorship","Spiritual coaching, faith-based business","Bible study leader, faith mentor, faith-based life coach","Group mentorship, 1:1 coaching, spiritual retreats","Offer a short mentorship session online"],
  ["Community Building & Engagement","Online groups, networking, memberships","Membership community manager, group coach, community strategist","Engagement plans, weekly content prompts, group challenges","Launch a small private group and one engagement activity"],
  ["Networking Connector","Events, community building, mentorship","Networking events, mastermind groups, peer programs","Virtual meetups, collaboration matchmaking, group coaching","Host a small virtual networking session this month"],
  ["Event Planning & Coordination","Business events, workshops, conferences","Event coordinator, workshop planner, retreat organizer","Event planning packages, logistics support, retreat programming","Plan a mini-workshop or virtual event"],
  ["Writing & Content Creation","Blogging, copywriting, social media","Blog monetization, social media management, newsletter writing","Content packages, email campaigns, business copywriting","Write one blog post or newsletter draft this week"],
  ["Social Media Strategy","Online marketing, branding, content creation","Social media manager, strategist, content planner","Social media calendars, posting templates, strategy guides","Plan one week of content for your audience"],
  ["Content Repurposing","Social media, blogging, video content","Content repurposing services, social media management","Turning blogs and podcasts into posts, videos into snippets, templates","Take one piece of content and repurpose it into three formats"],
  ["Customer Service & Support","Online and service-based businesses","Virtual customer service agency, client care consultant","Support ticket management, client onboarding, FAQ creation","Create a simple onboarding checklist"],
  ["Teaching & Mentorship","Education, training, coaching","Online courses, group coaching, workshops, private coaching","Curriculum creation, 1:1 mentorship, masterclasses","Outline your first mini-session for your most viable client"],
  ["Empathy & Counseling","Coaching, mentorship, wellness","Life coach, spiritual mentor, peer support groups","1:1 sessions, small group coaching, guided reflection programs","Host a free 20-minute consult"]],
 offers:{
  "Coaching niches":"spiritual growth and discipleship, relationships and marriage, parenting and family dynamics, identity and self-discovery, communication and boundary coaching, youth and young adult development, wellness and emotional well-being, health and wellness coaching, personal growth and transformation, mission and service, aging and life transitions",
  "Digital products":"devotional ebooks, Bible study guides, Christian video devotionals, Christian social media content packs, inspirational email newsletters, a Christian content subscription service, prayer challenge programs, Scripture memorization games, children's Bible stories, Christian planners, faith-based affirmation cards, faith-based self-care guides",
  "Physical products":"Christian clothing, mugs, tote bags, coasters, Boxes of Blessings or Promise Card Tins, gift baskets, greeting cards, Bible covers, magnetic bookmarks, perpetual calendars, Christian jewelry",
  "Online services":"religious influencer, virtual Bible study groups, religious blogger, religious podcaster, relationship coach, Christian life coach, Christian mentor, faith-based virtual assistant",
  "In-person services":"wedding planner, event planner, faith-inspired café, florist, religious teacher, religious tutoring services, Christian nanny and babysitting service, child enrichment classes, errand service"},
 care:"",
 match:["Social Seller","You naturally create community through encouragement. You make truth feel accessible and inviting, and your presence online is a ministry in itself. Your income grows through community, content and products that carry your message."],
 serve:["Women who are where you used to be: kind-hearted but uncertain, faithful but insecure.",["New believers and ministry newcomers","Women recovering from burnout in ministry","Christian women working through people-pleasing and self-worth"],"She is faithful, sensitive and loyal. She wants to belong, needs reassurance and responds to warmth and realness. She doesn't need someone perfect. She needs someone present."],
 purpose:"\"I help [new believers or women recovering from ministry burnout] overcome [people-pleasing and self-doubt] so they can [walk in confidence and healthy boundaries].\"",
 where:"TikTok, Instagram and YouTube",
 show:["The Encourager","You speak heart to heart, and your realness is your authority.",[["Testimony storytime","a 60 to 90 second story of what God brought you through, ending with one clear invitation."],["A word in the moment","talk straight to camera to the woman who is tired, overlooked or stuck, and give her one truth to hold on to."]]],
 letter:["Dearest Church Girl,","Your value is not in how much you give away. It is in how honestly you show up and how faithfully you steward what God placed in your hands. You were never meant to shrink into the background. You were made to carry revival through your voice, your story and your presence, and to be paid well for the work of your assignment."]},
M:{desc:"Christian Entrepreneur / Administrator",
 identity:"You are a quiet force. Spiritually perceptive, deeply creative and intuitively in tune with what others often overlook, you carry a grace for seeing beneath the surface. When your heart is anchored in God’s truth, you become a gentle guide into the mysteries of His presence.\n\nThere is a sacred softness about you. You often sense things before they are said, and your discernment runs deep, sometimes so deep it leaves you feeling misunderstood or alone. But this is not a flaw. It is a mark of your spiritual sensitivity. You are not “too much.” You are made for the depths.\n\nWhen you’re aligned with God’s Word, and not the pull of emotional undercurrents, your gift becomes a balm for others. You help people explore the unspoken spaces of their souls. Your ability to hold sacred space makes you a vessel of inner healing, stillness and prophetic insight.\n\nYou also have a rare gift for turning what you sense into something beautiful and well ordered. In the marketplace, you are the creator and the builder behind the scenes, and your work speaks before you do.",
 cats:[["Revelatory Gifts","dreams, visions, discerning of spirits and spiritual insight"],["Healing and Compassion","praying for healing, mercy and walking with women through inner healing"],["Spiritual Sensitivity and Creative Worship","sensing the atmosphere, worship, stillness and creative expression that carries God's presence"]],
 gifts:"discernment, dreams and compassion",
 skills:"artistic expression, design, writing, emotional intelligence, administration and organization",
 crisis:["You have many beautiful ideas started and few finished.","You hide behind your products instead of letting people see the woman who made them.","You question whether what you create is \"enough\" to sell, so you keep perfecting instead of launching.","You undervalue your work and price it too low.","Fear of being judged for your past keeps you from telling your story."],
 higher:["You finish and launch what God gives you.","You price your work with confidence, because you know what it carries.","Your shop and your products sell, even while you keep creating.","You tell your story of healing, and it draws the women who need you.","You create from a healed, peaceful place, and your work restores others."],
 strengths:["A natural creator of beautiful, meaningful products","Strong administrative and organizing ability behind the scenes","Deep empathy that makes clients feel safe","Hears God through dreams, symbols and stillness, and turns it into creative work","Holds sacred space, so women open up to her"],
 growth:["Finishing and launching instead of perfecting","Letting people see you, not just your work","Pricing with confidence","Choosing one product line or service to lead with","Trusting what God says over the fear of what people might think"],
 genius:"Turning what you sense in the Spirit into something people can hold: a journal, a piece of art, a beautiful system or a guided experience that helps them heal.",
 market:[
  ["Creativity & Innovation","Design, product creation, creative services","Graphic design, product development, creative consulting","Design packages, branding kits, creative workshops","Identify one product or service to create and sell in 30 days"],
  ["Visual Design & Aesthetics","Branding, social media, graphic design","Brand designer, social media designer, visual storytelling consultant","Logo design, social media templates, brand boards","Create one visual asset"],
  ["Empathy & Counseling","Coaching, mentorship, wellness","Life coach, spiritual mentor, peer support groups","1:1 sessions, small group coaching, guided reflection programs","Host a free 20-minute consult"],
  ["Organization & Administration","Operations, productivity, business systems","Operations consultant, virtual assistant agency, workflow strategist","Business setup packages, workflow optimization, admin support","Host a masterclass on the one system every business needs"],
  ["Planning & Project Management","Event planning, business operations","Project manager, virtual event coordinator, operations strategist","Workflow plans, project timelines, event coordination","Create a simple 30-day project plan"],
  ["Creative Problem Solving & Ideation","Business innovation, strategy, product development","Innovation consultant, product ideation coach, brainstorm facilitator","Idea mapping sessions, product brainstorming, creative workshops","Pick one niche problem and create three simple solutions"],
  ["Branding & Positioning","Business consulting, creative services","Brand consultant, positioning strategist, visual branding coach","Brand audits, positioning sessions, logo and brand design","Draft a positioning statement for one service"],
  ["Teaching Through Technology","Online learning, tech tools, EdTech","Online course creator, tech coach, platform educator","Platform setup packages, tutorial videos, live workshops","Create a 5-minute tutorial video"],
  ["Email & Newsletter Creation","Marketing, content, business growth","Email marketing consultant, newsletter creator, campaign manager","Email sequences, newsletter templates, campaign strategies","Write your first 3-email sequence"],
  ["Analytics & Metrics Tracking","Business, marketing, data analysis","Metrics consultant, analytics coach, business reporting","KPI setup, analytics reports, tracking templates","Set up a simple tracking sheet"],
  ["Healing & Encouragement","Coaching, wellness, mentorship","Spiritual mentor, life coach, wellness consultant","Support sessions, journaling programs, group encouragement calls","Offer a free mini-session or group call"],
  ["Writing & Content Creation","Blogging, copywriting, social media","Blog monetization, social media management, newsletter writing","Content packages, email campaigns, business copywriting","Write one blog post or newsletter draft this week"]],
 offers:{
  "Coaching niches":"healing and deliverance, identity and self-discovery, creativity and artistic expression, wellness and emotional well-being, grief and loss, trauma coaching, anxiety coaching, mental health and well-being, spiritual growth and discipleship",
  "Digital products":"prayer journals, faith-based meditations, faith-based affirmation cards, Scripture art prints, Bible verse coloring pages, Christian inspirational wallpapers, devotional ebooks, Christian planners, faith-based self-care guides, children's Bible stories, online retreats",
  "Physical products":"prayer journals for women, journals and notebooks, religious candles, prayer bowls, prayer cards, olive wood holding crosses, Christian jewelry, washi tape, Bible study journaling supply kits, journal Bibles",
  "Online services":"spirituality coach, Christian life coach, Christian mentor, religious blogger, religious podcaster, ghostwriter",
  "In-person services":"meditation instructor, yoga instructor, florist, photographer, music teacher, child enrichment classes"},
 care:"Trauma, anxiety and mental health coaching can require specific training or licensing. Before you offer coaching in these areas, make sure you have the training your state or field requires, and refer clients to licensed professionals when their needs go beyond coaching.",
 match:["Kingdom Entrepreneur","You are entrepreneurial at heart. Your story, your pain and your spiritual insight are the foundation of healing resources for women like you. Your income grows through products, a shop and creative services that express truth, beauty and transformation."],
 serve:["Women who feel spiritually lost, unseen or fragmented. They feel safe with you, not because you fix them, but because you understand them.",["Women coming out of spiritual darkness","Seekers and creatives who sense there is more","Women walking through inner healing who feel too broken for traditional church spaces"],"She is a deep feeler, curious and creative. She is guarded at first and fiercely loyal once she feels safe. She responds to gentleness, beauty and honesty."],
 purpose:"\"I help [women healing from spiritual confusion] overcome [fear and shame] so they can [walk in peace and creative freedom].\"",
 where:"Etsy, Instagram and TikTok",
 show:["The Creative Reflector","You speak through what you make, and your calm presence is your authority.",[["Process videos","show your hands creating a journal, print or product while you share a Scripture or a short reflection."],["Quiet voiceovers","a gentle voiceover over beautiful visuals, speaking one truth to the woman who is still healing."]]],
 letter:["Dearest Mystic Daughter,","Your softness is your strength. You don't need a larger platform. You need alignment and a plan to finish what God started in you. From that place, your voice, your art and your presence will become a sanctuary for others, and a business that sustains you."]},
C:{desc:"Coach / Ministry Leader",
 identity:"You carry a quiet fire. You have always known you were set apart, and purpose burns within you. Strong, wise and often a step ahead, you take initiative, see potential and move with vision. You are bold, strategic and built for impact. You have learned to lead through life’s battles, and your resilience inspires others, even when you don’t realize it.\n\nYou are already in marketplace ministry: you speak, teach, lead and pour into women on multiple platforms. But much of it has been for free, and you are tired.\n\nYet strength, when unguarded, can harden into self-protection. You’ve had to fight for yourself, so receiving help or mentorship can feel like weakness. But you were never meant to carry it all alone.\n\nGod has marked you not just to lead, but to be led by Him in wholeness. When your boldness is balanced with submission to the Spirit, your influence becomes not only anointed, but impactful. You are a woman who builds both ministry and business with integrity, excellence and Kingdom purpose. Your next level is not doing more. It is building structure around what you already carry, and being paid for the leadership God gave you.",
 cats:[["Prophetic Gifts","prophecy, word of knowledge and discerning seasons and assignments"],["Leadership and Teaching","leading, teaching, mentoring and building with vision"],["Faith and Intercession","supernatural faith, intercession and standing in the Spirit until a strategy comes"]],
 gifts:"supernatural faith, prophecy and intercession",
 skills:"strategy, visionary planning, coaching, building structure and systems",
 crisis:["You lead, teach and mentor for free, and you're exhausted.","You try to build everything alone, because receiving help feels unsafe.","You have big vision in too many directions, so nothing gets your full focus.","You plan in detail, then hesitate to launch.","You stay guarded online, so people respect you but don't know how to work with you."],
 higher:["You lead a structured, paid program that transforms your clients.","You focus on one assignment, one audience and one flagship offer.","You receive mentorship and support, and you lead better because of it.","You launch with confidence and let the right clients choose you.","You operate with both Kingdom authority and strategic wisdom, and your income reflects it."],
 strengths:["Visionary leadership and bold execution","Gifted in strategy, structure and transformation","Naturally attracts women seeking direction and breakthrough","Her testimony and resilience carry real authority","Already has ministry traction, so she is not starting from zero"],
 growth:["Charging for the leadership she has been giving away","Choosing one direction and finishing it","Launching before everything feels perfect","Letting people see her heart, not just her strength","Receiving help and building a team"],
 genius:"Turning confusion into clear steps. You take women who feel stuck and lead them into strategy, structure and action.",
 market:[
  ["Visionary Leadership","Branding, strategy, coaching","Brand strategy coach, leadership consultant, creative agency lead","1:1 coaching, group strategy sessions, done-for-you frameworks","Map your first three services and draft messaging for one"],
  ["Teaching & Mentorship","Education, training, coaching","Online courses, group coaching, workshops, private coaching","Curriculum creation, 1:1 mentorship, masterclasses","Outline your first mini-session for your most viable client"],
  ["Strategic Thinking","Business consulting, marketing strategy","Strategy consultant, business roadmap coach, marketing planner","Strategy sessions, business audits, marketing plans","Outline a roadmap for one client or for yourself"],
  ["Coaching & Accountability","Life coaching, business coaching, mentorship","Accountability coach, business growth coach, life coach","Weekly coaching calls, accountability check-ins, group coaching","Invite one or two clients to a pilot coaching call"],
  ["Public Speaking & Workshops","Business events, faith-based coaching","Workshop leader, speaker, panel host","Virtual workshops, seminars, speaking engagements","Plan a 30-minute session that teaches your expertise"],
  ["Persuasion / Influence","Sales, marketing, public speaking","Sales coach, copywriter, speaker and workshop leader","Sales scripts, pitch coaching, speaking engagements","Write a persuasive pitch for your offer"],
  ["Analytical & Problem-Solving","Strategy, finance, business analysis","Business analyst, systems consultant, financial coach","Market research, business audits, financial planning","Pick a common audience problem and create a solution guide"],
  ["Financial Wisdom","Finance, business coaching, entrepreneurship","Financial coach, budget planner for entrepreneurs, investment mentor","Budget sessions, business financial planning, profit mapping","Draft a financial plan template for clients"],
  ["Fundraising / Sales Support","Nonprofit, marketplace, coaching","Sales strategist, fundraising consultant, offer coach","Offer audits, fundraising plans, sales support","Create a mini offer for your ideal audience"],
  ["Digital Marketing","Social media, email marketing, content strategy","Social media consultant, email marketing coach, marketing strategist","Marketing audits, campaign setup, content planning","Build a one-week content plan"],
  ["Faith-Based Mentorship","Spiritual coaching, faith-based business","Bible study leader, faith mentor, faith-based life coach","Group mentorship, 1:1 coaching, spiritual retreats","Offer a short mentorship session online"],
  ["Organization & Administration","Operations, productivity, business systems","Operations consultant, virtual assistant agency, workflow strategist","Business setup packages, workflow optimization, admin support","Host a masterclass on the one system every business needs"],
  ["Planning & Project Management","Event planning, business operations","Project manager, virtual event coordinator, operations strategist","Workflow plans, project timelines, event coordination","Create a simple 30-day project plan"]],
 offers:{
  "Coaching niches":"leadership and ministry, ministry and church leadership, faith-based entrepreneurship, career and purpose, financial stewardship and prosperity, mission and service, personal growth and transformation, academic and educational guidance",
  "Digital products":"sermon outlines, faith-based webinars, Bible study guides, online retreats, prayer challenge programs, a Christian content subscription service, inspirational email newsletters",
  "Physical products":"journals and notebooks, journal Bibles, Bible covers, prayer cards, perpetual calendars",
  "Online services":"Christian business coach, leadership coach, entrepreneurship coach, executive coach, money and finance coach, Christian business strategy sessions, Christian entrepreneur mastermind groups, Christian motivational speaker, online ministry training, Christian podcast guest booking service, Christian mentor",
  "In-person services":"public speaking coach or teacher, educational workshops and seminars, religious teacher, religious tutoring services, marriage counselor, event planner, travel agency operator for religious groups"},
 care:"",
 match:["Marketplace Minister","You are built for a high call. Whether in the pulpit, the boardroom or the Zoom room, you lead with fire and insight. Your income grows through coaching, mentorship, programs and speaking. You are proof that profit and purpose can work together under God's covering."],
 serve:["Women who are ambitious yet weary: gifted, but unsure how to balance calling with surrender. They will see your strength and seek your structure.",["Seasoned women and overcomers ready to lead from what they carried","Ministry-minded leaders who need both spiritual covering and strategy","Women who are ready to rise but don't yet know how to build"],"She is driven, capable and independent, and a little guarded. She respects competence and directness. She responds to strategy that carries spiritual depth."],
 purpose:"\"I help [ministry-minded women leaders] overcome [being scattered and unpaid] so they can [build structured, profitable programs that serve their assignment].\"",
 where:"LinkedIn, TikTok, Facebook and YouTube",
 show:["The Teacher-Strategist","You lead with clarity, and your structure is your authority.",[["Teach in 60","one framework in three steps, straight to camera, with text on screen."],["Teaching lives","a weekly live where you teach one topic and answer questions."]]],
 letter:["Dearest Called Daughter,","You are proof that profit and purpose can work together under God's covering. You don't need to do more. You need structure, support and one clear offer. Let yourself be led, so you can lead well, and let your journey of surrender become the blueprint the women you serve have been waiting for."]}
};

/* ---------- 12 Dimensions: new sections 08 to 12 ---------- */
const DIMENSIONS = [
 ["Your Marketplace Daughter Archetype","Her spiritual and entrepreneurial personality"],
 ["Your Spiritual Gifts & Natural Abilities","Three potential spiritual gifts and her transferable skills"],
 ["Your Crisis Self","How she may operate when her personality is unhealthy or out of alignment"],
 ["Your Higher Self","How she desires to operate spiritually, professionally, relationally and financially"],
 ["Your Marketplace Strengths","The natural abilities that may give her a competitive advantage"],
 ["Your Growth & Development Areas","What she needs to develop to become an effective entrepreneur"],
 ["Your Zone of Genius","The combination of abilities that may distinguish her in the marketplace"],
 ["Your Marketplace Areas of Focus","Two recommended markets for her coaching business"],
 ["Your Top 5 Aligned Coaching Niches","Commercially relevant coaching opportunities within her recommended markets"],
 ["Your Purpose Audience & Ideal Client","Her potential client's personality, problems, desires and buying motivations"],
 ["Your Visibility & Communication Strategy","Two recommended social media platforms and how she may best communicate"],
 ["Your Marketplace Success Principle","The entrepreneurial behaviors and business practices that support her higher self"]];

const X = {
M:{
 head:["The Creative Entrepreneur","Creative · Reflective · Innovative","You may naturally excel at creative problem-solving, meaningful expression, personal development and transforming ideas into experiences that benefit others."],
 focusIntro:"Based on your spiritual personality, creative abilities and natural entrepreneurial tendencies, you may benefit from exploring the following two marketplace areas.",
 focus:[
  ["PRIMARY AREA OF FOCUS","Health & Wellness",["Your reflective personality, compassion and creative approach may make you particularly effective at helping women develop healthier lifestyles, rediscover their identity and navigate personal transitions.","Your coaching business may focus on personal restoration, emotional well-being, creative confidence, lifestyle balance and personal development."]],
  ["SECONDARY AREA OF FOCUS","Wealth, Business & Entrepreneurship",["Your ability to create, innovate and communicate ideas may also position you to help other creative women develop businesses, brands, digital products and commercially valuable skills.","This may be particularly beneficial if you already have experience in design, writing, marketing, education, entrepreneurship or creative services."]]],
 niches:[
  ["Health & Wellness",[
   ["Creative confidence coaching","Fear of expression and creative stagnation","$497 to $1,200"],
   ["Burnout prevention and lifestyle balance","Overextension and exhaustion","$797 to $1,500"],
   ["Midlife personal development","Loss of direction during life transitions","$797 to $1,500"]]],
  ["Wealth, Business & Entrepreneurship",[
   ["Digital product creation","Not knowing how to package existing knowledge","$997 to $2,500"],
   ["Creative entrepreneurship","Difficulty turning creative abilities into a business","$997 to $2,500"]]]],
 investigate:"Creative entrepreneurship and digital product creation, provided you possess the relevant experience.",
 clientIntro:"You may be particularly effective with spiritually minded women who are creative, emotionally reflective and navigating a season of personal or professional reinvention.",
 clients:[
  ["Health & Wellness","She may be introspective, sensitive, spiritually curious and creative. She values authenticity, personal freedom and meaningful experiences, but may struggle with consistency and direction.",
   ["She feels exhausted from constantly giving to others and neglecting her personal well-being.","She has lost her sense of identity or direction following a major life transition.","She struggles to establish healthy routines, personal boundaries and sustainable lifestyle habits."],
   "She wants to feel grounded, confident, purposeful and capable of creating a healthier lifestyle.",
   "Structured personal development programs, lifestyle accountability, guided reflection and supportive coaching experiences."],
  ["Wealth, Business & Entrepreneurship","She may be imaginative, independent and full of ideas. She desires financial freedom but struggles with organizing her creativity into a commercially viable business.",
   ["She has valuable creative abilities but does not know how to monetize them.","She has multiple business ideas but struggles to select and complete one.","She does not know how to communicate her value, package her expertise or price her services."],
   "She wants a business that generates income while allowing her to maintain her creative freedom and individuality.",
   "Creative business coaching, branding strategy, product development and structured implementation programs."]],
 communicator:"The Creative Storyteller",
 platforms:[
  ["Instagram","Your creativity and ability to communicate visually may make Instagram a natural platform for attracting creative entrepreneurs and women interested in personal development and wellness.","storytelling Reels, educational carousels, creative demonstrations and reflective posts."],
  ["YouTube","Your ability to explore subjects in depth may work well through educational videos, tutorials, personal development teachings and thoughtful storytelling.","how-to videos, guided exercises, creative tutorials and problem-solving teachings."]],
 successIntro:"Your higher self will require more than creativity and spiritual sensitivity. She will require the ability to turn her ideas into completed, commercially valuable solutions.",
 moves:[["Constantly creating new ideas","Completing one signature offer"],["Hiding behind your creative work","Becoming visible as the expert"],["Pricing according to insecurity","Pricing according to scope and value"],["Waiting until everything is perfect","Testing and improving your offer"],["Depending on creative inspiration","Establishing consistent business routines"],["Creating without understanding demand","Solving a specific client problem"]],
 principle:"Your creativity becomes commercially valuable when it is structured around a problem that someone needs solved.",
 assignment:"Become a woman who creates intentionally, completes consistently, communicates confidently and develops a business that supports her desired lifestyle."},
CG:{
 head:["The Visionary Coach","Social · Administrative · Influential","You may naturally excel at bringing people together, communicating vision, organizing resources and developing relationships that support collective growth."],
 focusIntro:"",
 focus:[
  ["PRIMARY AREA OF FOCUS","Relationships",["Your relational intelligence, communication abilities and understanding of community may make you particularly effective at helping people develop healthier relationships, stronger communication and greater relational confidence.","Your coaching business may focus on marriage, family, parenting, boundaries, communication or interpersonal development."]],
  ["SECONDARY AREA OF FOCUS","Wealth, Business & Entrepreneurship",["Your administrative abilities, social intelligence and visionary leadership may position you to help entrepreneurs and professionals develop organized businesses, stronger communication skills and effective communities.","Your experience supporting other people's visions may have equipped you with valuable business and leadership skills that you can now develop into your own coaching services."]]],
 niches:[
  ["Relationships",[
   ["Boundaries and relational confidence","People-pleasing and difficulty expressing needs","$497 to $1,200"],
   ["Christian marriage coaching","Unproductive communication and relationship habits","$797 to $2,000"],
   ["Parenting and family coaching","Inconsistent family routines and communication","$797 to $2,000"]]],
  ["Wealth, Business & Entrepreneurship",[
   ["Community and membership development","Difficulty building an engaged paid community","$997 to $2,500"],
   ["Business administration and operations","Disorganized business processes","$1,500 to $3,500"]]]],
 investigate:"Community development, business administration and marriage coaching, depending on your qualifications and experience.",
 clientIntro:"You may be particularly effective with women who value relationships, faith, community and personal responsibility but need guidance, structure and accountability.",
 clients:[
  ["Relationships","She may be loyal, nurturing, socially connected and family-oriented. She desires healthy relationships but often prioritizes the needs and expectations of others over her own.",
   ["She struggles to communicate her needs without feeling guilty or creating conflict.","She experiences recurring difficulties in her marriage, family or personal relationships.","She struggles to establish healthy boundaries without fearing rejection or disappointing others."],
   "She wants stronger relationships, greater confidence in her communication and the ability to maintain her identity while caring for others.",
   "Relationship coaching, communication workshops, marriage enrichment programs and group accountability experiences."],
  ["Wealth, Business & Entrepreneurship","She may be ambitious, social and service-oriented. She has a vision for her business but struggles to organize her responsibilities and communicate her expertise effectively.",
   ["She has a business or ministry vision but lacks the administrative systems to execute it.","She struggles to manage her time, responsibilities and business operations.","She has an audience or community but does not know how to develop it into a structured paid program."],
   "She wants an organized, financially sustainable business that allows her to lead, serve and build meaningful relationships.",
   "Business organization coaching, community development programs, communication training and productivity coaching."]],
 communicator:"The Relational Educator",
 platforms:[
  ["Facebook","Your ability to develop relationships and gather people around a common vision may make Facebook particularly suitable for your business.","live teachings, community conversations, written educational posts, personal stories and group discussions."],
  ["TikTok","Your natural social personality and ability to communicate directly may help you connect with potential clients through short-form videos and live conversations.","practical advice, relatable problem-solving videos, live question-and-answer sessions and communication demonstrations."]],
 successIntro:"Your higher self is not simply a woman who serves more people. She is a woman who leads intentionally, develops her own vision and establishes a business that compensates her for the professional value she provides.",
 moves:[["Seeking everyone's approval","Confident decision-making"],["Giving unlimited access to yourself","Clear professional boundaries"],["Supporting everyone else's vision","Developing your own signature program"],["Encouraging without making invitations","Purposeful content and ethical selling"],["Building an audience without an offer","Developing a paid client pathway"],["Confusing service with free labor","Establishing professional compensation"]],
 principle:"Relationships create trust, but structure, positioning and clear invitations help turn that trust into business opportunities.",
 assignment:"Become a woman who leads with vision, communicates with authority, organizes with excellence and builds a financially sustainable business without abandoning her heart for people."},
C:{
 head:["The Strategic Leader","Analytical · Professional · Strategic","You may naturally excel at evaluating complex problems, developing strategies, leading people and translating vision into structured action."],
 focusIntro:"",
 focus:[
  ["PRIMARY AREA OF FOCUS","Wealth, Business & Entrepreneurship",["Your analytical thinking, leadership abilities and strategic orientation may position you to serve professionals, entrepreneurs, executives and organizations.","You may be particularly effective at helping people develop businesses, advance professionally, strengthen their leadership capabilities and establish systems that support sustainable growth."]],
  ["SECONDARY AREA OF FOCUS","Health & Wellness",["Your understanding of leadership, responsibility and performance may also position you to help high-performing women develop sustainable lifestyles.","Rather than general wellness, your specialization may focus on executive well-being, burnout prevention, work-life integration and sustainable performance for women in demanding professional or leadership positions."]]],
 niches:[
  ["Wealth, Business & Entrepreneurship",[
   ["Ministry-to-marketplace transition","Difficulty translating ministry expertise into commercial services","$997 to $3,500"],
   ["Business strategy and growth","Lack of direction and growth systems","$1,500 to $5,000"],
   ["Executive leadership coaching","Difficulty leading at a higher professional level","$2,500 to $6,000"]]],
  ["Health & Wellness",[
   ["Leadership burnout prevention","Overextension and ineffective workload management","$997 to $2,500"],
   ["Executive wellness coaching","Unsustainable professional routines","$1,500 to $3,500"]]]],
 investigate:"Ministry-to-marketplace transition, business strategy and executive leadership, particularly if your professional background supports these specialties.",
 clientIntro:"You may be particularly effective with ambitious, spiritually minded women who possess experience, education and leadership responsibilities but need direction, strategy and structure for their next level of development.",
 clients:[
  ["Wealth, Business & Entrepreneurship","She may be ambitious, analytical, independent and achievement-oriented. She values competence, excellence and results but may struggle to determine her next strategic move.",
   ["She has considerable knowledge and experience but has reached a professional or financial ceiling.","She has a business or leadership vision but lacks the strategy and systems to execute it.","She is undercompensated for her expertise and does not know how to position herself for higher-value opportunities."],
   "She wants greater financial stability, professional advancement, business growth and the ability to operate with clarity and strategic direction.",
   "Premium coaching, strategic consulting, leadership development, professional advancement programs and business mentorship."],
  ["Health & Wellness","She may be disciplined, responsible and highly driven. She is accustomed to carrying significant responsibilities and may struggle to recognize when her lifestyle has become unsustainable.",
   ["She is professionally successful but struggles with exhaustion and overcommitment.","She has difficulty delegating, resting and establishing boundaries around her work.","Her professional responsibilities leave little room for her personal well-being and desired lifestyle."],
   "She wants to maintain her professional effectiveness while developing healthier routines, greater personal freedom and sustainable leadership habits.",
   "Executive wellness coaching, leadership accountability, lifestyle restructuring and sustainable performance programs."]],
 communicator:"The Teacher-Strategist",
 platforms:[
  ["LinkedIn","Your professional background, analytical thinking and leadership expertise may make LinkedIn particularly suitable for attracting executives, entrepreneurs, professionals and organizational decision-makers.","professional insights, leadership frameworks, case studies, business strategies and industry commentary."],
  ["YouTube","Your ability to explain complex concepts and develop structured methodologies may work particularly well through educational long-form content.","masterclasses, strategic frameworks, business education, leadership development and professional problem-solving."]],
 successIntro:"Your higher self is not the woman who works harder than everyone else. She is the woman who understands how to leverage her expertise, develop systems and position herself for higher-value opportunities.",
 moves:[["Carrying every responsibility","Delegating and developing systems"],["Providing strategy without compensation","Packaging expertise into premium offers"],["Pursuing multiple assignments simultaneously","Establishing one primary business direction"],["Overanalyzing before taking action","Testing, executing and refining"],["Depending entirely on personal effort","Developing scalable business processes"],["Being respected but difficult to hire","Establishing a clear professional client pathway"]],
 principle:"Your knowledge becomes more commercially valuable when it is organized into a repeatable methodology that addresses a high-value problem.",
 assignment:"Become a woman who leads strategically, builds sustainably, attracts qualified clients and establishes a business model capable of supporting her financial and professional goals."}
};

const CLARITY = ["My Marketplace Daughter Archetype","My preferred marketplace area of focus","My top three potential coaching niches","My strongest professional skills","My most valuable life experiences","The problem I am qualified to solve","The type of person I want to serve","My ideal client's three biggest problems","The outcome my ideal client desires","My potential coaching offer","My desired monthly business revenue","My primary social media platform"];

// Counts each answer toward its Daughter. Ties go to question 16, then to the earliest answer.
export function scoreAnswers(answers){
  const t = {CG:0,M:0,C:0};
  answers.forEach((a,i)=>{ if(a!==null && Q[i] && Q[i][2][a]) t[Q[i][2][a]]++; });
  const max = Math.max(t.CG,t.M,t.C);
  const tied = Object.keys(t).filter(k=>t[k]===max);
  let win = tied[0];
  if(tied.length>1){
    const pick = i => answers[i]===null ? null : Q[i][2][answers[i]];
    const tb = pick(15);
    if(tied.includes(tb)) win = tb;
    else for(let i=0;i<Q.length;i++){ const d=pick(i); if(tied.includes(d)){ win=d; break; } }
  }
  return {t, win};
}

export {NAMES, SHORT, Q, SHARED, R, DIMENSIONS, X, CLARITY};
