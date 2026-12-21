// The Rules of Engagement™: 14 days of prophetic prayer every month (the 14th to the 27th, 5:30 AM Central),
// for 14 months: September 2026 (month 1) through October 2027 (month 14).
// To add a new month: add an entry below with its theme and its 14 days. Replays are optional.
// A month with no entry shows "Topic coming soon" in the portal.

export interface PrayerDay {
  title: string;
  scriptures: string;
  verse?: string; // the day's key verse (KJV), shown in the portal's daily word at 5:15 AM Central
  verseRef?: string;
  also?: string; // more Scriptures for the day
  replay?: string;
}

export interface PrayerMonth {
  year: number;
  month: number; // 1 = January
  theme: string;
  subtitle?: string;
  themeScriptures?: string;
  days: PrayerDay[]; // Day 1 (the 14th) to Day 14 (the 27th)
}

export const SERIES_START = { year: 2026, month: 9 }; // Month 1
export const SERIES_LENGTH = 14; // months

export const FOUNDATION_SCRIPTURES = [
  { ref: 'Matthew 1:17', note: 'the generational covenant: three sets of 14 generations' },
  { ref: 'Ephesians 1:3', note: 'our case law' },
  { ref: 'Ephesians 6:10-12', note: 'our warfare' },
];

export const MONTHS: PrayerMonth[] = [
  {
    year: 2026,
    month: 9,
    theme: 'Spiritual Authority, Generational Inheritance & Financial Access',
    days: [
      { title: 'Prayer & Instruction: Forgiveness and the Four Governing Principles (Peace, Obedience, Honor, Engaging the Spirit)', scriptures: 'Ephesians 1:3; Matthew 6:14-15; Mark 11:25; Matthew 18:21-22; Ephesians 4:32; Colossians 3:13; Luke 6:37; 1 Corinthians 10:10; Philippians 2:14; Romans 12:18; Psalm 119:60; 1 Samuel 15:22; James 1:22; 2 Chronicles 20:20; Matthew 10:41; Hebrews 13:17; James 4:8; Ephesians 6:11, 13', replay: 'https://fccdl.in/hzTfFGaY2P' },
      { title: 'Healing & Forgiveness in the Money Systems', scriptures: 'Ephesians 1:3; Isaiah 53:5; Communion: 1 Corinthians 11:24-25', replay: 'https://fccdl.in/4ArCJCa8Gd' },
      { title: 'Know Your Covenant Inheritance', scriptures: 'Ephesians 1:3, 1:11, 1:13-14; Galatians 3:14, 3:29; Romans 8:16-17; Matthew 19:29; James 2:5; Hebrews 6:12; Philippians 4:19; 2 Corinthians 9:8; 1 Peter 1:3-4', replay: 'https://fccdl.in/QGakezVkkc' },
      { title: 'The Covenant Promise: The Blessing of Abraham', scriptures: 'Genesis 12:2-3, 12:7; Genesis 15:18-21; Genesis 17:4-7; Genesis 22:17-18; Galatians 3:14, 3:29', replay: 'https://fccdl.in/e6WGDbfM6J' },
      { title: 'Engaging the Money Systems: From Petition to Possession', scriptures: 'Malachi 3:10-11; Luke 19:8; Joel 2:25', replay: 'https://fccdl.in/MMjeDvZeSE' },
      { title: 'Withheld Wages & Dishonest Measures', scriptures: 'Jeremiah 22:13; Proverbs 20:10; Proverbs 20:23', replay: 'https://fccdl.in/hclMeEVt9E' },
      { title: 'Contested Access', scriptures: 'Deuteronomy 28:11-12', replay: 'https://fccdl.in/0L6vDXpVMV' },
      { title: 'New Beginnings: Engaging in Spiritual Warfare', scriptures: 'Ephesians 6:10-18 (key verse 6:12)', replay: 'https://fccdl.in/EuwL0FUZfR' },
      { title: 'Stand', scriptures: 'Ephesians 6:13-14, 6:18; Exodus 7:15; Exodus 8:20; Exodus 9:13', replay: 'https://fccdl.in/GjZOM3k7I0' },
      { title: "Natural Habits & Spiritual Warfare: Deliverance Is the Children's Bread", scriptures: 'Mark 7:27; Psalm 34:19', replay: 'https://fccdl.in/FSrn0MsSQW' },
      { title: 'Open Doors & Favor', scriptures: 'Revelation 3:8; Isaiah 45:2-3; Psalm 24:7-10', replay: 'https://fccdl.in/8Pl1lcNemB' },
      { title: 'The Diligent Hand', scriptures: 'Proverbs 10:4; Proverbs 13:4; Proverbs 12:24; Proverbs 21:5; Deuteronomy 8:18; Ecclesiastes 9:10', replay: 'https://fccdl.in/BcfulvrYH8' },
      { title: 'Breaking Delay, Hindrance & the Thieving Spirit: Rebuilding Your Name', scriptures: 'Job 22:28; Isaiah 54:17; Genesis 12:2', replay: 'https://fccdl.in/JFtmZGdHZH' },
      { title: 'Coming Into Agreement With Your Spiritual Inheritance: Praise & Worship', scriptures: 'Genesis 12:2-3; Galatians 3:14, 3:29', replay: 'https://fccdl.in/gyk1Aw2cMd' },
    ],
  },
  {
    year: 2026,
    month: 10,
    theme: 'Spiritual Inheritance & Blessings in Heavenly Places',
    days: [
      { title: 'Access Granted: You Already Have Access to Your Spiritual Inheritance', scriptures: 'Ephesians 1:3', replay: 'https://fccdl.in/NGpbSJxcp4' },
      { title: 'Forgiveness & Repentance: We Are Forgiven as We Forgive', scriptures: 'Matthew 6:14-15; Mark 11:25', replay: 'https://fccdl.in/WXIitkxPgH' },
      { title: 'Order in the House', scriptures: 'Proverbs 21:5; Luke 16:10-12', replay: 'https://fccdl.in/seRHASHNMg' },
      { title: 'Break the Delay', scriptures: 'Job 22:28', replay: 'https://fccdl.in/zvvdyiBo0o' },
      { title: 'The Books Must Balance', scriptures: 'Leviticus 6:2-5; James 5:4' },
      { title: 'Your Bloodline Has Changed', scriptures: 'Numbers 27:1-11; Galatians 3:13-14; 2 Corinthians 5:17' },
      { title: 'Reclaim Your Name', scriptures: 'Isaiah 54:17; Genesis 12:2' },
      { title: 'New Beginnings: Know Your Opponent', scriptures: 'Ephesians 6:12; Luke 10:19', replay: 'https://fccdl.in/gC902FyDP3' },
      { title: 'Uncover What Was Hidden', scriptures: 'Isaiah 45:2-3' },
      { title: 'Open the Windows of Heaven', scriptures: 'Genesis 8:22; 2 Corinthians 9:6-8' },
      { title: 'The Diligent Hand', scriptures: 'Proverbs 10:4; 13:4; 12:24; 21:5; Deuteronomy 8:18; Ecclesiastes 9:10', replay: 'https://fccdl.in/ZtR5BVfUcp' },
      { title: 'Having Done All, Stand', scriptures: 'Ephesians 6:10-18' },
      { title: 'Doors No Man Can Shut', scriptures: 'Revelation 3:8', replay: 'https://fccdl.in/f0SCwnjccJ' },
      { title: "No More Contesting, It's Time to Collect", scriptures: 'Deuteronomy 28:11-12', replay: 'https://fccdl.in/ohfZrbIoeS' },
    ],
  },
  {
    year: 2026,
    month: 11,
    theme: 'Forgiveness & Repentance',
    themeScriptures: 'Matthew 6:14-15; Mark 11:25; 1 John 1:9; Acts 3:19',
    days: [
      { title: 'Forgive Me for Doubt & Unbelief', scriptures: 'Mark 9:24; James 1:6' },
      { title: 'Forgive Me for Trusting in Mammon', scriptures: 'Matthew 6:24; 1 Timothy 6:17' },
      { title: 'Forgive Me for Not Applying Your Word & for Stubbornness', scriptures: 'James 1:22; Proverbs 29:1; Hebrews 3:15' },
      { title: 'Releasing Bitterness & Unforgiveness', scriptures: 'Ephesians 4:31-32; Colossians 3:13' },
      { title: 'Repenting for Poor Stewardship', scriptures: 'Matthew 25:21' },
      { title: 'Do Not Despise Small Beginnings', scriptures: 'Zechariah 4:10' },
      { title: 'Checking Our Heart Posture', scriptures: 'Psalm 24:4' },
      { title: 'The Meek Shall Inherit the Earth', scriptures: 'Matthew 5:5' },
      { title: 'A Righteous Spirit & the Fruit of the Spirit', scriptures: 'Galatians 5:22-23' },
      { title: 'Repenting for Dishonor', scriptures: 'Romans 12:10' },
      { title: "Repenting for the Words We've Spoken", scriptures: 'Proverbs 18:21' },
      { title: 'Generational Repentance', scriptures: 'Nehemiah 9:2' },
      { title: 'Restoration & Making It Right', scriptures: 'Proverbs 28:13' },
      { title: 'Walking Forgiven & Free', scriptures: 'Micah 7:18-19; Psalm 103:12; 1 John 1:9' },
    ],
  },
  {
    // December 2026 (Month 4). Add the 14 daily titles and Scriptures when Naomi sends them.
    year: 2026,
    month: 12,
    theme: 'Healing and Deliverance',
    subtitle: 'Engaging in Spiritual Warfare Through Prayer',
    themeScriptures: "Matthew 15:26-28 (deliverance is the children's bread); Isaiah 53:5; Psalm 107:20; Luke 4:18; John 8:36",
    days: [
      { title: "By His Stripes We Are Healed", scriptures: "Isaiah 53:5; Isaiah 53:4; 1 Peter 2:24", replay: "https://fccdl.in/bUCpfRu1mt", verseRef: "Isaiah 53:5", verse: "But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.", also: "Isaiah 53:4; 1 Peter 2:24" },
      { title: "The Lord Our Healer", scriptures: "Exodus 15:26; Psalm 103:2-3; Psalm 30:2", verseRef: "Exodus 15:26", verse: "\u2026for I am the LORD that healeth thee.", also: "Psalm 103:2-3; Psalm 30:2" },
      { title: "Healing of the Broken Heart", scriptures: "Psalm 147:3; Psalm 34:18; Isaiah 61:1", verseRef: "Psalm 147:3", verse: "He healeth the broken in heart, and bindeth up their wounds.", also: "Psalm 34:18; Isaiah 61:1" },
      { title: "The Word That Heals", scriptures: "Psalm 107:20; Proverbs 4:20-22", verseRef: "Psalm 107:20", verse: "He sent his word, and healed them, and delivered them from their destructions.", also: "Proverbs 4:20-22" },
      { title: "Deliverance Is the Children's Bread", scriptures: "Psalm 34:19; Mark 7:27; Matthew 15:26", verseRef: "Psalm 34:19", verse: "Many are the afflictions of the righteous: but the LORD delivereth him out of them all.", also: "Mark 7:27; Matthew 15:26" },
      { title: "Every Yoke Destroyed", scriptures: "Isaiah 10:27; Luke 4:18; Galatians 5:1", replay: "https://fccdl.in/uD82eiiRc7", verseRef: "Isaiah 10:27", verse: "\u2026and the yoke shall be destroyed because of the anointing.", also: "Luke 4:18; Galatians 5:1" },
      { title: "Healing of the Mind", scriptures: "Isaiah 26:3; Romans 12:2; Philippians 4:7-8", verseRef: "Isaiah 26:3", verse: "Thou wilt keep him in perfect peace, whose mind is stayed on thee: because he trusteth in thee.", also: "Romans 12:2; Philippians 4:7-8" },
      { title: "Deliverance from Generational Bondage", scriptures: "Galatians 3:13; John 8:36; Ezekiel 18:2-3", replay: "https://fccdl.in/cG88gtWfT9", verseRef: "Galatians 3:13", verse: "Christ hath redeemed us from the curse of the law, being made a curse for us\u2026", also: "John 8:36; Ezekiel 18:2-3" },
      { title: "Healing in the Body", scriptures: "Jeremiah 17:14; Jeremiah 30:17; Matthew 8:16-17; 3 John 2", verseRef: "Jeremiah 17:14", verse: "Heal me, O LORD, and I shall be healed; save me, and I shall be saved: for thou art my praise.", also: "Jeremiah 30:17; Matthew 8:16-17; 3 John 2" },
      { title: "Authority Over the Enemy", scriptures: "Luke 10:19; Mark 16:17-18; James 4:7", verseRef: "Luke 10:19", verse: "Behold, I give unto you power to tread on serpents and scorpions, and over all the power of the enemy: and nothing shall by any means hurt you.", also: "Mark 16:17-18; James 4:7" },
      { title: "Deliverance from Fear", scriptures: "Psalm 34:4; Isaiah 41:10; 2 Timothy 1:7; 1 John 4:18", verseRef: "Psalm 34:4", verse: "I sought the LORD, and he heard me, and delivered me from all my fears.", also: "Isaiah 41:10; 2 Timothy 1:7; 1 John 4:18" },
      { title: "Healing Through Forgiveness", scriptures: "James 5:16; Mark 11:25; Psalm 32:3-5", verseRef: "James 5:16", verse: "Confess your faults one to another, and pray one for another, that ye may be healed. The effectual fervent prayer of a righteous man availeth much.", also: "Mark 11:25; Psalm 32:3-5" },
      { title: "Delivered Out of Them All: The Testimony", scriptures: "Psalm 107:2; Psalm 91:14-16; 2 Corinthians 1:10; Revelation 12:11", verseRef: "Psalm 107:2", verse: "Let the redeemed of the LORD say so, whom he hath redeemed from the hand of the enemy.", also: "Psalm 91:14-16; 2 Corinthians 1:10; Revelation 12:11" },
      { title: "Walking in Wholeness: Praise & Worship", scriptures: "Malachi 4:2; Mark 5:34; 1 Thessalonians 5:23", verseRef: "Malachi 4:2", verse: "But unto you that fear my name shall the Sun of righteousness arise with healing in his wings\u2026", also: "Mark 5:34; 1 Thessalonians 5:23" },
    ],
  },
];
