/**
 * Blog posts as typed data. Inline links use [text](/path) syntax inside paragraph/list strings.
 * Add a new post by appending to POSTS; the index, sitemap and [slug] route pick it up automatically.
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id?: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  /**
   * A worked example rendered live by `@astrojanta/astro` (see components/worked-example.tsx).
   * The figures are the engine's own output, so a post never hard-codes chart numbers.
   */
  | { type: "example"; example: "kundli" | "gunMilan"; heading?: string };

export type Post = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  keyword: string;
  published: string; // ISO date
  updated: string;
  /**
   * Answer-first block rendered above the intro, for guides whose intro opens with a story.
   * Use it instead of a "Short answer" heading inside `body`, so the answer is the first thing read.
   */
  shortAnswer?: { heading: string; text: string };
  intro: string;
  body: Block[];
  faqs: { q: string; a: string }[];
};

const mercuryRetrograde2026: Post = {
  slug: "mercury-retrograde-2026",
  title: "Budh Vakri 2026: IST Dates & Rashi-wise Effects",
  h1: "Budh Vakri 2026 (Mercury Retrograde): Dates in IST, Effects by Rashi and What to Avoid",
  description:
    "Budh vakri 2026: Mercury retrograde dates in IST, rashi-wise effects on career aur paisa, kya karein aur kya na karein, plus simple Budh upay.",
  keyword: "budh vakri 2026",
  published: "2026-10-26",
  updated: "2026-12-02",
  intro:
    "Budh vakri 2026 mein teen baar hui: 26 February se 21 March, 29 June se 24 July, aur 24 October se 13 November (IST, New Delhi). Teeno daur ab khatam ho chuke hain. Neeche har daur ki date, rashi-wise asar, kya karein aur kya na karein, aur apni kundli mein Budh vakri ka matlab diya gaya hai.",
  body: [
    {
      type: "p",
      text: "Mercury — Budh in Vedic astrology — turned retrograde (vakri) on 24 October 2026 and stayed retrograde until 13 November 2026. This was the third and final Mercury retrograde of 2026. Below you will find the exact dates in Indian time, where Mercury was in the sidereal (Vedic) zodiac, what a retrograde actually means, how it played out for your Moon sign, and a practical list of what to do and what to avoid during a Mercury retrograde.",
    },
    { type: "h2", text: "Budh vakri 2026 dates (Mercury retrograde in IST)" },
    {
      type: "p",
      text: "Mercury has three retrograde periods in 2026. The first ran from 26 February to 21 March (in Kumbha), the second from 29 June to 24 July (Karka back into Mithuna), and the third ran from 24 October to 13 November:",
    },
    {
      type: "table",
      head: ["Event", "Date and time (IST, approx.)", "Mercury's position (Vedic / sidereal)"],
      rows: [
        ["Stations retrograde", "Saturday 24 October 2026, ~12:41 PM", "about 26°46′ Tula (Libra), Vishakha nakshatra"],
        ["Stations direct", "Friday 13 November 2026, ~9:22 PM", "about 10°49′ Tula (Libra), Swati nakshatra"],
        ["Post-retrograde shadow ends", "around 30 November 2026", "Mercury returns to ~26°46′ Tula"],
      ],
    },
    {
      type: "p",
      text: "All three 2026 retrograde periods were re-checked against Drik Panchang (New Delhi) on 2 December 2026. Station times are given for New Delhi in IST and can differ by a few minutes between panchangs, because a planet barely moves near its station — what matters is the day, not the minute. Many Western websites said this retrograde happened “in Scorpio”. That is true in the tropical zodiac. In Vedic astrology, which uses the sidereal zodiac with the Lahiri ayanamsa (roughly 24° in 2026), the whole retrograde stayed inside Tula (Libra). That is why your Vedic reading of this period can differ from a Western horoscope.",
    },
    {
      type: "p",
      text: "Not sure which sign you are in the Vedic system? Your Vedic Rashi is your Moon sign, not your sun sign. You can find it in a few seconds with the free [Moon sign and Nakshatra finder](/moon-sign).",
    },

    { type: "h2", text: "What does Mercury retrograde mean?" },
    {
      type: "p",
      text: "Astronomically, Mercury does not actually reverse. Because Mercury orbits the Sun faster than Earth, there are three or four stretches each year when, seen from Earth, it appears to slow down, stand still and move backwards against the background stars for about three weeks. Astrologers call this apparent backward motion vakri (retrograde).",
    },
    {
      type: "p",
      text: "Mercury rules communication, speech, writing, trade, contracts, calculation, short travel, technology and learning. In Jyotish, Budh is also the karaka of intelligence, analysis and commerce, and the lord of Mithuna (Gemini) and Kanya (Virgo). When a planet is retrograde, its themes are traditionally said to turn inward: they ask to be reviewed, revised and repeated rather than started fresh. So the classic Mercury retrograde meaning is not “everything breaks”, but “this is a period for the re- words”: review, revise, reconnect, renegotiate, repair.",
    },
    {
      type: "p",
      text: "Vedic astrology is also less fearful of retrograde planets than popular culture is. Classical texts often treat a retrograde planet as strong (cheshta bala is high when a planet is vakri), and a retrograde Mercury in a birth chart is not a defect. The transit is best read as a change of pace, not a curse.",
    },

    { type: "h2", text: "Why Tula (Libra) mattered this time" },
    {
      type: "p",
      text: "Tula is ruled by Venus and is the sign of balance, partnership, agreements and fair exchange. Mercury is friendly with Venus, so Mercury in Tula is comfortable — diplomatic, tactful and focused on negotiation. Retrograde, that energy tends to show up as second thoughts about agreements, old conversations with partners or clients resurfacing, and a need to rebalance give-and-take in relationships and business.",
    },
    {
      type: "p",
      text: "Venus was also retrograde for much of this period (from early October to mid-November 2026), moving back through Tula into Kanya. When the sign lord and the planet in it are both retrograde, the review theme around relationships, money and agreements is emphasised. If you have been meaning to have an honest conversation about a partnership, this was a natural season for it — and decisions are best let settle after both planets turn direct.",
    },
    {
      type: "p",
      text: "Mercury moved back over Vishakha and Swati nakshatras. Vishakha is goal-driven and associated with determination; Swati, ruled by Rahu, is associated with independence, trade and movement. Practically, this suggested reviewing goals and business plans rather than launching new ventures.",
    },

    { type: "h2", text: "Mercury retrograde effects by Rashi (Moon sign)" },
    {
      type: "p",
      text: "In Vedic transit reading (gochar), the effect depends on which house from your Moon sign the planet is moving through. Below is the general picture for each Rashi (written for the October–November 2026 retrograde, which has now ended; the same house-by-house logic applies to any Mercury retrograde). Treat it as a starting point: your Lagna, your natal Mercury and your current [dasha](/blog/vimshottari-mahadasha) change how strongly you feel any transit. Apni Vedic rashi nahi pata? See [rashi kaise pata kare](/blog/rashi-kaise-pata-kare). For a reading based on your own chart, ask the [AI astrologer](/ai-astrologer).",
    },
    {
      type: "ul",
      items: [
        "Mesha (Aries) — 7th house: partnerships and contracts come up for review. Past clients, old friends or an ex may reconnect. Clarify expectations with your partner before agreeing to anything new.",
        "Vrishabha (Taurus) — 6th house: work routines, health habits and pending tasks. A good time to clear backlog, fix processes and recheck paperwork with colleagues. Double-check details in disputes.",
        "Mithuna (Gemini) — 5th house: Mercury is your Rashi lord, so you may feel this more. Creative projects, studies and romance are in review mode. Revisit unfinished creative work; students should revise rather than start new subjects.",
        "Karka (Cancer) — 4th house: home, family and property. Expect repairs, family discussions and possibly delays in property paperwork. Back up home devices and read rental or property documents twice.",
        "Simha (Leo) — 3rd house: communication, siblings, short trips and media. Messages can be misread, so proofread and confirm plans. A good time to rewrite, edit and reconnect with siblings.",
        "Kanya (Virgo) — 2nd house: Mercury is your Rashi lord. Money, savings and speech are highlighted. Review budgets and subscriptions, and think before speaking in family matters.",
        "Tula (Libra) — 1st house: the retrograde was in your own sign, so personal plans and how you present yourself came under review. You may rethink a personal goal or appearance. Avoid impulsive commitments; reflect first.",
        "Vrishchika (Scorpio) — 12th house: expenses, foreign links, sleep and solitude. Watch hidden costs and travel bookings. Rest, reflection and finishing pending matters work better than new starts.",
        "Dhanu (Sagittarius) — 11th house: income, networks and long-term goals. Old contacts can bring opportunities back. Re-examine goals and follow up on payments owed to you.",
        "Makara (Capricorn) — 10th house: career and reputation. Projects may need revisions, approvals can be slow, and miscommunication with seniors is possible. Document decisions and confirm instructions in writing.",
        "Kumbha (Aquarius) — 9th house: higher studies, long-distance travel, beliefs and teachers. Check visas, tickets and applications carefully. A good time to revisit spiritual practice or study.",
        "Meena (Pisces) — 8th house: shared finances, insurance, taxes and research. Review joint accounts and policies, and avoid signing complex financial documents in haste.",
      ],
    },
    {
      type: "p",
      text: "If your natal Mercury, Lagna or Moon is close to the 11°–27° range of Tula, the retrograde passed over that point three times (before, during and after the retrograde), so the themes can feel more personal. Your [free Kundli](/kundli) shows the exact degrees of your planets.",
    },

    { type: "h2", text: "What to avoid during Mercury retrograde" },
    {
      type: "p",
      text: "Nothing on this list is forbidden; it is about lowering the chance of avoidable mistakes during any retrograde period, which is traditionally linked with miscommunication and delays.",
    },
    {
      type: "ul",
      items: [
        "Signing major contracts in a hurry. If you must sign, read every clause and get key points in writing.",
        "Buying expensive electronics or vehicles on impulse. Compare, check warranties and return policies.",
        "Launching a brand-new business, website or product without testing. Soft launches and fixes are fine.",
        "Sending important emails or messages without proofreading — check the recipient, attachments and tone.",
        "Making final decisions on reunions with an ex or old business partner while emotions are high.",
        "Booking travel without confirming dates, names and documents.",
      ],
    },

    { type: "h2", text: "What is good to do during Mercury retrograde" },
    {
      type: "ul",
      items: [
        "Review and revise: edit drafts, update your CV, refine business plans.",
        "Reconnect: reply to old messages, resolve pending misunderstandings, thank people you lost touch with.",
        "Repair and back up: fix devices, update software, back up phones and files.",
        "Research before deciding: gather information first and act after Mercury turns direct (on 13 November in 2026), ideally after the shadow period ends.",
        "Study and revise for exams — revision suits a retrograde better than starting a new syllabus.",
        "Finish pending paperwork you have been putting off.",
      ],
    },

    { type: "h2", text: "Remedies traditionally associated with Mercury" },
    {
      type: "p",
      text: "Traditional Jyotish suggests simple, low-cost practices for Budh. These are cultural and spiritual practices, not guarantees, and you never need to buy anything expensive:",
    },
    {
      type: "ul",
      items: [
        "Chanting the Budh beej mantra “Om Bram Breem Broum Sah Budhaya Namah” or the Vishnu Sahasranama, especially on Wednesdays.",
        "Donating green moong dal, green vegetables or study material to students on Wednesdays.",
        "Speaking carefully and keeping promises — Mercury is the planet of speech.",
        "Feeding birds or caring for plants, both traditionally connected with Mercury.",
      ],
    },
    {
      type: "p",
      text: "Be wary of anyone who tells you that a transit requires an expensive gemstone or puja. A three-week retrograde is a normal, recurring event that happens several times every year.",
    },

    { type: "h2", text: "Mercury retrograde in your birth chart vs. the transit" },
    {
      type: "p",
      text: "There are two different things people mean by “Mercury retrograde”. The transit, described above, affects everyone in a general way for a few weeks. A natal retrograde Mercury — being born while Mercury was retrograde — is a permanent part of your chart. It is common and often associated with a reflective, thorough or unconventional thinking style. Your [Kundli](/kundli) marks retrograde planets with an R so you can check.",
    },
    {
      type: "p",
      text: "Relationship questions during a Venus–Mercury retrograde season are common. If you are evaluating a match, a [Kundli matching](/matching) report and a [Manglik check](/manglik) give you objective chart information to discuss calmly, instead of making a rushed decision.",
    },

    { type: "h2", text: "Ask the AI astrologer about your own chart" },
    {
      type: "p",
      text: "Generic Rashi predictions can only go so far. Astrojanta's [Vedic AI astrologer](/ai-astrologer) reads your actual Kundli — Lagna, Moon, houses and current dasha — and can explain how a Mercury retrograde interacts with your chart, in Hindi, Hinglish or English. Start with your free Kundli (no sign-up needed), create a free account to open the AI chat, then ask something specific, like “Which house is Mercury retrograde transiting for me, and what should I review at work?”",
    },
  ],
  faqs: [
    {
      q: "What are the Budh vakri (Mercury retrograde) 2026 dates?",
      a: "Mercury is retrograde three times in 2026 (IST): 26 February to 21 March, 29 June to 24 July, and 24 October to 13 November 2026. The current one began around 12:41 PM IST on 24 October and ends around 9:22 PM IST on 13 November.",
    },
    {
      q: "Which sign is Mercury retrograde in, in Vedic astrology?",
      a: "In the sidereal zodiac with the Lahiri ayanamsa, this retrograde stays in Tula (Libra), moving back from about 26° to about 11° Tula. Western astrology places it in Scorpio because it uses the tropical zodiac.",
    },
    {
      q: "What does Mercury retrograde mean?",
      a: "It is the period when Mercury appears to move backwards from Earth's point of view. Astrologically, Mercury's themes — communication, contracts, technology, travel and learning — turn toward review and revision rather than new beginnings.",
    },
    {
      q: "Is Mercury retrograde bad?",
      a: "Not necessarily. It is linked with delays and misunderstandings, so care with details helps, but it is also good for reviewing, repairing and reconnecting. Vedic astrology considers retrograde planets strong, not inherently malefic.",
    },
    {
      q: "Can I sign a contract or buy a phone during Mercury retrograde?",
      a: "You can if you need to. Read documents carefully, get terms in writing, and check warranties and return policies. If a decision can wait, many people prefer to wait until after 13 November.",
    },
    {
      q: "Which Rashi is most affected by this Mercury retrograde?",
      a: "Tula (where the retrograde happens) and Mithuna and Kanya (ruled by Mercury) tend to notice it most. Your Lagna, natal Mercury and current dasha decide how strongly it shows up for you personally.",
    },
  ],
};

const freeAiKundli: Post = {
  slug: "free-ai-kundli-online",
  title: "Kundli Kaise Banaye: Details, Steps, Padhna",
  h1: "Janam Kundli Kaise Banaye: Sahi Details, Steps aur Galtiyan",
  description:
    "Janam kundli kaise banaye? Kaunsi details chahiye, step-by-step tarika, galat kundli ki aam galtiyan, 12 bhav ka matlab, aur AI se chart kaise samjhein.",
  keyword: "kundli kaise banaye",
  published: "2026-10-29",
  updated: "2026-12-18",
  intro:
    "Yeh guide Janam Kundli banana aur pehli nazar mein padhna sikhati hai — kaunsi details chahiye, common galtiyan, aur chart ke boxes ka matlab. AI se sawaal poochhna [ask astrologer free](/blog/ask-astrologer-free) mein hai; AI vs pandit [AI astrologer kitna sahi](/blog/ai-astrologer-free-hindi) mein. Tool: [/kundli](/kundli). A Janam Kundli is the starting point of every Vedic astrology reading, but most people get stuck after the chart appears: twelve boxes, planet abbreviations and numbers. This guide focuses on making an accurate chart: which birth details you need, the steps to follow, the mistakes that produce a wrong kundli, and how to ask an AI astrologer to explain the result in plain English, Hindi or Hinglish. If you already have a chart and want to learn to read it, start with our [AI kundli reader guide](/blog/ai-kundli-reader) instead.",
  body: [
    { type: "h2", text: "Short answer: free kundli online kaise banayein?" },
    {
      type: "p",
      text: "Free Janam Kundli ke liye teen cheezein chahiye: janam tarikh, sahi janam samay aur janam sthan. [Janam kundli by date of birth](/kundli) page par yeh details daalein, sign-up ki zaroorat nahi. Samay galat ho to Lagna aur bhav badal sakte hain. Chart ka matlab AI astrologer se Hindi mein poochhne ke liye free account banana hota hai.",
    },
    { type: "h2", text: "What is a Janam Kundli?" },
    {
      type: "p",
      text: "A Janam Kundli (जन्म कुंडली), also called a birth chart or horoscope, is a snapshot of the sky at the exact moment and place you were born. It records which zodiac sign was rising on the eastern horizon (the Lagna), where the Moon was (your Rashi and Nakshatra), and where the other planets were placed across twelve houses.",
    },
    {
      type: "p",
      text: "Vedic astrology (Jyotish) uses the sidereal zodiac, which is aligned with the fixed stars, rather than the tropical zodiac used in Western astrology. The gap between them is called the ayanamsa. Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa, the standard used by most Indian astrologers and almanacs. That is why your Vedic Rashi is often one sign behind the sun sign you read in Western horoscopes.",
    },
    {
      type: "p",
      text: "From this one chart an astrologer reads personality, strengths, career and relationship themes, and — through the dasha system — the timing of life phases. Kundli matching, Manglik checks and Sade Sati are all calculated from the same chart.",
    },

    { type: "h2", text: "What you need to make an accurate kundli" },
    {
      type: "ul",
      items: [
        "Date of birth — fixes where the planets were.",
        "Exact time of birth — decides your Lagna and house positions. The Lagna changes roughly every two hours, so even a 10–15 minute error can shift houses. Use a birth certificate or hospital record if you can.",
        "Place of birth — gives the latitude, longitude and the historical time zone used for the calculation.",
      ],
    },
    {
      type: "p",
      text: "If you do not know your birth time, you can still find your Moon sign, Nakshatra and the signs of the planets. Treat anything about houses or the Lagna as uncertain until you have a reliable time.",
    },

    { type: "h2", text: "How to make your free kundli online on Astrojanta (step by step)" },
    {
      type: "ul",
      items: [
        "Open the [free AI kundli](/kundli) page. No sign-up is needed — guests get 1 free Kundli per day, and a free account gives you more.",
        "Enter your name (optional), date of birth and time of birth. Use 24-hour time carefully, or check AM/PM.",
        "Start typing your birth place and pick the right town from the suggestions, so the correct coordinates and time zone are used.",
        "Generate the chart. In a few seconds you get your Lagna, Rashi, Nakshatra and pada, the planetary table, the North Indian style D1 chart, the Navamsa (D9), your Vimshottari dasha timeline, and Manglik and Sade Sati status.",
        "Check that the basics look right — for example, compare your Moon sign with the [Moon sign and Nakshatra finder](/moon-sign) or an older chart you trust.",
        "To ask questions about the chart, create a free account. The AI astrologer chat needs an account so your chart and conversation can be saved.",
      ],
    },

    { type: "example", example: "kundli", heading: "Ek asli Astrojanta chart: aise dikhta hai output" },
    { type: "h2", text: "The 12 houses of the kundli, explained simply" },
    {
      type: "p",
      text: "Each of the twelve houses (bhavas) governs an area of life. The sign on a house, the planets sitting in it and where its lord is placed all colour that area. In the North Indian chart, the top-centre diamond is always the 1st house; the number written in it is the sign of your Lagna.",
    },
    {
      type: "table",
      head: ["House", "Main themes"],
      rows: [
        ["1st (Lagna)", "Self, body, temperament, overall direction of life"],
        ["2nd", "Family, savings, speech, food habits"],
        ["3rd", "Courage, effort, siblings, communication, short travel"],
        ["4th", "Mother, home, property, vehicles, inner peace"],
        ["5th", "Intelligence, education, children, creativity, romance"],
        ["6th", "Health routines, debts, competition, service, obstacles"],
        ["7th", "Marriage, spouse, partnerships, business deals"],
        ["8th", "Longevity, sudden changes, inheritance, research, the hidden"],
        ["9th", "Fortune, father, teachers, dharma, long journeys"],
        ["10th", "Career, status, public life, karma"],
        ["11th", "Income, gains, friends, networks, fulfilment of wishes"],
        ["12th", "Expenses, losses, foreign lands, sleep, spirituality, moksha"],
      ],
    },
    {
      type: "p",
      text: "A useful habit: when you have a question, first find the house that rules it, then look at that house's sign, any planets inside it, and where its lord sits. For marriage you would study the 7th house and Venus; for career the 10th house, its lord and the Sun and Saturn.",
    },

    { type: "h2", text: "Other parts of your chart worth knowing" },
    {
      type: "ul",
      items: [
        "Rashi and Nakshatra: the Moon's sign and one of 27 lunar mansions. They are used for rashifal, naming, Sade Sati and [Kundli matching](/matching).",
        "Grahas: the nine Vedic planets — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu. An R next to a planet means it was retrograde at birth, which is common and not a defect.",
        "Navamsa (D9): a divisional chart traditionally read for marriage and to judge how strong the D1 planets really are.",
        "Vimshottari dasha: a 120-year sequence of planetary periods that starts from your Moon's Nakshatra. The current mahadasha and antardasha show which planets are 'active' now. See [apni mahadasha kaise dekhein](/blog/vimshottari-mahadasha).",
        "Manglik status: whether Mars falls in certain houses from the Lagna and Moon. Use the [Manglik calculator](/manglik) to see the check and any classical cancellations, and read [Manglik dosha in matching](/blog/manglik-dosha-meaning) before you worry.",
      ],
    },

    { type: "h2", text: "How to read your kundli with the AI astrologer" },
    {
      type: "p",
      text: "This is what makes it an AI kundli rather than just a chart. The [AI astrologer](/ai-astrologer) reads the chart Astrojanta has calculated — it never guesses planetary positions — and answers your questions in plain language, pointing to the houses, lords and dashas behind each answer.",
    },
    {
      type: "p",
      text: "Specific questions get better answers than vague ones. Some good ones to start with:",
    },
    {
      type: "ul",
      items: [
        "Which planets are strongest in my chart, and what does that mean for me?",
        "Explain my Lagna and Moon sign in simple words.",
        "What does my current Mahadasha and Antardasha indicate for career?",
        "Which house rules marriage in my chart, and what is placed there?",
        "Meri shaadi kab hogi aur 7th house mein kya dikh raha hai?",
        "Am I Manglik, and does any cancellation apply?",
      ],
    },
    {
      type: "p",
      text: "Remember what astrology can and cannot do: it describes tendencies and favourable or challenging periods, not guaranteed events. The AI will not replace medical, legal or financial advice, and for major decisions many people also consult an experienced jyotishi.",
    },

    { type: "h2", text: "Kundli kaise dekhe? (कुंडली कैसे देखें — हिंदी में)" },
    {
      type: "p",
      text: "मुफ़्त जन्म कुंडली बनाने के लिए अपनी जन्म तिथि, जन्म का सही समय और जन्म स्थान डालें। कुछ ही सेकंड में आपको लग्न, राशि, नक्षत्र, ग्रहों की स्थिति, नवांश कुंडली और विंशोत्तरी दशा मिल जाएगी।",
    },
    {
      type: "ul",
      items: [
        "लग्न (पहला भाव): आपका स्वभाव, शरीर और जीवन की दिशा।",
        "राशि: जन्म के समय चंद्रमा जिस राशि में था — राशिफल, साढ़े साती और गुण मिलान इसी से देखे जाते हैं।",
        "सातवाँ भाव: विवाह और जीवनसाथी। दसवाँ भाव: करियर और मान-सम्मान।",
        "दशा: इस समय कौन-सा ग्रह सक्रिय है, यह महादशा और अंतर्दशा से पता चलता है।",
      ],
    },
    {
      type: "p",
      text: "कुंडली समझने में मुश्किल हो तो एआई ज्योतिषी से हिंदी या हिंग्लिश में पूछें — जैसे “मेरा करियर कैसा रहेगा?” या “मेरी शादी कब होगी?”। एआई चैट के लिए एक मुफ़्त अकाउंट बनाना होता है।",
    },

    { type: "h2", text: "Common mistakes when making a kundli online" },
    {
      type: "ul",
      items: [
        "Mixing up AM and PM, or entering a rounded time like 12:00 when the real time is unknown.",
        "Choosing the wrong town with the same name — always check the state or country in the suggestion.",
        "Comparing with a chart made in a different system (tropical/Western, or a different ayanamsa) and assuming one is wrong.",
        "Reading one planet in isolation instead of the house, its lord and the current dasha together.",
        "Panicking over a 'dosha'. Manglik and similar checks have classical cancellations and are only one factor.",
      ],
    },

    { type: "h2", text: "Make your free AI kundli now" },
    {
      type: "p",
      text: "Start with your [free AI kundli](/kundli) — no sign-up needed. Planning a marriage? Run [Kundli matching](/matching) for both partners. Then create a free account and ask the [AI astrologer](/ai-astrologer) to explain what your chart says, in the language you are comfortable with.",
    },
  ],
  faqs: [
    {
      q: "Is the AI kundli on Astrojanta free?",
      a: "Yes. Making your Janam Kundli is free and needs no sign-up — guests get 1 free Kundli per day. Chatting with the AI astrologer about your chart needs a free account. An optional Pro plan raises daily limits.",
    },
    {
      q: "What is an AI kundli?",
      a: "It is a Vedic birth chart calculated from an astronomical ephemeris, combined with an AI astrologer that explains it. On Astrojanta the AI only interprets the calculated chart; it does not invent planet positions.",
    },
    {
      q: "Can I get my kundli in Hindi?",
      a: "Yes. The chart shows Hindi sign names, and you can ask the AI astrologer questions in Hindi or Hinglish and get answers in the same language.",
    },
    {
      q: "How do I make a janam kundli online without birth time?",
      a: "Enter your best estimate. Your Moon sign, Nakshatra and planetary signs will usually still be correct, but the Lagna and house positions may not be, so treat house-based readings as uncertain.",
    },
    {
      q: "Kundli kaise dekhe — where should a beginner start?",
      a: "Start with the Lagna (1st house), your Moon sign (Rashi) and the current dasha. Then look at the house that rules your question — the 7th for marriage, the 10th for career — and the planets in it.",
    },
    {
      q: "Is an online kundli as accurate as one made by a pandit?",
      a: "The calculation can be just as accurate if your birth details are correct and the same system (sidereal, Lahiri ayanamsa) is used. Interpretation is where experience matters; the AI explains the chart, and for big decisions you may also consult an experienced astrologer.",
    },
  ],
};

const aiKundliReader: Post = {
  slug: "ai-kundli-reader",
  title: "Kundli Kaise Padhein: 5 Step aur Ek Example",
  h1: "Kundli Kaise Padhein – 5 Step Ka Reading Order, Ek Poora Worked Example aur AI Kundli Reader",
  description:
    "Kundli ban gayi par samajh nahi aa rahi? Ghar, uska swami, karaka aur dasha ka reading order, ek poore sample chart ka example, aur dignity ki table.",
  keyword: "kundli kaise dekhein",
  published: "2026-10-30",
  updated: "2026-12-18",
  intro:
    "Yeh guide ek hi kaam karti hai: aapke saamne jo kundli pehle se bani hui hai, use padhna sikhati hai. Tarika ek chhota reading order hai — pehle sawaal wala bhav, phir us bhav ka swami, phir us vishay ka karaka grah, aur sabse aakhir mein dasha. Neeche yeh order ek table mein hai, phir ek poora worked example jisme ek sample kundli ko shuru se aakhir tak padha gaya hai, aur grah ki taakat (dignity) ki reference table. Chart abhi bani nahi hai to pehle [janam kundli kaise banaye](/blog/free-ai-kundli-online) padhein; woh guide details aur steps par hai, yeh guide padhne par.",
  body: [
    { type: "h2", text: "Yeh guide kiske liye hai (aur kiske liye nahi)" },
    {
      type: "p",
      text: "Astrojanta par kundli se judi teen alag guides hain, aur log aksar galat wali kholkar nirash ho jaate hain. Farak saaf kar lein: [janam kundli kaise banaye](/blog/free-ai-kundli-online) chart banane ke baare mein hai — kaunsi details chahiye, 12 bhav kis vishay ke hain, aur galat chart kyun banti hai. [AI astrologer kya hai](/blog/ai-astrologer-free-hindi) is baare mein hai ki AI chart ko kaise padhta hai aur usse kya poochhein. Aur yeh guide beech ka hissa hai: chart saamne hai, ab usme se jawab kaise nikaalein, apne haath se.",
    },
    {
      type: "p",
      text: "Isliye yahan 12 bhav ki poori list dobara nahi di gayi — woh upar wali guide mein hai. Yahan sirf woh cheez hai jo zyaadatar beginners ke paas nahi hoti: ek fix reading order, aur ek example jisme woh order ek asli dikhne wale chart par chalaya gaya hai.",
    },
    {
      type: "p",
      text: 'Ek naam ka confusion bhi pehle hi hata dein. Kundli aur kundali ek hi shabd ki do spelling hain — कुंडली, Vedic janam chart, jise Janam Patri ya horoscope bhi kehte hain. Kundalini (कुण्डलिनी) bilkul alag cheez hai: yoga aur tantra mein reedh ki haddi ke mool mein soyi hui shakti, jise pranayama aur dhyaan se jagaane ki baat hoti hai. Woh aapke janam ke time se calculate nahi hoti aur uska bhav ya grah se koi lena-dena nahi. Shabd milte-julte hone ki wajah se bahut log "kundalini reader" type karte hain jab unhe kundli padhwani hoti hai.',
    },

    { type: "h2", text: "Kundli padhne ka order: bhav, swami, karaka, dasha" },
    {
      type: "p",
      text: "Poori kundli ek saath padhne ki koshish hi sabse badi galti hai. Anubhavi jyotishi ek sawaal lete hain aur usi ke chaar layer padhte hain. Yahi chaar layer neeche hain, aur baaki poori guide inhi par chalti hai:",
    },
    {
      type: "table",
      head: ["Layer", "Kya dekhna hai", "Kya pata chalta hai"],
      rows: [
        [
          "1. Bhav (house)",
          "Sawaal ka ghar, aur usme baithe grah",
          "Vishay ka maidan — wahan bheed hai, khaali hai, ya shubh grah hain",
        ],
        [
          "2. Bhav ka swami (lord)",
          "Us ghar ka malik grah kis rashi aur kis ghar mein baitha hai",
          "Vishay ki urja kahan ja rahi hai — yeh sabse zyada kaam ki jankari hai",
        ],
        [
          "3. Karaka grah",
          "Vishay ka natural significator (shaadi ke liye Shukra, career ke liye Surya aur Shani)",
          "Vishay ki quality aur style",
        ],
        [
          "4. Dasha",
          "Chal rahi mahadasha aur antardasha ka lord",
          "Timing — upar ki teen cheezein abhi active hain ya nahi",
        ],
      ],
    },
    {
      type: "p",
      text: "Is order ka ek faayda hai jo turant dikhta hai: aap kabhi bhi ek grah ko akela dekh kar faisla nahi karte. Layer 2 lagbhag hamesha layer 1 ko palat deta hai. Khaali 10th house ka matlab 'career nahi' nahi hota — agar 10th ka swami kisi majboot ghar mein baitha hai, to career line saaf ho sakti hai.",
    },

    { type: "h2", text: "Step 1: Lagna aur Lagna lord — poori chart ka lens" },
    {
      type: "p",
      text: "North Indian chart mein upar beech wala diamond hamesha 1st house hota hai, aur usmein likha number aapki Lagna rashi hai (1 = Mesh, 2 = Vrishabh, aur aage isi kram mein 12 = Meen). Lagna sharir, swabhav aur zindagi ki disha dikhata hai. Us Lagna rashi ka swami grah — Lagna lord — poori chart ka sabse zaroori grah hai: woh jis ghar mein baitha hai, wahan aapki urja sabse zyada lagti hai.",
    },
    {
      type: "p",
      text: "Do chhoti practical baatein. Pehli: North Indian chart mein ghar apni jagah par tike rehte hain aur rashi ke number ghoomte hain; South Indian chart mein rashi apni jagah par tiki rehti hain aur Lagna ko 'As' ya ek tirchi lakeer se mark kiya jaata hai. Isliye ek hi kundli ki do tasveerein bilkul alag dikh sakti hain — data wahi hota hai. Doosri: North Indian chart mein ghar anti-clockwise ginte hain (1st ke baad neeche-daayein wala 2nd), aur South Indian mein clockwise. Ginti ulti ho jaaye to poora reading ulta ho jaata hai, isliye chart khol kar pehle 7th house dhoondhein aur confirm karein ki woh 1st ke theek saamne hai.",
    },

    { type: "h2", text: "Step 2: Sawaal ke hisaab se ek hi bhav chunein" },
    {
      type: "p",
      text: "Har sawaal ka apna ghar, apna swami aur apna karaka hota hai. Neeche sabse zyada poochhe jaane wale sawaalon ka router hai — isme se sirf apni line uthayein aur baaki chart ko abhi chhod dein:",
    },
    {
      type: "table",
      head: ["Sawaal", "Mukhya bhav", "Saath mein dekhein", "Karaka grah"],
      rows: [
        ["Naukri aur career", "10th", "6th (daily kaam), 11th (gains)", "Surya, Shani"],
        [
          "Shaadi aur jeevansaathi",
          "7th",
          "2nd (parivaar), Navamsa (D9)",
          "Shukra; parampara mein stree kundli ke liye Guru",
        ],
        ["Paisa aur bachat", "2nd aur 11th", "9th (bhagya), 12th (kharch)", "Guru, Shukra"],
        ["Padhai aur exam", "5th", "9th (higher study), 4th (school)", "Budh, Guru"],
        ["Property aur ghar", "4th", "12th (investment, bahar), 11th", "Mangal, Shukra"],
        ["Videsh ya shifting", "12th", "9th (lambi yatra), 3rd (chhoti yatra)", "Rahu, Chandra"],
        ["Sehat ki pravritti", "6th", "1st (sharir), 8th (lambi bimari)", "Surya, Mangal, Shani"],
        ["Bhai-behan aur himmat", "3rd", "11th", "Mangal"],
      ],
    },
    {
      type: "p",
      text: "Ek hi line par tike rehne ka faayda yeh hai ki jawab specific nikalta hai. Jab log shikayat karte hain ki 'kundli padhi par kuch samajh nahi aaya', to lagbhag hamesha wajah yeh hoti hai ki unhone ek saath baarah ghar padhne ki koshish ki thi.",
    },

    { type: "h2", text: "Step 3: Us bhav ke grah aur unki dignity dekhein" },
    {
      type: "p",
      text: "Ab us ghar mein baithe grah dekhein. Har graha apna swabhav us ghar mein le aata hai: Guru badhata aur bachata hai, Shani der karata aur anushasan deta hai, Mangal urja deta hai aur takraar bhi, Shukra aaram aur rishte, Budh soch aur vyapar, Surya adhikar, Chandra mann, aur Rahu-Ketu apne axis par obsession aur viraag.",
    },
    {
      type: "p",
      text: "Lekin grah ka naam aadha sach hai. Doosra aadha uski dignity hai — woh kis rashi mein baitha hai. Yeh reference table beginners ke paas aksar nahi hoti, isliye poori de rahe hain:",
    },
    {
      type: "table",
      head: ["Graha", "Apni rashi (swa-rashi)", "Uchch (exalted)", "Neech (debilitated)"],
      rows: [
        ["Surya", "Simha", "Mesh", "Tula"],
        ["Chandra", "Kark", "Vrishabh", "Vrishchik"],
        ["Mangal", "Mesh, Vrishchik", "Makar", "Kark"],
        ["Budh", "Mithun, Kanya", "Kanya", "Meen"],
        ["Guru", "Dhanu, Meen", "Kark", "Makar"],
        ["Shukra", "Vrishabh, Tula", "Meen", "Kanya"],
        ["Shani", "Makar, Kumbh", "Tula", "Mesh"],
      ],
    },
    {
      type: "p",
      text: "Rahu aur Ketu ki apni rashi nahi hoti; woh apne sign ke swami aur apne saath baithe grahon jaisa phal dete hain, isliye unhe is table mein nahi rakha gaya (alag-alag paramparayein Rahu ko Vrishabh ya Mithun mein uchch maanti hain, aur ek mat nahi hai).",
    },
    {
      type: "p",
      text: "Do aur cheezein grah ki taakat badalti hain. Ast (combust): koi grah Surya ke bahut paas ho to uska bal kam maana jaata hai. Vakri (retrograde): chart mein grah ke aage R likha hota hai; yeh koi dosh nahi hai, aur kai classical texts vakri grah ko balwaan maante hain. Dono cheezein aapki Astrojanta kundli ki planet table mein saaf likhi hoti hain.",
    },

    { type: "h2", text: "Step 4: Drishti (aspects) jodein" },
    {
      type: "p",
      text: "Ghar khaali ho tab bhi woh akela nahi hota — doosre gharon se grah use dekh rahe hote hain. Saadharan niyam yeh hai ki har grah apne ghar se saatvein ghar ko dekhta hai. Teen grah iske alawa bhi dekhte hain: Mangal apne se 4th aur 8th ko, Guru 5th aur 9th ko, aur Shani 3rd aur 10th ko.",
    },
    {
      type: "p",
      text: "Practically iska matlab yeh hai: khaali 7th house par Guru ki drishti ho to shaadi ka ghar support mein hai; khaali 10th par Shani ki drishti ho to career mein mehnat aur dheemi par pakki tarakki ka pattern padha jaata hai. Drishti dekhe bina khaali ghar ko 'kuch nahi hai' samajh lena beginners ki sabse aam galti hai.",
    },

    { type: "h2", text: "Step 5: Dasha se timing jodein" },
    {
      type: "p",
      text: "Upar ki chaar cheezein batati hain ki chart mein kya likha hai. Dasha batati hai ki woh kab active hoga. Agar aap Shukra ki mahadasha mein hain aur Shukra aapke 7th house ka swami hai, to rishton wale vishay abhi 'on' hain. Dasha kaise nikalti hai, dasha balance kya hota hai aur antardasha ki length kaise ginte hain — yeh poora hisaab [Vimshottari mahadasha kaise nikalein](/blog/vimshottari-mahadasha) mein hai, aur aapki chal rahi dasha aapki [free kundli](/kundli) ki timeline mein seedhi dikh jaati hai.",
    },

    { type: "example", example: "kundli", heading: "Pehle chart dekho: yeh Astrojanta ka asli output" },
    { type: "h2", text: "Ek poora example: sample kundli ko shuru se aakhir tak padhna" },
    {
      type: "p",
      text: "Ab in paanch steps ko ek chart par chalaate hain. Neeche ka chart padhai ke liye banaya gaya ek sample hai, kisi asli vyakti ka nahi. Aap apni kundli saamne rakh kar har step par apne grah daal sakte hain.",
    },
    {
      type: "table",
      head: ["Graha / point", "Rashi", "Bhav (Lagna se)"],
      rows: [
        ["Lagna", "Vrishchik", "1"],
        ["Mangal (Lagna lord)", "Simha", "10"],
        ["Surya", "Kanya", "11"],
        ["Chandra (Hasta nakshatra)", "Kanya", "11"],
        ["Budh", "Tula", "12"],
        ["Shukra", "Tula (swa-rashi)", "12"],
        ["Guru", "Mithun", "8"],
        ["Shani", "Makar (swa-rashi)", "3"],
        ["Rahu", "Vrishabh", "7"],
        ["Ketu", "Vrishchik", "1"],
      ],
    },
    { type: "h3", text: "Pehle Lagna" },
    {
      type: "p",
      text: "Lagna Vrishchik hai, to Lagna lord Mangal hua. Vrishchik ke hisaab se ghar is kram mein baithte hain: 1 Vrishchik, 2 Dhanu, 3 Makar, 4 Kumbh, 5 Meen, 6 Mesh, 7 Vrishabh, 8 Mithun, 9 Kark, 10 Simha, 11 Kanya, 12 Tula. Yeh ek baar likh lena poori reading aasaan kar deta hai, kyunki ab har grah ka ghar seedha pata chal jaata hai.",
    },
    {
      type: "p",
      text: "Mangal — Lagna lord — khud 10th house mein baitha hai, Simha rashi mein, jo uska mitra sign hai. Lagna lord ka 10th mein hona classically ek mazboot yog maana jaata hai: aadmi apni pehchaan kaam se banata hai. Mangal apne ghar se 4th drishti se 1st house ko bhi dekh raha hai, yani career ki urja wapas vyaktitva par bhi lagti hai.",
    },
    { type: "h3", text: "Sawaal: career kaisa rahega?" },
    {
      type: "p",
      text: "Router table ke hisaab se 10th house lenge, uska swami, aur karaka Surya aur Shani. Chaar layer:",
    },
    {
      type: "ul",
      items: [
        "Bhav: 10th house Simha hai aur usme Mangal baitha hai — ek hi grah, aur woh bhi Lagna lord. Yani career ka maidan khaali nahi hai aur usme vyakti khud khada hai.",
        "Swami: 10th ka swami Surya hai, aur woh 11th house (Kanya) mein Chandra ke saath hai. Career ka lord gains aur network ke ghar mein — paisa aur pehchaan kaam ke zariye aur logon ke group ke zariye aati hai. Target-based kaam, bade sangathan, ya team lead karna is pattern mein fit baithta hai.",
        "Karaka: Surya 11th mein hai (theek), aur Shani apni rashi Makar mein 3rd house mein hai. Shani swa-rashi mein hona uske bal ko theek rakhta hai, aur 3rd house mehnat, baar-baar koshish aur communication ka ghar hai. Shani apne ghar se 10th drishti se 12th house ko dekh raha hai, 10th ko nahi — yani is chart mein career par Shani ka seedha dabaav nahi hai.",
        "Dasha: Chandra Hasta nakshatra mein hai, aur Hasta ka swami Chandra hai, isliye janm Chandra mahadasha mein hua. Maan lijiye janm ke samay Chandra dasha ka balance 3 saal 3 mahine tha (yeh hisaab [mahadasha guide](/blog/vimshottari-mahadasha) mein poora kiya gaya hai). Tab kram aisa banta hai — Chandra 3 saal tak, Mangal 3 se 10, Rahu 10 se 28, Guru 28 se 44, Shani 44 se 63.",
      ],
    },
    {
      type: "p",
      text: "Ab in chaaron ko ek saath padhein. Chart kehti hai: career ki line saaf hai, apni mehnat se banti hai, aur uska phal 11th house se — income, network aur bade group — aata hai. 10 se 28 saal ki Rahu mahadasha (Rahu 7th house mein) aksar padhai ke baad career ki shuruaat, partnership aur bahar ki duniya se judne wala daur padhi jaati hai. 28 saal ke baad Guru ki dasha chalti hai, aur yahin ek zaroori baat aati hai.",
    },
    { type: "h3", text: "Woh jagah jahan log reading galat kar dete hain" },
    {
      type: "p",
      text: "Zyaadatar log 'Guru ki mahadasha' sunte hi maan lete hain ki sunehra daur aa gaya. Is chart mein Guru 8th house mein hai. Guru yahan 2nd aur 5th ka swami hai, to vishay paise aur creativity se jude rahenge, par 8th house ka rang alag hai: research, bima aur loan, doosron ka paisa, achanak badlav. Yani 28 se 44 ka daur is chart mein 'automatic luck' nahi, balki gehraai aur karvat wala daur padha jaayega. Yahi wajah hai ki dasha ka naam kabhi akela nahi padha jaata — pehle dekhein ki woh grah kis ghar mein, kis rashi mein aur kaunse gharon ka swami hai.",
    },
    {
      type: "p",
      text: "Isi chart mein ek doosra sawaal lein — shaadi. 7th house Vrishabh hai aur usme Rahu baitha hai; 7th ka swami Shukra apni rashi Tula mein hai, par 12th house mein. Padhne ka tarika yahi rehta hai: 7th mein Rahu rishte mein kuch alag ya apne daayre se bahar ka connection suggest karta hai, Shukra swa-rashi mein hona uski quality achhi rakhta hai, aur 12th mein hona door, videsh ya ekaant se jude theme deta hai. Kis daur mein — yeh dasha batayegi. Is poore vishay par alag se padhna ho to [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein 7th house, Navamsa aur dasha ko saath padhne ka method hai.",
    },
    {
      type: "p",
      text: "Dhyaan dein ki upar ke poore example mein kahin bhi ek fix bhavishyavani nahi ki gayi. Chart pravritti aur daur dikhati hai; event aapke faislon, mehnat aur haalaat se banta hai.",
    },

    { type: "h2", text: "Padhte waqt hone wali 6 galtiyan" },
    {
      type: "ul",
      items: [
        "Ghar ulte ginna. North Indian chart mein anti-clockwise, South Indian mein clockwise. Confirm karne ka sabse aasaan tarika: 7th house hamesha 1st ke theek saamne hota hai.",
        "Bhav ka swami chhod dena. Beginners grah dekh lete hain aur lord bhool jaate hain, jabki lord hi sabse zyada batata hai.",
        "Khaali ghar ko 'kuch nahi' maan lena. Drishti aur lord ke bina khaali ghar ka faisla nahi hota.",
        "Dasha ka naam sun kar nateeja nikaal lena — 'Shani matlab bura, Guru matlab achha'. Upar ke example mein Guru 8th mein tha.",
        "Vedic aur Western rashi mila dena. Ayanamsa ki wajah se aapki Vedic rashi aksar Western sun sign se ek sign peeche hoti hai; detail [rashi kaise pata kare](/blog/rashi-kaise-pata-kare) mein hai.",
        "Ek yog se dar jaana. Manglik ya Sade Sati jaise flags bahut aam hain aur unke apne cancellation rules hain — [Manglik dosha](/blog/manglik-dosha-meaning) aur [Shani Sade Sati](/blog/shani-sade-sati-2026) guides mein poora sandarbh hai.",
      ],
    },

    { type: "h2", text: "AI kundli reader is order ko kaise chalaata hai" },
    {
      type: "p",
      text: "Haath se yeh chaar layer har sawaal par chalana seekhne mein samay lagta hai. Astrojanta ka AI kundli reader yahi cross-referencing aapke liye karta hai, aur uska kaam do saaf hisson mein banta hai: ephemeris se chart ka ganit (Lagna, bhav, nakshatra, Navamsa, dasha) — jisme AI ka koi haath nahi — aur phir [AI astrologer](/ai-astrologer) us calculated chart ko padh kar jawab deta hai, yeh bataate hue ki woh kaunsa ghar, lord ya dasha dekh raha hai.",
    },
    {
      type: "p",
      text: 'Sabse achhe jawab tab aate hain jab aap sawaal isi reading order mein poochhein, jaise: "Mere 10th house ka swami kahan hai aur woh kis ghar ka bhi swami hai?" ya "Meri chal rahi antardasha ka lord mere 7th se kaise juda hai?" Ek hi specific sawaal poochhna ho to [ek free sawaal kaise poochhein](/blog/ask-astrologer-free) mein phrasing ke examples hain, aur AI kitna sahi hota hai yeh [AI astrologer guide](/blog/ai-astrologer-free-hindi) mein imaandari se likha hai.',
    },

    { type: "h2", text: "Hindi mein chhota summary (kundli kaise padhe)" },
    {
      type: "p",
      text: "Chaar layer yaad rakhiye. Pehla: apne sawaal ka ghar chuniye — shaadi ke liye saatvan, naukri ke liye dasvan, paise ke liye doosra aur gyarahvan. Doosra: us ghar ke swami grah ko dhoondhiye aur dekhiye woh kis ghar mein baitha hai; yahi sabse badi jankari deta hai. Teesra: us vishay ka karaka grah dekhiye aur uski rashi se taakat samajhiye. Chautha: apni chal rahi mahadasha aur antardasha dekhiye, kyunki wahi batati hai ki yeh baat abhi chalu hai ya nahi. Isi kram mein chaliye, ek baar mein ek sawaal.",
    },

    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "Kundli padhna yaad karne ka kaam nahi, kram ka kaam hai: bhav, uska swami, karaka, phir dasha — ek sawaal par ek baar. Upar ke sample chart mein isi kram se career ki line, uska phal dene wala ghar, aur Guru ki dasha ka asli rang nikal aaya, bina kisi bhavishyavani ke. Apni chart par chalaane ke liye [free kundli](/kundli) banayein, dasha ka hisaab [mahadasha guide](/blog/vimshottari-mahadasha) se samjhein, aur jahan atkein wahan [AI astrologer](/ai-astrologer) se usi reading order mein sawaal poochhein.",
    },
  ],
  faqs: [
    {
      q: "Kundli padhne ki shuruaat kahan se karein?",
      a: "Apne sawaal se, poori chart se nahi. Pehle sawaal ka ghar chunein (shaadi ke liye 7th, career ke liye 10th), phir us ghar ka swami kahan baitha hai yeh dekhein, phir vishay ka karaka grah, aur sabse aakhir mein chal rahi mahadasha aur antardasha. Ek baar mein ek sawaal.",
    },
    {
      q: "Bhav zyada zaroori hai ya bhav ka swami?",
      a: "Dono, par swami aksar zyada batata hai. Khaali ghar ka matlab 'kuch nahi' nahi hota — agar us ghar ka swami kisi mazboot ghar mein baitha hai ya us par Guru ki drishti hai, to woh vishay chalta hai. Isliye grah dekhne ke baad lord dhoondhna kabhi na chhodein.",
    },
    {
      q: "North Indian aur South Indian kundli mein kya fark hai?",
      a: "Sirf dikhne ka. North Indian chart mein ghar apni jagah tike rehte hain aur rashi ke number ghoomte hain, aur ginti anti-clockwise hoti hai. South Indian chart mein rashi apni jagah tiki rehti hain, Lagna ko mark kiya jaata hai, aur ginti clockwise hoti hai. Data dono mein ek hi hota hai.",
    },
    {
      q: "Khaali ghar ko kaise padhein?",
      a: "Teen cheezein dekhein: us ghar par kis rashi hai, us rashi ka swami kahan baitha hai, aur us ghar par kaunsi drishti pad rahi hai. Har grah apne se 7th ghar ko dekhta hai; Mangal 4th aur 8th ko bhi, Guru 5th aur 9th ko, Shani 3rd aur 10th ko.",
    },
    {
      q: "Grah uchch ya neech hone ka matlab kya hota hai?",
      a: "Uchch (exalted) rashi mein grah apna phal khul kar deta hai, neech (debilitated) mein use sahara chahiye hota hai. Surya Mesh mein uchch aur Tula mein neech, Chandra Vrishabh mein uchch aur Vrishchik mein neech, Mangal Makar mein uchch aur Kark mein neech, Budh Kanya mein uchch aur Meen mein neech, Guru Kark mein uchch aur Makar mein neech, Shukra Meen mein uchch aur Kanya mein neech, Shani Tula mein uchch aur Mesh mein neech. Neech hona akela faisla nahi hai; ghar, lord aur dasha saath padhein.",
    },
    {
      q: "Chart mein grah ke aage R likha ho to kya matlab hai?",
      a: "R ka matlab hai ki janm ke samay woh grah vakri (retrograde) tha. Yeh bahut aam hai aur koi dosh nahi. Kai classical texts vakri grah ko balwaan maante hain; uska phal uske ghar, rashi aur jin gharon ka woh swami hai, usi se padha jaata hai.",
    },
    {
      q: "Ek ghar mein teen-chaar grah ek saath hon to kaise padhein?",
      a: "Pehle dekhein ki woh grah aapas mein mitra hain ya shatru, aur unme se kaunsa us rashi mein sabse behtar dignity mein hai. Phir dekhein ki unme se kitne shubh gharon ke swami hain. Bheed wala ghar us vishay ko zindagi mein bada bana deta hai — zaroori nahi ki achha ya bura; bas vyast.",
    },
    {
      q: "Kundalini reader aur kundli reader ek hi cheez hai?",
      a: "Nahi. Kundli (ya kundali) aapki janam tarikh, samay aur jagah se bani Vedic chart hai. Kundalini yoga ka ek alag vishay hai — reedh ke mool mein soyi hui shakti — aur woh chart se padhi nahi jaati. Jo log 'kundalini reader AI' search karte hain, unme se zyadatar ko asal mein kundli padhwani hoti hai.",
    },
    {
      q: "Janm samay pata na ho to kitna padha ja sakta hai?",
      a: "Chandra rashi, nakshatra aur grahon ki rashi aam taur par theek rahti hain, par Lagna aur ghar badal jaate hain. Yani is guide ka layer 3 (karaka ki dignity) kaam karega, par layer 1 aur 2 (bhav aur bhav ka swami) bharosemand nahi honge. Pehle janm samay confirm karein, phir ghar wali reading karein.",
    },
  ],
};

const askAstrologerFree: Post = {
  slug: "ask-astrologer-free",
  title: "Ask Astrologer Free: Sawaal Kaise Poochein",
  h1: "Ask an Astrologer Free – Get One Question Answered Instantly",
  description:
    "Ek hi sawaal poochhna hai? Use aise likhiye ki chart-based jawab mile: shaadi, career aur paisa ke sample sawaal, aur free jawab ki seemayein.",
  keyword: "ask astrologer free",
  published: "2026-10-31",
  updated: "2026-12-18",
  intro:
    "Yeh guide batati hai free AI astrologer se sahi sawaal kaise poochhein — vague sawaal kyun kam kaam aate hain, aur chart-based question kaise banaye. AI kitna sahi hai, yeh [AI astrologer kitna sahi](/blog/ai-astrologer-free-hindi) mein hai; kundli kaise banaye [free AI kundli](/blog/free-ai-kundli-online) mein. Chat tool: [/ai-astrologer](/ai-astrologer). Most people who want to ask an astrologer free have just one burning question: When will I get married? Will this job change work out? Is this a good year for money? Traditionally you would book a paid consultation or wait days for a reply. Today you can ask the question online and get an instant answer grounded in your own Vedic birth chart. This guide explains how free astrology questions actually work, how to phrase your question so the answer is genuinely useful, sample questions for common topics, and what a free answer can and cannot tell you. This page is about getting one good answer; for how AI astrologers work, how accurate they are and how they handle your privacy, see our [AI astrologer guide](/blog/ai-astrologer-free-hindi). When you are ready, you can [ask the AI astrologer](/ai-astrologer) directly.",
  body: [
    { type: "h2", text: "Can you really ask an astrologer for free?" },
    {
      type: "p",
      text: 'Yes, but it helps to know what "free" usually means. Many astrology apps advertise a free first question and then switch to per-minute billing once the chat starts. Others give a generic sun-sign answer that is the same for millions of people. A useful free answer has to be based on your own chart, which means the astrologer (human or AI) needs your date, time and place of birth.',
    },
    {
      type: "p",
      text: "On AstroJanta, the reading starts from a real chart. Your [free kundli](/kundli) is calculated with an astronomical ephemeris and the Lahiri ayanamsa, and the AI astrologer explains that chart in plain language. You can ask in English, Hindi or Hinglish. The chat needs a free account, with no card and no per-minute charges, so you can ask your question and read the answer at your own pace.",
    },

    { type: "example", example: "kundli", heading: "Jawab kisi chart se shuru hota hai: yeh example" },
    { type: "h2", text: "How an instant astrology answer works" },
    {
      type: "p",
      text: "When you ask a question, a good Vedic reading always follows the same logic, whether it is done by a pandit or by software:",
    },
    {
      type: "ul",
      items: [
        "Build the chart: The Lagna (ascendant), the 12 houses and the positions of the 9 grahas are calculated from your birth details.",
        "Find the relevant house: Each question maps to specific houses: the 7th for marriage, the 10th for career, the 2nd and 11th for money, the 6th for health and disputes, the 4th for property and home.",
        "Judge the house lord and the karaka: The planet that rules the house, and the natural significator (Venus for marriage, Saturn and the Sun for career, Jupiter for children and wisdom), show how strong the promise is.",
        "Check timing: The running Vimshottari mahadasha and antardasha, plus major transits of Saturn and Jupiter, show when a promise is likely to activate.",
      ],
    },
    {
      type: "p",
      text: "The AI astrologer does these steps in seconds and then explains them in everyday language. That is why the answer feels instant: the calculation is automatic, and the interpretation follows established Vedic rules rather than guesswork. If you want to understand the chart yourself first, our guide on [how to read your kundli with an AI kundli reader](/blog/ai-kundli-reader) walks through the houses and planets step by step.",
    },

    { type: "h2", text: "How to phrase your question for the best answer" },
    {
      type: "p",
      text: "The quality of the answer depends heavily on the question. Vague questions produce vague answers. A few simple habits make a big difference:",
    },
    {
      type: "ul",
      items: [
        'Be specific: "Will I change jobs in the next 12 months?" is far better than "Tell me about my career."',
        'Add a time frame: Astrology works through dashas and transits, so a window such as "this year" or "before 2028" lets the reading focus on timing.',
        "Give context: Mention whether you are studying, employed, married or running a business. The same chart reads differently at 19 and at 45.",
        "Ask one thing at a time: Combining marriage, career and health in one message spreads the answer thin. Ask, read, then follow up.",
        "Use an accurate birth time: The Lagna changes roughly every two hours, and house-based answers depend on it. If your time is uncertain, say so.",
      ],
    },

    { type: "h2", text: "Sample questions you can ask for free" },
    {
      type: "table",
      head: ["Topic", "Example question", "What the astrologer checks"],
      rows: [
        [
          "Marriage",
          "When is a good period for my marriage?",
          "7th house and lord, Venus, Navamsa (D9), current dasha",
        ],
        ["Love & compatibility", "Are my partner and I a good match?", "Gun Milan score, Manglik status, Moon signs"],
        ["Career", "Is this a good year to switch jobs?", "10th house and lord, Saturn, Sun, running antardasha"],
        ["Money", "Will my finances improve this year?", "2nd and 11th houses, Jupiter, dhana yogas"],
        [
          "Education",
          "Which field suits me: science, commerce or arts?",
          "4th, 5th and 9th houses, Mercury and Jupiter",
        ],
        ["Foreign travel", "Do I have chances of settling abroad?", "12th and 9th houses, Rahu, related dashas"],
      ],
    },
    {
      type: "p",
      text: "For relationship questions, it often helps to run the numbers first. Use [kundli matching](/matching) to see the 36-point Gun Milan score and the [Manglik check](/manglik) to see whether Mangal dosha is present, then ask the AI astrologer to explain what those results mean for your situation.",
    },

    { type: "h2", text: "Free AI astrologer vs paid human astrologer" },
    {
      type: "p",
      text: "Both have a place. A free AI astrologer is ideal for quick, specific questions and for understanding your own chart. It is available at any hour, never rushes you, gives consistent answers based on the same chart data, and does not push expensive remedies. An experienced human astrologer can add intuition, ask follow-up questions about your life story and handle complex family situations in a longer consultation.",
    },
    {
      type: "p",
      text: "A sensible approach is to start free. Generate your chart, ask your main question, and see whether the explanation resonates. If you then want a paid consultation, you will arrive with a clear understanding of your Lagna, dasha and key houses, which makes any paid session far more productive.",
    },

    { type: "h2", text: "What a free astrology answer cannot do" },
    {
      type: "p",
      text: "Astrology describes tendencies and timing, not guaranteed outcomes. Treat any reading, free or paid, as guidance for reflection rather than a final verdict. Be cautious of anyone who predicts certain disaster, demands money for urgent remedies, or tells you to make medical, legal or financial decisions purely from a chart. For those matters, a qualified doctor, lawyer or financial adviser should always come first.",
    },
    {
      type: "ul",
      items: [
        "It cannot replace professional medical, legal or financial advice.",
        "It is only as accurate as your birth time. A wrong time can shift the Lagna and every house.",
        "It cannot remove your free will. Charts show favourable and difficult periods; your choices shape the result.",
      ],
    },

    { type: "h2", text: "Ask your question in three steps" },
    {
      type: "ul",
      items: [
        "Step 1: Make your chart: Enter your birth date, time and place on the [free kundli page](/kundli). Guests get 1 free kundli per day without signing up.",
        "Step 2: Create a free account: The AI astrologer chat needs a free account so it can save your birth profile and your conversation.",
        "Step 3: Ask one clear question: Open the [AI astrologer](/ai-astrologer), type your question with a time frame, and follow up as needed.",
      ],
    },
    {
      type: "p",
      text: "The matching, Manglik and Moon sign tools give guests 3 free tries a day each, so you can explore your chart before you even sign up. And if your question is about timing right now, our guide to [Mercury retrograde 2026](/blog/mercury-retrograde-2026) explains what the current transit means for each Moon sign. For a fuller overview of what an online chart includes, read [free AI kundli online](/blog/free-ai-kundli-online).",
    },

    { type: "h2", text: "Muft mein astrologer se sawal kaise poochein" },
    {
      type: "p",
      text: 'Sabse pehle apni sahi janam tithi, samay aur sthan se kundli banaiye. Phir free account bana kar AI astrologer se ek saaf sawal poochiye, jaise "Meri shaadi ka yog kab hai?" ya "Kya is saal naukri badalna theek rahega?". Sawal mein samay seema jodiye, taaki jawab dasha aur gochar ke hisaab se mil sake. AstroJanta Hindi, Hinglish aur English teeno mein jawab deta hai.',
    },
  ],
  faqs: [
    {
      q: "Can I ask an astrologer a question for free?",
      a: "Yes. On AstroJanta you can ask the AI astrologer questions free with a free account, with no card or per-minute charges. Answers are based on your own Vedic birth chart, not just your sun sign.",
    },
    {
      q: "How do I get an instant answer to my astrology question?",
      a: "Generate your kundli with your birth date, time and place, then ask the AI astrologer one specific question with a time frame. The chart is calculated automatically, so the answer appears within seconds.",
    },
    {
      q: "Do I need my exact birth time to ask a question?",
      a: "An exact time gives the best results because the Lagna and houses depend on it. Without it, Moon sign, Nakshatra and planetary sign readings are usually still reliable, but house-based answers such as marriage or career timing are less certain.",
    },
    {
      q: "Is a free AI astrologer accurate?",
      a: "The accuracy depends on the chart calculation and your birth time. AstroJanta uses an astronomical ephemeris with the Lahiri ayanamsa and the AI explains that data using standard Vedic rules. Treat any reading as guidance rather than a guaranteed prediction.",
    },
    {
      q: "Can I ask my question in Hindi or Urdu?",
      a: "You can ask in Hindi, Hinglish or English and the AI astrologer replies in the same language. Roman Urdu questions are generally understood as well.",
    },
    {
      q: "What questions can I ask an astrologer?",
      a: "Common questions are about marriage timing, compatibility, career changes, finances, education, foreign travel and the effect of the current dasha or transits. Specific questions with a time frame get the most useful answers.",
    },
  ],
};

const kundliMilanOnlineFree: Post = {
  slug: "kundli-milan-online-free",
  title: "Kundli Milan Kaise Karein: 36 Gun Ka Matlab",
  h1: "Kundli Milan Kaise Karein: 36 Gun, 8 Koot aur Score Ka Matlab",
  description:
    "Kundli milan kaise karein? 8 koot aur 36 gun ka matlab, kitne gun achhe hain, Nadi-Bhakoot dosha, Manglik aur parihar — step by step, saral bhasha mein.",
  keyword: "kundli milan kaise karein",
  published: "2026-11-01",
  updated: "2026-12-18",
  shortAnswer: {
    heading: "Short answer: kundli milan kaise hota hai?",
    text: "Kundli milan (Ashtakoot gun milan) mein ladke aur ladki ki Chandra rashi aur nakshatra se 8 koot milaaye jaate hain, jinke kul 36 gun hote hain. 18 se kam gun paramparik roop se theek nahi maane jaate, 18–24 average aur 25–32 bahut achha. Score ke saath Nadi, Bhakoot aur Manglik alag se zaroor dekhein.",
  },
  intro:
    "Yeh guide 36 gun ka matlab padhati hai — aath kootas kya check karte hain, score bands kaise padhein, aur Nadi/Bhakoot zero aaye to kya. Step-by-step DOB se milan [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) mein hai; naam ya janmakshar se andaza alag pages par hain. In most Indian families, the first serious step after a rishta is suggested is not the meeting over chai, it is the kundli milan. Parents in Delhi, Jaipur, Lucknow, Pune, Chennai and Kolkata still send the boy's and girl's birth details to a trusted pandit and wait anxiously for one number: how many gun matched out of 36. Today you can do the same kundli matching online free in a few seconds. This guide explains how gun milan works, what each of the eight kootas means, which score is considered good for shaadi, how Nadi dosha, Bhakoot dosha and Manglik dosha are judged, and how to read the result sensibly. When you are ready, open the [free kundli matching tool](/matching) and enter both birth details.",
  body: [
    { type: "h2", text: "What is kundli milan (gun milan)?" },
    {
      type: "p",
      text: "Kundli milan, also called gun milan, kundli matching or horoscope matching, is the Vedic method of checking compatibility between a bride and groom before marriage. The most widely used system in North and Central India is Ashtakoot milan, which compares eight aspects (koota) of the two charts. Each koota carries a fixed number of points called gun or guna, and together they add up to 36. South India often uses the Dashakoot (ten porutham) system, which looks at similar factors with different weights.",
    },
    {
      type: "p",
      text: "Ashtakoot matching is based mainly on the Moon: the Moon sign (rashi) and the birth star (nakshatra) of each person. The Moon represents the mind and emotions in Jyotish, so the matching essentially asks whether two minds, temperaments and family lives will sit comfortably together. That is why a correct date and place of birth matter most, and why an accurate birth time also helps when the Moon is near the end of a nakshatra or sign.",
    },

    { type: "h2", text: "The Ashtakoot 36 guna table" },
    {
      type: "p",
      text: "Here are the eight kootas, their maximum points and what each one checks. The higher kootas carry more weight because traditional texts consider them more important for a long, healthy marriage.",
    },
    {
      type: "table",
      head: ["Koota", "Max gun", "What it checks"],
      rows: [
        [
          "Varna",
          "1",
          "Spiritual and ego compatibility, based on the Moon sign's varna (Brahmin, Kshatriya, Vaishya, Shudra)",
        ],
        ["Vashya", "2", "Mutual attraction and who influences whom in the relationship"],
        ["Tara (Dina)", "3", "Health, wellbeing and fortune, counted from one nakshatra to the other"],
        ["Yoni", "4", "Physical and intimate compatibility, using the animal symbol of each nakshatra"],
        ["Graha Maitri", "5", "Mental wavelength and friendship between the Moon sign lords"],
        ["Gana", "6", "Temperament: Deva (divine), Manushya (human) or Rakshasa (fierce)"],
        ["Bhakoot (Rashi)", "7", "Love, family welfare and finances, from the relative position of the Moon signs"],
        ["Nadi", "8", "Health, genes and progeny, from the Adi, Madhya or Antya nadi of the nakshatra"],
        ["Total", "36", "Overall Ashtakoot compatibility score"],
      ],
    },
    {
      type: "p",
      text: "Notice that Nadi (8) and Bhakoot (7) together carry 15 of the 36 points. That is why a match can look average overall but still be flagged by a pandit: a zero in Nadi or Bhakoot is treated as a dosha, not just a low score.",
    },
    {
      type: "p",
      text: "Har koot ka apna detailed guide hai, with full tables and scoring: [Varna koota](/blog/varna-koota-meaning), [Tara koota](/blog/tara-koota), [Yoni koota](/blog/yoni-koota), [Graha Maitri](/blog/graha-maitri), [Gana dosha](/blog/gana-dosha), [Bhakoot dosha](/blog/bhakoot-dosha) and [Nadi dosha](/blog/nadi-dosha). If you only want to know whether your total is enough, read [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye).",
    },

    { type: "example", example: "gunMilan", heading: "Do asli matches: Astrojanta matching ka output" },
    { type: "h2", text: "What gun milan score is good for marriage?" },
    {
      type: "p",
      text: "The traditional rule of thumb used across India is simple:",
    },
    {
      type: "ul",
      items: [
        "Below 18 gun: Not recommended in classical practice. Most families look for strong remedies or prefer another match.",
        "18 to 24 gun: Acceptable or average. The marriage can work well, especially if Nadi and Bhakoot are clear and the individual charts are strong.",
        "25 to 32 gun: Very good match. This is the range most families are happy with.",
        "33 to 36 gun: Excellent on paper, though very rare. Even here, astrologers still check the 7th house and Manglik status.",
      ],
    },
    {
      type: "p",
      text: "So 18 out of 36 is the minimum that is generally accepted. But the number alone is never the full story. A 28-gun match with Nadi dosha can be more worrying to a pandit than a 21-gun match with all major kootas clear. Experienced astrologers always read the score together with the doshas and with each person's own [kundli](/kundli).",
    },

    { type: "h2", text: "Nadi dosha: why 0 in Nadi worries families" },
    {
      type: "p",
      text: "Every nakshatra belongs to one of three nadis: Adi (Vata), Madhya (Pitta) or Antya (Kapha). If the bride and groom share the same nadi, Nadi koota scores 0 out of 8 and this is called Nadi dosha. Traditionally it is linked with health problems and difficulties with children, which is why it is taken very seriously in shaadi ke liye kundli matching. The full nakshatra-wise table is in our [Nadi dosha guide](/blog/nadi-dosha).",
    },
    {
      type: "p",
      text: "Classical texts also give exceptions (parihar). Nadi dosha is commonly considered cancelled when both partners have the same rashi but different nakshatras, the same nakshatra but different rashis, or the same nakshatra but different charanas (padas). Many astrologers also consider the dosha reduced if the rashi lords are friends or the same planet. Remedies traditionally suggested include Nadi dosha nivaran puja and Maha Mrityunjaya jaap, but whether a remedy is needed should be decided after a full chart reading, not from the score alone.",
    },

    { type: "h2", text: "Bhakoot dosha: the 6-8, 9-5 and 2-12 positions" },
    {
      type: "p",
      text: "Bhakoot koota compares the positions of the two Moon signs. If the signs are 6th and 8th (shadashtak), 9th and 5th (navpancham) or 2nd and 12th (dwirdwadash) from each other, Bhakoot scores 0 out of 7 and Bhakoot dosha is formed. It is traditionally associated with friction, financial strain or distance in the family. See the [Bhakoot dosha guide](/blog/bhakoot-dosha) for the rashi-pair table.",
    },
    {
      type: "p",
      text: "Like Nadi dosha, Bhakoot dosha is often considered cancelled when the lords of both Moon signs are the same planet (for example Aries and Scorpio, both ruled by Mars) or are natural friends, or when Nadi koota scores full points. This is one of the most common reasons a pandit says the match is fine even though the online score dropped by seven points.",
    },

    { type: "h2", text: "Manglik matching (Mangal dosha)" },
    {
      type: "p",
      text: "Manglik dosha, or Mangal dosha, is checked separately from the 36 gun. A person is usually called Manglik when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house from the Lagna (and many astrologers also check from the Moon and Venus). Mars in these houses is believed to bring heat and conflict into married life.",
    },
    {
      type: "ul",
      items: [
        "Manglik with Manglik: The most common solution. When both partners are Manglik, the dosha is generally considered to cancel out.",
        "Manglik with non-Manglik: Traditionally avoided, unless the dosha is weak or cancelled in the Manglik person's chart.",
        "Cancellation: Mars in its own sign (Aries, Scorpio) or exalted (Capricorn), aspects from Jupiter, and certain sign placements are classic cancellations. Many astrologers also consider the effect reduced after age 28.",
      ],
    },
    {
      type: "p",
      text: "Before you worry about Mangal dosha, check it properly. Use the free [Manglik dosha calculator](/manglik) for both partners, then compare the results with the gun milan score.",
    },

    { type: "h2", text: "How to do kundli milan online free on AstroJanta" },
    {
      type: "ul",
      items: [
        "Collect birth details: Date of birth, time of birth and place of birth (city and state) for both the ladka and the ladki. Birth certificates or hospital records are most reliable.",
        "Open the matching tool: Go to the [ashtakoot milan](/matching) tool and enter both sets of details.",
        "Read the score: You will see each koota, the total out of 36 and any Nadi or Bhakoot dosha.",
        "Check Manglik status: Run the [Mangal dosha calculator](/manglik) for both, since it is not part of the 36 gun.",
        'Ask follow-up questions: Use the [AI astrologer](/ai-astrologer) to ask in Hindi, Hinglish or English, for example "Kya Nadi dosha cancel ho raha hai?" or "Shaadi ke baad finances kaise rahenge?"',
      ],
    },
    {
      type: "p",
      text: "Date, time and place — why they matter for the Moon nakshatra, and what to do when birth time is unknown — are walked through step by step in [gun milan by date of birth](/blog/gun-milan-by-date-of-birth).",
    },
    {
      type: "p",
      text: "If you want to understand each person's chart on its own (the 7th house, Venus, Navamsa and the current dasha), read our guide on [using an AI kundli reader](/blog/ai-kundli-reader). A strong individual chart can support an average match, and a weak 7th house can strain even a high score.",
    },

    { type: "h2", text: "Birth time and IST: a small detail that matters" },
    {
      type: "p",
      text: "Indian birth times are recorded in Indian Standard Time (IST, UTC+5:30), and AstroJanta treats times entered for Indian cities as IST. For older births, note that India briefly used war-time adjustments in the 1940s and 1960s, and families abroad (NRIs in the US, UK, Canada or the Gulf) should enter the local time and city of birth, not the IST equivalent. The Moon moves about one nakshatra pada every six hours, so an error of a few hours can occasionally change Tara, Yoni, Gana or even Nadi.",
    },

    { type: "h2", text: "Kundli milan in Indian wedding tradition" },
    {
      type: "p",
      text: "Gun milan is usually the step before the roka or sagai. Once the kundlis match, families move on to choosing a shubh muhurat for the wedding. North Indian weddings typically cluster after Dev Uthani Ekadashi and Tulsi Vivah in November, through the winter season, and again around Basant Panchami and Akshaya Tritiya. Weddings are traditionally avoided during Kharmas (roughly mid-December to mid-January), Pitru Paksha and Chaturmas. Whether you are in Mumbai, Bengaluru, Hyderabad, Ahmedabad, Patna or Varanasi, the sequence is broadly the same: kundli milan, family meeting, roka, then muhurat.",
    },
    {
      type: "p",
      text: "Love marriages are increasingly common, and many couples now run kundli matching themselves to reassure their parents. In those cases, the most useful thing an online report can do is explain the doshas and their cancellations clearly so the conversation at home is based on facts rather than fear.",
    },

    { type: "h2", text: "What kundli matching cannot tell you" },
    {
      type: "p",
      text: "Gun milan is a traditional filter, not a verdict on two people. It does not measure values, communication, education, finances or how families treat each other. Many happy marriages have modest scores, and high scores do not guarantee harmony. Use the result as one input alongside meeting each other, talking openly and, if needed, consulting an experienced astrologer for the full charts.",
    },
    {
      type: "p",
      text: "Milan theek lage aur shaadi ki tareekh chunni ho, to [vivah muhurat 2027](/blog/vivah-muhurat-2027) mein mahine-wise shubh tarikhein hain, aur [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein January ki 8 tarikhein (jin par Drik Panchang aur GaneshaSpeaks dono sehmat hain) alag se di gayi hain.",
    },
    {
      type: "p",
      text: "Aur agar abhi rishta hi nahi aaya hai, to milan ka sawaal baad ka hai — pehle ka sawaal yeh hai ki aapki apni kundli mein shaadi ka daur kab khulta hai. Uske liye 7th house, Shukra-Guru, Navamsa aur dasha ko ek worksheet par rakhkar window nikaali jaati hai; poora tarika [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein hai.",
    },
  ],
  faqs: [
    {
      q: "How many gun should match for marriage?",
      a: "At least 18 out of 36 gun is the traditional minimum. 18 to 24 is average, 25 to 32 is very good and above 32 is excellent. Always also check Nadi dosha, Bhakoot dosha and Manglik status.",
    },
    {
      q: "Can I do kundli milan online free by date of birth?",
      a: "Yes. Enter the date, time and place of birth for both partners in Astrojanta's free [kundli matching](/matching) tool to get the 36 guna score, each koota and any doshas instantly. The step-by-step walkthrough is in [gun milan by date of birth](/blog/gun-milan-by-date-of-birth).",
    },
    {
      q: "Can kundli matching be done by name only?",
      a: "Name-based matching uses the first syllable to guess the nakshatra, which is only a rough approximation. Matching by date, time and place of birth is far more accurate and is what pandits recommend.",
    },
    {
      q: "Is Nadi dosha always bad?",
      a: "Not always. Nadi dosha is traditionally considered cancelled if both have the same rashi but different nakshatras, the same nakshatra but different rashis, or the same nakshatra in different padas. A full chart reading decides how serious it is.",
    },
    {
      q: "What if only one partner is Manglik?",
      a: "Traditionally a Manglik is matched with another Manglik. If only one is Manglik, astrologers check whether the dosha is cancelled, for example by Mars in its own or exalted sign or Jupiter's aspect, before advising remedies.",
    },
    {
      q: "Is 36 gun milan a perfect match?",
      a: "36 out of 36 is extremely rare and looks perfect on paper, but astrologers still check the 7th house, Navamsa and Manglik dosha. The score is a guide, not a guarantee.",
    },
    {
      q: "Which time zone should I use for birth time?",
      a: "Use the local time of the birthplace. For births in India that is IST (UTC+5:30). If you were born abroad, enter the local time and city rather than converting to IST.",
    },
    {
      q: "Can I ask questions about my match in Hindi?",
      a: 'Yes. The AstroJanta AI astrologer understands Hindi, Hinglish and English, so you can ask questions like "Hamari kundli mein Bhakoot dosha hai kya?" and get an answer based on both charts.',
    },
  ],
};

const manglikDoshaMeaning: Post = {
  slug: "manglik-dosha-meaning",
  title: "Manglik Dosha Matching: Kab Shaadi Safe Hai?",
  h1: "Manglik Dosha Meaning – Mangal Dosh, Kuja Dosha, Which Houses Count, Anshik vs High Manglik, Cancellation Rules, the Age 28 Belief and Upay",
  description:
    "Manglik ladka, non-manglik ladki — kab shaadi theek hai? Mangal dosh ke 6 ghar, parihar (cancellation) rules, age 28 myth, upay and a free Manglik check.",
  keyword: "manglik dosha meaning",
  published: "2026-11-02",
  updated: "2026-12-04",
  shortAnswer: {
    heading: "Short answer: Manglik dosha kya hai?",
    text: "Manglik (Mangal) dosha tab maana jaata hai jab Mangal kundli ke 1st, 2nd, 4th, 7th, 8th ya 12th ghar mein ho. Astrojanta Mangal ko Lagna se aur Chandra se — dono se — ginta hai; kuch paramparayein Shukra (Venus) se bhi ginti hain. Yeh 36 gun ka hissa nahi hai. Kayi parihar (cancellation) rules hain, aur dono partner milti-julti strength ke Manglik hon to dosh aam taur par cancel maana jaata hai.",
  },
  intro:
    '"Ladki Manglik hai" is probably the most anxious sentence in an Indian rishta conversation. In many families, the moment a pandit says mangal dosh (मंगल दोष), the mood in the room changes and a good match is quietly dropped. Yet Manglik dosha — मांगलिक दोष, Kuja dosha in the South, Bhaum dosha in older books — is one of the most misunderstood ideas in Vedic astrology. Mars falls in one of the so-called Manglik houses in roughly half of all charts, traditions disagree about which houses even count, and the same tradition lists a long set of conditions under which the dosha is considered weak or cancelled. This guide explains what Manglik dosha actually means, how it is calculated from the Lagna, the Moon and Venus, how high Manglik differs from anshik Manglik, which cancellation rules are commonly used, whether the dosha really ends at 28, and which remedies are traditionally followed — in calm language, with no fear and no guarantees. If you only want to know "main Manglik hoon ya nahi", start with the free [Manglik dosha calculator](/manglik).',
  body: [
    {
      type: "p",
      text: "Written in plain English, with the Hinglish words families actually use during matching: mangal dosh, manglik, anshik, parihar, nivaran, upay, rishta.",
    },

    { type: "h2", text: "Manglik dosha kya hai? (What Mangal dosh means)" },
    {
      type: "p",
      text: "Manglik dosha is a condition in the birth chart created by the position of Mars — Mangal. In Jyotish, Mars is the karaka of energy, courage, ambition, anger, property, siblings and physical drive; it is the commander of the planetary cabinet, not a gentle planet. When Mars occupies certain houses connected with self, family, home, partnership and shared life, traditional astrologers read its heat as intensity in married life: impatience, arguments, strong egos or delays. A person whose chart has that placement is called Manglik, or simply mangli in everyday speech.",
    },
    {
      type: "p",
      text: 'One structural point explains a lot of the confusion around this topic, and it is rarely spelled out. Nadi, Bhakoot and Gana doshas describe a pair — the same girl can have Nadi dosha with one boy and a clean score with the next, because those are comparisons. Manglik dosha is different: it describes a single chart. You are Manglik or you are not, independently of whom you marry. Matching then compares the two statuses, which is why the question in a rishta is never just "is she Manglik" but "are both Manglik, and how strongly".',
    },
    {
      type: "p",
      text: "Mangal dosh is also checked separately from the 36 gun of Ashtakoot matching. It is not one of the eight kootas and it does not change the gun total, which is exactly why a couple can score 28 of 36 and still be told that the Manglik position needs discussion. Our guide to [kundli milan online free](/blog/kundli-milan-online-free) covers the gun milan side; this article deals only with Mars.",
    },
    {
      type: "p",
      text: "A note on sources, since this matters for how much weight to give any single rule. The Ashtakoot kootas come from a well-documented classical framework, but most of what is taught about Manglik dosha today — the house list, the grading into high and partial, the cancellation lists — reaches us through regional practice and modern matching manuals rather than one agreed text. That is why reputable astrologers and reputable websites genuinely differ on the details. Everything below is presented as traditional practice in common use, not as a verdict about anyone's marriage.",
    },

    { type: "h2", text: "Manglik meaning in Hindi (मांगलिक दोष का मतलब)" },
    {
      type: "p",
      text: 'The word dosha (दोष) is usually translated as "defect" or "blemish", and that translation causes real harm. In this context it refers to a configuration in a chart that the tradition flags for attention — not a flaw in a person. Calling someone "mangli" as though it were a character certificate is a misuse of the term. Here are the words you will hear during a rishta conversation and what each one means:',
    },
    {
      type: "ul",
      items: [
        "मंगल (Mangal) — the planet Mars. Also Bhaum, Kuja, Angaraka in older and regional usage.",
        "मांगलिक / मंगली (manglik / mangli) — a person whose chart has Mars in one of the six houses listed below.",
        "मंगल दोष / मांगलिक दोष (mangal dosh) — the placement itself. Kuja dosha is the same idea in Telugu, Tamil and Kannada-speaking regions; Chovva dosham in Kerala.",
        "अंशिक (anshik) — partial, i.e. a mild form of the dosha.",
        "परिहार / भंग (parihar / bhang) — cancellation: conditions under which the dosha is considered not to apply.",
        "निवारण / उपाय (nivaran / upay) — remedy: a traditional practice followed when the dosha is considered strong.",
        "कुंभ विवाह (Kumbh vivah) — the symbolic pot or tree marriage performed in some communities before the real wedding.",
      ],
    },
    {
      type: "p",
      text: "The body of this guide is in English, but the concepts map one to one onto the Hindi terms above, so you can take any section straight into a family conversation.",
    },

    { type: "h2", text: "Which houses make a person Manglik? (1, 2, 4, 7, 8, 12)" },
    {
      type: "p",
      text: "Mars is considered to cause Manglik dosha when it sits in the 1st, 2nd, 4th, 7th, 8th or 12th house. Each of these houses touches some part of married or domestic life, which is the logic behind the list:",
    },
    {
      type: "table",
      head: ["House", "Area of life", "Traditional concern with Mars here"],
      rows: [
        ["1st (Lagna)", "Self, temperament, body", "Short temper, dominating nature, impatience with the partner"],
        ["2nd", "Family, speech, accumulated wealth", "Harsh speech, friction with in-laws, money disputes"],
        ["4th", "Home, mother, peace of mind", "Lack of domestic peace, frequent shifting, property disputes"],
        ["7th", "Spouse and marriage", "Direct strain on the partnership, ego clashes, delays in marriage"],
        ["8th", "Longevity, sudden events, in-laws", "Sudden ups and downs, anxiety about health, hidden tensions"],
        ["12th", "Bed, expenses, distant places", "Expenses, time spent apart, distance in intimacy"],
      ],
    },
    {
      type: "p",
      text: "Notice what the six houses have in common: four of them (1, 4, 7, 8) are the ones that Mars also aspects in Jyotish, since Mars casts a full aspect on the 4th, 7th and 8th from itself. From the 1st house Mars aspects the 4th, 7th and 8th; from the 4th it reaches the 7th; from the 8th it reaches the 2nd and the 3rd. The traditional list is essentially a map of the positions from which Mars touches the marriage and home axis of the chart. The third column above is the classical concern, not a prediction — a house is a theme, not an outcome.",
    },

    { type: "h3", text: "Lagna, Chandra aur Shukra: the three reference points" },
    {
      type: "p",
      text: "Houses are counted from a reference point, and this is where most online disagreements begin. The fuller method checks Mars from three of them: the Lagna (ascendant), the Moon (Chandra) and Venus (Shukra). Mars counted from the Lagna carries the most weight, from the Moon a little less, and from Venus the least — Venus being the natural significator of marriage and pleasure, so Mars near it is read as friction in exactly that department.",
    },
    {
      type: "p",
      text: "Counting is simple arithmetic once you have a chart. Take the sign of the reference point as house 1 and count forward, including it. An example: suppose Mars is in Leo, the Lagna is Aries, the Moon is in Aquarius and Venus is in Capricorn. From Aries, Leo is the 5th — not a Manglik house, so no dosha from the Lagna. From Aquarius, Leo is the 7th — a Manglik house, so the dosha is present from the Moon. From Capricorn, Leo is the 8th — present from Venus too. Such a chart would usually be described as Manglik from the Moon and Venus but not from the Lagna, which most astrologers would call a mild or anshik case.",
    },
    {
      type: "p",
      text: "To do this for your own chart you need Mars's sign plus your Lagna, Moon and Venus signs. A free [kundli](/kundli) shows all four with exact degrees, and the [Moon sign and Nakshatra finder](/moon-sign) is the quicker route if you only need the Rashi.",
    },

    { type: "h3", text: "Jahan traditions alag hain: the 2nd house and other differences" },
    {
      type: "p",
      text: "Manglik dosha is the check where you should expect two trustworthy sources to tell you different things about the same chart. These are the real points of difference, so you know what to ask:",
    },
    {
      type: "table",
      head: ["Point of difference", "Commonly used version", "Also widely used"],
      rows: [
        [
          "Does the 2nd house count?",
          "Yes — the six-house list 1, 2, 4, 7, 8, 12 is the most common one in North Indian practice",
          "Some astrologers use only 1, 4, 7, 8, 12, treating the 2nd as a weaker or separate kutumba concern; some South Indian practice gives the 2nd extra weight",
        ],
        [
          "Which reference points?",
          "Lagna and Moon, with the Lagna weighted more",
          "Kuja dosha practice commonly adds Venus; a minority of astrologers judge from the Lagna alone",
        ],
        [
          "Does a strong Mars still count?",
          "The placement is noted, then the cancellation rules are applied to judge its strength",
          "Some treat Mars in its own or exalted sign as simply not Manglik at all",
        ],
        [
          "Is the 12th house read from the Moon?",
          "Yes, the same six houses are used from every reference point",
          "Some sources drop the 12th when counting from the Moon, since the Moon's 12th has a different classical meaning",
        ],
      ],
    },
    {
      type: "p",
      text: 'This is why two calculators can label the same person differently, and neither is being dishonest. If an astrologer tells you "Manglik hai", the useful follow-up questions are: from which reference point, which house, and does the 2nd house rule apply in your method? A clear answer tells you a great deal about how carefully the reading was done.',
    },

    { type: "h2", text: "High Manglik vs anshik (partial) Manglik" },
    {
      type: "p",
      text: "Not every Manglik is in the same position, and collapsing the distinction is where most of the unnecessary fear comes from. Astrologers usually grade the placement roughly like this:",
    },
    {
      type: "ul",
      items: [
        "Anshik (partial or low) Manglik: Mars is in a Manglik house from only the Moon or only Venus; or it is in a Manglik house from the Lagna but in a friendly or strong sign; or one or more cancellation factors apply. Many astrologers treat anshik Manglik as a minor note and do not insist on a Manglik partner.",
        "Regular Manglik: Mars is in a Manglik house from the Lagna, without a major cancellation.",
        "High (purna or double) Manglik: Mars is in a Manglik house from the Lagna and also from the Moon or Venus — especially in the 7th or 8th — in an enemy sign or debilitated in Cancer, and without any benefic aspect.",
      ],
    },
    {
      type: "p",
      text: 'Some websites print a percentage, as in "Manglik dosha 37% present". There is no classical basis for such a number and no agreed scale behind it; different tools compute it differently. Treat any percentage as a presentation choice, not as a measurement. The questions that actually matter are: from which reference points is Mars in a Manglik house, which house, in which sign, and is anything cancelling it?',
    },
    {
      type: "p",
      text: 'So when a relative says "woh Manglik hai", the right response is not panic but a question: how strong, and from where? A low Manglik and a high Manglik are different situations, and treating them as identical is how good rishtas get rejected for no reason.',
    },

    { type: "h2", text: "Manglik dosh ke effects: what the tradition actually says" },
    {
      type: "p",
      text: "Traditional texts associate a strong, uncancelled mangal dosh with delays in marriage, frequent arguments, two strong egos colliding, impulsive decisions and, in classical language, strain in the married household. Modern astrologers usually read this in practical terms: Mars brings intensity and a low tolerance for being managed. Two people with similar intensity often understand each other well; one very fiery partner with one very gentle partner can struggle unless both are aware of the pattern and willing to work with it.",
    },
    {
      type: "p",
      text: "Keep the other half of the picture in view. Mars also gives courage, discipline, physical stamina, protectiveness and drive, and classical astrology credits it with success in the army and police, engineering, surgery, sport, real estate and independent business. Plenty of Manglik people are loyal, hardworking, generous partners. The placement describes a temperament to be understood, not a sentence to be served.",
    },
    {
      type: "p",
      text: "And one thing should be said plainly, because older books are often quoted selectively to frighten families: no responsible astrologer predicts death, illness or the failure of a marriage from this single factor. Astrology is a lens for reflection, not a medical, legal or financial opinion, and a chart cannot tell you how two adults will choose to treat each other. If someone uses Manglik dosha to frighten you, that is a statement about them, not about the chart.",
    },

    {
      type: "h2",
      text: "Manglik dosha cancellation rules (mangal dosh parihar)",
      id: "manglik-dosha-cancellation-rules",
    },
    {
      type: "p",
      text: "Traditional practice lists many conditions under which mangal dosh is considered cancelled (bhang) or greatly reduced. These are rules of thumb used by astrologers, and they vary between schools; none of them is a guarantee of anything, and none should be used to pressure a family into a decision. The most widely used are:",
    },
    {
      type: "ul",
      items: [
        "Manglik marries Manglik: if both partners are Manglik of broadly similar strength, the dosha is traditionally considered to cancel out. This is by far the most common resolution in Indian matchmaking.",
        "Mars in its own or exaltation sign: Mars in Aries or Scorpio (own signs) or Capricorn (exaltation) is considered well-behaved, so the dosha is treated as largely cancelled.",
        "Jupiter's influence: Mars conjunct or aspected by Jupiter (Guru), or Jupiter placed in the 1st or 7th house, is one of the classic cancellations.",
        "Benefic aspects: Mars conjunct or aspected by benefics such as Venus or a strong Moon is said to soften its harshness.",
        "Sign-specific exceptions: Mars in the 2nd in Gemini or Virgo, in the 4th in Aries or Scorpio, in the 7th in Capricorn or Cancer, in the 8th in Sagittarius or Pisces, and in the 12th in Taurus or Libra are commonly listed as non-dosha placements.",
        "Lagna-based exceptions: for Aries, Cancer, Leo and Scorpio ascendants, Mars owns a good house or acts as a yogakaraka, and many astrologers consider the dosha mild or absent for them.",
        "The partner's chart balances it: Saturn, Rahu or Ketu occupying the same Manglik houses in the other person's chart is often said to balance the placement, a condition sometimes called saam dosh.",
      ],
    },
    {
      type: "p",
      text: "Different astrologers accept different items from this list, and a few accept none of them, holding that the placement is simply the placement and should be weighed against the whole chart rather than cancelled. What almost everyone agrees on is the direction of travel: a cancellation does not erase Mars from the chart, it changes how much weight the placement is given.",
    },

    { type: "h3", text: "Why so many Manglik results turn out to be weak" },
    {
      type: "p",
      text: "The six Manglik houses are half of the twelve, so from any single reference point Mars has roughly a one-in-two chance of landing in one. Check from the Lagna, the Moon and Venus together and the proportion of people who are Manglik from at least one of them rises further. Being Manglik is therefore an ordinary result, not a rare misfortune — and once the cancellation rules are applied, a large share of those results are weak or cancelled. That combination is the honest reason not to treat the label as decisive: it is common, graded and frequently set aside, which is why reading the whole chart matters more than the word itself. Astrojanta's [kundli matching tool](/matching) is best read alongside a Manglik check for both partners rather than either one alone.",
    },

    { type: "h2", text: "Manglik aur shaadi: how it fits into kundli matching" },
    {
      type: "p",
      text: "Because Manglik dosha is not one of the eight kootas, it is checked as a separate step: run both charts, note each person's status and strength, then look at the two together. A full 36-gun report tells you nothing about Mars, and a Manglik check tells you nothing about Nadi, Bhakoot or Gana — you need both.",
    },
    {
      type: "p",
      text: "If a match raises a Manglik question, this is what an experienced astrologer will usually look at before giving an opinion, and much of it you can see yourself in a free [kundli](/kundli):",
    },
    {
      type: "ul",
      items: [
        "Both Manglik statuses side by side — from which reference points, which houses, which signs, and what strength.",
        "The cancellation factors in each chart, especially Mars's dignity and any Jupiter contact.",
        "The 7th house and its lord in each chart, the primary indicators of marriage in an individual kundli, plus Venus for both and traditionally Jupiter for the bride.",
        "The Navamsa (D9) chart, which many astrologers consider essential for marriage; Astrojanta's matching tool does not compare D9 charts, so this needs a fuller reading.",
        "The overall gun score and the heavy kootas — see [Nadi Dosha](/blog/nadi-dosha), [Bhakoot Dosha](/blog/bhakoot-dosha) and [Gana Dosha](/blog/gana-dosha) for the three that cause the most family anxiety.",
        "The running Vimshottari dasha of both people around the wedding; our [Mahadasha guide](/blog/vimshottari-mahadasha) explains how to read it. Timing often says more about early married life than any single dosha.",
      ],
    },

    { type: "h3", text: "Manglik to Manglik matching" },
    {
      type: "p",
      text: 'Matching one Manglik with another is the oldest and most widely accepted resolution, and it is why matrimonial ads carry lines like "Manglik, seeking Manglik". The reasoning is symmetry: two people with the same Mars-driven temperament are said to meet each other at the same pitch, so the placement stops being a mismatch. Most astrologers want the two doshas to be of broadly similar strength — pairing a high Manglik with an anshik one is a weaker form of the rule than pairing two strong ones.',
    },
    {
      type: "p",
      text: "Two cautions on this, both worth saying. First, the rule is a traditional convention, not a guarantee of harmony; two Manglik partners can still have a difficult marriage and two non-Manglik partners can too, because compatibility runs on communication, respect and shared values. Second, the convention is sometimes used to shrink a family's options drastically, as though a non-Manglik partner were forbidden. It is not. Many Manglik–non-Manglik marriages work perfectly well, particularly where the dosha is weak or cancelled, and the stronger practice is to read both charts properly rather than to filter rishtas by a single word.",
    },

    { type: "h2", text: "Does Manglik dosha end at 28? (manglik age 28)" },
    {
      type: "p",
      text: '"28 saal ke baad mangal dosh khatam ho jata hai" is one of the most repeated lines on this subject. The belief draws on the idea of planetary maturity (graha paripakva) in Jyotish, in which each planet is said to come into its own at a particular age — around 28 for Mars. The reasoning is that a matured Mars expresses itself with more control, so its harsher effects settle down.',
    },
    {
      type: "p",
      text: "Here is the honest version. The chart does not change: Mars stays in the same house and sign for life, and no classical rule says a dosha expires on a birthday. What many astrologers do accept is that the same temperament is handled better by a person of 30 than by one of 21 — more self-knowledge, more patience, more willingness to apologise. Some families are also simply more relaxed about matching after that age. So treat 28 as a softening factor to weigh alongside the cancellation rules, not as an automatic cancellation and certainly not as a reason to delay or hurry a marriage. You will also hear 18, 21 and 36 quoted for the same belief, which tells you how firm the number really is.",
    },
    {
      type: "p",
      text: 'If the real question behind "does it end at 28?" is "when will the marriage happen?", that is a timing question and Mars is not where it is answered. Timing comes from the 7th house and its lord, Venus and Jupiter, the Navamsa and the running dasha, read together as a window rather than an age. The worksheet for that is in [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar).',
    },

    { type: "h2", text: "Astrojanta ka Manglik calculator kya check karta hai (honestly)" },
    {
      type: "p",
      text: "Families make real decisions with these results, so here is exactly what our free [Manglik dosha calculator](/manglik) does and does not do:",
    },
    {
      type: "ul",
      items: [
        "It calculates your sidereal chart from date, time and place of birth using an astronomical ephemeris with the Lahiri (Chitrapaksha) ayanamsa, then finds Mars's sign and house.",
        "It treats Mars in houses 1, 2, 4, 7, 8 or 12 as Manglik — including the 2nd house — and checks that from two reference points: the Lagna and the Moon.",
        "It does not check from Venus. A chart that is Manglik only from Venus will show as not Manglik in our tool, so if your astrologer uses the Venus reference point, expect a difference.",
        'It shows the result as three plain rows — from Lagna (yes, no, or "needs birth time" when no time is available), from Moon, and Mars\'s sign and house — plus a single badge reading No, Yes or Cancelled.',
        'It lists the cancellation factors it can detect: Mars in its own sign, Mars exalted in Capricorn, Mars conjunct Jupiter, or Jupiter aspecting Mars. When the dosha is present and at least one of those applies, the badge reads "Cancelled".',
        "It does not grade high versus anshik Manglik, does not print a percentage, and does not apply the sign-specific, Lagna-specific or age-28 rules. Those need a human reading of the full chart.",
        "It does not compare two charts. Manglik-to-Manglik matching means running the tool once for each person; the 36-gun comparison lives on the separate [kundli matching page](/matching).",
      ],
    },
    {
      type: "p",
      text: "This is the same conservative approach we take in the [Nadi Dosha guide](/blog/nadi-dosha) and [Bhakoot Dosha guide](/blog/bhakoot-dosha): show the traditional position plainly, name the exceptions we can detect, and leave the judgement calls to a full reading, because schools apply them differently. Our [methodology page](/about-methodology) describes how the underlying calculations are done. If you want a specific result explained — which house Mars sits in, what the cancellation note means, how it reads alongside your 7th house — you can ask the [AI astrologer](/ai-astrologer) in Hindi, Hinglish or English. Treat it as an explanation, not a verdict.",
    },

    { type: "h2", text: "Manglik dosh nivaran aur upay: traditional remedies" },
    {
      type: "p",
      text: "Remedies (upay) are traditionally suggested only when the placement is strong and not cancelled. They are cultural and devotional practices meant to encourage patience and discipline, presented here for information: they carry no guaranteed outcome, and nothing on this list requires spending significant money. The common ones are:",
    },
    {
      type: "ul",
      items: [
        "Kumbh vivah: a symbolic marriage of the Manglik person to a clay pot (kumbh), a peepal or banana tree, or an idol of Vishnu before the real wedding. Practised in some communities and unknown in others; it is a custom, not a requirement.",
        "Mangal Bhat Puja at Ujjain: Mangalnath temple in Ujjain is traditionally regarded as the birthplace of Mars, and the Bhat Puja performed there is among the best-known Manglik observances. Many families combine it with a visit to Mahakaleshwar.",
        "Hanuman worship: reciting the Hanuman Chalisa, visiting a Hanuman temple on Tuesdays, offering sindoor and jasmine oil — Hanuman being traditionally associated with mastery over Mars.",
        'Mangal mantra: chanting the beej mantra "Om Kraam Kreem Kraum Sah Bhaumaya Namah", commonly 108 times on a Tuesday, or the Mangal Gayatri.',
        "Mangalvar vrat: fasting or eating simple food on Tuesdays, as an exercise in self-discipline rather than a transaction.",
        "Daan: donating masoor dal (red lentils), jaggery, red cloth or copper on Tuesdays, or helping siblings, soldiers and people in genuine need.",
        "Red coral (moonga) is sometimes advised, but strengthening Mars is not appropriate for every chart, so no gemstone should be worn on the strength of a label alone.",
      ],
    },
    {
      type: "p",
      text: "The most useful remedy, in our view, is not on any classical list: naming the pattern honestly and managing it. Mars shows up as a short fuse, an instinct to win arguments and difficulty in apologising. Couples who talk about how each of them behaves in a fight, and what each family expects day to day, are doing the practical version of every upay above. Be careful of anyone who demands large sums, frightens you about a partner's life or wellbeing, or insists that only their puja can save the marriage — that is a sales technique, not Jyotish.",
    },

    { type: "h2", text: "Myths vs facts about Manglik dosha" },
    {
      type: "table",
      head: ["Myth", "Fact"],
      rows: [
        [
          "A Manglik should never marry a non-Manglik",
          "Many such marriages work well, especially where the dosha is weak or cancelled; the convention is a preference, not a prohibition",
        ],
        [
          "Manglik dosha harms the spouse's life",
          "Classical phrasing is routinely over-dramatised; no responsible astrologer predicts harm from one placement, and astrology is not medical advice",
        ],
        [
          "Being Manglik is rare and unlucky",
          "Six of the twelve houses are on the list, so Mars lands in one in roughly half of all charts from any single reference point",
        ],
        [
          "The dosha ends exactly at 28",
          "Effects are said to soften with maturity; the placement itself remains for life, and 18, 21 and 36 are quoted just as confidently",
        ],
        [
          "Only an expensive puja can fix it",
          "Hanuman worship, a mantra, a Tuesday vrat and sincere daan are the traditional options, and they cost nothing",
        ],
        [
          "Every calculator should give the same answer",
          "Traditions differ on the 2nd house and on whether Venus is used, so results legitimately vary between astrologers and websites",
        ],
        [
          "Mars in the 1st house always means anger issues",
          "The sign, the aspects and the rest of the chart change how Mars behaves; the house alone decides nothing",
        ],
      ],
    },

    { type: "h2", text: "Manglik hai ya nahi: how to check, step by step" },
    {
      type: "ul",
      items: [
        "Get accurate birth details: date, exact time and place of birth. In India use the IST time recorded on the birth certificate; if you were born abroad, use the local clock time of that place.",
        "Run the free check: the [Manglik dosha calculator](/manglik) shows Mars's house from the Lagna and the Moon, and the cancellation factors it finds.",
        "Read it as a placement, not a verdict: note the house, the sign and which reference points flag it, so you can discuss specifics rather than a label.",
        "Check the partner too: if both are Manglik of similar strength, the dosha is traditionally considered cancelled. Then compare overall compatibility with [kundli matching](/matching).",
        "Look at the wider chart: our guide to [reading your kundli with an AI kundli reader](/blog/ai-kundli-reader) explains the 7th house, Venus and the dasha, which matter at least as much for marriage as Mars does.",
        'Ask follow-up questions: the AI astrologer answers in Hindi, Hinglish or English, so "Mera mangal dosh anshik hai ya purna?" or "Kya mera Manglik dosh cancel ho raha hai?" are perfectly good questions to start with.',
      ],
    },

    { type: "h2", text: "Manglik dosha in Indian families today" },
    {
      type: "p",
      text: 'From matrimonial listings in Delhi and Jaipur that specify "Manglik preferred" to families in Hyderabad and Chennai checking Kuja dosha before a horoscope is even exchanged, Mars still shapes a great many marriage decisions across India and in NRI families. At the same time, more couples are asking for an explanation instead of a yes-or-no verdict, which is the healthier way to use astrology: as a lens on temperament and timing, not as a reason to fear a person.',
    },

    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "Manglik dosha means Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house, counted from the Lagna and often from the Moon and Venus as well. It describes one chart rather than a pair, it is not part of the 36 gun, and it is common — six of twelve houses qualify. Traditions disagree about the 2nd house and about Venus; the dosha is graded from anshik to high; a long list of traditional cancellations applies, the most common being a Manglik partner; and the age 28 belief is a softening idea, not a rule. None of it is a verdict on a marriage. Find out where Mars actually sits with the free [Mangal dosha calculator](/manglik), read it together with [kundli matching](/matching) for both charts, and make the decision as a family with the couple's own wishes at the centre.",
    },
    {
      type: "p",
      text: "Manglik check aur milan ke baad shaadi ki [shaadi ki shubh tarikh](/blog/vivah-muhurat-2027) dekhni ho to wahan mahine-wise list hai, aur [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein January ki 8 tarikhein alag se hain.",
    },
  ],
  faqs: [
    {
      q: "What does Manglik dosha mean?",
      a: "Manglik dosha, or mangal dosh, means Mars is placed in the 1st, 2nd, 4th, 7th, 8th or 12th house of the birth chart, counted from the Lagna and often from the Moon and Venus as well. It is traditionally linked with intensity and friction in married life. It describes one person's chart, not a couple.",
    },
    {
      q: "Manglik ka matlab kya hota hai? (manglik meaning in Hindi)",
      a: "मांगलिक (manglik), also said as मंगली (mangli), describes a person whose kundli has मंगल (Mars) in the 1st, 2nd, 4th, 7th, 8th or 12th bhava. दोष here means a configuration the tradition asks you to look at — not a defect in the person. The remedy words you will hear are निवारण and उपाय, and परिहार means the conditions under which the dosha is considered cancelled.",
    },
    {
      q: "How do I know if I am Manglik or not?",
      a: "Enter your date, exact time and place of birth in Astrojanta's free Manglik dosha calculator. It shows where Mars sits from your Lagna and from your Moon, Mars's sign and house, and any cancellation factors it detects, such as Mars in its own sign or Jupiter's aspect.",
    },
    {
      q: "What is Kuja dosha, and is it the same as Manglik dosha?",
      a: "Yes. Kuja is another name for Mars, so Kuja dosha in Telugu, Tamil and Kannada-speaking regions, and Chovva dosham in Kerala, describe the same placement that North India calls mangal dosh. South Indian practice more often includes Venus as a reference point alongside the Lagna and Moon.",
    },
    {
      q: "Can a Manglik marry a non-Manglik?",
      a: "Yes, and many do. Traditional practice prefers a Manglik partner, but the dosha is often weak (anshik) or cancelled — for example when Mars is in its own or exalted sign or has Jupiter's aspect. A reading of both full charts should decide, not the label by itself.",
    },
    {
      q: "What is anshik Manglik?",
      a: "Anshik or partial Manglik means a mild form of the dosha: Mars is in a Manglik house from only the Moon or only Venus, or it is in a Manglik house but strong or aspected by a benefic. Most astrologers treat anshik Manglik as a minor note rather than an obstacle to marriage.",
    },
    {
      q: "Does Manglik dosha end after 28?",
      a: "Many astrologers believe its effects soften after about 28, the age at which Mars is said to mature, and families are often more relaxed about matching after that. The placement itself never changes, so 28 is a softening factor rather than an automatic end — and you will hear 18, 21 and 36 quoted too.",
    },
    {
      q: "Is Manglik dosha cancelled if both partners are Manglik?",
      a: "That is the most widely used rule: when both partners are Manglik of broadly similar strength, the dosha is traditionally considered cancelled. It is a convention rather than a guarantee, and pairing a high Manglik with an anshik one is a weaker form of the rule than pairing two strong ones.",
    },
    {
      q: "Why do two websites say different things about my Manglik status?",
      a: "Because traditions genuinely differ. Some lists include the 2nd house and some do not, some check only from the Lagna while others add the Moon and Venus, and some treat a strong Mars as not Manglik at all. Ask which houses and which reference points a given reading uses before comparing results.",
    },
    {
      q: "What is the best remedy for Manglik dosha (mangal dosh nivaran)?",
      a: "Commonly followed upay are Kumbh vivah, Mangal Bhat Puja at Mangalnath temple in Ujjain, the Hanuman Chalisa and Tuesday worship, the Mangal beej mantra, a Tuesday vrat and daan of masoor dal or jaggery. They are traditional practices with no guaranteed outcome, and they are only considered necessary when the dosha is strong and uncancelled.",
    },
    {
      q: "Is being Manglik bad luck?",
      a: "No. Mars falls in one of the six houses in roughly half of all charts, so it is an ordinary result, and Mars also gives courage, stamina and drive. It describes a temperament worth understanding, not bad luck, and a great many Manglik people have happy marriages.",
    },
  ],
};

const varnaKootaMeaning: Post = {
  slug: "varna-koota-meaning",
  title: "Varna Koota in Gun Milan: 1 Gun, Rashi Chart",
  h1: "Varna Koota Meaning – The 1-Point Koota in Ashtakoot Gun Milan Explained",
  description:
    "Varna koota kya hai? Rashi-wise varna chart, iska 1 gun kaise milta hai, 0 aaye to shaadi ke liye asli matlab kya hai, aur yeh 8 koot mein sabse chhota kyun.",
  keyword: "varna koota meaning",
  published: "2026-11-03",
  updated: "2026-11-03",
  intro:
    'When a pandit or an online kundli milan report gives you a score out of 36, the very first row of the table is usually Varna. It carries just 1 gun, so many families skip past it, but it often raises questions: "Varna 0 aaya hai, kya yeh problem hai?" or "Varna ka caste se kya lena-dena hai?" This guide explains the Varna koota meaning in simple language, the rashi-wise varna chart, exactly how the point is scored, how much weight it really carries, and where it sits among the eight kootas of Ashtakoot gun milan. To see your own Varna score, run a free [kundli matching](/matching) for both partners.',
  body: [
    { type: "h2", text: "What is Varna koota?" },
    {
      type: "p",
      text: "Varna koota (वर्ण कूट) is the first of the eight kootas in Ashtakoot milan, the gun milan system used across North and Central India. It compares the varna of the bride's and groom's Moon signs (rashi) and is worth a maximum of 1 gun out of 36. Traditionally it is read as a check of spiritual temperament, ego and outlook on work and duty: whether the two people approach life with a similar inner nature, and whether the household will have a natural balance of leadership.",
    },
    {
      type: "p",
      text: "It is important to be clear about one thing: in kundli milan, varna is decided by the Moon sign in the birth chart, not by a person's caste or family background. Two people from the same community can have different varnas in their charts, and two people from very different backgrounds can have the same one. Varna koota is a symbolic grouping of the twelve rashis, not a social rule.",
    },

    { type: "h2", text: "Rashi-wise varna chart" },
    {
      type: "p",
      text: "The twelve rashis are grouped into four varnas, three rashis each. The grouping follows the element (tattva) of the sign: water signs are Brahmin, fire signs Kshatriya, earth signs Vaishya and air signs Shudra.",
    },
    {
      type: "table",
      head: ["Varna", "Rashis (Moon signs)", "Element", "Traditional nature"],
      rows: [
        [
          "Brahmin (highest rank)",
          "Karka (Cancer), Vrishchika (Scorpio), Meena (Pisces)",
          "Water (jal)",
          "Learning, spirituality, guidance",
        ],
        [
          "Kshatriya",
          "Mesha (Aries), Simha (Leo), Dhanu (Sagittarius)",
          "Fire (agni)",
          "Courage, leadership, protection",
        ],
        [
          "Vaishya",
          "Vrishabha (Taurus), Kanya (Virgo), Makara (Capricorn)",
          "Earth (prithvi)",
          "Trade, practicality, building wealth",
        ],
        ["Shudra", "Mithuna (Gemini), Tula (Libra), Kumbha (Aquarius)", "Air (vayu)", "Service, skill, cooperation"],
      ],
    },
    {
      type: "p",
      text: "Remember that this uses your Vedic (sidereal) Moon sign, which is often different from the sun sign used in Western horoscopes. If you are not sure of your rashi, find it in seconds with the free [Moon sign and Nakshatra finder](/moon-sign) or by making a free [Janam Kundli](/kundli).",
    },

    { type: "h2", text: "How Varna koota is scored" },
    {
      type: "p",
      text: "The rule is simple and is the same in most North Indian panchangs and software. The varnas are ranked in the order Brahmin, Kshatriya, Vaishya, Shudra, and the groom's varna is compared with the bride's:",
    },
    {
      type: "ul",
      items: [
        "1 gun: the groom's varna is the same as, or higher than, the bride's varna.",
        "0 gun: the bride's varna is higher than the groom's varna.",
      ],
    },
    {
      type: "table",
      head: ["Groom's Moon sign", "Bride's Moon sign", "Varna score"],
      rows: [
        ["Simha (Kshatriya)", "Dhanu (Kshatriya)", "1 – same varna"],
        ["Karka (Brahmin)", "Kanya (Vaishya)", "1 – groom's varna higher"],
        ["Makara (Vaishya)", "Mesha (Kshatriya)", "0 – bride's varna higher"],
        ["Tula (Shudra)", "Meena (Brahmin)", "0 – bride's varna higher"],
      ],
    },
    {
      type: "p",
      text: "The logic comes from the traditional household model in classical texts, where the husband was expected to lead the family's duties. Many modern astrologers read it more neutrally: a score of 1 suggests the two outlooks sit comfortably together, while 0 suggests one partner may feel more driven by ideals or ego than the other, which simply needs mutual respect.",
    },

    { type: "h2", text: "Is Varna 0 a problem? How much does it matter?" },
    {
      type: "p",
      text: 'Varna is the lightest koota in the 36-gun system. Losing it reduces the total by just 1 point, and there is no Varna "dosha" that astrologers treat with the seriousness of Nadi dosha (8 points) or [Bhakoot dosha](/blog/bhakoot-dosha) (7 points). A match with Varna 0 but strong Graha Maitri, Gana, Bhakoot and Nadi is generally considered far better than a match with Varna 1 and Nadi dosha.',
    },
    {
      type: "p",
      text: 'So if your report shows "Varna: 0/1", there is no need to worry on that basis alone. Look at the total score, the higher-value kootas, and each partner\'s individual chart: the 7th house, Venus, the running dasha and [Manglik dosha](/manglik). Our [Manglik dosha meaning](/blog/manglik-dosha-meaning) guide explains why that check is done separately from the 36 gun.',
    },

    { type: "h2", text: "All 8 kootas of Ashtakoot gun milan at a glance" },
    {
      type: "p",
      text: "Varna is one of eight kootas. Together they add up to 36 gun, and the higher the number, the more weight the koota carries:",
    },
    {
      type: "table",
      head: ["Koota", "Max gun", "What it checks", "Based on"],
      rows: [
        ["Varna", "1", "Spiritual temperament and ego", "Moon sign"],
        ["Vashya", "2", "Mutual attraction and influence", "Moon sign"],
        ["Tara", "3", "Health, wellbeing and fortune (birth star compatibility)", "Nakshatra"],
        ["Yoni", "4", "Physical and intimate compatibility", "Nakshatra"],
        ["Graha Maitri", "5", "Mental compatibility and friendship of rashi lords", "Moon sign"],
        ["Gana", "6", "Temperament: Deva, Manushya or Rakshasa", "Nakshatra"],
        ["Bhakoot", "7", "Family welfare, finances and emotional bond", "Moon sign"],
        ["Nadi", "8", "Health and progeny", "Nakshatra"],
      ],
    },
    {
      type: "p",
      text: "Traditionally, 18 out of 36 is the minimum generally accepted for marriage, 18 to 24 is average, 25 to 32 is very good and above 32 is excellent. Vashya, the 2-gun koota immediately after Varna, is explained in [Vashya koota](/blog/vashya-koota). For a full walkthrough of every koota, Nadi and Bhakoot dosha and how families read the score, see our [kundli milan online free](/blog/kundli-milan-online-free) guide.",
    },

    { type: "h2", text: "Lagna kundli milan vs Moon-based gun milan" },
    {
      type: "p",
      text: "Ashtakoot gun milan, including Varna, is calculated only from the Moon sign and nakshatra. That is why a matching tool can give you a score even if the birth time is not known exactly. But the Moon is only one part of the chart. Many astrologers therefore also do what is often called lagna kundli milan: comparing the two Lagna (ascendant) charts, the 7th house and its lord, Venus for the groom and Jupiter for the bride, and the dashas each person will run in the early years of marriage. Lagna-based matching needs accurate birth times, because the Lagna changes roughly every two hours.",
    },
    {
      type: "p",
      text: "A practical approach is to use both: the gun milan score as a first screening, and the Lagna charts for a deeper reading. You can generate both partners' charts with the free [kundli](/kundli) tool and then ask the [AI astrologer](/ai-astrologer) to compare the 7th houses and dashas in Hindi or English.",
    },

    { type: "h2", text: "Jataka matching and South Indian porutham" },
    {
      type: "p",
      text: "In Tamil Nadu, Kerala, Karnataka and Andhra Pradesh, horoscope matching is often called jataka matching or jathaka porutham, from the Sanskrit jataka (birth chart). Instead of Ashtakoot, families usually use the Dasha Porutham system of ten poruthams (matches) such as Dina, Gana, Mahendra, Stree Deergha, Yoni, Rasi, Rasi Adhipathi, Vasya, Rajju and Vedha. Most of them are based on the birth star (nakshatra), and Rajju is given special importance. Varna in the Ashtakoot sense is not one of the ten poruthams.",
    },
    {
      type: "p",
      text: "Both systems aim at the same question — will these two people live well together? — and both are best read together with the individual birth charts rather than as a single pass-or-fail number.",
    },

    { type: "h2", text: "How to check your Varna koota online" },
    {
      type: "ul",
      items: [
        "Collect both partners' date, time and place of birth. In India, use the IST time from the birth certificate; for births abroad, use the local time.",
        "Run the free [kundli matching](/matching) tool. It shows the Varna score along with all eight kootas and the total out of 36.",
        "Check each partner's [Manglik status](/manglik), since it is not part of the 36 gun.",
        'For a deeper reading, open both [Kundlis](/kundli) and compare the Lagna, 7th house and dashas, or ask the AI astrologer, for example: "Hamara Varna 0 hai, kya isse koi dikkat hogi?"',
      ],
    },
  ],
  faqs: [
    {
      q: "What is Varna koota in kundli milan?",
      a: "Varna koota is the first of the eight kootas in Ashtakoot gun milan. It compares the varna (Brahmin, Kshatriya, Vaishya or Shudra) of the bride's and groom's Moon signs and is worth 1 gun out of 36.",
    },
    {
      q: "How many points is Varna koota worth?",
      a: "Varna koota carries a maximum of 1 gun. It is the lowest-weighted of the eight kootas, which together total 36 gun.",
    },
    {
      q: "How is Varna koota scored?",
      a: "The groom gets 1 gun when his Moon sign's varna is the same as or higher than the bride's, in the order Brahmin, Kshatriya, Vaishya, Shudra. If the bride's varna is higher, the score is 0.",
    },
    {
      q: "Which rashi belongs to which varna?",
      a: "Brahmin: Karka, Vrishchika and Meena. Kshatriya: Mesha, Simha and Dhanu. Vaishya: Vrishabha, Kanya and Makara. Shudra: Mithuna, Tula and Kumbha. The varna is taken from the Vedic Moon sign.",
    },
    {
      q: "Is Varna koota related to caste?",
      a: "No. In kundli milan, varna is a symbolic grouping of Moon signs by element. It is decided by the birth chart, not by a person's caste or family.",
    },
    {
      q: "Is Varna 0 out of 1 bad for marriage?",
      a: "Not on its own. It lowers the total by only 1 gun, and astrologers give much more weight to Bhakoot, Nadi, Gana and Graha Maitri, as well as the individual charts and Manglik status.",
    },
    {
      q: "What is the difference between gun milan and lagna kundli milan?",
      a: "Gun milan uses only the Moon sign and nakshatra to give a score out of 36. Lagna kundli milan compares the ascendant charts, 7th house, Venus, Jupiter and dashas, and needs accurate birth times.",
    },
    {
      q: "What is jataka matching?",
      a: "Jataka matching (jathaka porutham) is the South Indian name for horoscope matching. It usually uses the ten-porutham system, which is based mostly on the birth nakshatra, instead of the 36-gun Ashtakoot system.",
    },
  ],
};

const aiAstrologerFreeHindi: Post = {
  slug: "ai-astrologer-free-hindi",
  title: "AI Astrologer Kitna Sahi? Pandit se Farq",
  h1: "AI Astrologer Kitna Sahi Hai? Kaise Kaam Karta Hai, Seemayein",
  description:
    "AI astrologer kitna sahi hai? Yeh kundli kaise padhta hai, AI vs pandit, Hindi-Hinglish examples, accuracy ki seemayein aur privacy — bina hype ke.",
  keyword: "ai astrologer kitna sahi hai",
  published: "2026-11-04",
  updated: "2026-12-18",
  intro:
    'Yeh guide ek sawaal ka jawab deti hai: AI astrologer kitna sahi hai, aur pandit se kaise alag hai. Chart banana [free AI kundli](/blog/free-ai-kundli-online) mein hai; sawaal kaise poochhein [ask astrologer free](/blog/ask-astrologer-free) mein; tool khud [/ai-astrologer](/ai-astrologer) par hai. "Meri shaadi kab hogi?" "Job change karun ya nahi?" "Kya main Manglik hoon?" For generations these questions went to the family pandit or a trusted jyotishi. Today many people in India type them into an AI astrologer instead, often late at night, in Hindi or Hinglish, straight from their phone. But not every AI astrologer works the same way. Some read your actual Vedic birth chart; others simply generate a confident-sounding paragraph. This guide explains what an AI astrologer really is, how a good one reads your kundli, how it compares with a human pandit, what to ask, how to use [Astrojanta\'s free AI astrologer](/ai-astrologer) step by step, and how to judge any AI astrology app before you trust it with your questions or your money.',
  body: [
    { type: "h2", text: "What is an AI astrologer?" },
    {
      type: "p",
      text: "An AI astrologer (also searched as AI jyotish or AI pandit) is software that answers astrology questions in plain conversation. A well-built one has two separate parts. The first is a calculation engine that computes your birth chart from your date, time and place of birth: the Lagna (ascendant), the Moon sign (rashi), the birth nakshatra, the positions of the nine grahas, the houses and the dasha periods. The second is a language model that has been instructed to interpret that chart using the rules of Jyotish and to explain it in everyday words.",
    },
    {
      type: "p",
      text: 'The difference matters. A general-purpose chatbot that has not calculated your chart can only guess where your planets are, and a guessed chart produces guessed answers. A proper AI astrologer computes first and interprets second, so every answer can point back to a real placement in your [kundli](/kundli): "your 7th lord is in the 10th house", "you are running Venus mahadasha", and so on.',
    },

    { type: "h2", text: "How an AI astrologer reads your Vedic kundli" },
    {
      type: "p",
      text: "Here is what happens behind the scenes on Astrojanta when you enter your birth details. Other apps may differ, which is why it is worth asking any service how it calculates.",
    },
    {
      type: "ul",
      items: [
        "Time conversion: your local birth time is converted to universal time using the historical time-zone database. For births in India, use the IST time written on your birth certificate; older births are handled with India's historical offsets, such as the war-time time of the 1940s.",
        "Planet positions: the Sun, Moon, Mars, Mercury, Jupiter, Venus and Saturn are computed with an astronomical ephemeris (the open-source Astronomy Engine library). Rahu and Ketu use the mean lunar node.",
        "Sidereal zodiac with Lahiri ayanamsa: positions are converted to the Vedic (sidereal) zodiac using the Lahiri (Chitrapaksha) ayanamsa, the standard used by most Indian panchangs. This is why your Vedic rashi is often one sign behind your Western sun sign.",
        "Lagna and houses: the sidereal ascendant for your birth place sets the 1st house, with whole-sign houses.",
        "Nakshatra and dasha: the Moon's nakshatra and pada start the 120-year Vimshottari dasha, which the AI uses to talk about timing.",
        "Divisional chart and doshas: the Navamsa (D9) chart, Manglik status from Lagna and Moon with classical cancellations, and current transits for Sade Sati.",
      ],
    },
    {
      type: "p",
      text: "Only after all this is calculated does the AI step in. It receives the computed chart, is told to use only that data, and looks up details like dasha dates or transits through tools instead of inventing them. The full method is described on our [methodology page](/about-methodology).",
    },

    { type: "h2", text: "AI astrologer vs human pandit: which should you use?" },
    {
      type: "p",
      text: "This is not an either-or choice. Both have real strengths, and many families use both.",
    },
    {
      type: "table",
      head: ["", "AI astrologer", "Experienced human pandit / jyotishi"],
      rows: [
        ["Availability", "Any time, instant replies, including at midnight", "Depends on appointments and schedules"],
        [
          "Cost",
          "Often free within daily limits, or a small subscription",
          "Consultation fees, sometimes charged per minute on chat apps",
        ],
        ["Consistency", "Applies the same chart and rules every time", "Varies by tradition, experience and the day"],
        [
          "Transparency",
          "Can show the houses, lords and dashas behind each answer",
          "Depends on the astrologer's style",
        ],
        [
          "Privacy",
          "You can ask sensitive questions without saying them aloud",
          "Requires sharing personal matters with a person",
        ],
        [
          "Judgement and intuition",
          "Limited; cannot read the person in front of it",
          "Strong; brings life experience and context",
        ],
        ["Rituals and remedies", "Can explain remedies; cannot perform a puja", "Can guide or perform rituals"],
      ],
    },
    {
      type: "p",
      text: "A sensible approach: use an AI astrologer to understand your own chart, ask everyday questions and prepare, and consult an experienced jyotishi for major decisions such as fixing a marriage date or interpreting a complicated match. If you go to a pandit already knowing your Lagna, rashi, nakshatra and running dasha, the conversation becomes far more useful.",
    },

    { type: "h2", text: "What to ask an AI astrologer (with Hindi and Hinglish examples)" },
    {
      type: "p",
      text: 'Specific questions get specific answers. "Mera future batao" is too broad; "Next two years mein career ke liye kaunsa dasha period accha hai?" gives the AI something concrete to analyse. Here are good starting points by topic.',
    },
    { type: "h3", text: "Shaadi and relationships" },
    {
      type: "ul",
      items: [
        '"Meri shaadi kab hogi? Mere 7th house aur Venus ke baare mein kya dikh raha hai?"',
        '"Love marriage ya arranged marriage — chart kya indicate karta hai?"',
        '"मेरी कुंडली में विवाह के योग कब बन रहे हैं?"',
        "Before asking about a specific partner, run the free [kundli matching](/matching) tool for both of you, then ask the AI to explain the gun milan result, especially Bhakoot and Nadi.",
      ],
    },
    { type: "h3", text: "Career and money" },
    {
      type: "ul",
      items: [
        '"Job change karne ke liye kaunsa time sahi rahega?"',
        '"Business suit karega ya naukri? 10th house kya kehta hai?"',
        '"Which planets are strongest in my chart, and what work suits them?"',
        '"Paisa kab tak stable hoga? 2nd aur 11th house ka analysis karo."',
      ],
    },
    { type: "h3", text: "Manglik dosha" },
    {
      type: "ul",
      items: [
        '"Kya main Manglik hoon? Anshik hai ya purna?"',
        '"Mera Mangal dosh cancel ho raha hai kya?"',
        "You can also check instantly with the free [Manglik calculator](/manglik), and read our [Manglik dosha meaning](/blog/manglik-dosha-meaning) guide for the cancellation rules.",
      ],
    },
    { type: "h3", text: "Sade Sati and Shani" },
    {
      type: "ul",
      items: [
        '"Kya meri Sade Sati chal rahi hai? Kaunsa phase hai?"',
        '"Shani ka transit mere career ko kaise affect karega?"',
        "Sade Sati is counted from your Moon sign, so first confirm your rashi with the [Moon sign and nakshatra finder](/moon-sign).",
      ],
    },
    { type: "h3", text: "Dasha and timing" },
    {
      type: "ul",
      items: [
        '"Abhi kaunsi mahadasha aur antardasha chal rahi hai, aur iska matlab kya hai?"',
        '"Agle Guru transit ka mere liye kya asar hoga?"',
      ],
    },
    {
      type: "p",
      text: "Write the way you speak. On Astrojanta the AI astrologer replies in the same language and script you use: English, Hindi in Devanagari, or Hinglish in Roman script.",
    },

    { type: "h2", text: "How to use Astrojanta's free AI astrologer: step by step" },
    {
      type: "ul",
      items: [
        "Step 1 – Gather birth details: date, exact time and place of birth. In India use the IST time from your birth certificate; if you were born abroad, use the local time there.",
        "Step 2 – Make your free kundli: open the [free kundli](/kundli) tool. No sign-up is needed. Check that your Lagna and Moon sign look right.",
        "Step 3 – Create a free account: the [AI astrologer](/ai-astrologer) chat needs a free account so your chart and conversation can be saved to your profile.",
        "Step 4 – Ask your first question: be specific, mention the topic and time frame, and ask in Hindi, Hinglish or English.",
        'Step 5 – Follow up: ask "why?" or "which planet shows this?" The AI keeps your chart in context and explains the factors behind its answer.',
      ],
    },
    {
      type: "p",
      text: "A free account gets 2 AI questions a day; the daily limit resets at midnight UTC, which is 5:30 AM IST. The kundli, matching, Manglik and Moon sign tools can be used without an account. If you need more questions, the optional Pro plan raises the limit to 6 a day; it is priced in US dollars ($2.99 a month or $29.99 a year), so your bank converts it to rupees. Details are on the [pricing page](/pricing). There is no gemstone or puja selling, and no per-minute meter running while you think.",
    },
    {
      type: "p",
      text: "To write a better question, see how to [phrase one question for a chart-based answer](/blog/ask-astrologer-free). Ready to try? [Ask the AI astrologer free](/ai-astrologer) — it takes about a minute to go from birth details to your first answer.",
    },

    { type: "h2", text: "How accurate is an AI astrologer? An honest answer" },
    {
      type: "p",
      text: "Accuracy has two layers, and it helps to separate them.",
    },
    {
      type: "ul",
      items: [
        "Calculation accuracy: are the planets, Lagna, houses and dashas correct? This is mathematics, not opinion. With correct birth details and a proper ephemeris plus Lahiri ayanamsa, the chart should match what a careful panchang-based astrologer would draw. Astrojanta's engine is tested against reference points such as the Lahiri ayanamsa at J2000, Makar Sankranti and the well-known chart of Indian Independence.",
        "Interpretive accuracy: is the reading meaningful? Astrology describes tendencies and favourable or challenging periods; it does not deliver certainties. No AI, and no human, can honestly promise the exact date of a wedding or a job offer.",
      ],
    },
    { type: "p", text: "Practical limits to keep in mind:" },
    {
      type: "ul",
      items: [
        "A birth time off by 10–15 minutes can change the Lagna and house placements, and with them many answers.",
        "Without a birth time, answers rely on the Moon chart and say less about houses.",
        "Different traditions (Parashari, KP, Lal Kitab, South Indian systems) can read the same chart differently. Astrojanta's AI follows the Parashari tradition.",
        "A language model can still phrase something poorly or overstate it. Treat every answer as guidance for reflection, and ask follow-up questions when something seems off.",
        "An AI astrologer is not a doctor, lawyer, financial adviser or counsellor. For health, legal, money or mental-health matters, consult a qualified professional. If you are in distress in India, call Tele-MANAS on 14416 (24×7, free).",
      ],
    },

    { type: "h2", text: "Privacy: what happens to your birth details" },
    {
      type: "p",
      text: "Your date, time and place of birth are personal data, so check how any app treats them. On Astrojanta, birth details are encrypted at rest, chart data and your question are shared with the AI model provider only to generate an answer, your password is never sent to it, and you can delete your account and data at any time. The [privacy policy](/privacy) explains this under India's Digital Personal Data Protection Act, 2023.",
    },

    { type: "h2", text: "How to choose the best AI astrologer app in India" },
    {
      type: "p",
      text: "There are now many AI astrology apps and websites. Rather than trusting a ranking, test any of them, including Astrojanta, against these criteria:",
    },
    {
      type: "ul",
      items: [
        "Does it calculate a real Vedic chart? It should ask for exact birth time and place, show your Lagna, rashi, nakshatra and dasha, and say which ayanamsa it uses (Lahiri is the Indian standard).",
        "Do answers cite your chart? Good answers mention specific houses, lords and dasha periods. Generic lines that could apply to anyone are a red flag.",
        "Language: can you chat in Hindi, Hinglish or your own language, and does it reply in the same script?",
        "Clear free tier and pricing: how many free questions, when the limit resets, and what paid plans cost, shown before you pay. Be wary of per-minute charges that are hard to track.",
        'No fear-selling: an app that pushes expensive gemstones, pujas or "urgent" remedies after scaring you about a dosha is putting sales first.',
        "Honesty about limits: it should admit uncertainty, flag when an answer depends on birth time, and avoid medical, legal or financial claims.",
        "Privacy: a readable privacy policy, encryption, and a way to delete your data.",
        "A real operator: a contact email and an identifiable person or company behind the service.",
      ],
    },
    {
      type: "p",
      text: "A quick test: ask the same question twice, worded differently. A chart-based AI astrologer should give consistent reasoning that points to the same placements.",
    },

    { type: "h2", text: "Related free tools and guides" },
    {
      type: "ul",
      items: [
        "[Free kundli](/kundli) — Lagna, rashi, nakshatra, Navamsa and Vimshottari dasha in seconds.",
        "[Kundli matching](/matching) — 36-gun Ashtakoot milan for shaadi; see also [kundli milan online free](/blog/kundli-milan-online-free) and [Varna koota meaning](/blog/varna-koota-meaning).",
        "[Manglik calculator](/manglik) — Mars from Lagna and Moon with cancellations.",
        "[Moon sign finder](/moon-sign) — your Vedic rashi and birth nakshatra.",
        "[How to read your kundli with an AI kundli reader](/blog/ai-kundli-reader) and [free AI kundli online](/blog/free-ai-kundli-online).",
        "[Ask an astrologer free](/blog/ask-astrologer-free) — tips for getting clear answers to your questions.",
      ],
    },
    {
      type: "p",
      text: "Astrology works best as a lens for understanding yourself and your timing, not as a source of fear. Start with your own chart, ask clear questions, and [chat with the AI astrologer free](/ai-astrologer) in the language you are most comfortable with.",
    },
  ],
  faqs: [
    {
      q: "Is there a free AI astrologer in India?",
      a: "Yes. Astrojanta's AI astrologer is free with a free account: 2 questions a day, resetting at 5:30 AM IST. The kundli, kundli matching, Manglik and Moon sign tools are free without sign-up.",
    },
    {
      q: "Can I chat with an AI astrologer in Hindi?",
      a: 'Yes. You can write in Hindi (Devanagari), Hinglish such as "meri shaadi kab hogi?", or English, and the AI astrologer replies in the same language and script.',
    },
    {
      q: "How does an AI astrologer read my kundli?",
      a: "It first calculates your Vedic chart from your birth date, time and place — sidereal positions with the Lahiri ayanamsa, Lagna, houses, nakshatra and Vimshottari dasha — and then the AI interprets only that computed data.",
    },
    {
      q: "Is AI astrology accurate?",
      a: "The chart calculation can be exact if your birth details are correct. Interpretation describes tendencies and timing, not certainties, and an incorrect birth time can change the Lagna and houses.",
    },
    {
      q: "Is an AI astrologer better than a pandit?",
      a: "It is different. An AI astrologer is instant, consistent, private and low-cost; an experienced pandit brings judgement, intuition and rituals. Many people use AI to understand their chart and a pandit for major decisions.",
    },
    {
      q: "What is AI jyotish?",
      a: "AI jyotish means using artificial intelligence to explain Vedic (Jyotish) astrology. A good AI jyotish computes your birth chart first and uses a language model only to interpret it in plain language.",
    },
    {
      q: "Can an AI astrologer tell me when I will get married?",
      a: "It can explain which dasha periods and transits are traditionally favourable for marriage in your chart, based on the 7th house, Venus and Jupiter. It cannot guarantee a date.",
    },
    {
      q: "Can the AI astrologer check Manglik dosha and Sade Sati?",
      a: "Yes. Your chart includes Manglik status from Lagna and Moon with classical cancellations, and current transits for Sade Sati, and the AI can explain both. You can also use the free Manglik calculator directly.",
    },
    {
      q: "Do I need my exact birth time?",
      a: "For Lagna and house-based answers, yes. Without it you still get your Moon sign, nakshatra, planetary signs and dasha, and the AI tells you when an answer depends on the birth time.",
    },
    {
      q: "Is my birth data safe with an AI astrologer?",
      a: "On Astrojanta, birth details are encrypted at rest, only chart data and your question are sent to the AI provider, and you can delete your data any time. Always check an app's privacy policy before sharing details.",
    },
  ],
};

const shaniSadeSati2026: Post = {
  slug: "shani-sade-sati-2026",
  title: "Sade Sati 2026: Kin Rashiyon Par, Dates & Upay",
  h1: "Shani Sade Sati 2026 – Which Rashis Are Affected, Dates in IST, Dhaiya and Remedies (Upay)",
  description:
    "Shani 2026 mein Meen rashi mein: Kumbh, Meen aur Mesh par Sade Sati, Simha aur Dhanu par Dhaiya. Phase-wise asar, IST dates aur saral upay jaanein.",
  keyword: "shani sade sati 2026",
  published: "2026-11-04",
  updated: "2026-12-11",
  shortAnswer: {
    heading: "Shani margi kab hua?",
    text: "Shani 11 December 2026 ko 5:00 AM IST (Drik Panchang, New Delhi) par Meen rashi mein margi (seedhi chaal mein) ho chuka hai. Sade Sati aur Dhaiya ki list wahi hai: Kumbh, Meen aur Mesh par Sade Sati, aur Simha aur Dhanu par Dhaiya.",
  },
  intro:
    '"Kya meri Sade Sati chal rahi hai?" is one of the most searched astrology questions in India, and in 2026 the answer is simpler than usual. Shani (Saturn) spends the entire year in Meena rashi (Pisces), so no rashi enters or leaves Sade Sati in 2026. Kumbh (Aquarius), Meen (Pisces) and Mesh (Aries) Moon signs are under Shani Sade Sati, while Simha (Leo) and Dhanu (Sagittarius) are under Shani Dhaiya. Below you will find the exact Shani vakri and margi dates in IST, what each phase of Sade Sati means, rashi-wise effects, what really changed during the retrograde, the dates for 2027–2028, and practical, budget-friendly upay — without the fear that usually comes with the word "Shani".',
  body: [
    { type: "h2", text: "Shani Sade Sati 2026 at a glance (kin rashiyon par Sade Sati hai?)" },
    {
      type: "p",
      text: "Sade Sati is counted from your Moon sign (Chandra rashi), not your sun sign. It runs while Saturn transits the 12th, 1st and 2nd signs from your natal Moon — three signs of about two and a half years each, so roughly seven and a half years in total (saadhe saat saal). With Saturn in Meena throughout 2026, the picture for the year is:",
    },
    {
      type: "table",
      head: ["Rashi (Moon sign)", "Status in 2026", "Saturn's house from Moon"],
      rows: [
        ["Kumbh (Aquarius)", "Sade Sati – last phase (utarti Sade Sati)", "2nd"],
        ["Meen (Pisces)", "Sade Sati – peak / middle phase", "1st (over the Moon)"],
        ["Mesh (Aries)", "Sade Sati – first phase (chadhti Sade Sati)", "12th"],
        ["Simha (Leo)", "Shani Dhaiya – Ashtama Shani", "8th"],
        ["Dhanu (Sagittarius)", "Shani Dhaiya – Kantaka Shani", "4th"],
        ["Vrishabh, Mithun, Kark, Kanya, Tula, Vrishchik, Makar", "No Sade Sati or Dhaiya", "3rd, 5th–7th, 9th–11th"],
      ],
    },
    {
      type: "p",
      text: "2027 ki Sade Sati aur Dhaiya ki list alag hai, kyunki Shani 3 June 2027 ko Meen se Mesh mein aata hai. Poori list ke liye [Sade Sati 2027](/blog/sade-sati-2027) dekhein.",
    },
    {
      type: "p",
      text: 'Not sure of your Moon sign? Many people in India know their "naam rashi" from the first letter of their name, but that is not always the same as the Chandra rashi in your birth chart. Find your real Moon sign and nakshatra in seconds with the free [Moon sign finder](/moon-sign), check whether Sade Sati is running with the free [Sade Sati calculator](/sade-sati), or generate your full [free kundli](/kundli), which also shows your current Sade Sati status.',
    },

    { type: "h2", text: "Shani transit 2026 dates in IST (Shani vakri and margi)" },
    {
      type: "p",
      text: "Saturn entered sidereal Meena on 29–30 March 2025 (the exact night differs slightly between panchangs). In 2026 it does not change sign at all. Its only two big events were the retrograde (vakri) and direct (margi) stations, and both are now behind us:",
    },
    {
      type: "table",
      head: ["Event", "Date and time (IST, approx.)", "Saturn's position (Vedic / sidereal)"],
      rows: [
        ["Shani vakri (turned retrograde)", "Monday 27 July 2026, ~1:10 AM", "about 20°33′ Meena (Pisces)"],
        [
          "Shani margi (turned direct)",
          "Friday 11 December 2026, 5:00 AM IST (Drik Panchang, New Delhi)",
          "about 13°44′ Meena (Pisces)",
        ],
        ["Shani enters Mesh (first time)", "around 3 June 2027", "0° Mesh (Aries)"],
        ["Shani slips back into Meena (vakri)", "around 20–21 October 2027", "29° Meena"],
        ["Shani enters Mesh again, for good", "around 23–24 February 2028", "0° Mesh"],
      ],
    },
    {
      type: "p",
      text: "Station times vary by a few minutes between panchangs (Prokerala, Drik Panchang and others use slightly different methods and locations), because Saturn barely moves near a station. What matters is the day. Note also that Western sites put Saturn in Aries already in 2026 — that is the tropical zodiac. In Vedic astrology, with the Lahiri ayanamsa of roughly 24°, Saturn is still in Meena, which is why Indian Sade Sati lists differ from Western horoscopes. You can read more about how we calculate positions on our [methodology page](/about-methodology).",
    },

    { type: "h2", text: "What is Shani Sade Sati? (Sade Sati kya hai)" },
    {
      type: "p",
      text: "Saturn takes about 29.5 years to go around the zodiac, so it spends roughly two and a half years in each sign. Every 29–30 years it passes over the sign that holds your natal Moon. Because the Moon represents the mind (man), emotions, mother and everyday peace, Jyotish treats Saturn's slow pressure on the Moon — one sign before, on top of, and one sign after — as a long period of testing, responsibility and maturity. Most people experience Sade Sati two or three times in a lifetime.",
    },
    {
      type: "p",
      text: "Saturn is the karaka of karma, discipline, delay, hard work, servants and workers, old age, and justice. It is often called a teacher rather than a punisher: it rewards patience, honesty and effort, and it is harsh mainly on shortcuts. That is why the same Sade Sati can bring a promotion to one person and a difficult year to another.",
    },

    { type: "h2", text: "The three phases of Sade Sati (chadhti, madhya aur utarti)" },
    { type: "h3", text: "Phase 1 – Rising (Saturn in 12th from Moon): Mesh rashi in 2026" },
    {
      type: "p",
      text: "The 12th house rules expenses, sleep, foreign lands, hospitals and letting go. The first phase commonly shows up as rising kharcha, disturbed sleep, travel or relocation, and a feeling that old structures are slowly loosening. For Mesh rashi this phase began when Saturn entered Meena in March 2025.",
    },
    { type: "h3", text: "Phase 2 – Peak (Saturn over the Moon): Meen rashi in 2026" },
    {
      type: "p",
      text: "This is the phase people fear most, because Saturn sits directly on the Moon. It tends to bring heavier responsibilities, emotional pressure, health awareness and slow results — but also serious, lasting progress for those who work steadily. For Meen rashi the Sade Sati began in January 2023, when Saturn entered Kumbh, and the peak runs while Saturn is in Meena.",
    },
    { type: "h3", text: "Phase 3 – Setting (Saturn in 2nd from Moon): Kumbh rashi in 2026" },
    {
      type: "p",
      text: "The 2nd house rules family, savings, speech and food. The last phase usually concerns money discipline, family duties and the way you speak. Kumbh rashi has been in Sade Sati since January 2020 and is now in its final stretch, which ends only when Saturn settles in Mesh in February 2028.",
    },

    { type: "h2", text: "Rashi-wise effects of Sade Sati and Dhaiya in 2026" },
    {
      type: "p",
      text: "These are classical gochar (transit) tendencies based on your Moon sign alone. Your own birth chart — Saturn's natal strength, your Lagna and your running dasha — decides how strongly you feel them.",
    },
    { type: "h3", text: "Mesh (Aries) – Sade Sati first phase" },
    {
      type: "ul",
      items: [
        "Expenses, especially on family, health or travel, can rise — make a monthly budget and keep an emergency fund.",
        "Sleep and stress need care; avoid late-night overwork.",
        "Good time for long-term planning, foreign-related work and clearing old debts.",
        "Avoid impulsive job changes; build skills now so that 2027–2028 opportunities find you ready.",
      ],
    },
    { type: "h3", text: "Meen (Pisces) – Sade Sati peak" },
    {
      type: "ul",
      items: [
        "Career may feel slow, with more work and less credit — consistency pays off later.",
        "Keep a steady daily routine (dincharya), regular health check-ups and simple food.",
        "Relationships may feel heavy; speak calmly and avoid ego clashes at home and office.",
        "Natives whose natal Moon lies between about 13° and 21° Meena feel the 2026 retrograde most, because Saturn crosses that degree three times.",
      ],
    },
    { type: "h3", text: "Kumbh (Aquarius) – Sade Sati last phase" },
    {
      type: "ul",
      items: [
        "Focus on savings, EMIs and family finances; avoid lending large sums.",
        "Watch your speech — harsh words can create family disputes.",
        "Many Kumbh natives feel relief compared with 2023–2025; the lessons now consolidate.",
        "Good time to complete pending property or family matters patiently.",
      ],
    },
    { type: "h3", text: "Simha (Leo) – Ashtama Shani (Dhaiya)" },
    {
      type: "p",
      text: "Saturn in the 8th from the Moon is traditionally linked with sudden changes, hidden worries, health matters and in-laws' issues. Drive carefully, avoid risky investments and keep paperwork in order. This Dhaiya ends when Saturn leaves Meena for good in February 2028.",
    },
    { type: "h3", text: "Dhanu (Sagittarius) – Kantaka Shani (Dhaiya)" },
    {
      type: "p",
      text: "Saturn in the 4th from the Moon touches home, mother, property, vehicles and peace of mind. Expect property or house-shifting decisions to take longer; take care of your mother's health and avoid buying property in a hurry.",
    },
    { type: "h3", text: "Other rashis" },
    {
      type: "p",
      text: "For Vrishabh, Kark and Makar Moon signs, Saturn is in the 11th, 9th and 3rd houses respectively — the 3rd and 11th are classically among the best positions for Saturn, so 2026 can reward effort. Vrishabh should note, however, that its own Sade Sati begins when Saturn enters Mesh in June 2027.",
    },

    { type: "h2", text: "Shani vakri 2026 khatam: did the retrograde make Sade Sati worse?" },
    {
      type: "p",
      text: "No phase changed because of the retrograde. From 27 July to 11 December 2026 Saturn moved back from about 20° to 13° of Meena, but it never left the sign, so nobody entered or exited Sade Sati. What changed was the tone: a vakri Saturn is traditionally read as a time of review — pending matters return, old responsibilities need finishing, and decisions taken earlier in the year are tested. Shani became margi on 11 December 2026, so delayed work usually starts moving again from here on. For a broader view of retrogrades, see our guide to [Budh vakri 2026](/blog/mercury-retrograde-2026).",
    },

    { type: "h2", text: "Sade Sati dates 2027–2028: when will it end? (Sade Sati kab khatam hogi)" },
    {
      type: "ul",
      items: [
        "Kumbh: Sade Sati effectively ends when Saturn settles in Mesh around 23–24 February 2028. The first exit in June 2027 is temporary, because Saturn returns to Meena from October 2027 to February 2028.",
        "Meen: the peak ends in February 2028; Meen then enters the last phase while Saturn is in Mesh (until around 2030).",
        "Mesh: the peak begins when Saturn enters Mesh in June 2027, pauses during the October 2027–February 2028 dip, and resumes from February 2028.",
        "Vrishabh: Sade Sati begins with Saturn's entry into Mesh in June 2027, and for good from February 2028.",
        "Simha and Dhanu: Dhaiya ends in February 2028; Kanya (Ashtama) and Makar (Kantaka) begin Dhaiya when Saturn enters Mesh.",
      ],
    },

    { type: "h2", text: "Shani Sade Sati remedies (Shani ke upay) that are simple and free" },
    {
      type: "p",
      text: "Classical texts and Indian tradition suggest many upay for Saturn. Most effective ones cost little or nothing and are really about the qualities Saturn values — discipline, humility and service. Nobody needs to spend thousands on pujas out of fear.",
    },
    {
      type: "ul",
      items: [
        "Recite the Hanuman Chalisa, especially on Tuesdays and Saturdays; Hanuman ji is traditionally believed to protect devotees from Shani's troubles.",
        'Chant the Shani mantra "Om Sham Shanaishcharaya Namah" 108 times on Saturdays, or the Shani beej mantra "Om Praam Preem Praum Sah Shanaye Namah".',
        "On Saturdays, light a sarson (mustard) oil diya under a peepal tree or at a Shani temple.",
        "Donate black til, urad dal, mustard oil, blankets or shoes to the needy, labourers or elderly people — service to workers is Saturn's favourite remedy.",
        "Be honest at work, respect elders and staff, and avoid alcohol, lies and shortcuts during Sade Sati.",
        "Keep a fixed routine: wake up early, exercise, and finish pending work — Saturn rewards consistency.",
        "Gemstones such as neelam (blue sapphire) should never be worn just because of Sade Sati; wear them only after a full chart analysis.",
      ],
    },

    { type: "h2", text: "How to check your own Sade Sati online free" },
    {
      type: "p",
      text: 'Sade Sati depends only on your natal Moon sign, but how it feels depends on your whole chart. On Astrojanta you can: (1) create your [free Vedic kundli](/kundli) with date, time and place of birth; (2) see your Moon sign, nakshatra, Saturn\'s natal position and your running Vimshottari dasha; and (3) ask the [AI astrologer](/ai-astrologer) in Hindi or English, for example "Meri Sade Sati kab khatam hogi?" or "Shani dasha aur Sade Sati ek saath chal rahi hai, kya karun?". If you are planning marriage during Sade Sati, also check [kundli milan](/matching) and your [Manglik status](/manglik) — Sade Sati alone is not a reason to delay a shaadi.',
    },
    {
      type: "p",
      text: "Saturn's own house and sign in your birth chart decide how heavy a Sade Sati feels, so it is worth reading that part of the chart yourself. The house-then-lord-then-karaka order is set out in [kundli kaise padhein](/blog/ai-kundli-reader), and if your Sade Sati worries are really about when a marriage will happen, [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) explains how timing is read from the 7th house and the dasha rather than from a transit.",
    },

    { type: "h2", text: "Common Sade Sati myths" },
    {
      type: "ul",
      items: [
        "Myth: Sade Sati always brings bad luck. Fact: many people get promotions, marriage or property during Sade Sati; it brings responsibility, not only loss.",
        "Myth: your naam rashi decides Sade Sati. Fact: it is your Chandra rashi from the birth chart.",
        "Myth: you must do an expensive Shani puja. Fact: classical remedies are simple — discipline, mantra, daan and service.",
        "Myth: Sade Sati and Shani mahadasha are the same. Fact: Sade Sati is a transit; the mahadasha is a 19-year Vimshottari period in your own chart. How that period is calculated, and how to find whether you are even in it, is in [Vimshottari mahadasha kaise nikalein](/blog/vimshottari-mahadasha).",
      ],
    },
    {
      type: "p",
      text: "Related reading: [Manglik dosha meaning](/blog/manglik-dosha-meaning), [free AI kundli online](/blog/free-ai-kundli-online) and [AI astrologer free in Hindi](/blog/ai-astrologer-free-hindi).",
    },
  ],
  faqs: [
    {
      q: "Which rashis have Shani Sade Sati in 2026?",
      a: "Kumbh (Aquarius) in the last phase, Meen (Pisces) in the peak phase and Mesh (Aries) in the first phase, because Saturn stays in sidereal Meena for all of 2026.",
    },
    {
      q: "Which rashis have Shani Dhaiya in 2026?",
      a: "Simha (Leo) has Ashtama Shani (Saturn in the 8th) and Dhanu (Sagittarius) has Kantaka Shani (Saturn in the 4th) from the Moon sign.",
    },
    {
      q: "When were Shani vakri and margi in 2026?",
      a: "Both are done: Saturn turned retrograde on 27 July 2026 (around 1 AM IST) and turned direct (margi) on 11 December 2026 at 5:00 AM IST (Drik Panchang, New Delhi), staying in Meena throughout.",
    },
    {
      q: "Does Saturn change sign in 2026?",
      a: "No. Saturn entered Meena in March 2025 and first enters Mesh around 3 June 2027, so no rashi starts or ends Sade Sati in 2026.",
    },
    {
      q: "When will Kumbh rashi Sade Sati end?",
      a: "It effectively ends when Saturn settles in Mesh around 23–24 February 2028. Saturn briefly enters Mesh in June 2027 but returns to Meena from October 2027.",
    },
    {
      q: "When will Sade Sati start for Vrishabh (Taurus) rashi?",
      a: "Vrishabh Sade Sati begins when Saturn enters Mesh around 3 June 2027, and continues for good from February 2028.",
    },
    {
      q: "Is Sade Sati calculated from naam rashi or Moon sign?",
      a: "From your Chandra rashi (Moon sign) in the birth chart. Your naam rashi can be different, so check your Moon sign from your date, time and place of birth.",
    },
    {
      q: "What are the best remedies for Shani Sade Sati?",
      a: "Hanuman Chalisa, the Shani mantra on Saturdays, a mustard oil diya, donating black til, urad or blankets to the needy, and honest, disciplined work. Avoid wearing neelam without a full chart analysis.",
    },
    {
      q: "Can I get married during Sade Sati?",
      a: "Yes. Sade Sati alone is not a reason to delay marriage. Look at kundli milan, the 7th house, and your running dasha rather than Sade Sati by itself.",
    },
    {
      q: "Why do Western sites show Saturn in Aries in 2026?",
      a: "They use the tropical zodiac. Vedic astrology uses the sidereal zodiac with the Lahiri ayanamsa (about 24°), so in Jyotish Saturn is still in Meena (Pisces).",
    },
  ],
};

const rashifal2027: Post = {
  slug: "rashifal-2027",
  title: "Rashifal 2027: Mesh se Meen, Har Rashi",
  h1: "Rashifal 2027 – Mesh se Meen Tak Poora Varshik Yearbook: Career, Shaadi, Dhan, Health",
  description:
    "Mesh se Meen tak varshik rashifal 2027: Guru Kark (25 Jan–26 Jun), Shani Mesh (3 Jun). Har rashi ka career, shaadi, dhan, Sade Sati, upay.",
  keyword: "rashifal 2027",
  published: "2026-11-05",
  updated: "2026-12-22",
  intro:
    "Yeh Mesh se Meen tak ka varshik rashifal 2027 yearbook hai — har rashi ke liye career, shaadi, dhan, health aur short upay. Saal ke do bade gochar yahan bhi hain (Guru 25 January–26 June Kark uchch; Shani 3 June ko Mesh), lekin life areas ka overview [Saal 2027 kaisa rahega](/blog/saal-2027-kaisa-rahega) mein alag se padha gaya hai. Mahine ka pehla detailed padhaav [January 2027 rashifal](/blog/january-2027-rashifal) mein hai. Apni Chandra rashi chuniye; neeche har rashi ka section hai. Vedic (sidereal, Lahiri).",
  body: [
    {
      type: "p",
      text: "Apni rashi par seedha jaayein: [Mesh](#mesh-rashifal-2027) · [Vrishabh](#vrishabh-rashifal-2027) · [Mithun](#mithun-rashifal-2027) · [Kark](#kark-rashifal-2027) · [Singh](#singh-rashifal-2027) · [Kanya](#kanya-rashifal-2027) · [Tula](#tula-rashifal-2027) · [Vrishchik](#vrishchik-rashifal-2027) · [Dhanu](#dhanu-rashifal-2027) · [Makar](#makar-rashifal-2027) · [Kumbh](#kumbh-rashifal-2027) · [Meen](#meen-rashifal-2027)",
    },
    { type: "h2", text: "Horoscope 2027 India (Vedic) quick summary" },
    {
      type: "p",
      text: "In the Vedic (sidereal) zodiac, Jupiter is exalted in Cancer from 25 January to 26 June 2027, and Saturn enters Aries on 3 June before returning to Pisces on 20 October. Find your Vedic moon sign first, then read your sign below. For January’s gochar (Mangal vakri, Guru into Kark, [Makar Sankranti 2027](/blog/makar-sankranti-2027)) see the [January 2027 rashifal](/blog/january-2027-rashifal).",
    },
    {
      type: "p",
      text: "Every November, millions of people in India start searching for their varshik rashifal for the coming year. 2027 is a genuinely eventful year in Vedic astrology: Shani (Saturn) leaves Meena and enters Mesh for the first time in about 30 years, Guru (Jupiter) spends the first half of the year exalted in Kark, and Rahu–Ketu sit on the Makar–Kark axis for the whole year. This rashifal 2027 explains each big gochar (transit) with dates in IST, then gives a practical horoscope 2027 for all 12 rashis — career and naukri, love and shaadi, dhan, health and one simple upay each. Everything is calculated in the sidereal zodiac with the Lahiri ayanamsa, the system used by Indian panchangs, and read from your Moon sign (Chandra rashi).",
    },
    { type: "h2", text: "Is yearbook mein kya-kya hai (aur kya alag page par hai)" },
    {
      type: "p",
      text: "Yeh page 12 rashi ka yearbook hai. Saal ke life-area overview — career, paisa, shaadi, sehat aur do daur — [Saal 2027 kaisa rahega](/blog/saal-2027-kaisa-rahega) mein alag se hai. January ka masik breakdown — har rashi ke liye career, paisa, rishte aur upay — [January 2027 rashifal](/blog/january-2027-rashifal) mein hai. Yearbook slow planets par tikta hai: Saturn (~2.5 years/sign), Jupiter (~1 year/sign) aur Rahu–Ketu (~18 months/sign pair). 2027 mein yeh sab active hain:",
    },
    {
      type: "ul",
      items: [
        "Shani gochar 2027: Saturn moves from Meena into Mesh on 3 June 2027, turns vakri in August, slips back into Meena on 20 October and becomes margi on 24 December. In Mesh, Saturn is neecha (debilitated), so June–October is a period of discipline, restructuring and hard work for many people.",
        "Guru gochar 2027: Jupiter starts the year in Simha, moves back (vakri) into Kark on 25 January, where it is uchcha (exalted), returns to Simha on 26 June and enters Kanya on 26 November. The first half of 2027 is classically the best time of the year for education, children, marriage talks and new beginnings.",
        "Rahu ketu gochar 2027: Rahu stays in Makar and Ketu in Kark for the whole of 2027 (they changed sign on 5 December 2026), so ambition in career and status (Rahu) and detachment around home and emotions (Ketu) are background themes all year.",
        "Mangal vakri 2027: Mars is retrograde from 10 January to 1 April, moving from Simha back into Kark — so avoid hasty property, vehicle and legal decisions in the first quarter.",
        "Surya grahan 2027: the total solar eclipse of 2 August 2027 is seen in India only as a partial eclipse in the late afternoon (roughly 3:45–5:50 PM IST, depending on the city). The three Chandra grahans of 2027 are penumbral and carry no sutak.",
      ],
    },
    {
      type: "p",
      text: "In short, 2027 rewards patience and planning. The first half (Jupiter exalted) is better for starting things — shaadi, admission, a new job — and the second half (Saturn in Mesh, then retrograde) is better for finishing, consolidating and paying off debts. For a Hinglish rashi-by-rashi read with month-wise highlights, see our [saal 2027 ka poora overview](/blog/saal-2027-kaisa-rahega). Grahan ke samay aur sutak ke liye [Grahan 2027](/blog/grahan-2027) dekhein, aur shubh kaam ke liye [Mundan Muhurat 2027](/blog/mundan-muhurat-2027) bhi.",
    },
    {
      type: "p",
      text: "Ek baat yaad rakhiye jo rashifal padhte waqt aksar chhoot jaati hai: ek hi gochar do logon par alag asar daalta hai, kyunki unki chal rahi dasha alag hoti hai. Apni dasha khud nikaalni ho to [mahadasha kaise nikalein](/blog/vimshottari-mahadasha) mein poora hisaab hai, aur us dasha ke lord ko apni chart mein kaise padhein yeh [kundli kaise padhein](/blog/ai-kundli-reader) mein ek worked example ke saath diya gaya hai.",
    },

    { type: "h2", text: "Gochar 2027 dates in IST (Shani, Guru, Rahu–Ketu, Mangal)" },
    {
      type: "table",
      head: ["Planet event", "Date and time (IST, approx.)", "Sign (Vedic / sidereal, Lahiri)"],
      rows: [
        [
          "Rahu enters Makar, Ketu enters Kark (mean node)",
          "Saturday 5 December 2026, ~10:30 PM",
          "Rahu in Makar, Ketu in Kark until June 2028",
        ],
        ["Guru (Jupiter) turns vakri", "Sunday 13 December 2026, ~6:00 AM", "about 2°47′ Simha"],
        ["Mangal (Mars) turns vakri", "Sunday 10 January 2027, ~6:30 PM", "about 16°11′ Simha"],
        [
          "Guru re-enters Kark (vakri, exalted)",
          "Monday 25 January 2027, 12:52 AM (Drik Panchang, New Delhi)",
          "Kark (Cancer)",
        ],
        ["Mangal re-enters Kark (vakri)", "Wednesday 10 March 2027, ~12:30 AM", "Kark (Cancer)"],
        ["Mangal turns margi", "Thursday 1 April 2027, ~7:30 PM", "about 26°41′ Kark"],
        ["Guru turns margi", "Tuesday 13 April 2027, ~8:00 AM", "about 22°45′ Kark"],
        ["Shani enters Mesh (first time)", "Thursday 3 June 2027, ~5:30–6:30 AM", "Mesh (Aries) — Saturn neecha"],
        ["Guru enters Simha again", "Saturday 26 June 2027, ~5:15–5:45 AM", "Simha (Leo)"],
        ["Surya grahan (partial in India)", "Monday 2 August 2027, ~3:45–5:50 PM", "Sun and Moon in Kark"],
        ["Shani turns vakri", "Monday 9 August 2027, ~11:00–11:30 PM", "about 3°38′ Mesh"],
        ["Shani slips back into Meena (vakri)", "Wednesday 20 October 2027, ~6:00–7:15 AM", "Meena (Pisces)"],
        ["Guru enters Kanya", "Friday 26 November 2027, ~6:45–7:15 PM", "Kanya (Virgo)"],
        ["Shani turns margi", "Friday 24 December 2027, ~8:15–9:15 AM", "about 26°46′ Meena"],
        ["Shani enters Mesh for good", "Wednesday 23 February 2028, ~7:30 PM", "Mesh (Aries)"],
      ],
    },
    {
      type: "p",
      text: "These dates come from Astrojanta's own calculation engine (sidereal, Lahiri ayanamsa, mean Rahu–Ketu) and match Drik Panchang and Prokerala to the day. Times differ by a few minutes between panchangs — up to about 45 minutes for Jupiter and Saturn ingresses — because each uses a slightly different Lahiri value and method, so we give ranges. Two common confusions: Western (tropical) horoscopes already put Saturn in Aries in 2026 and Jupiter in Leo or Virgo at different dates, because the tropical zodiac is about 24° ahead of the Vedic one. And some panchangs use the true node for Rahu–Ketu, which changed sign on 25 November 2026 instead of 5 December. Read more on [how we calculate](/about-methodology).",
    },

    { type: "h2", text: "Meri rashi kaise pata kare? Moon sign vs sun sign" },
    {
      type: "p",
      text: "Vedic rashifal is always read from your Chandra rashi — the sign the Moon occupied when you were born. It is not your Western sun sign (the “star sign” in magazines), and it is often not your naam rashi from the first letter of your name either. A person born on 20 April, for example, is “Taurus” in Western astrology but can have any of the 12 rashis as their Moon sign. If you read the wrong rashi, the whole year's prediction will be wrong.",
    },
    {
      type: "p",
      text: "Find your real Moon sign and nakshatra in a few seconds with the free [Chandra rashi calculator](/moon-sign), or make your full [free kundli](/kundli) to also see your Lagna and running dasha. For a personal 2027 reading, ask the [AI astrologer](/ai-astrologer) in Hindi or English — for example “2027 mein meri naukri kab lagegi?” or “Shaadi ka yog kab hai?”. Our guide to the [free AI astrologer in Hindi](/blog/ai-astrologer-free-hindi) explains how to ask good questions.",
    },

    { type: "h2", text: "Mesh se Meen: 12 rashi ka varshik padhaav" },
    {
      type: "p",
      text: "Each reading below is based on classical gochar rules from your Moon sign: Saturn and Rahu–Ketu give their best results in the 3rd, 6th and 11th houses, and Jupiter in the 2nd, 5th, 7th, 9th and 11th. Your own dasha and birth chart decide how strongly you feel these trends, so treat this as the weather of the year, not a fixed destiny.",
    },

    { type: "h3", text: "Mesh rashifal 2027 (Aries horoscope 2027)", id: "mesh-rashifal-2027" },
    {
      type: "p",
      text: "Saturn moves from your 12th house onto your Moon sign on 3 June (peak of Sade Sati until 20 October), Jupiter moves between your 5th and 4th houses, and Rahu is in your 10th all year.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Rahu in the 10th brings ambition and sudden opportunities, especially in tech, sales and politics. June–October demands extra hard work with slow recognition — do not quit a job without a new offer in hand.",
        "Love / shaadi: January and from late June (Jupiter in the 5th) are favourable for love and for families finalising rishtas. Avoid ego clashes when Saturn is over the Moon.",
        "Dhan: steady income, but expenses on home, vehicle or a parent's needs rise; avoid large loans in the first quarter (Mars vakri).",
        "Health: watch sleep, joints and stress from June. A fixed routine helps more than anything else.",
        "Upay: recite the Hanuman Chalisa on Tuesdays and Saturdays.",
      ],
    },

    { type: "h3", text: "Vrishabh rashifal 2027 (Taurus horoscope 2027)", id: "vrishabh-rashifal-2027" },
    {
      type: "p",
      text: "Saturn is in your 11th house (very good) until June, then your Sade Sati begins with Saturn in the 12th from 3 June to 20 October. Jupiter is in your 3rd and 4th houses; Rahu is in your 9th.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: January–May is one of your best windows in years for promotions, gains and networking — act early. From June, workload and travel rise.",
        "Love / shaadi: family support is good; marriage talks can progress in the first half. Distance or travel may test relationships after June.",
        "Dhan: strong gains early in the year; from June expenses rise (foreign travel, hospital, house). Build savings before then.",
        "Health: guard sleep and eyes in the second half; avoid overwork.",
        "Upay: donate white rice or milk on Fridays and respect elders and teachers (Rahu in the 9th).",
      ],
    },

    { type: "h3", text: "Mithun rashifal 2027 (Gemini horoscope 2027)", id: "mithun-rashifal-2027" },
    {
      type: "p",
      text: "Saturn is in your 10th house, then 11th from June to October; Jupiter is in your 3rd and, from January to June, your 2nd (good for money). Rahu is in your 8th and Ketu in your 2nd.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: hard, responsible work in the 10th brings respect; June–October gives gains, salary increments and help from seniors.",
        "Love / shaadi: February–June (Jupiter in the 2nd) is good for family events and engagement. Speak softly — Ketu in the 2nd can make words sound harsh.",
        "Dhan: savings improve in the first half; avoid speculation, crypto and risky trading (Rahu in the 8th).",
        "Health: Rahu in the 8th calls for care while driving and for regular check-ups; do not ignore small symptoms.",
        "Upay: feed green grass to cows on Wednesdays and chant “Om Budhaya Namah”.",
      ],
    },

    { type: "h3", text: "Kark rashifal 2027 (Cancer horoscope 2027)", id: "kark-rashifal-2027" },
    {
      type: "p",
      text: "Jupiter is exalted over your Moon sign from 25 January to 26 June — the headline of your year — and then in your 2nd. Saturn is in your 9th, then 10th from June to October. Ketu sits on your Moon sign and Rahu in your 7th all year.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: respect and wisdom grow in the first half; June–October (Saturn in the 10th) brings heavy responsibility but real career building.",
        "Love / shaadi: Jupiter on the Moon supports shaadi, but Rahu in the 7th asks you to check the rishta carefully — do proper [kundli milan](/matching) and verify facts before committing.",
        "Dhan: from late June (Jupiter in the 2nd) savings and family wealth improve.",
        "Health: Ketu on the Moon can bring restlessness or a feeling of detachment; meditation and sleep routine help.",
        "Upay: offer water to Shivling on Mondays and chant “Om Namah Shivaya”.",
      ],
    },

    { type: "h3", text: "Singh (Simha) rashifal 2027 (Leo horoscope 2027)", id: "singh-rashifal-2027" },
    {
      type: "p",
      text: "Saturn is in your 8th (Ashtama Shani dhaiya) except from June to October, when it is in your 9th. Jupiter is in your sign, then in your 12th from January to June, and in your 2nd from 26 November. Rahu is in your 6th (good) and Ketu in your 12th.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Rahu in the 6th helps you beat competition, crack exams and win disputes. June–October brings relief and support from seniors or father.",
        "Love / shaadi: relationships are steady but need patience; good dates for shaadi come after late June when Jupiter returns to your sign.",
        "Dhan: expenses (travel, hospital, spiritual) are high in the first half; from late November Jupiter in the 2nd brings better savings.",
        "Health: Ashtama Shani calls for care with chronic issues and while driving; get insurance in place.",
        "Upay: offer water to the Sun at sunrise and recite the Aditya Hridayam on Sundays.",
      ],
    },

    { type: "h3", text: "Kanya rashifal 2027 (Virgo horoscope 2027)", id: "kanya-rashifal-2027" },
    {
      type: "p",
      text: "Jupiter is in your 11th house (gains) from January to June, then your 12th, and on your Moon sign from 26 November. Saturn is in your 7th, and in your 8th (Ashtama Shani) from June to October. Rahu is in your 5th and Ketu in your 11th.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: February–June is your best phase — gains, bonuses and new contacts. Use it; June–October can bring sudden changes at work.",
        "Love / shaadi: Saturn in the 7th means serious relationships and possible marriage, often with someone mature; avoid quarrels with your spouse from June.",
        "Dhan: strong income in the first half (Jupiter and Ketu in the 11th). Avoid share-market gambling (Rahu in the 5th).",
        "Health: June–October needs extra care with digestion and old ailments.",
        "Upay: donate green moong dal on Wednesdays and help students with books.",
      ],
    },

    { type: "h3", text: "Tula rashifal 2027 (Libra horoscope 2027)", id: "tula-rashifal-2027" },
    {
      type: "p",
      text: "Saturn in your 6th house (one of its best positions) for most of the year, Jupiter in your 11th and 10th, Ketu in your 10th and Rahu in your 4th. Tula is one of the stronger rashis of 2027.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: victory over competitors, good results in government exams and job interviews. June–October (Saturn in the 7th) is good for partnerships and business.",
        "Love / shaadi: June–October brings serious marriage proposals; choose stability over glamour.",
        "Dhan: Jupiter in the 11th (January and July–November) brings gains; loans get repaid. Avoid buying property in a hurry (Rahu in the 4th).",
        "Health: generally good; Saturn in the 6th helps you recover from old illness.",
        "Upay: offer white flowers to Maa Lakshmi on Fridays and keep your home clean and uncluttered.",
      ],
    },

    { type: "h3", text: "Vrishchik rashifal 2027 (Scorpio horoscope 2027)", id: "vrishchik-rashifal-2027" },
    {
      type: "p",
      text: "Jupiter in your 10th, then your 9th (exalted, luck) from January to June, and your 11th from 26 November. Saturn is in your 5th, and in your 6th (good) from June to October. Rahu is in your 3rd (good) all year.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: one of the luckiest years for Vrishchik — courage (Rahu in the 3rd), luck (Jupiter in the 9th) and victory over rivals. Good for job change, promotion and starting a business.",
        "Love / shaadi: love affairs get serious with Saturn in the 5th; the first half of the year is good for marriage with family blessings.",
        "Dhan: income rises steadily; December 2027 (Jupiter in the 11th) is a strong finish.",
        "Health: good energy; take care of your children's health and studies.",
        "Upay: offer red flowers to Hanuman ji on Tuesdays and donate to a temple or gurukul.",
      ],
    },

    { type: "h3", text: "Dhanu rashifal 2027 (Sagittarius horoscope 2027)", id: "dhanu-rashifal-2027" },
    {
      type: "p",
      text: "Saturn is in your 4th (Kantaka Shani dhaiya) except June–October, when it is in your 5th. Jupiter, your rashi lord, is in your 9th, then your 8th from January to June, and your 10th from 26 November. Rahu is in your 2nd and Ketu in your 8th.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: the first half is slow with hidden obstacles; things open up from late June and especially from December (Jupiter in the 10th).",
        "Love / shaadi: June–October improves romance; keep peace at home and with your mother.",
        "Dhan: Rahu in the 2nd brings money from new sources but also loose spending — keep a written budget and avoid lending.",
        "Health: watch chest, heart and stress in the first half; avoid fried food.",
        "Upay: apply a tilak of haldi on Thursdays and feed yellow sweets (besan laddoo) to children.",
      ],
    },

    { type: "h3", text: "Makar rashifal 2027 (Capricorn horoscope 2027)", id: "makar-rashifal-2027" },
    {
      type: "p",
      text: "Saturn, your rashi lord, is in your 3rd house (excellent) for most of the year and in your 4th (Kantaka dhaiya) from June to October. Jupiter is in your 7th from January to June and your 9th from November. Rahu is on your Moon sign and Ketu in your 7th.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: courage, initiative and self-effort pay off — good for business, media and sales. Rahu on the Moon brings big ambitions; stay ethical.",
        "Love / shaadi: February–June is a strong shaadi yog window with Jupiter (exalted) aspecting your Moon from the 7th. Ketu in the 7th asks you to stay emotionally present with your partner.",
        "Dhan: steady progress; avoid property deals between June and October.",
        "Health: Rahu on the Moon can cause overthinking and anxiety; reduce screen time at night.",
        "Upay: light a sarson oil diya under a peepal tree on Saturdays.",
      ],
    },

    { type: "h3", text: "Kumbh rashifal 2027 (Aquarius horoscope 2027)", id: "kumbh-rashifal-2027" },
    {
      type: "p",
      text: "Your Sade Sati is in its last phase (Saturn in the 2nd), with a welcome break from 3 June to 20 October when Saturn is in your 3rd. Jupiter is in your 7th, then your 6th from January to June. Rahu is in your 12th and Ketu in your 6th.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: June–October is your breakthrough window — confidence returns and efforts finally show results. Ketu in the 6th helps you win over competitors.",
        "Love / shaadi: January and July–November (Jupiter in the 7th) are good for marriage and partnerships.",
        "Dhan: expenses on foreign travel or medical needs (Rahu in the 12th); control family spending and avoid standing guarantee for loans.",
        "Health: sleep and eyes need care; a daily walk and pranayam help.",
        "Upay: donate black til and blankets to the needy on Saturdays.",
      ],
    },

    { type: "h3", text: "Meen rashifal 2027 (Pisces horoscope 2027)", id: "meen-rashifal-2027" },
    {
      type: "p",
      text: "Saturn is on your Moon sign (peak of Sade Sati) except June–October, when it is in your 2nd. Jupiter, your rashi lord, is in your 6th, then exalted in your 5th from January to June, and in your 7th from 26 November. Rahu is in your 11th (gains) all year.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: despite Sade Sati, Rahu in the 11th brings gains and useful contacts; the first half is excellent for students and for exams.",
        "Love / shaadi: February–June is good for love and for having children; December (Jupiter in the 7th) supports marriage.",
        "Dhan: income grows; June–October asks for discipline with savings and family expenses.",
        "Health: Saturn on the Moon brings fatigue and low mood at times — keep a routine and do not skip check-ups.",
        "Upay: offer chana dal and haldi at a Vishnu temple on Thursdays and chant “Om Gram Greem Graum Sah Gurave Namah”.",
      ],
    },

    { type: "h2", text: "2027 lucky rashi: kis rashi ki kismat chamkegi?" },
    {
      type: "p",
      text: "Judged only by the classical gochar of Saturn, Jupiter and Rahu–Ketu, the most supportive Moon signs in 2027 are:",
    },
    {
      type: "ul",
      items: [
        "Vrishchik (Scorpio): Jupiter in the 9th and 11th, Rahu in the 3rd and Saturn in the 6th from June — luck, courage and victory together.",
        "Tula (Libra): Saturn in the 6th for most of the year plus Jupiter in the 11th — competition, exams and gains.",
        "Makar (Capricorn): Saturn in the 3rd and Jupiter aspecting from the 7th — effort and marriage yog.",
        "Vrishabh (Taurus): only January–May, when Saturn is in the 11th; plan your big moves early.",
        "Kanya (Virgo) and Meen (Pisces): a strong first half from Jupiter, with Ketu (Kanya) or Rahu (Meen) in the 11th.",
      ],
    },
    {
      type: "p",
      text: "Rashis that need more patience are Mesh, Simha and Dhanu (Sade Sati peak or Shani dhaiya), and Kark and Makar need care in relationships because of the Rahu–Ketu axis. Remember that a good dasha can outweigh a hard transit and vice versa — check yours in your [free kundli](/kundli).",
    },

    { type: "h2", text: "Sade Sati 2027 and Shani dhaiya 2027: kin rashiyon par?" },
    {
      type: "p",
      text: "Because Saturn changes sign twice in 2027, the Sade Sati list changes during the year:",
    },
    {
      type: "table",
      head: ["Rashi", "1 Jan – 2 Jun and 20 Oct – 31 Dec 2027 (Shani in Meena)", "3 Jun – 19 Oct 2027 (Shani in Mesh)"],
      rows: [
        ["Kumbh", "Sade Sati – last phase", "Break (Saturn in 3rd)"],
        ["Meen", "Sade Sati – peak", "Sade Sati – last phase"],
        ["Mesh", "Sade Sati – first phase", "Sade Sati – peak"],
        ["Vrishabh", "No Sade Sati", "Sade Sati begins (first phase)"],
        ["Simha", "Ashtama Shani dhaiya", "No dhaiya"],
        ["Kanya", "No dhaiya", "Ashtama Shani dhaiya"],
        ["Dhanu", "Kantaka Shani dhaiya", "No dhaiya"],
        ["Makar", "No dhaiya", "Kantaka Shani dhaiya"],
      ],
    },
    {
      type: "p",
      text: "Kumbh's Sade Sati and the dhaiya of Simha and Dhanu end for good when Saturn settles in Mesh around 23 February 2028. Vrishabh's Sade Sati resumes from then. For phase-wise effects, the full Shani vakri story and free remedies, read our detailed [Shani Sade Sati guide](/blog/shani-sade-sati-2026).",
    },

    { type: "h2", text: "Shaadi and vivah yog 2027" },
    {
      type: "p",
      text: "Jupiter is the main karaka for marriage, so the strongest shaadi windows of 2027 are when Jupiter is exalted (25 January – 26 June) — especially for Kark, Makar, Meen and Vrishchik Moon signs. Many families also avoid fixing wedding muhurats while Jupiter is combust (asta), which is roughly 16 August to 15 September 2027, and during Kharmas (Sun in Dhanu, mid-December to mid-January; Kharmas ends at [Makar Sankranti 2027](/blog/makar-sankranti-2027)). Before any rishta is finalised, match both kundlis with the free [kundli milan tool](/matching) and read our [guide to kundli milan online](/blog/kundli-milan-online-free). If Mangal dosha comes up, check your [Manglik status](/manglik) and read what [Manglik dosha really means](/blog/manglik-dosha-meaning) — it is often cancelled.",
    },

    { type: "h2", text: "Rashi anusar upay 2027 (simple remedies)" },
    {
      type: "p",
      text: "The best upay are inexpensive and build the qualities each planet values. Choose one and follow it for at least 40 days:",
    },
    {
      type: "ul",
      items: [
        "For Shani (Mesh, Vrishabh, Kumbh, Meen, Simha, Kanya, Dhanu, Makar): Hanuman Chalisa, a sarson oil diya on Saturdays, daan of black til, urad or blankets, and honest, disciplined work.",
        "For Guru (all rashis, especially Simha and Dhanu): respect teachers and elders, donate books or chana dal on Thursdays, and avoid giving false advice.",
        "For Rahu (Mesh, Mithun, Kark, Makar): avoid shortcuts and intoxicants, feed street dogs, and chant “Om Raam Rahave Namah” on Saturdays.",
        "For Ketu (Kark, Makar, Dhanu): Ganesh puja on Wednesdays, meditation, and donating a blanket to a temple.",
        "For Mangal vakri (January–March): avoid fights and rash driving, and recite the Hanuman Chalisa on Tuesdays.",
        "Gemstones: never wear neelam, gomed or other strong stones only because of a yearly rashifal; get a full chart reading first.",
      ],
    },

    { type: "h2", text: "Get your personal 2027 reading free" },
    {
      type: "p",
      text: "A Moon-sign rashifal is a good starting point, but your personal 2027 depends on your Lagna, your planets' natal strength and your Vimshottari dasha. On Astrojanta you can make your [free Vedic kundli](/kundli), see exactly which house Saturn and Jupiter transit for you, and then ask the [AI astrologer](/ai-astrologer) your 2027 questions in Hindi or English — “2027 mein ghar kharidne ka yog hai?”, “Career change kab karun?”, or “Mera Shani mahadasha kaisa rahega?”. Related reading: [free AI kundli online](/blog/free-ai-kundli-online) and [Budh vakri 2026](/blog/mercury-retrograde-2026).",
    },
  ],
  faqs: [
    {
      q: "Rashifal 2027 kya kehta hai?",
      a: "2027 is a year of big transits. Jupiter is exalted in Kark from 25 January to 26 June, which supports marriage, education and new starts, and Saturn enters Mesh on 3 June, which brings discipline and hard work. The first half is better for beginnings, the second half for consolidation.",
    },
    {
      q: "Shani kis rashi mein jayega 2027 mein?",
      a: "Saturn enters Mesh (Aries) on 3 June 2027, turns vakri on 9 August, returns to Meena (Pisces) on 20 October and enters Mesh for good around 23 February 2028 (sidereal, Lahiri, IST).",
    },
    {
      q: "Guru gochar 2027 kab hai?",
      a: "Jupiter moves back into Kark on 25 January 2027 (retrograde, exalted), turns direct on 13 April, enters Simha on 26 June and enters Kanya on 26 November 2027.",
    },
    {
      q: "Where are Rahu and Ketu in 2027?",
      a: "Rahu is in Makar (Capricorn) and Ketu in Kark (Cancer) for the whole of 2027. They entered these signs on 5 December 2026 (mean node) and stay until around June 2028.",
    },
    {
      q: "Which rashis have Sade Sati in 2027?",
      a: "Kumbh, Meen and Mesh all year (with a break for Kumbh from 3 June to 19 October), and Vrishabh from 3 June to 19 October, when Saturn is in Mesh.",
    },
    {
      q: "Which rashis have Shani dhaiya in 2027?",
      a: "Simha and Dhanu while Saturn is in Meena (January–2 June and from 20 October), and Kanya and Makar while Saturn is in Mesh (3 June–19 October).",
    },
    {
      q: "Which is the luckiest rashi in 2027?",
      a: "By classical gochar rules, Vrishchik (Scorpio) is the most supported, followed by Tula, Makar and, in the first half, Vrishabh, Kanya and Meen. Your own dasha can change this.",
    },
    {
      q: "2027 mein shaadi ke yog kis rashi ke hain?",
      a: "The strongest marriage windows are 25 January – 26 June 2027, when Jupiter is exalted, especially for Kark, Makar, Meen and Vrishchik Moon signs. Always confirm with kundli milan.",
    },
    {
      q: "Should I read rashifal by sun sign or moon sign?",
      a: "Vedic rashifal is read from your Moon sign (Chandra rashi) in the sidereal zodiac. Your Western sun sign is usually different, so find your Moon sign first.",
    },
    {
      q: "Meri rashi kaise pata kare?",
      a: "Enter your date, time and place of birth in a free Moon sign or kundli tool. The sign the Moon was in at your birth is your rashi; it may differ from your naam rashi.",
    },
    {
      q: "Is there a grahan in India in 2027?",
      a: "Yes. The solar eclipse of 2 August 2027 is visible as a partial eclipse across India in the late afternoon (about 3:45–5:50 PM IST, depending on the city). The 2027 lunar eclipses are penumbral, with no sutak.",
    },
    {
      q: "Rashifal kitna sahi hota hai?",
      a: "A rashifal based only on the Moon sign shows general trends shared by about one-twelfth of people. For accurate timing you need your full birth chart, Lagna and dasha.",
    },
  ],
};

const kaalSarpDosh: Post = {
  slug: "kaal-sarp-dosh",
  title: "Kaal Sarp Dosh: Kundli Mein Check & Saral Upay",
  h1: "Kaal Sarp Dosh – Kya Hota Hai, 12 Types, Effects, How to Check in Your Kundli and Upay",
  description:
    "Kaal Sarp Dosh kya hai aur apni kundli mein kaise check karein? Rahu-Ketu axis, 12 types, lakshan, saral upay, aur Ujjain-Trimbakeshwar puja ka sach.",
  keyword: "kaal sarp dosh",
  published: "2026-11-06",
  updated: "2026-11-09",
  intro:
    '"Pandit ji ne kaha meri kundli mein Kaal Sarp Dosh hai — ab kya hoga?" Few phrases in Indian astrology cause as much worry as this one. Kaal Sarp Dosh (also called Kaal Sarp Yog) is said to form when all seven planets sit on one side of the Rahu–Ketu axis in a birth chart. In this guide we explain, in plain language, what Kaal Sarp Dosh is, why it is said to happen, how to check it in your own kundli, the 12 commonly named types including Takshak, the effects people associate with it, and practical upay and nivaran — including what the well-known pujas at Trimbakeshwar and Ujjain actually involve. We also do something many articles skip: we separate what the classical texts say from later, popular practice, so you can make calm, informed decisions instead of fearful ones.',
  body: [
    { type: "h2", text: "Short answer: Kaal Sarp Dosh kya hai?" },
    {
      type: "p",
      text: "Kaal Sarp Dosh tab kaha jaata hai jab saaton grah (Surya se Shani tak) Rahu aur Ketu ke beech ek hi taraf hon. Ek bhi grah bahar ho to zyaadatar astrologer poora dosh nahi maante. Yeh naam BPHS jaise classical granthon mein nahi milta. Asar poori kundli par nirbhar hai, aur mehngi puja zaroori nahi hai.",
    },
    {
      type: "p",
      text: "Written in plain English, with the Hinglish terms you'll hear from a pandit: yog, lakshan, upay, nivaran.",
    },
    { type: "h2", text: "Kaal Sarp Dosh kya hota hai? (What is Kaal Sarp Dosh)" },
    {
      type: "p",
      text: "In a Vedic birth chart, Rahu and Ketu — the lunar nodes — are always exactly opposite each other, 180° apart. They split the zodiac into two halves. Kaal Sarp Dosh is the popular name for a chart in which the Sun, Moon, Mars, Mercury, Jupiter, Venus and Saturn all fall within one half, between Rahu and Ketu, leaving the other half empty of planets. The image is of a serpent: Rahu as the head (mukh), Ketu as the tail (poonch), with every planet caught inside its body.",
    },
    {
      type: "p",
      text: 'The word "Kaal" means time and also death, and "Sarp" means serpent. That frightening name is a large part of why the combination gets so much attention. Read literally, it simply describes a pattern: the planets\' energy is concentrated on one side of the nodal axis, so Rahu–Ketu themes — desire, obsession, sudden change, detachment, past karma — are said to colour the whole chart. Whether that is good or bad depends on everything else in the kundli.',
    },
    {
      type: "p",
      text: 'You will see it written as Kaal Sarp Dosh, Kalsarp Dosh, Kal Sarp Yog or Kaalsarp Yoga. They all mean the same thing. "Dosh" (flaw) is the term most people use and search for in India; "yog" (combination) is the more neutral word that many traditional astrologers prefer.',
    },

    { type: "h2", text: "Is Kaal Sarp Dosh in the classical texts? An honest answer" },
    {
      type: "p",
      text: "This is worth knowing before you spend money or lose sleep. The idea of Kaal Sarp Dosh as described above — all planets hemmed between Rahu and Ketu — is not named that way in the core classical works such as Brihat Parashara Hora Shastra (BPHS), Brihat Jataka or Saravali. It became widespread through later writers, regional traditions and, especially, popular astrology of the 20th century.",
    },
    {
      type: "p",
      text: "Classical texts do describe a Sarpa yoga, but it is a different thing. Among the Nabhasa yogas, Sarpa yoga forms when malefic planets occupy three kendras (angular houses 1, 4, 7 and 10) and is contrasted with Mala yoga, where benefics occupy them. It has nothing to do with all planets being between the nodes. Some texts also mention Sarpa drekkanas and nakshatra-based snake associations, but none of these is the modern Kaal Sarp Dosh.",
    },
    {
      type: "p",
      text: "So astrologers genuinely disagree. Some treat Kaal Sarp Yog as an important, time-tested observation; others regard it as a later addition that is often exaggerated. Both views exist among serious practitioners. Our approach at Astrojanta, explained on our [methodology page](/about-methodology), is to show you the combination if it is present, explain the tradition behind it, and never treat it as a verdict on your life.",
    },

    { type: "h2", text: "Kaal Sarp Dosh kyu hota hai? (Why does it form)" },
    {
      type: "p",
      text: "Astronomically, there is nothing mysterious about it. Rahu and Ketu move backwards through the zodiac, completing a cycle in about 18.6 years. The slower outer planets — Jupiter and Saturn — spend a year and two and a half years respectively in each sign. When Jupiter and Saturn happen to be on the same side of the nodal axis, the faster planets often join them for weeks or months at a time. During such stretches, everyone born on those days has the pattern. That is why Kaal Sarp Yog is quite common: it appears in a noticeable share of charts, and many successful, happy people have it.",
    },
    {
      type: "p",
      text: "Traditionally, the explanation offered is karmic: Rahu and Ketu represent unfinished karma from past lives, and a chart dominated by the nodal axis is said to carry a strong karmic theme. Some families also link it to ancestral issues (pitru dosh) or to harming snakes in a past life. These are beliefs within the tradition, not facts that can be proven, and you are free to weigh them as you see fit.",
    },

    { type: "h2", text: "How to check Kaal Sarp Dosh in your kundli" },
    {
      type: "p",
      text: "You need an accurate birth chart, which means your correct date, time and place of birth. Then check these steps:",
    },
    {
      type: "ul",
      items: [
        "Find the houses (or exact degrees) of Rahu and Ketu. They will always be opposite each other — for example Rahu in the 4th house and Ketu in the 10th.",
        "Look at the seven planets: Sun, Moon, Mars, Mercury, Jupiter, Venus and Saturn. Uranus, Neptune and Pluto are not used in Vedic astrology.",
        "If all seven lie within the arc going from Rahu to Ketu (or all within the arc from Ketu to Rahu), the chart has Kaal Sarp Yog.",
        "If even one planet is outside that half, most astrologers say there is no full Kaal Sarp Dosh. Some call it a partial (aanshik) Kaal Sarp Yog, but many traditions do not count it at all.",
        "Many astrologers also check degrees: if a planet sits in the same sign as Rahu or Ketu but at a degree outside the arc, the pattern is considered broken.",
      ],
    },
    {
      type: "p",
      text: "The quickest way to do this is a reliable chart. Generate your [free kundli](/kundli) with Lahiri ayanamsa calculations, look at where Rahu and Ketu sit, and count the planets on each side. If you want an explanation in Hindi or Hinglish, our [AI astrologer](/ai-astrologer) can read your chart and tell you whether the pattern is present and how other factors modify it.",
    },
    {
      type: "p",
      text: 'A word on any "kaal sarp dosh calculator" online: the check itself is simple and mechanical, so any accurate chart will give the same result. What a calculator cannot do is judge severity. That depends on the Lagna, the strength of the Lagna lord, aspects from benefics like Jupiter, the running dasha, and much more. Be careful of tools or people who announce the dosh and immediately ask for an expensive puja.',
    },
    {
      type: "p",
      text: "Those severity factors are exactly what you can check yourself, and they are easier to read in a fixed order: the house, then its lord, then the karaka, then the dasha. That order, with a worked example on a sample chart, is in [kundli kaise padhein](/blog/ai-kundli-reader).",
    },

    { type: "h2", text: "Types of Kaal Sarp Dosh (12 prakar)" },
    {
      type: "p",
      text: "In popular tradition, Kaal Sarp Yog is divided into 12 types based on the house Rahu occupies, counted from the Lagna (ascendant). Ketu is always in the seventh house from Rahu. The names come from the great serpents (nagas) of Indian mythology. These names and the themes linked to them come from later practice, not from BPHS, so treat them as a descriptive framework rather than scripture.",
    },
    {
      type: "table",
      head: ["Type", "Rahu – Ketu houses", "Life areas commonly linked"],
      rows: [
        ["Anant Kaal Sarp", "1st – 7th", "Self, health, confidence, partnerships"],
        ["Kulik Kaal Sarp", "2nd – 8th", "Family, speech, savings, sudden events"],
        ["Vasuki Kaal Sarp", "3rd – 9th", "Siblings, courage, luck, father"],
        ["Shankhpal Kaal Sarp", "4th – 10th", "Mother, home, property, career"],
        ["Padma Kaal Sarp", "5th – 11th", "Children, education, gains, friends"],
        ["Mahapadma Kaal Sarp", "6th – 12th", "Health, debts, enemies, expenses"],
        ["Takshak Kaal Sarp", "7th – 1st", "Marriage, partnerships, business"],
        ["Karkotak Kaal Sarp", "8th – 2nd", "Longevity themes, inheritance, family finances"],
        ["Shankhachud Kaal Sarp", "9th – 3rd", "Fortune, dharma, father, long travel"],
        ["Ghatak Kaal Sarp", "10th – 4th", "Career, status, domestic peace"],
        ["Vishdhar Kaal Sarp", "11th – 5th", "Gains, elder siblings, children"],
        ["Sheshnag Kaal Sarp", "12th – 6th", "Expenses, sleep, foreign lands, disputes"],
      ],
    },
    { type: "h3", text: "Takshak Kaal Sarp Dosh" },
    {
      type: "p",
      text: "Takshak Kaal Sarp Dosh is one of the most searched types. It forms when Rahu is in the 7th house and Ketu in the 1st, with all planets on one side. Because the 7th house governs marriage and partnerships, it is commonly linked with delays in shaadi, misunderstandings with a spouse or business partner, or a tendency to choose unconventional partners. In practice, a 7th-house Rahu is judged together with Venus, the 7th lord and the Navamsa (D9) chart — if those are strong, marriage can be perfectly happy. Before drawing conclusions about Takshak, it is far more useful to look at proper [kundli matching](/matching) than at the yog alone.",
    },
    { type: "h3", text: "Udit and Anudit (ascending and descending)" },
    {
      type: "p",
      text: 'Some astrologers also distinguish by direction. If the planets lie in the arc that Rahu is moving towards (Rahu leading them, the "mouth" of the serpent swallowing the chart), it is called Udit or ascending Kaal Sarp; if they lie behind Rahu, towards Ketu, some call it Anudit or descending, and a few traditions call this second version Kaal Amrit Yog and treat it as milder or even positive. Conventions differ between schools, so do not be alarmed if two astrologers label the same chart differently.',
    },

    { type: "h2", text: "Which Kaal Sarp Dosh is most dangerous?" },
    {
      type: "p",
      text: 'This is one of the most common questions, and the honest answer is that no type is dangerous by name. Popular articles often single out Takshak (marriage), Ghatak (career and home), Sheshnag and Karkotak as the "most dangerous" because the houses involved — the 7th, 10th, 8th and 12th — deal with sensitive areas of life. But a 12-row table cannot tell you how your life will go.',
    },
    {
      type: "p",
      text: 'What actually changes the impact, according to the astrologers who take the yog seriously, is: whether Rahu and Ketu are conjunct or aspected by benefics, especially Jupiter; whether the Lagna and Lagna lord are strong; whether the Moon is afflicted; and whether you are running a Rahu or Ketu mahadasha or antardasha. A chart with a strong Lagna lord and a well-placed Jupiter is generally described as handling any Kaal Sarp Yog well. So instead of asking "which type is most dangerous", ask "how strong is the rest of my chart, and what dasha am I in?"',
    },

    { type: "h2", text: "Kaal Sarp Dosh ke lakshan and effects" },
    {
      type: "p",
      text: "The effects associated with Kaal Sarp Dosh in popular astrology are broad, and it is important to read them calmly. Many of these experiences are part of ordinary human life and can have many causes. Astrologers who use the yog commonly mention:",
    },
    {
      type: "ul",
      items: [
        "Effort that seems to take longer than expected to pay off — success often described as coming after a struggle or later in life.",
        "Sudden ups and downs in career or money, with periods of rapid progress followed by setbacks.",
        "Delays or friction in marriage, depending on the houses involved.",
        "Restlessness, anxiety or a sense of being held back, especially during Rahu or Ketu dasha.",
        "Recurring dreams of snakes, water or falling, which some people report — though dreams are not a reliable diagnostic.",
        "On the positive side: strong drive, unusual talents, resilience, and the ability to rise dramatically. Many famous and successful people have charts with this pattern.",
      ],
    },
    {
      type: "p",
      text: "If you are going through a hard phase, please do not assume Kaal Sarp Dosh is the cause. It is often more helpful to check your current dasha and transits — for example, whether you are in [Shani Sade Sati](/blog/shani-sade-sati-2026) — and to take practical steps in parallel. For health, money or relationship problems, a doctor, financial adviser or counsellor should always come first; astrology can at best be a supportive lens.",
    },

    { type: "h2", text: "Kaal Sarp Dosh ke upay (remedies) and nivaran" },
    {
      type: "p",
      text: "Remedies for Kaal Sarp Dosh range from simple daily practices to formal pujas. You do not need to spend large sums of money. Traditional, low-cost upay include:",
    },
    {
      type: "ul",
      items: [
        'Chanting "Om Namah Shivaya" daily, or the Maha Mrityunjaya mantra, since Lord Shiva — who wears the serpent Vasuki — is considered the protector against Rahu–Ketu afflictions.',
        "Offering water or milk on a Shivling on Mondays, especially during Shravan month and on Nag Panchami.",
        'Reciting the Rahu mantra "Om Raam Rahave Namah" or the Ketu mantra "Om Kem Ketave Namah", 108 times, on Saturdays or Tuesdays as your tradition suggests.',
        "Worshipping Lord Ganesha (for Ketu) and Goddess Durga (for Rahu), or reciting the Hanuman Chalisa.",
        "Feeding birds, dogs or the needy, and donating to people who need it — many astrologers consider sincere seva the best remedy for any graha dosh.",
        "Keeping a disciplined routine, avoiding intoxicants and shortcuts, and staying patient — traits that help with any Rahu-dominant period.",
      ],
    },
    {
      type: "p",
      text: "Avoid wearing gemstones like gomed (hessonite) or lehsunia (cat's eye) simply because someone mentioned Kaal Sarp Dosh. Rahu and Ketu stones can intensify the nodes, and should only be considered after a full chart analysis — many careful astrologers advise against them for this purpose.",
    },

    { type: "h2", text: "Kaal Sarp Dosh puja: Trimbakeshwar, Ujjain and others" },
    {
      type: "p",
      text: "A Kaal Sarp Dosh nivaran puja is a formal Vedic ritual, usually involving Rahu–Ketu shanti, Nag puja with silver serpent idols, and offerings to Lord Shiva. It is performed by priests at temples, and many families choose it for peace of mind. The best-known places are:",
    },
    {
      type: "ul",
      items: [
        "Trimbakeshwar (near Nashik, Maharashtra) — a Jyotirlinga temple at the source of the Godavari, widely associated with Kaal Sarp shanti and Narayan Nagbali rituals.",
        "Ujjain (Madhya Pradesh) — home of the Mahakaleshwar Jyotirlinga; Kaal Sarp Dosh pujas are commonly performed in the city, including near the Kshipra river and at Siddhavat.",
        "Srikalahasti (Andhra Pradesh) — the Srikalahasteeswara temple is especially known for Rahu–Ketu puja in South India.",
        "Many families also perform the puja at a local Shiva temple, which tradition considers equally valid when done with sincerity.",
      ],
    },
    {
      type: "p",
      text: "Pujas are often scheduled on Nag Panchami, Amavasya, Mahashivratri or during Shravan, and typically take a few hours. Costs vary widely, so ask for a clear breakdown in advance and only work with recognised temple priests. A puja is a personal, devotional choice — it is not compulsory, and nobody should pressure you into it with fear. Astrojanta does not sell pujas or take any commission from them.",
    },

    { type: "h2", text: "Kaal Sarp Dosh and marriage, Manglik and other doshas" },
    {
      type: "p",
      text: "Kaal Sarp Dosh is often mentioned in the same breath as Manglik Dosha during rishta discussions. They are completely separate: Manglik Dosha is about Mars in certain houses, and you can check it with our free [Manglik calculator](/manglik) or read our guide to [Manglik dosha meaning](/blog/manglik-dosha-meaning). For marriage, Kaal Sarp Dosh is not part of the traditional Ashtakoota Guna Milan, and most astrologers do not treat it as a reason to reject a match on its own. A full [kundli milan](/matching) that looks at both charts, the 7th house and the dasha periods is far more meaningful.",
    },

    { type: "h2", text: "Does Kaal Sarp Dosh last for life?" },
    {
      type: "p",
      text: "The pattern in your birth chart does not change, but astrologers who use it generally agree that its influence is not constant. It is said to be felt most during Rahu or Ketu mahadasha or antardasha, and during major Rahu–Ketu transits over natal planets. Several traditions also say its effects ease after a certain age — commonly cited as around 42 to 48 — although this varies between schools. Knowing your current dasha is therefore more useful than worrying about the yog in general. Your [free kundli](/kundli) shows your full Vimshottari dasha timeline, and you can find your Chandra rashi with the [Moon sign finder](/moon-sign). If you want to work out when your Rahu or Ketu period actually starts and ends, [Vimshottari mahadasha kaise nikalein](/blog/vimshottari-mahadasha) walks through the dasha balance and the antardasha arithmetic step by step.",
    },

    { type: "h2", text: "The bottom line" },
    {
      type: "p",
      text: "Kaal Sarp Dosh is a popular, later-tradition combination in which all planets sit on one side of the Rahu–Ketu axis. It is common, it is not named that way in BPHS, and its effects — if you follow the tradition — depend heavily on the rest of the chart and your running dasha. Check it calmly in an accurate kundli, choose simple upay that bring you peace, treat any puja as a personal devotional choice, and keep putting in honest effort. If you would like a personalised explanation, ask our [AI astrologer](/ai-astrologer) in Hindi, Hinglish or English — it reads your actual chart rather than giving a one-size-fits-all verdict.",
    },
  ],
  faqs: [
    {
      q: "Kaal Sarp Dosh kya hota hai?",
      a: "Kaal Sarp Dosh is the popular name for a birth chart in which all seven planets, from the Sun to Saturn, lie on one side of the Rahu–Ketu axis. It is also called Kaal Sarp Yog.",
    },
    {
      q: "Is Kaal Sarp Dosh mentioned in Brihat Parashara Hora Shastra?",
      a: "Not under that name. BPHS describes a Nabhasa Sarpa yoga, which is about malefics in three kendras. The idea of all planets hemmed between Rahu and Ketu comes from later and popular tradition.",
    },
    {
      q: "How can I check Kaal Sarp Dosh in my kundli?",
      a: "Generate an accurate chart, note the houses or degrees of Rahu and Ketu, and see whether all seven planets fall within one half between them. If even one planet is outside, there is no full Kaal Sarp Dosh.",
    },
    {
      q: "How many types of Kaal Sarp Dosh are there?",
      a: "Popular tradition names 12 types by Rahu's house from the Lagna: Anant, Kulik, Vasuki, Shankhpal, Padma, Mahapadma, Takshak, Karkotak, Shankhachud, Ghatak, Vishdhar and Sheshnag.",
    },
    {
      q: "Which Kaal Sarp Dosh is most dangerous?",
      a: "No type is dangerous by name. Takshak, Ghatak, Karkotak and Sheshnag are often called the hardest because of the houses involved, but the real impact depends on the Lagna lord, Jupiter's influence and your running dasha.",
    },
    {
      q: "What is Takshak Kaal Sarp Dosh?",
      a: "It forms when Rahu is in the 7th house and Ketu in the 1st with all planets on one side. It is commonly linked to marriage and partnership themes, judged together with Venus, the 7th lord and the Navamsa.",
    },
    {
      q: "What are the simple upay for Kaal Sarp Dosh?",
      a: "Daily Om Namah Shivaya or the Maha Mrityunjaya mantra, water or milk on a Shivling on Mondays, Rahu and Ketu mantras, Hanuman Chalisa, and regular seva and donation to the needy.",
    },
    {
      q: "Where is Kaal Sarp Dosh puja done?",
      a: "The best-known places are Trimbakeshwar near Nashik, Ujjain in Madhya Pradesh and Srikalahasti in Andhra Pradesh. Many families also perform it at a local Shiva temple. A puja is optional, not compulsory.",
    },
    {
      q: "Does Kaal Sarp Dosh affect marriage?",
      a: "It is not part of Ashtakoota Guna Milan, and most astrologers do not reject a match because of it alone. A full kundli milan that studies the 7th house and dasha periods is far more reliable.",
    },
    {
      q: "Does Kaal Sarp Dosh last for the whole life?",
      a: "The pattern stays in the birth chart, but its influence is said to be strongest during Rahu or Ketu dasha and to ease with age. It is not a permanent sentence of bad luck.",
    },
  ],
};

const nadiDosha: Post = {
  slug: "nadi-dosha",
  title: "Nadi Dosha Kya Hai? Nakshatra Table & Parihar",
  h1: "Nadi Dosha – Kya Hota Hai, Adi/Madhya/Antya Nadi, Nakshatra Table, Cancellation and What to Check Before Shaadi",
  description:
    "Nadi dosha kya hai? Same nadi = 0 of 8 gun. Adi, Madhya, Antya nakshatra table, parihar rules jo ise cancel karte hain, aur shaadi se pehle kya dekhein.",
  keyword: "nadi dosha",
  published: "2026-11-07",
  updated: "2026-12-04",
  shortAnswer: {
    heading: "Short answer: Nadi Dosha kya hai?",
    text: "Nadi Dosha tab banta hai jab ladke aur ladki ka Chandra nakshatra ek hi nadi (Adi, Madhya ya Antya) mein ho. Same nadi par Nadi koot 8 mein se 0 gun deta hai, alag nadi par poore 8. Same rashi alag nakshatra, ya same nakshatra alag rashi ya pada ho to ise aam taur par cancel maana jaata hai.",
  },
  intro:
    '"Gun to 26 mil gaye, par Nadi mein zero hai — ab kya karein?" In shaadi season, this is one of the most common worries in Indian families. Nadi Dosha is the single biggest deduction in kundli milan, and its traditional link with health and children makes it sound frightening. In this guide we explain what Nadi Dosha actually is, the three nadis — Adi, Madhya and Antya — with a complete, checked table of all 27 nakshatras, how to check it in your own kundli matching, the classical exceptions under which it is considered cancelled, and what a sensible family should really look at before deciding. No fear, no upsell — just the rules, and how to read them.',
  body: [
    {
      type: "p",
      text: "This guide is in simple English, using the Hinglish words families and pandits actually use: gun, nadi, parihar, shaadi.",
    },
    {
      type: "h2",
      text: "Nadi Dosha kya hota hai? (What is Nadi Dosha)",
    },
    {
      type: "p",
      text: "In kundli milan, the bride's and groom's Moon nakshatras are compared through eight kootas, together called Ashtakoota Guna Milan. The kootas add up to 36 gun. Nadi is the eighth and heaviest of them: it carries 8 of the 36 points on its own. Every one of the 27 nakshatras belongs to one of three nadis — Adi, Madhya or Antya. If the two Moon nakshatras fall in different nadis, Nadi koota gives the full 8 points. If they fall in the same nadi, it gives 0. That zero is what people call Nadi Dosha (also written Nadi Dosh or Ek Nadi Dosha).",
    },
    {
      type: "p",
      text: "So, at its simplest, Nadi Dosha is not a mysterious curse. It is one line in a scoring table: same nadi, 0 out of 8. Because those 8 points are such a large slice of 36, a same-nadi pair can lose almost a quarter of the total in one go, which is why the result jumps out at families and pandits. If you are new to the whole gun milan system, our [kundli milan online free guide](/blog/kundli-milan-online-free) explains all eight kootas and what score is generally considered good.",
    },
    {
      type: "p",
      text: "One quick clarification, because the word causes confusion. In Ayurveda, nadi usually means the pulse (nadi pariksha) or the channels of the body, and in yoga it refers to subtle energy channels like ida and pingala. Nadi koota in gun milan is a different idea: it is a classification of the 27 nakshatras into three groups for marriage matching. It is not a pulse reading and does not test anyone's health.",
    },
    {
      type: "p",
      text: 'Also note: there are "Nadi astrology" palm-leaf traditions in Tamil Nadu (Nadi jothidam). Those are unrelated to Nadi koota as well. When someone says "kundli mein Nadi Dosha hai", they always mean the eighth koota in Ashtakoota matching.',
    },
    {
      type: "h2",
      text: "Adi, Madhya aur Antya: the 3 nadis",
    },
    {
      type: "p",
      text: 'The three nadis are named for beginning, middle and end — Adi (aadi, first), Madhya (middle) and Antya (last). In popular explanations they are linked with the three Ayurvedic doshas: Adi with Vata, Madhya with Pitta and Antya with Kapha. This is the commonly repeated mapping in Indian matching books and websites. It is best understood as a traditional symbolic association, not a medical test: having Adi nadi does not mean a person has a Vata body type, and two people with the same nadi are not "medically incompatible".',
    },
    {
      type: "ul",
      items: [
        "Adi nadi (popularly linked with Vata): Ashwini, Ardra, Punarvasu, Uttara Phalguni, Hasta, Jyeshtha, Mula, Shatabhisha, Purva Bhadrapada.",
        "Madhya nadi (popularly linked with Pitta): Bharani, Mrigashira, Pushya, Purva Phalguni, Chitra, Anuradha, Purva Ashadha, Dhanishta, Uttara Bhadrapada.",
        "Antya nadi (popularly linked with Kapha): Krittika, Rohini, Ashlesha, Magha, Swati, Vishakha, Uttara Ashadha, Shravana, Revati.",
      ],
    },
    {
      type: "p",
      text: "Each nadi has exactly nine nakshatras. The pattern is easy to remember once you see it: going through the nakshatras in order, the nadis run Adi, Madhya, Antya, then reverse — Antya, Madhya, Adi — and keep zig-zagging. That is why Madhya always sits in the middle of each group of three.",
    },
    {
      type: "h2",
      text: "Nakshatra se Nadi kaise jaane: all 27 nakshatras table",
    },
    {
      type: "p",
      text: "Find your Moon nakshatra (janma nakshatra) in the table below. If you do not know it, generate your free [kundli](/kundli) with date, time and place of birth — the Moon nakshatra is shown there. This mapping is exactly the one Astrojanta's [kundli matching tool](/matching) uses, and it agrees with standard published Ashtakoota tables.",
    },
    {
      type: "table",
      head: ["#", "Nakshatra", "Nadi", "Moon sign (rashi)"],
      rows: [
        ["1", "Ashwini", "Adi", "Aries (Mesh)"],
        ["2", "Bharani", "Madhya", "Aries (Mesh)"],
        ["3", "Krittika", "Antya", "Aries / Taurus"],
        ["4", "Rohini", "Antya", "Taurus (Vrishabh)"],
        ["5", "Mrigashira", "Madhya", "Taurus / Gemini"],
        ["6", "Ardra", "Adi", "Gemini (Mithun)"],
        ["7", "Punarvasu", "Adi", "Gemini / Cancer"],
        ["8", "Pushya", "Madhya", "Cancer (Kark)"],
        ["9", "Ashlesha", "Antya", "Cancer (Kark)"],
        ["10", "Magha", "Antya", "Leo (Simha)"],
        ["11", "Purva Phalguni", "Madhya", "Leo (Simha)"],
        ["12", "Uttara Phalguni", "Adi", "Leo / Virgo"],
        ["13", "Hasta", "Adi", "Virgo (Kanya)"],
        ["14", "Chitra", "Madhya", "Virgo / Libra"],
        ["15", "Swati", "Antya", "Libra (Tula)"],
        ["16", "Vishakha", "Antya", "Libra / Scorpio"],
        ["17", "Anuradha", "Madhya", "Scorpio (Vrishchik)"],
        ["18", "Jyeshtha", "Adi", "Scorpio (Vrishchik)"],
        ["19", "Mula", "Adi", "Sagittarius (Dhanu)"],
        ["20", "Purva Ashadha", "Madhya", "Sagittarius (Dhanu)"],
        ["21", "Uttara Ashadha", "Antya", "Sagittarius / Capricorn"],
        ["22", "Shravana", "Antya", "Capricorn (Makar)"],
        ["23", "Dhanishta", "Madhya", "Capricorn / Aquarius"],
        ["24", "Shatabhisha", "Adi", "Aquarius (Kumbh)"],
        ["25", "Purva Bhadrapada", "Adi", "Aquarius / Pisces"],
        ["26", "Uttara Bhadrapada", "Madhya", "Pisces (Meen)"],
        ["27", "Revati", "Antya", "Pisces (Meen)"],
      ],
    },
    {
      type: "p",
      text: "Where a nakshatra spans two signs (for example Krittika, which begins in Aries and ends in Taurus), the rashi depends on which pada the Moon was in. That detail matters for the cancellation rules below, because some exceptions depend on whether the Moon signs are the same or different.",
    },
    {
      type: "h2",
      text: "Kundli matching mein Nadi Dosha kaise check karein",
    },
    {
      type: "p",
      text: "You only need the two Moon nakshatras. The steps are simple:",
    },
    {
      type: "ul",
      items: [
        "Get both birth details — date, exact time and place of birth for the boy and the girl. Birth time matters, because the Moon moves about one nakshatra a day and can change nakshatra within hours.",
        "Open the [free kundli matching tool](/matching) and enter both sets of details. It calculates each person's Moon sign and nakshatra and scores all eight kootas.",
        "Look at the Nadi row. 8/8 means different nadis — no Nadi Dosha. 0/8 means same nadi, and the tool will flag Nadi dosha.",
        "If Nadi shows 0, do not stop there. Note both nakshatras, both Moon signs and, if you can, both padas, then check the exceptions in the next section.",
      ],
    },
    {
      type: "p",
      text: "How Astrojanta's tool handles it, honestly: the tool scores Nadi in the standard raw way — same nadi gives 0, different nadis give 8 — and shows a Nadi dosha caution. It does not automatically apply the classical cancellation rules. That is a deliberate, conservative choice, because different schools apply those exceptions differently. So if your result shows Nadi dosha, read the exceptions below and look at both full charts before drawing any conclusion. Our [methodology page](/about-methodology) explains how the calculations are done.",
    },
    {
      type: "h2",
      text: "Nadi Dosha cancellation: when is it considered cancelled? (Nadi Dosha parihar)",
    },
    {
      type: "p",
      text: "This is the part most families most need to know, and the part fear-based articles often bury. Classical matching tradition — the rules are commonly associated with Muhurta texts such as Muhurta Chintamani — gives clear exceptions where the same nadi is not treated as a dosha. The three most widely cited are:",
    },
    {
      type: "ul",
      items: [
        "Same Moon sign (rashi), different nakshatras. Example: both Moons in Taurus, one in Krittika and one in Rohini — both Antya nadi, but the dosha is commonly considered cancelled.",
        "Same nakshatra, different Moon signs. This is possible only for nakshatras that span two signs, such as Krittika, Mrigashira, Punarvasu, Uttara Phalguni, Chitra, Vishakha, Uttara Ashadha, Dhanishta and Purva Bhadrapada. Example: one Moon in Krittika in Aries and the other in Krittika in Taurus.",
        "Same nakshatra, different padas (charanas). Each nakshatra has four padas. When both Moons are in the same nakshatra but in different quarters, many astrologers consider Nadi Dosha cancelled.",
      ],
    },
    {
      type: "p",
      text: "Beyond these three, practice varies. Some traditions also reduce or set aside Nadi Dosha when the lords of the two Moon signs are the same planet or natural friends, or when other strong agreement exists between the charts. Some lineages list particular nakshatras for which a same-nadi pairing is treated more leniently, and some regional customs say Nadi koota matters most within particular communities. Others are stricter — for example, some do not accept the same-nakshatra-different-pada exception for every nakshatra. There is no single rulebook followed by every pandit in India.",
    },
    {
      type: "p",
      text: "Practically, that means two things. First, a 0 in Nadi is a reason to look closer, not a final verdict. Second, if you consult a family priest or astrologer, ask which exception they are applying and why. A calm, specific answer is a good sign; a vague answer followed by an expensive puja is not.",
    },
    {
      type: "h2",
      text: "Nadi Dosha ke effects: what people worry about, calmly explained",
    },
    {
      type: "p",
      text: 'Traditionally, Nadi koota is linked with health, constitution and progeny (santaan). That is why, when Nadi Dosha shows up, relatives often say things like "bachchon mein dikkat hogi", "health issues aayenge" or "shaadi nahi karni chahiye". It helps to separate what the tradition says from what it does not.',
    },
    {
      type: "ul",
      items: [
        "The tradition treats same nadi as a caution about harmony of constitution and about children. It is a classical concern, and it is reasonable to respect it as part of matching.",
        "It does not prove anything about fertility, genetics or the health of future children. Kundli matching is not a medical test. If you have real health or fertility questions, the right person to ask is a doctor, and the same is true for every couple, matched or not.",
        "It is one koota out of eight. Many couples with Nadi Dosha have long, happy marriages and healthy children; many couples with 8/8 in Nadi face difficulties. Astrology at its best describes tendencies, not guarantees.",
      ],
    },
    {
      type: "p",
      text: "Our view at Astrojanta is simple: a match should not be rejected on Nadi alone. Equally, Nadi Dosha should not be waved away without looking at the charts. Look at the exceptions, the overall score and the individual kundlis — then decide as a family, with the couple's own wishes at the centre.",
    },
    {
      type: "h2",
      text: "Same nadi marriage: what should you actually check?",
    },
    {
      type: "p",
      text: "If your match shows same nadi and no clear exception applies, here is what an experienced astrologer will usually look at before giving an opinion. You can see many of these yourself in a free [kundli](/kundli):",
    },
    {
      type: "ul",
      items: [
        "Overall gun score. Nadi is 8 of 36. A pair with 26–28 gun even after losing Nadi is in a very different position from one at 14. See our [gun milan guide](/blog/kundli-milan-online-free) for score ranges.",
        "The 7th house and its lord in each chart. The 7th house describes marriage and partnership; its strength and the planets aspecting it matter far more than one koota.",
        "Venus (Shukra) and, for the bride, Jupiter (Guru) in traditional reading. These are the natural significators of marriage and the spouse.",
        "The Navamsa (D9) chart. Many astrologers consider the D9 essential for marriage; a strong Navamsa can outweigh a weak koota score.",
        "The 5th house, for children. Since Nadi is linked with progeny, a careful astrologer checks the 5th house and its lord in both charts rather than relying on Nadi alone.",
        "Running dasha (Vimshottari) at and after marriage. Timing often explains more about early married life than matching scores.",
        "Manglik status — checked separately (more on that below).",
      ],
    },
    {
      type: "p",
      text: "If you want to talk through a specific result in plain language, you can ask our [AI astrologer](/ai-astrologer) to explain the full matching report and both charts. Treat it as an explanation, not a verdict, and involve a trusted family astrologer for the final view if that is your family's custom.",
    },
    {
      type: "h2",
      text: "Nadi aur baaki koots: Varna, Gana, Bhakoot and Manglik",
    },
    {
      type: "p",
      text: "Nadi sits alongside seven other kootas. Varna (1 point) looks at spiritual temperament and is explained in our [Varna Koota guide](/blog/varna-koota-meaning). Gana (6 points) compares the Deva, Manushya and Rakshasa nature of the two nakshatras. Bhakoot (7 points) compares the two Moon signs; a zero there is called Bhakoot Dosha, and it also has its own traditional exceptions. Nadi and Bhakoot together carry 15 of 36 points, which is why these two are the ones pandits mention most often.",
    },
    {
      type: "p",
      text: "Interestingly, the koots are linked: many astrologers say a strong Nadi score can ease a Bhakoot problem (see [bhakut in kundli](/blog/bhakoot-dosha)), and a same-rashi pairing (which affects Bhakoot) is also one of the main Nadi exceptions. This is another reason not to read any single koota in isolation.",
    },
    {
      type: "p",
      text: "Manglik Dosha is separate. It is not one of the eight Ashtakoota kootas; it comes from Mars's placement in each person's own chart. A match can have no Nadi Dosha and still need a Manglik check, or vice versa. You can check it with our free [Mangal dosha calculator](/manglik), and read the calm explanation in [Manglik Dosha meaning](/blog/manglik-dosha-meaning).",
    },
    {
      type: "h2",
      text: "Nadi Dosha upay: simple, optional notes",
    },
    {
      type: "p",
      text: 'Because Nadi Dosha is so feared, it is also one of the most heavily marketed "problems" in online astrology. You do not need to buy anything because of a 0 in Nadi. If your family wants to observe a remedy, these are the traditional and low-cost options people commonly follow:',
    },
    {
      type: "ul",
      items: [
        'Check the exceptions first. Many "Nadi Dosha" cases are already considered cancelled under the rules above, and no remedy is needed at all.',
        "Follow your own family or community tradition. Some families ask the family priest to perform a simple Nadi dosha shanti or a Maha Mrityunjaya jaap at home or in a local temple; others do nothing. Both are legitimate choices.",
        "Daan (charity) and seva given with sincerity — food, clothing or help to people who need it — is the remedy most traditions agree on, and it costs only what you choose to give.",
        "Prayer that is meaningful to you, such as the Maha Mrityunjaya mantra or regular worship together as a couple.",
      ],
    },
    {
      type: "p",
      text: "Be cautious of anyone who says a particular paid puja, a gemstone or a costly ritual is compulsory, or who uses fear about children to push a sale. A genuine astrologer will explain the exception rules and the whole chart before talking about remedies, and will accept that the decision is yours.",
    },
    {
      type: "h2",
      text: "Bottom line",
    },
    {
      type: "p",
      text: "Nadi Dosha simply means both Moon nakshatras fall in the same nadi, so Nadi koota scores 0 out of 8 in gun milan. It is taken seriously in Indian tradition because of its link with health and progeny, but it is one koota among eight, it has well-known cancellation rules, and it says nothing medical about any couple. Find both nakshatras, check the exceptions, look at the overall score, the 7th house, Venus, the Navamsa and the dasha — and do not reject a good rishta on Nadi alone. Start by running both charts through the [free kundli matching tool](/matching).",
    },
  ],
  faqs: [
    {
      q: "Nadi Dosha kya hota hai?",
      a: "Nadi Dosha is when the bride's and groom's Moon nakshatras fall in the same nadi — Adi, Madhya or Antya. Nadi koota then scores 0 out of 8 in Ashtakoota gun milan instead of the full 8 points.",
    },
    {
      q: "How many points is Nadi in kundli matching?",
      a: "Nadi is worth 8 of the 36 gun — the most of any koota. Different nadis give 8 points and the same nadi gives 0; there is no in-between score.",
    },
    {
      q: "Which nakshatras are Adi, Madhya and Antya nadi?",
      a: "Adi: Ashwini, Ardra, Punarvasu, Uttara Phalguni, Hasta, Jyeshtha, Mula, Shatabhisha, Purva Bhadrapada. Madhya: Bharani, Mrigashira, Pushya, Purva Phalguni, Chitra, Anuradha, Purva Ashadha, Dhanishta, Uttara Bhadrapada. Antya: Krittika, Rohini, Ashlesha, Magha, Swati, Vishakha, Uttara Ashadha, Shravana, Revati.",
    },
    {
      q: "When is Nadi Dosha cancelled?",
      a: "The commonly cited exceptions are: same Moon sign but different nakshatras; same nakshatra but different Moon signs; and same nakshatra but different padas. Some traditions also ease it when the Moon-sign lords are the same or friends. Schools differ, so check with the full charts.",
    },
    {
      q: "Can we marry with same nadi?",
      a: "Yes, many couples with the same nadi marry and live happily. A match should not be rejected on Nadi alone; look at the exceptions, the overall gun score and both full kundlis before deciding.",
    },
    {
      q: "Does Nadi Dosha cause problems with children?",
      a: "Tradition links Nadi koota with progeny, but kundli matching is not a medical test and cannot predict fertility or a child's health. For real health questions, consult a doctor.",
    },
    {
      q: "Is Nadi in gun milan the same as nadi (pulse) in Ayurveda?",
      a: "No. Ayurvedic nadi refers to the pulse or body channels. Nadi koota is a grouping of the 27 nakshatras into three classes for marriage matching. The Vata–Pitta–Kapha link is a popular symbolic mapping.",
    },
    {
      q: "Does Astrojanta's matching tool apply Nadi Dosha cancellation?",
      a: "No. The tool scores Nadi the standard raw way — same nadi is 0, different is 8 — and flags Nadi dosha. It does not auto-apply exceptions, because schools differ. Use the cancellation rules in this guide alongside your result.",
    },
    {
      q: "Is Manglik Dosha part of Nadi or gun milan?",
      a: "No. Manglik Dosha comes from Mars's placement in each person's own chart and is checked separately from the eight Ashtakoota kootas.",
    },
    {
      q: "Is a puja compulsory for Nadi Dosha?",
      a: "No. Many cases are already cancelled by the exception rules. If your family wishes, a simple shanti or Maha Mrityunjaya jaap through your family priest, or sincere daan, is traditional; no paid ritual is required.",
    },
  ],
};

const vimshottariMahadasha: Post = {
  slug: "vimshottari-mahadasha",
  title: "Mahadasha Kaise Nikalein: Dasha Balance Steps",
  h1: "Vimshottari Mahadasha Kaise Nikalein – Dasha Balance, Antardasha Ki Length aur Apni Chal Rahi Dasha, Ek Worked Example Ke Saath",
  description:
    "Apni mahadasha khud nikaalein: Chandra nakshatra se dasha balance, antardasha length ka formula, aur poora timeline banane ka worked example.",
  keyword: "mahadasha",
  published: "2026-11-08",
  updated: "2026-12-10",
  intro:
    "Yeh guide ek sawaal ka jawab hai: aapki apni mahadasha nikalti kaise hai. Vimshottari system mein 9 grahon ke daur milkar 120 saal banate hain, aur aapka pehla daur janam ke samay Chandra ke nakshatra se tay hota hai — par poora nahi milta, kyunki uska kuch hissa janam se pehle hi kat chuka hota hai. Neeche yahi hisaab step by step hai: dasha balance ka formula, antardasha ki length ka formula, ek poora worked example jisme janam se aaj tak ka timeline banaya gaya hai, aur yeh ki alag-alag apps alag dates kyun dikhate hain. [Free kundli](/kundli) yeh sab apne aap nikaal deti hai, par khud ginna aa jaaye to aap kisi bhi chart ko check kar sakte hain.",
  body: [
    {
      type: "p",
      text: '"Meri Shani ki mahadasha chal rahi hai — kya sab kharab hoga?" "Rahu ki dasha kab khatam hogi?" Questions like these come up in almost every Indian family that looks at a kundli. Most guides answer the second half of that — what each planet\'s period means — and skip the part people actually get stuck on, which is the arithmetic. This guide does the arithmetic first: where the numbers come from, how the balance at birth is worked out, how long each antardasha runs, and how to build your own ladder of dates from your Moon nakshatra. The meaning of each period comes after that, in one table rather than nine sections, because the planet\'s condition in your chart matters far more than its name.',
    },
    {
      type: "p",
      text: "This guide is in simple English, using the Hinglish words people actually use: dasha, mahadasha, antardasha, graha.",
    },
    { type: "h2", text: "Mahadasha kya hota hai? (What is Mahadasha)" },
    {
      type: "p",
      text: "In Jyotish, a dasha is a time period ruled by one graha. The idea is simple: your birth chart shows the promise — which houses are strong, which planets are well placed, which areas of life need more effort — and the dasha system shows when different parts of that promise tend to become active. Mahadasha (maha means big) is the main, long period. During, say, Jupiter mahadasha, Jupiter's condition in your chart — its sign, house, dignity, aspects and the houses it rules — becomes the main background theme for those years.",
    },
    {
      type: "p",
      text: "This is the most important point of the whole guide: a mahadasha is a timing period, not a life sentence. It does not mean \"Saturn's 19 years will be bad\" or \"Venus's 20 years will be lucky\". The same planet's period can feel completely different for two people, because what matters is how that planet sits in each person's own kundli. Dasha tells you whose chapter it is; the chart tells you what is written in that chapter.",
    },
    { type: "h3", text: "Antardasha aur Pratyantardasha" },
    {
      type: "p",
      text: 'Each mahadasha is divided into nine sub-periods called antardasha (also called bhukti). The first antardasha always belongs to the mahadasha lord itself, and the rest follow the same fixed order as the mahadashas. So Saturn mahadasha begins with Saturn–Saturn, then Saturn–Mercury, Saturn–Ketu, and so on. Astrologers usually read the two together: the mahadasha lord sets the broad theme, and the antardasha lord colours the next one to three years. When people say "Shani mein Budh ki antardasha chal rahi hai", this is what they mean.',
    },
    {
      type: "p",
      text: "Antardashas are divided again into pratyantardashas — shorter windows of weeks or months — and some astrologers go further into sookshma and prana dashas. These finer levels are extremely sensitive to the exact birth time; an error of a few minutes can shift them noticeably. For most practical reading, mahadasha plus antardasha is enough, and over-reading tiny sub-periods often creates more anxiety than insight.",
    },
    { type: "h2", text: "Vimshottari Dasha kya hai? The 120-year system" },
    {
      type: "p",
      text: 'Vimshottari means "of one hundred and twenty". In this system, the nine grahas — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu — share a full cycle of 120 years, each getting a fixed number of years. Classical texts such as Brihat Parashara Hora Shastra describe many dasha systems, but Vimshottari is the one given the most importance, and it is by far the most widely used in India today. Almost every kundli you get from a pandit, a panchang software or an app shows Vimshottari dasha by default.',
    },
    {
      type: "p",
      text: "The system is tied to the 27 nakshatras. Each nakshatra has a ruling planet, and the nine lords repeat three times around the zodiac. Your starting mahadasha is decided by the nakshatra in which the Moon was placed at your birth — your janma nakshatra.",
    },
    { type: "h2", text: "Mahadasha order aur har graha ke saal (Periods of each planet)" },
    {
      type: "p",
      text: "The order of Vimshottari mahadashas is fixed and always runs in the same cycle: Ketu → Venus (Shukra) → Sun (Surya) → Moon (Chandra) → Mars (Mangal) → Rahu → Jupiter (Guru) → Saturn (Shani) → Mercury (Budh) → and back to Ketu. The standard lengths are below; they add up to exactly 120 years. These are the same values used in Astrojanta's chart engine.",
    },
    {
      type: "table",
      head: ["Order", "Graha", "Mahadasha years", "Nakshatras ruled"],
      rows: [
        ["1", "Ketu", "7", "Ashwini, Magha, Mula"],
        ["2", "Venus (Shukra)", "20", "Bharani, Purva Phalguni, Purva Ashadha"],
        ["3", "Sun (Surya)", "6", "Krittika, Uttara Phalguni, Uttara Ashadha"],
        ["4", "Moon (Chandra)", "10", "Rohini, Hasta, Shravana"],
        ["5", "Mars (Mangal)", "7", "Mrigashira, Chitra, Dhanishta"],
        ["6", "Rahu", "18", "Ardra, Swati, Shatabhisha"],
        ["7", "Jupiter (Guru)", "16", "Punarvasu, Vishakha, Purva Bhadrapada"],
        ["8", "Saturn (Shani)", "19", "Pushya, Anuradha, Uttara Bhadrapada"],
        ["9", "Mercury (Budh)", "17", "Ashlesha, Jyeshtha, Revati"],
      ],
    },
    {
      type: "p",
      text: "Because the full cycle is 120 years, nobody lives through all nine mahadashas from the start. Most people experience five to seven of them in a lifetime, and which ones depends entirely on where the sequence started at birth.",
    },
    { type: "h2", text: "Step 1: Dasha balance — janam ke samay kitni dasha bachi thi" },
    {
      type: "p",
      text: 'Your first mahadasha is the lord of your Moon nakshatra — but you do not get its full length. Each nakshatra covers exactly 13°20′ of the zodiac, which is 800 minutes of arc. If the Moon had already travelled through part of that nakshatra at birth, the same fraction of the first mahadasha counts as used up before you were born. What is left is the dasha balance (dasha shesh), printed on traditional janam patris as something like "Balance of Venus dasha: 12 years 4 months 9 days".',
    },
    {
      type: "p",
      text: "The whole calculation is one line. Take how far the Moon still has to travel inside its nakshatra, divide that by the full 13°20′, and multiply by the lord's mahadasha years:",
    },
    {
      type: "ul",
      items: [
        "Dasha balance = (bachi hui doori inside the nakshatra ÷ 13°20′) × mahadasha years of that nakshatra's lord.",
        "Convert degrees to minutes first — 13°20′ is 800 minutes — because the division becomes much easier.",
        "The answer is in decimal years. Multiply the decimal part by 12 to get months, and the remainder by 30 to get days (the traditional rounding).",
      ],
    },
    { type: "h3", text: "A fully worked dasha balance" },
    {
      type: "p",
      text: "Suppose the Moon sits 9°00′ into Hasta — that is, 9 degrees into a nakshatra that is 13°20′ long. Hasta's lord is the Moon, whose mahadasha is 10 years. Work it through:",
    },
    {
      type: "ul",
      items: [
        "Nakshatra length = 13°20′ = 800 minutes. Moon has covered 9°00′ = 540 minutes.",
        "Remaining = 800 − 540 = 260 minutes.",
        "Fraction remaining = 260 ÷ 800 = 0.325.",
        "Dasha balance = 0.325 × 10 years = 3.25 years, i.e. 3 years 3 months.",
        "So this person is born inside Chandra mahadasha with 3 years 3 months left. After that the fixed order takes over: Mangal 7 years, then Rahu 18, then Guru 16, then Shani 19, and so on.",
      ],
    },
    {
      type: "p",
      text: "Notice that the balance is a fraction of that planet's own period, not a fixed number of years. The same 0.325 fraction would leave 6.5 years of a Venus dasha (20 × 0.325) but only 1.95 years of a Sun dasha (6 × 0.325). That is why two people born on the same day, hours apart, can have dasha ladders that look nothing alike.",
    },
    {
      type: "p",
      text: "This is also why the Moon's exact position matters so much. The Moon moves roughly 13° a day — about one full nakshatra — so a two-hour error in birth time moves it about 1°, which is 7.5% of a nakshatra. On a 20-year Venus dasha that is a shift of roughly 18 months in every date that follows. If your birth time is approximate, treat every dasha start and end date as approximate too.",
    },
    { type: "h2", text: "Step 2: Antardasha ki length nikaalna" },
    {
      type: "p",
      text: "Antardasha length follows one formula: (mahadasha years × antardasha lord's years) ÷ 120. Inside Saturn's 19-year mahadasha, Saturn–Saturn lasts 19 × 19 ÷ 120 ≈ 3 years, while Saturn–Sun lasts 19 × 6 ÷ 120 ≈ 11.4 months. Inside Venus mahadasha, Venus–Venus is 20 × 20 ÷ 120 ≈ 3 years 4 months.",
    },
    {
      type: "p",
      text: "Rather than make you run that sum nine times, here is the whole grid. Read down the column of the mahadasha you are in; each cell is how long that antardasha lasts, rounded to years and months. The nine cells in a column always add up to the full mahadasha.",
    },
    {
      type: "table",
      head: [
        "Antardasha lord",
        "In Ketu (7y)",
        "In Shukra (20y)",
        "In Surya (6y)",
        "In Chandra (10y)",
        "In Mangal (7y)",
      ],
      rows: [
        ["Ketu (7)", "0y 4m 27d", "1y 2m", "0y 4m 6d", "0y 7m", "0y 4m 27d"],
        ["Shukra (20)", "1y 2m", "3y 4m", "1y 0m", "1y 8m", "1y 2m"],
        ["Surya (6)", "0y 4m 6d", "1y 0m", "0y 3m 18d", "0y 6m", "0y 4m 6d"],
        ["Chandra (10)", "0y 7m", "1y 8m", "0y 6m", "0y 10m", "0y 7m"],
        ["Mangal (7)", "0y 4m 27d", "1y 2m", "0y 4m 6d", "0y 7m", "0y 4m 27d"],
        ["Rahu (18)", "1y 0m 18d", "3y 0m", "0y 10m 24d", "1y 6m", "1y 0m 18d"],
        ["Guru (16)", "0y 11m 6d", "2y 8m", "0y 9m 18d", "1y 4m", "0y 11m 6d"],
        ["Shani (19)", "1y 1m 9d", "3y 2m", "0y 11m 12d", "1y 7m", "1y 1m 9d"],
        ["Budh (17)", "0y 11m 27d", "2y 10m", "0y 10m 6d", "1y 5m", "0y 11m 27d"],
      ],
    },
    {
      type: "table",
      head: ["Antardasha lord", "In Rahu (18y)", "In Guru (16y)", "In Shani (19y)", "In Budh (17y)"],
      rows: [
        ["Ketu (7)", "1y 0m 18d", "0y 11m 6d", "1y 1m 9d", "0y 11m 27d"],
        ["Shukra (20)", "3y 0m", "2y 8m", "3y 2m", "2y 10m"],
        ["Surya (6)", "0y 10m 24d", "0y 9m 18d", "0y 11m 12d", "0y 10m 6d"],
        ["Chandra (10)", "1y 6m", "1y 4m", "1y 7m", "1y 5m"],
        ["Mangal (7)", "1y 0m 18d", "0y 11m 6d", "1y 1m 9d", "0y 11m 27d"],
        ["Rahu (18)", "2y 8m 12d", "2y 4m 24d", "2y 10m 6d", "2y 6m 18d"],
        ["Guru (16)", "2y 4m 24d", "2y 1m 18d", "2y 6m 12d", "2y 3m 6d"],
        ["Shani (19)", "2y 10m 6d", "2y 6m 12d", "3y 0m 3d", "2y 8m 9d"],
        ["Budh (17)", "2y 6m 18d", "2y 3m 6d", "2y 8m 9d", "2y 4m 27d"],
      ],
    },
    {
      type: "p",
      text: "Two things fall out of this grid immediately. First, the antardasha order inside a mahadasha always starts with the mahadasha lord itself and then follows the same Ketu → Shukra → Surya → Chandra → Mangal → Rahu → Guru → Shani → Budh cycle, wrapping round — so Saturn mahadasha runs Shani–Shani, Shani–Budh, Shani–Ketu, Shani–Shukra, and so on. Second, the longest single sub-period anyone can have is Shukra–Shukra at 3 years 4 months, and the shortest is Surya–Surya at about 3 months 18 days.",
    },
    { type: "h2", text: "Step 3: Apna poora timeline banana (ek worked example)" },
    {
      type: "p",
      text: "Ab dono formule ek saath. Maan lijiye ek vyakti ka janm 12 March 1996 ko hua, aur Chandra Hasta nakshatra mein 9°00′ aage tha — wahi example jo upar liya tha. Balance nikla 3 saal 3 mahine ka Chandra dasha. (Yeh wahi sample chart hai jo [kundli kaise padhein](/blog/ai-kundli-reader) ke example mein istemal hua hai, taaki aap dono guides ko saath padh sakein.)",
    },
    {
      type: "table",
      head: ["Mahadasha", "Length", "Shuru", "Khatam", "Umar"],
      rows: [
        ["Chandra (balance)", "3y 3m", "12 Mar 1996 (janm)", "12 Jun 1999", "0 – 3"],
        ["Mangal", "7y", "12 Jun 1999", "12 Jun 2006", "3 – 10"],
        ["Rahu", "18y", "12 Jun 2006", "12 Jun 2024", "10 – 28"],
        ["Guru", "16y", "12 Jun 2024", "12 Jun 2040", "28 – 44"],
        ["Shani", "19y", "12 Jun 2040", "12 Jun 2059", "44 – 63"],
        ["Budh", "17y", "12 Jun 2059", "12 Jun 2076", "63 – 80"],
      ],
    },
    {
      type: "p",
      text: "Aaj ki tarikh is timeline par rakhiye aur chal rahi mahadasha mil jaati hai — is example mein December 2026 Guru mahadasha ke andar aata hai. Ab antardasha ke liye upar wali grid ka 'In Guru (16y)' column uthaiye. Guru mahadasha Guru–Guru se shuru hoti hai (2 saal 1 mahina 18 din, yani 12 June 2024 se lagbhag 30 July 2026), phir Guru–Shani (2y 6m 12d, lagbhag 30 July 2026 se 11 February 2029). Yani December 2026 mein yeh vyakti Guru mahadasha mein Shani ki antardasha chala raha hai — aam bolchaal mein \"Guru mein Shani\".",
    },
    {
      type: "p",
      text: "Yahi poora tarika hai. Teen cheezein chahiye: Chandra ka nakshatra aur usme uski exact position, 9 grahon ke saal, aur jod. Baaki sab sirf addition hai. Aur ek baar timeline ban jaaye, to agla kaam reading ka hai — dasha lord apni chart mein kis ghar mein, kis rashi mein aur kaunse gharon ka swami hai. Woh padhne ka order [kundli kaise padhein](/blog/ai-kundli-reader) mein diya gaya hai.",
    },
    {
      type: "p",
      text: "Ek technical note is example ke baare mein: haath se ginti karte waqt paramparik 360-din ka saal (12 mahine × 30 din) liya jaata hai, jo upar ki grid mein bhi istemaal hua hai. Software aam taur par asli solar year (365.2425 din) leta hai, isliye uski dates in se kuch hafte aage-peeche ho sakti hain. Dono galat nahi hain, bas convention alag hai — aur isi wajah se kabhi-kabhi do apps alag tarikh dikhate hain.",
    },
    { type: "h2", text: "Agar aap ginti nahi karna chahte" },
    {
      type: "p",
      text: "Haath se poora timeline banana possible hai, par thakaane wala hai aur ek saal ki galti aasaani se ho jaati hai. Jo cheez haath se karna sabse zyada kaam ki hai, woh balance hai — kyunki wahi batata hai ki aapka ladder kahan se shuru hua. Baaki addition koi bhi acchi kundli software kar deti hai, aur usi jod ko verify karne ke liye upar ki grid rakhi gayi hai.",
    },
    {
      type: "p",
      text: "Timeline mil jaaye to asli kaam shuru hota hai: chal rahe mahadasha aur antardasha ke lord ko apni chart mein padhna — kis ghar mein, kis rashi mein, kaunse gharon ka swami, kiske saath aur kiski drishti mein. Woh reading order ek worked example ke saath [kundli kaise padhein](/blog/ai-kundli-reader) mein hai.",
    },
    { type: "h2", text: "Astrojanta ki kundli mein dasha kya dikhata hai (Honest note on our tool)" },
    {
      type: "p",
      text: "When you use the free [Mahadasha calculator](/mahadasha) or generate a chart on the [free kundli page](/kundli), Astrojanta computes Vimshottari dasha from your Moon's exact longitude. It shows your current dasha as Mahadasha–Antardasha with the date the running antardasha ends, a timeline of all nine mahadashas with their start and end years (the first one starts before your birth, reflecting the balance), and the list of antardashas inside your current mahadasha with their start months. It uses the standard years in the table above, with antardashas split by the (maha × antar) ÷ 120 formula and a year counted as 365.2425 days.",
    },
    {
      type: "p",
      text: 'What it does not show: it does not calculate pratyantardasha or finer sub-periods, and it does not offer other dasha systems such as Yogini or Ashtottari. It also does not print a "good dasha / bad dasha" verdict — the timeline is data, not a prediction. The underlying chart uses the sidereal zodiac with the Lahiri (Chitrapaksha) ayanamsa, planetary positions from the open-source Astronomy Engine ephemeris (not Swiss Ephemeris), mean Rahu and Ketu, and whole-sign houses. Because some software uses true nodes, a different ayanamsa or a 360-day dasha year, dates can differ by days to a few months between apps. The full approach is explained on our [methodology page](/about-methodology).',
    },
    {
      type: "p",
      text: "If you want to talk through your own dasha, the [AI astrologer](/ai-astrologer) reads the same calculated chart, including your running mahadasha–antardasha and the dasha timeline. It is instructed not to recalculate or invent dates, and to explain which houses and lords it is looking at so you can follow the reasoning. Treat its answers as a thoughtful explanation, not a guaranteed forecast.",
    },
    { type: "h2", text: "Dasha ka phal kaise padhein: the planet's condition matters most" },
    {
      type: "p",
      text: 'A common mistake is reading effects from the dasha name alone — "Rahu means confusion, Jupiter means luck". Traditional astrologers look at several things together before saying anything about a period:',
    },
    {
      type: "ul",
      items: [
        "Dignity: is the dasha lord exalted, in its own sign, in a friendly sign, or debilitated? Is it combust or retrograde?",
        "Houses: which house does it occupy, and which houses does it rule from your Lagna? A planet ruling the 9th and 10th behaves very differently from one ruling the 6th and 8th.",
        "Connections: conjunctions and aspects with other planets, and the relationship between the mahadasha and antardasha lords.",
        "Navamsa and yogas: how the planet holds up in the D9 chart, and whether it is part of a yoga in your chart.",
        "Gochar (transits): what major slow planets like Saturn and Jupiter are doing at the same time.",
        "Your real life: age, choices, effort, health and circumstances. A dasha describes tendencies; it does not override how you live.",
      ],
    },
    {
      type: "p",
      text: "Many astrologers also note that the start of a new mahadasha (the dasha sandhi, or junction) can feel like a shift in priorities. That is a reasonable way to see it — chapters change — but it is not a danger zone to fear.",
    },
    { type: "h2", text: "Har mahadasha ka aam mizaaj: ek table" },
    {
      type: "p",
      text: "People usually want the nine planets described one by one. The honest version fits in a table, because a general signification is only a starting point — the same Saturn period looks completely different in two charts. Read the row, then go straight back to the planet's house, sign, dignity and lordships in your own kundli.",
    },
    {
      type: "table",
      head: ["Mahadasha", "Saal", "Aam themes", "Jo galat samjha jaata hai"],
      rows: [
        [
          "Ketu",
          "7",
          "Viraag, research, adhyatm, achanak badlav, andar ki taraf dhyaan",
          "'Ketu matlab nuksaan' — kai log is daur mein gehra kaam aur sadhana karte hain",
        ],
        [
          "Shukra",
          "20",
          "Rishte, shaadi, aaram, gaadi, kala, design aur luxury ka kaam",
          "Sabse lamba daur hone ki wajah se 'bees saal achhe' maan lena; antardasha hi asli farak karti hai",
        ],
        [
          "Surya",
          "6",
          "Adhikar, sarkari kaam, pita, aatmvishwas, career ki visibility",
          "Chhota daur hone ki wajah se ignore kar dena, jabki yeh aksar turning point hota hai",
        ],
        [
          "Chandra",
          "10",
          "Mann, bhavnaayein, maa, ghar, janta se juda kaam, yatra",
          "Emotional daur ko 'kamzori' samajh lena",
        ],
        [
          "Mangal",
          "7",
          "Urja, himmat, property, bhai-behan, technical aur sports line",
          "Har jhagde ka ilzaam Mangal par daal dena",
        ],
        [
          "Rahu",
          "18",
          "Mahatvakanksha, videsh, technology, naye aur anokhe raaste, tez badlav",
          "'Rahu matlab dhokha' — Rahu apne sign ke swami aur saath baithe grah jaisa phal deta hai",
        ],
        [
          "Guru",
          "16",
          "Gyaan, guru, dharma, santaan, dhan, vistaar",
          "'Guru ki dasha matlab sunehra daur' — Guru neech, ast ya mushkil gharon ka swami bhi ho sakta hai",
        ],
        [
          "Shani",
          "19",
          "Samay, anushasan, mehnat, zimmedari, seva, dheemi par pakki tarakki",
          "Ise Sade Sati samajh lena, aur har Shani daur ko bura maan lena",
        ],
        [
          "Budh",
          "17",
          "Padhai, communication, vyapar, lekhan, hisaab-kitaab, skills",
          "Vyast daur ko 'kuch khaas nahi hua' samajh lena",
        ],
      ],
    },
    { type: "h3", text: "Shani mahadasha aur Sade Sati ek cheez nahi hai" },
    {
      type: "p",
      text: "Yeh ek galatfehmi alag se likhne layak hai, kyunki ghar mein sabse zyada yahi hoti hai. Shani mahadasha ek dasha hai — 19 saal ka daur jo aapke Chandra nakshatra se nikle sequence se aata hai; kai logon ko woh zindagi bhar milti hi nahi, kuch ko bachpan mein mil jaati hai. Sade Sati ek gochar hai — lagbhag saadhe saat saal jab Shani aapki Chandra rashi se pehli, usi, aur agli rashi se guzarta hai, aur woh har kisi par lagbhag har 30 saal mein aata hai. Dono ek saath ho sakte hain, alag-alag ho sakte hain, ya ek bhi na ho. Sade Sati ke teen charan aur rashi-wise picture [Shani Sade Sati 2026](/blog/shani-sade-sati-2026) mein hai aur 2027 ka hisaab [Sade Sati 2027](/blog/sade-sati-2027) mein; yahan sirf dasha ka ganit hai.",
    },
    {
      type: "p",
      text: "Isi tarah Rahu aur Ketu ki dasha ko [Kaal Sarp Dosh](/blog/kaal-sarp-dosh) se jod dena bhi aam hai — woh yog hone se Rahu ya Ketu ka daur apne aap mushkil nahi ho jaata. Budh ke daur mein Budh vakri gochar aane par kya badalta hai, yeh [Budh vakri 2026](/blog/mercury-retrograde-2026) mein hai. Aur Shukra ki 20-saal lambi dasha mein shaadi kab ho sakti hai — yeh sirf dasha se nahi, 7th house, Navamsa aur gochar ko saath padhkar nikaalte hain; woh poora method [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein hai.",
    },
    { type: "h2", text: "Other dasha systems: Yogini, Ashtottari and more" },
    {
      type: "p",
      text: "Vimshottari is not the only dasha system. Yogini dasha uses a 36-year cycle and is popular with some North Indian astrologers as a second check. Ashtottari dasha (108 years) is used by some traditions under specific conditions. Jaimini astrology uses sign-based dashas like Chara dasha. Classical texts describe many more. Still, most Indian kundli apps and most family pandits use Vimshottari as the main system, and that is what this guide — and Astrojanta's chart — follows.",
    },
    { type: "h2", text: "Upay: kya mahadasha ke liye remedies zaroori hain?" },
    {
      type: "p",
      text: "No remedy is compulsory. If you wish to do something traditional, keep it simple and low-cost: chanting the graha's mantra or a prayer of your own faith, fasting on the planet's weekday if your health permits, daan to people who genuinely need it, and service — Saturn especially is associated with honest work and helping elders and workers. Be cautious of anyone who says an expensive gemstone or a costly puja is the only way to \"survive\" a dasha. Gemstones in particular can be worn wrongly; most careful astrologers say they should not be prescribed from the dasha name alone.",
    },
    { type: "h2", text: "Important: dasha is a timing tool, not a decision maker" },
    {
      type: "p",
      text: "Please do not turn down a job, reject a rishta, delay medical treatment or make a big financial decision only because of a dasha. Dashas can help you reflect on timing and themes, but real decisions need real information — the person, the offer, your health reports, your finances and advice from qualified professionals. Astrology works best as a reflective lens alongside common sense, never as a replacement for it.",
    },
    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "Working out your own Vimshottari timeline needs only three things: the Moon's nakshatra and its exact position in it, the nine fixed mahadasha lengths, and two small formulas — balance = (remaining arc ÷ 13°20′) × the lord's years, and antardasha = (maha × antar) ÷ 120. Everything after that is addition. Once the ladder is built, the meaning comes from the dasha lord's house, sign, dignity and lordships in your own chart, not from its name: Shani mahadasha is not Sade Sati, Rahu is not automatically bad and Guru is not automatically lucky. Check your own timeline on the [free kundli page](/kundli), read the dasha lord with the order in [kundli kaise padhein](/blog/ai-kundli-reader), or ask the [AI astrologer](/ai-astrologer) to walk you through it.",
    },
  ],
  faqs: [
    {
      q: "Mahadasha kya hota hai?",
      a: "Mahadasha is the main planetary time period in Vedic astrology. In the Vimshottari system, each of the nine grahas rules a fixed number of years, and during its mahadasha that planet's condition in your chart becomes the main theme for that time.",
    },
    {
      q: "Dasha balance kaise nikalte hain?",
      a: "Balance = (how far the Moon still has to travel inside its nakshatra ÷ 13°20′) × the nakshatra lord's mahadasha years. Convert to minutes first, since 13°20′ is 800 minutes. Example: a Moon 9°00′ into Hasta means 540 minutes used and 260 left, so 260 ÷ 800 = 0.325, and 0.325 × 10 years of Moon dasha = 3 years 3 months remaining at birth.",
    },
    {
      q: "Antardasha ki length ka formula kya hai?",
      a: "(Mahadasha years × antardasha lord's years) ÷ 120. So Saturn–Saturn is 19 × 19 ÷ 120 ≈ 3 years, and Jupiter–Saturn is 16 × 19 ÷ 120 ≈ 2 years 6 months 12 days. The nine antardashas always add up to the full mahadasha, and the first one belongs to the mahadasha lord itself.",
    },
    {
      q: "Mahadasha aur antardasha mein kya fark hai?",
      a: "Mahadasha is the long main period; antardasha is a sub-period inside it. Every mahadasha has nine antardashas, starting with its own lord and following the same fixed order. Astrologers read both together.",
    },
    {
      q: "Sabse lambi aur sabse chhoti antardasha kaunsi hoti hai?",
      a: "The longest possible sub-period is Venus–Venus at 3 years 4 months (20 × 20 ÷ 120). The shortest is Sun–Sun at about 3 months 18 days (6 × 6 ÷ 120). That is why some sub-periods feel like a whole chapter and others pass unnoticed.",
    },
    {
      q: "How many years is each mahadasha?",
      a: "Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19 and Mercury 17 years — a total of 120 years, in that order.",
    },
    {
      q: "How do I know my current mahadasha?",
      a: "Your first mahadasha is the lord of your Moon nakshatra, minus the portion already used at birth (the dasha balance). The following periods run in fixed order. The easiest way is to generate your kundli with accurate birth details — Astrojanta's free kundli shows your current mahadasha–antardasha and the full timeline.",
    },
    {
      q: "Is Shani mahadasha always bad?",
      a: "No. Saturn's results depend on its sign, house, dignity and the houses it rules in your chart. For many people Shani mahadasha brings steady career growth and lasting results from hard work.",
    },
    {
      q: "Is Shani mahadasha the same as Sade Sati?",
      a: "No. Shani mahadasha is a 19-year dasha period from your nakshatra sequence. Sade Sati is Saturn's roughly 7.5-year transit around your Moon sign that everyone experiences about every 30 years. They are separate and can overlap or not.",
    },
    {
      q: "Rahu ki mahadasha kaisi hoti hai?",
      a: "Rahu mahadasha (18 years) is often linked with ambition, foreign connections, technology and sudden change. Its actual results depend on Rahu's sign, its sign lord and planets connected to it. It is not automatically bad.",
    },
    {
      q: "Why do different apps show different dasha dates?",
      a: "Small differences in ayanamsa, true vs mean Rahu-Ketu, birth time and the length used for a dasha year (365.2425 days vs 360 days) can shift dates by days to months. Astrojanta uses Lahiri ayanamsa, mean nodes and a 365.2425-day year.",
    },
    {
      q: "Does Astrojanta show pratyantardasha?",
      a: "No. Astrojanta shows Vimshottari mahadashas and the antardashas within your current mahadasha, plus the end date of your running antardasha. It does not calculate pratyantardasha or other dasha systems like Yogini.",
    },
    {
      q: "Should I wear a gemstone or do a puja for a bad mahadasha?",
      a: "No remedy is compulsory. Simple options like mantra, prayer, daan and service are traditional and low-cost. Avoid wearing gemstones based only on the dasha name, and be wary of anyone using fear to sell an expensive ritual.",
    },
  ],
};

const bhakootDosha: Post = {
  slug: "bhakoot-dosha",
  title: "Bhakoot Dosha: 6/8, 2/12, 5/9 Table & Parihar",
  h1: "Bhakoot Dosha – Kya Hota Hai, 2/12, 5/9 aur 6/8 Rashi, Moon Sign Table, Cancellation and What to Check Before Shaadi",
  description:
    "Bhakoot dosha kya hai? Rashi koot ke 7 gun, 2/12, 5/9 aur 6/8 Moon sign table, parihar rules jo ise cancel karte hain, aur shaadi se pehle kya dekhein.",
  keyword: "bhakoot dosha",
  published: "2026-11-09",
  updated: "2026-11-09",
  intro:
    '"Baaki sab theek hai, bas Bhakoot mein zero aa raha hai." After Nadi, this is the line Indian families hear most often from a pandit or a kundli milan website. Bhakoot carries 7 of the 36 gun, so a zero there pulls the total down sharply, and words like "shadashtak" and "dwirdwadash" sound far more frightening than they are. In this guide we explain what Bhakoot Dosha actually is, how it is calculated from the two Moon signs, a complete table of which rashi pairs score 0, the classical cancellation rules, what the traditional worries about health, money and children really mean, and exactly what Astrojanta\'s matching tool does and does not check. No fear, no upsell — just the rule, and how to read it sensibly.',
  body: [
    {
      type: "p",
      text: "Written in plain English, with the Hinglish terms you'll hear in kundli milan: Bhakoot, rashi, shadashtak (6/8), dwirdwadash (2/12), parihar.",
    },
    {
      type: "h2",
      text: "Bhakoot Dosha kya hota hai? (What is Bhakoot Dosha)",
    },
    {
      type: "p",
      text: "Kundli milan in North India usually means Ashtakoota Guna Milan: eight kootas, worth 36 gun in total, calculated from the Moon sign (rashi) and Moon nakshatra of the boy and the girl. Bhakoot — also called Rashi koot or Rashikoot — is the seventh of these eight kootas and carries 7 points. Only Nadi, with 8 points, is worth more. Together the two make up 15 of the 36 gun, which is why pandits mention them first.",
    },
    {
      type: "p",
      text: "Bhakoot looks at one thing only: how far apart the two Moon signs are. Count from one person's Moon sign to the other's. If the signs are 2nd and 12th, 5th and 9th, or 6th and 8th from each other, Bhakoot scores 0. Every other distance scores the full 7. That zero is what people call Bhakoot Dosha (also written Bhakut Dosh or Bhakoot Dosh). There is no half score — it is all or nothing.",
    },
    {
      type: "p",
      text: 'So Bhakoot Dosha is not a curse on a person and not something either partner "has" on their own. It describes the relationship between two Moon signs. The same girl can have Bhakoot Dosha with one boy and a full 7/7 with another. If you are new to gun milan, our [kundli milan online free guide](/blog/kundli-milan-online-free) explains all eight kootas and what total is generally considered good.',
    },
    {
      type: "h2",
      text: "Bhakoot ka score kaise nikalta hai: the 7 Moon sign distances",
    },
    {
      type: "p",
      text: "There are twelve rashis, so two Moon signs can stand in only seven kinds of relationship. Counting is inclusive: the sign you start from is 1. For example, from Aries (Mesh), Taurus (Vrishabh) is 2nd and Pisces (Meen) is 12th. Because the count is done both ways, each relationship is written as a pair of numbers.",
    },
    {
      type: "table",
      head: ["Distance between Moon signs", "Traditional name", "Bhakoot score", "Result"],
      rows: [
        ["1/1 — same Moon sign", "Same rashi", "7", "No dosha"],
        ["2/12 — next or previous sign", "Dwirdwadash (dvi-dvadash)", "0", "Bhakoot Dosha"],
        ["3/11", "Tritiya-ekadash", "7", "No dosha"],
        ["4/10", "Chaturth-dasham", "7", "No dosha"],
        ["5/9", "Navpancham (nav-pancham)", "0", "Bhakoot Dosha"],
        ["6/8", "Shadashtak (shad-ashtak)", "0", "Bhakoot Dosha"],
        ["7/7 — opposite signs", "Samsaptak", "7", "No dosha"],
      ],
    },
    {
      type: "p",
      text: 'This 0-or-7 rule is the standard one found in published Ashtakoota tables and on the major Indian matching websites, and it is exactly what Astrojanta\'s [kundli matching tool](/matching) uses. Notice two things that often surprise families. First, a 7/7 (opposite signs) pairing gets full marks — some people assume "opposite" must be bad, but in Bhakoot it is considered favourable. Second, the same Moon sign also gets full marks in Bhakoot, even though it can affect other kootas.',
    },
    {
      type: "h3",
      text: "Traditional meanings of the three dosha patterns",
    },
    {
      type: "p",
      text: "Each pattern has a traditional association in matching books. These are the ideas behind the rule, not predictions:",
    },
    {
      type: "ul",
      items: [
        "2/12 (Dwirdwadash): traditionally linked with money matters and expenses in the household — the 2nd house is family wealth and the 12th is expenditure.",
        "5/9 (Navpancham): traditionally linked with children and with differences of outlook, dharma or family values — the 5th is progeny and the 9th is fortune and belief.",
        "6/8 (Shadashtak): traditionally treated as the most sensitive of the three, linked with disputes and health worries — the 6th is conflict and illness and the 8th is sudden change.",
      ],
    },
    {
      type: "p",
      text: "Different books describe these slightly differently, and some schools treat 5/9 more leniently than 6/8. What every school agrees on is the scoring: all three patterns give 0 out of 7.",
    },
    {
      type: "h2",
      text: "Rashi table: which Moon signs give Bhakoot Dosha?",
    },
    {
      type: "p",
      text: "Find your Moon sign (rashi) in the first column. The other three columns list the Moon signs that would give 0 in Bhakoot with yours. Any partner sign not listed in your row — including your own sign — gives the full 7 points. If you do not know your Moon sign, make a free [kundli](/kundli) with your date, time and place of birth; the Moon sign is shown there.",
    },
    {
      type: "table",
      head: ["Your Moon sign", "2/12 (Dwirdwadash)", "5/9 (Navpancham)", "6/8 (Shadashtak)"],
      rows: [
        ["Aries (Mesh)", "Taurus, Pisces", "Leo, Sagittarius", "Virgo, Scorpio"],
        ["Taurus (Vrishabh)", "Gemini, Aries", "Virgo, Capricorn", "Libra, Sagittarius"],
        ["Gemini (Mithun)", "Cancer, Taurus", "Libra, Aquarius", "Scorpio, Capricorn"],
        ["Cancer (Kark)", "Leo, Gemini", "Scorpio, Pisces", "Sagittarius, Aquarius"],
        ["Leo (Simha)", "Virgo, Cancer", "Sagittarius, Aries", "Capricorn, Pisces"],
        ["Virgo (Kanya)", "Libra, Leo", "Capricorn, Taurus", "Aquarius, Aries"],
        ["Libra (Tula)", "Scorpio, Virgo", "Aquarius, Gemini", "Pisces, Taurus"],
        ["Scorpio (Vrishchik)", "Sagittarius, Libra", "Pisces, Cancer", "Aries, Gemini"],
        ["Sagittarius (Dhanu)", "Capricorn, Scorpio", "Aries, Leo", "Taurus, Cancer"],
        ["Capricorn (Makar)", "Aquarius, Sagittarius", "Taurus, Virgo", "Gemini, Leo"],
        ["Aquarius (Kumbh)", "Pisces, Capricorn", "Gemini, Libra", "Cancer, Virgo"],
        ["Pisces (Meen)", "Aries, Aquarius", "Cancer, Scorpio", "Leo, Libra"],
      ],
    },
    {
      type: "p",
      text: "So for any Moon sign, six of the twelve possible partner signs give Bhakoot Dosha and six do not. In other words, if you picked two people at random, roughly half of all pairings would show Bhakoot Dosha before any exception is applied. That alone should tell you it is a very common result, not a rare red flag.",
    },
    {
      type: "p",
      text: 'Bhakoot uses the Vedic (sidereal) Moon sign, not the Western "sun sign" from newspapers. Many people who say "I am a Leo" have a completely different Moon rashi. Always use the Moon sign from a proper kundli.',
    },
    {
      type: "h2",
      text: "Kundli matching mein Bhakoot Dosha kaise check karein",
    },
    {
      type: "ul",
      items: [
        "Collect both sets of birth details — date, exact time and place of birth for the boy and the girl. The Moon changes sign roughly every two and a half days, so if either Moon is near the end or start of a sign, an hour's error in birth time can change the rashi and flip Bhakoot from 7 to 0 or back.",
        "Open the [free kundli matching tool](/matching) and enter both charts. It calculates each person's Moon sign and nakshatra and scores all eight kootas.",
        "Look at the Bhakoot row. 7/7 means no Bhakoot Dosha. 0/7 means the Moon signs are 2/12, 5/9 or 6/8 apart, and the tool shows a Bhakoot dosha caution.",
        "If Bhakoot shows 0, note both Moon signs and their lords, then look at the Nadi row and the Graha Maitri row before reading the cancellation rules below.",
      ],
    },
    {
      type: "h2",
      text: "Astrojanta ka matching tool Bhakoot ke liye kya karta hai (honestly)",
    },
    {
      type: "p",
      text: "Because families make real decisions with these numbers, here is exactly what our tool does, in plain words:",
    },
    {
      type: "ul",
      items: [
        "It calculates each person's sidereal Moon sign using the open-source Astronomy Engine ephemeris with the Lahiri ayanamsa (not Swiss Ephemeris, though it follows the same Lahiri convention). Rahu and Ketu use the mean node, and charts use whole-sign houses.",
        "It counts the distance between the two Moon signs and gives Bhakoot 0 if they are 2/12, 5/9 or 6/8 apart, and 7 for every other distance. Bhakoot depends only on the two Moon signs — not on nakshatra or pada.",
        'When Bhakoot is 0, it shows a "Bhakoot dosha" note under Traditional cautions.',
        "It does not apply any Bhakoot cancellation (parihar) rules. It does not check whether the sign lords are the same or friends to cancel the dosha, does not look at Navamsa (D9) lords, and does not add the 7 points back. The total out of 36 is always the raw total.",
        "It does not check Manglik Dosha — that is a separate check on the [Manglik page](/manglik).",
      ],
    },
    {
      type: "p",
      text: "This is the same conservative approach our [Nadi Dosha guide](/blog/nadi-dosha) describes: show the raw traditional score, flag the caution, and leave the exceptions to a human reading of both charts, because schools apply them differently. Our [methodology page](/about-methodology) explains how the underlying calculations are done.",
    },
    {
      type: "p",
      text: "One practical tip: the tool's Graha Maitri row compares the same two Moon-sign lords that the main Bhakoot exceptions use. If Graha Maitri shows 5/5, the two lords are either the same planet or natural friends of each other in the tool's friendship table. That is a useful hint, but still read the rules below rather than treating it as an automatic cancellation.",
    },
    {
      type: "h2",
      text: "Bhakoot Dosha cancellation: kab maana jata hai ki dosha nahi hai? (Bhakoot Dosha parihar)",
    },
    {
      type: "p",
      text: "Classical matching tradition — the rules are commonly associated with Muhurta texts such as Muhurta Chintamani — gives exceptions under which a 2/12, 5/9 or 6/8 pairing is not treated as harmful. The most widely cited are:",
    },
    {
      type: "ul",
      items: [
        "Same Moon-sign lord. If both Moon signs are ruled by the same planet, the dosha is commonly considered cancelled. Only three dosha pairs qualify: Aries–Scorpio (both Mars, 6/8), Taurus–Libra (both Venus, 6/8) and Capricorn–Aquarius (both Saturn, 2/12).",
        "Friendly Moon-sign lords. If the two lords are natural friends of each other, many astrologers treat the dosha as cancelled or greatly reduced. Examples: Aries–Leo (Mars and Sun), Cancer–Leo (Moon and Sun), Leo–Sagittarius (Sun and Jupiter), Taurus–Virgo (Venus and Mercury), Libra–Aquarius (Venus and Saturn) and Pisces–Leo (Jupiter and Sun).",
        "Friendly Navamsa lords. Some texts also allow cancellation when the lords of the two Moons' Navamsa (D9) signs are friends. This needs both D9 charts, which is why it is usually left to an astrologer.",
        "Clean Nadi. In the classical framing, the exceptions above are applied when there is no Nadi Dosha. If Nadi is also 0 and not itself cancelled, most traditional astrologers will not set Bhakoot Dosha aside so easily.",
      ],
    },
    {
      type: "p",
      text: "Count these out and the picture changes quite a lot. Of the 36 Moon sign pairings that score 0 in Bhakoot, 3 share a lord and around 14 more have lords that are mutual natural friends — so roughly half of all Bhakoot Dosha cases meet one of the two main exceptions on sign lords alone. Many of the 5/9 cases in particular fall into this group.",
    },
    {
      type: "p",
      text: "Beyond these, practice varies. Some traditions also ease Bhakoot Dosha when Tara or Vashya koota is favourable, when the overall score is high, or by regional custom. Others are stricter and accept only the same-lord exception. There is no single rulebook followed by every pandit in India, so if you consult one, ask which exception they are applying and why. A cancellation also does not change the printed score: Bhakoot still shows 0/7 in the 36-gun table; what changes is how much weight that zero is given.",
    },
    {
      type: "h2",
      text: "Bhakoot Dosha ke effects: health, paisa aur santaan — calmly explained",
    },
    {
      type: "p",
      text: 'Relatives often attach big warnings to Bhakoot Dosha: "shadashtak hai, jhagde honge", "dwirdwadash se paisa nahi tikega", "navpancham se santaan mein der hogi". It helps to separate what the tradition says from what it can and cannot tell you.',
    },
    {
      type: "ul",
      items: [
        "Tradition treats Bhakoot as a measure of how the two Moon signs — the two minds and emotional natures — sit together in family life. It is reasonable to respect it as one part of matching.",
        "It is not a financial test. A 2/12 pairing cannot tell you whether a couple will earn well or save money. Habits, communication about money and honest planning tell you far more.",
        "It is not a medical or fertility test. A 5/9 or 6/8 pairing does not predict illness or problems with children. If there are real health or fertility questions, the right person to ask is a doctor, for every couple, matched or not.",
        "It is one koota out of eight. About half of all random pairings show Bhakoot Dosha; many of those couples have long, happy marriages, and many 7/7 couples face difficulties. Astrology at its best describes tendencies, not guarantees.",
      ],
    },
    {
      type: "p",
      text: "Our view at Astrojanta is simple: do not reject a rishta on Bhakoot alone. Equally, do not wave it away without a look. Check the exceptions, the overall score and both individual kundlis — then decide as a family, with the couple's own wishes at the centre.",
    },
    {
      type: "h2",
      text: "Bhakoot vs Nadi vs Manglik: kya fark hai?",
    },
    {
      type: "table",
      head: ["", "Bhakoot", "Nadi", "Manglik"],
      rows: [
        ["Part of the 8 Ashtakoota kootas?", "Yes — 7th koota", "Yes — 8th koota", "No — separate check"],
        ["Points", "7 of 36", "8 of 36", "No points"],
        [
          "Based on",
          "Distance between the two Moon signs",
          "The two Moon nakshatras (Adi, Madhya, Antya)",
          "Mars's house position in each person's own chart",
        ],
        [
          "Dosha when",
          "Signs are 2/12, 5/9 or 6/8 apart",
          "Both nakshatras in the same nadi",
          "Mars in houses such as 1, 2, 4, 7, 8 or 12 (schools differ)",
        ],
        [
          "Common cancellation idea",
          "Same or friendly Moon-sign lords, clean Nadi",
          "Same rashi different nakshatra, same nakshatra different rashi or pada",
          "Both partners Manglik, and placement-based exceptions",
        ],
        [
          "Where to check on Astrojanta",
          "Matching tool — raw 0 or 7",
          "Matching tool — raw 0 or 8",
          "Manglik tool (separate)",
        ],
      ],
    },
    {
      type: "p",
      text: "Nadi and Bhakoot are linked in two ways. Classical cancellation of Bhakoot is usually framed with a clean Nadi, and a same-rashi pairing — which gives full marks in Bhakoot — is also one of the main Nadi exceptions. So when both Nadi and Bhakoot show 0, read both guides together; our [Nadi Dosha guide](/blog/nadi-dosha) covers the Nadi side in detail.",
    },
    {
      type: "p",
      text: "Manglik Dosha is a different thing altogether. It is not one of the eight kootas and does not change the 36-gun score; it comes from where Mars sits in each person's own chart. A match can have a perfect 7/7 in Bhakoot and still need a Manglik check, or vice versa. Read the calm explanation in [Manglik Dosha meaning](/blog/manglik-dosha-meaning). And if you want to see how the smallest koota works by comparison, our [Varna Koota guide](/blog/varna-koota-meaning) explains the 1-point Varna.",
    },
    {
      type: "h2",
      text: "Bhakoot Dosha ho to kya dekhein? What to check beyond the score",
    },
    {
      type: "p",
      text: "If your match shows Bhakoot Dosha and no clear exception applies, an experienced astrologer will usually look at the following before giving any opinion. Several of these you can see yourself in a free [kundli](/kundli):",
    },
    {
      type: "ul",
      items: [
        "The overall gun score. Losing 7 points still leaves 29 possible. A pair at 25–27 gun with Bhakoot 0 is in a very different position from one at 14. The common rule of thumb treats 18 or more as acceptable; see our [gun milan guide](/blog/kundli-milan-online-free).",
        "The Nadi and Graha Maitri rows. A clean Nadi and friendly Moon-sign lords are exactly what the classical exceptions look for.",
        "The 7th house and its lord in each chart — the main indicators of marriage and partnership in the individual kundli.",
        "Venus (Shukra), and for the bride traditionally also Jupiter (Guru), as significators of marriage and the spouse.",
        "The Navamsa (D9) chart. Many astrologers consider D9 essential for marriage, and one Bhakoot exception uses the Navamsa lords. Note that Astrojanta's matching tool does not compare D9 charts; this needs a fuller reading.",
        "The running Vimshottari dasha of both people around and after the wedding. Timing often explains more about early married life than any matching score.",
      ],
    },
    {
      type: "p",
      text: "If you would like a plain-language walk-through of a specific match — why Bhakoot is 0, what the sign lords are, how the rest of the score looks — you can ask our [AI astrologer](/ai-astrologer). Treat it as an explanation, not a verdict, and involve your family astrologer for the final view if that is your custom.",
    },
    {
      type: "h2",
      text: "Bhakoot Dosha upay: simple, optional notes",
    },
    {
      type: "p",
      text: "You do not need to buy anything because of a 0 in Bhakoot. First check the exceptions — many cases are already considered cancelled and need no remedy at all. If your family still wishes to observe something, these are low-cost, traditional choices:",
    },
    {
      type: "ul",
      items: [
        "Follow your own family or community custom. Some families ask the family priest for a simple shanti path or prayer before the wedding; others do nothing. Both are legitimate.",
        "Worship of the two Moon-sign lords, or prayer to a family deity, done together at home or in a local temple.",
        "Daan and seva given sincerely — food, clothing or help to people who need it. Most traditions agree on this, and it costs only what you choose to give.",
        'Honest conversation. Since Bhakoot is traditionally about money, children and temperament, simply talking openly about finances, family plans and expectations before marriage is a sensible "upay" in any tradition.',
      ],
    },
    {
      type: "p",
      text: "Be cautious of anyone who says a costly puja, gemstone or special ritual is compulsory for Bhakoot Dosha, or who uses fear about health or children to push a sale. A genuine astrologer explains the exception rules and the whole chart first, and accepts that the decision is yours.",
    },
    {
      type: "h2",
      text: "Bottom line",
    },
    {
      type: "p",
      text: "Bhakoot Dosha simply means the two Moon signs are 2/12, 5/9 or 6/8 apart, so the 7-point Bhakoot (Rashi) koota scores 0 in gun milan. It is common — roughly half of all random pairings show it — and a large share of cases meet a classical exception through same or friendly Moon-sign lords. Astrojanta's tool shows the raw 0-or-7 score and a caution, without applying cancellations. Find both Moon signs, check the lords and Nadi, look at the overall score, the 7th house, Venus, the Navamsa and the dasha — and do not reject a good rishta on Bhakoot alone. Start by running both charts through the [free kundli matching tool](/matching).",
    },
  ],
  faqs: [
    {
      q: "Bhakoot Dosha kya hota hai?",
      a: "Bhakoot Dosha is when the bride's and groom's Moon signs are 2/12, 5/9 or 6/8 from each other. Bhakoot (Rashi) koota then scores 0 out of 7 in Ashtakoota gun milan instead of the full 7 points.",
    },
    {
      q: "How many points is Bhakoot in kundli matching?",
      a: "Bhakoot is worth 7 of the 36 gun, second only to Nadi's 8. It is all or nothing: 2/12, 5/9 and 6/8 Moon sign pairings get 0, and every other pairing gets 7.",
    },
    {
      q: "Is same rashi (same Moon sign) bad for Bhakoot?",
      a: "No. Same Moon sign is a 1/1 pairing and gets the full 7 points in Bhakoot. Same rashi with different nakshatras is also one of the common Nadi Dosha exceptions.",
    },
    {
      q: "Which Bhakoot Dosha is the most serious — 2/12, 5/9 or 6/8?",
      a: "Tradition usually treats 6/8 (shadashtak) as the most sensitive and 5/9 as the mildest, but all three score 0 in the table. Whether it matters depends on the exceptions and the full charts.",
    },
    {
      q: "When is Bhakoot Dosha cancelled?",
      a: "The commonly cited exceptions are: both Moon signs ruled by the same planet (Aries–Scorpio, Taurus–Libra, Capricorn–Aquarius), Moon-sign lords that are natural friends, or friendly Navamsa lords — usually with a clean Nadi. Schools differ, so check with both charts.",
    },
    {
      q: "Does Astrojanta's matching tool apply Bhakoot Dosha cancellation?",
      a: "No. The tool scores Bhakoot the standard raw way — 0 for 2/12, 5/9 or 6/8 Moon signs, 7 otherwise — and shows a Bhakoot dosha caution. It does not auto-apply exceptions or add the points back.",
    },
    {
      q: "Can we marry with Bhakoot Dosha?",
      a: "Yes, many couples do and live happily. Roughly half of all random Moon sign pairings show Bhakoot Dosha. Do not reject a match on Bhakoot alone; check the exceptions, the overall score and both kundlis.",
    },
    {
      q: "Does Bhakoot Dosha cause money, health or children problems?",
      a: "Tradition links the three patterns with finances, children and disputes or health, but kundli matching is not a financial or medical test and cannot predict these. For health or fertility questions, consult a doctor.",
    },
    {
      q: "Is Bhakoot Dosha the same as Manglik Dosha?",
      a: "No. Bhakoot is one of the eight kootas and compares the two Moon signs. Manglik Dosha comes from Mars's placement in each person's own chart and is checked separately.",
    },
    {
      q: "Is a puja or gemstone compulsory for Bhakoot Dosha?",
      a: "No. Many cases are already cancelled by the exception rules. If your family wishes, simple prayer, a shanti path through your family priest or sincere daan is traditional; no paid ritual or gemstone is required.",
    },
  ],
};

const ganaDosha: Post = {
  slug: "gana-dosha",
  title: "Gana Dosha: Dev, Manushya, Rakshasa aur 6 Gun",
  h1: "Gana Dosha – Gan Kya Hota Hai, Dev/Manushya/Rakshasa Gana, 27 Nakshatra Table, Scoring and What to Check Before Shaadi",
  description:
    "Gana dosha kya hai? Dev, Manushya aur Rakshasa gana, sabhi 27 nakshatra, 6 of 36 gun kaise milte hain, parihar, aur Rakshasa gana ka asli matlab.",
  keyword: "gana dosha",
  published: "2026-11-10",
  updated: "2026-11-10",
  intro:
    "\"Ladka Rakshasa gana hai aur ladki Dev gana — ab rishta nahi ho sakta?\" Gana is the koota that puts the most frightening-sounding words into a kundli milan report, and families often read them as a character certificate. They are not. Gana koota is worth 6 of the 36 gun, it is read only from the Moon's nakshatra, and Dev, Manushya and Rakshasa are names for three classes of birth stars, not for people. This guide explains what gana means, which nakshatra belongs to which gana (all 27, checked against the classical lists), exactly how the 6 points are scored, where published tables genuinely disagree, when the tradition itself sets Gana Dosha aside, and what Astrojanta's matching tool does and does not do with it. No fear, no upsell — just the rule, and how to read it.",
  body: [
    {
      type: "p",
      text: "Written in plain English, with the Hinglish words you will actually hear during kundli milan: gan, gun, dosha, parihar, rishta, shaadi.",
    },
    {
      type: "h2",
      text: "Gana kya hota hai? (What gana means)",
    },
    {
      type: "p",
      text: "In Ashtakoota Guna Milan — the 36-gun kundli milan used across North and Central India — eight kootas are compared, and every one of them is calculated from the Moon sign (rashi) and Moon nakshatra of the boy and the girl. Gana is the sixth koota and carries 6 points. That makes it the third-heaviest after Nadi (8 points) and Bhakoot (7).",
    },
    {
      type: "p",
      text: "Gana means a group or class. The classical texts sort all 27 nakshatras into three ganas — Dev (deva, divine), Manushya (human) and Rakshasa (fierce) — with exactly nine nakshatras in each. Your gana comes from the nakshatra the Moon occupied at your birth, the same janma nakshatra that decides Nadi, Yoni and Tara. Gana koota compares the boy's gana with the girl's and awards points according to how well the tradition says those two temperaments sit together.",
    },
    {
      type: "p",
      text: 'One clarification before anything else, because it matters more than any number in this article. "Rakshasa" is usually translated as demon, and that translation does more damage than a zero ever could. Here it is simply the name of a class of birth stars that the tradition describes as forceful, strong-willed and independent. Krittika, Magha, Jyeshtha and Mula are Rakshasa gana nakshatras, and so are the birth stars of a great many gentle, successful and entirely ordinary people. A gana is not a moral grade, and nobody should be called a demon because of where the Moon was on the day they were born.',
    },
    {
      type: "h2",
      text: "Gan milan ya gun milan? A quick clarification",
    },
    {
      type: "p",
      text: 'A lot of people search for "gan milan" when they actually mean gun milan — the whole 36-point Ashtakoota check. The two words sound almost identical in everyday speech and get used interchangeably across India. Strictly speaking, gun (guna) are the 36 points in total, and gana is one koota worth 6 of them. If you were looking for the full system, our [kundli milan online free guide](/blog/kundli-milan-online-free) explains all eight kootas and what total is generally considered acceptable. If it is the 6-point temperament koota you want, read on.',
    },
    {
      type: "h2",
      text: "Dev, Manushya aur Rakshasa gana: the three types",
    },
    {
      type: "p",
      text: "Each gana holds exactly nine of the 27 nakshatras, so the three groups are the same size. The descriptions below are the traditional ones used in matching books; they describe a classical style of temperament, not a personality test result.",
    },
    {
      type: "table",
      head: ["Gana", "Traditional nature", "Classical guna commonly linked with it", "The nine nakshatras"],
      rows: [
        [
          "Dev (deva, divine)",
          "Gentle, giving, drawn to peace, learning and ritual",
          "Sattva",
          "Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Swati, Anuradha, Shravana, Revati",
        ],
        [
          "Manushya (human)",
          "Practical and sociable, balanced between family life and worldly work",
          "Rajas",
          "Bharani, Rohini, Ardra, Purva Phalguni, Uttara Phalguni, Purva Ashadha, Uttara Ashadha, Purva Bhadrapada, Uttara Bhadrapada",
        ],
        [
          "Rakshasa (fierce)",
          "Strong-willed, intense, independent, comfortable with conflict",
          "Tamas",
          "Krittika, Ashlesha, Magha, Chitra, Vishakha, Jyeshtha, Mula, Dhanishta, Shatabhisha",
        ],
      ],
    },
    {
      type: "p",
      text: "The sattva–rajas–tamas mapping in the third column is the association most often repeated in Indian matching books. Treat it as symbolic, in the same way the Vata–Pitta–Kapha mapping used for Nadi is symbolic: it is a way of remembering the grouping, not a claim about anyone's body or mind. B. V. Raman's Muhurtha, one of the most widely used English references on matching, describes the three simply as Deva for piety and charitable nature, Manusha as a mixture of good and bad, and Rakshasa as dominance and self-will — and the nine-nakshatra lists it gives are exactly the ones above.",
    },
    {
      type: "h2",
      text: "Nakshatra se gana kaise jaane: all 27 nakshatras",
    },
    {
      type: "p",
      text: "Find the Moon nakshatra (janma nakshatra) of each person in the table below. If you do not know it, make a free [kundli](/kundli) with date, time and place of birth, or use the quicker [Moon sign and Nakshatra finder](/moon-sign) — both show the nakshatra. This mapping is the standard one, and it is exactly what Astrojanta's [kundli matching tool](/matching) uses.",
    },
    {
      type: "table",
      head: ["#", "Nakshatra", "Gana", "Moon sign (rashi)"],
      rows: [
        ["1", "Ashwini", "Dev", "Aries (Mesh)"],
        ["2", "Bharani", "Manushya", "Aries (Mesh)"],
        ["3", "Krittika", "Rakshasa", "Aries / Taurus"],
        ["4", "Rohini", "Manushya", "Taurus (Vrishabh)"],
        ["5", "Mrigashira", "Dev", "Taurus / Gemini"],
        ["6", "Ardra", "Manushya", "Gemini (Mithun)"],
        ["7", "Punarvasu", "Dev", "Gemini / Cancer"],
        ["8", "Pushya", "Dev", "Cancer (Kark)"],
        ["9", "Ashlesha", "Rakshasa", "Cancer (Kark)"],
        ["10", "Magha", "Rakshasa", "Leo (Simha)"],
        ["11", "Purva Phalguni", "Manushya", "Leo (Simha)"],
        ["12", "Uttara Phalguni", "Manushya", "Leo / Virgo"],
        ["13", "Hasta", "Dev", "Virgo (Kanya)"],
        ["14", "Chitra", "Rakshasa", "Virgo / Libra"],
        ["15", "Swati", "Dev", "Libra (Tula)"],
        ["16", "Vishakha", "Rakshasa", "Libra / Scorpio"],
        ["17", "Anuradha", "Dev", "Scorpio (Vrishchik)"],
        ["18", "Jyeshtha", "Rakshasa", "Scorpio (Vrishchik)"],
        ["19", "Mula", "Rakshasa", "Sagittarius (Dhanu)"],
        ["20", "Purva Ashadha", "Manushya", "Sagittarius (Dhanu)"],
        ["21", "Uttara Ashadha", "Manushya", "Sagittarius / Capricorn"],
        ["22", "Shravana", "Dev", "Capricorn (Makar)"],
        ["23", "Dhanishta", "Rakshasa", "Capricorn / Aquarius"],
        ["24", "Shatabhisha", "Rakshasa", "Aquarius (Kumbh)"],
        ["25", "Purva Bhadrapada", "Manushya", "Aquarius / Pisces"],
        ["26", "Uttara Bhadrapada", "Manushya", "Pisces (Meen)"],
        ["27", "Revati", "Dev", "Pisces (Meen)"],
      ],
    },
    {
      type: "p",
      text: "Two practical notes. First, gana is assigned to the whole nakshatra, so the pada (charana) never changes it — unlike Nadi, where some methods fall back on padas. Second, where a nakshatra spans two rashis, such as Krittika or Punarvasu, the Moon sign in the last column depends on the pada; that does not affect the gana, but it does affect Bhakoot and some of the cancellation rules further down.",
    },
    {
      type: "p",
      text: "This list is remarkably stable. Across classical texts, modern matching books and the major Indian matching websites, the nine-nine-nine division above is the same. Where sources really do differ is the scoring, which is the next section.",
    },
    {
      type: "h2",
      text: "Gana Koota ke 6 gun: kaun sa pair kitna score karta hai",
    },
    {
      type: "p",
      text: "Here is the table Astrojanta's matching tool applies. It is the symmetric version — the one most online calculators use — in which the order of boy and girl never changes the result:",
    },
    {
      type: "table",
      head: ["Gana pairing", "Gana points (out of 6)", "How it is usually described"],
      rows: [
        ["Dev – Dev", "6", "Same gana — full marks"],
        ["Manushya – Manushya", "6", "Same gana — full marks"],
        ["Rakshasa – Rakshasa", "6", "Same gana — full marks, and not a dosha at all"],
        ["Dev – Manushya", "5", "Workable; a single point is deducted"],
        ["Manushya – Rakshasa", "1", "Weak — a token point survives"],
        ["Dev – Rakshasa", "0", "The zero that families call Gana Dosha"],
      ],
    },
    {
      type: "p",
      text: "The first thing worth noticing is that Rakshasa with Rakshasa gets the full 6, exactly like Dev with Dev. The koota rewards two people having the same temperament; it does not rank the three ganas against each other. Two Rakshasa gana nakshatras are a full-marks pairing in every version of this table.",
    },
    {
      type: "p",
      text: "Because each gana holds nine of the 27 nakshatras, the three are equally likely, and the spread of outcomes is easy to work out. Of all the ways two random nakshatras can meet, about a third score the full 6, about 22% score 5, about 22% score 1 and about 22% score 0. So a low Gana score is a common result, not a rare warning sign — and the most it can ever cost is 6 points out of 36, less than Nadi and less than Bhakoot.",
    },
    {
      type: "h3",
      text: "Yahan traditions alag hain: where published tables disagree",
    },
    {
      type: "p",
      text: "Gana is the one koota where you should expect two reputable websites to give you different numbers for the same couple. Nadi and Bhakoot are all-or-nothing and almost universally agreed; Gana is graded, and the grades vary. These are the three points of difference you will actually run into:",
    },
    {
      type: "table",
      head: ["Point of difference", "Version Astrojanta uses", "Other published versions"],
      rows: [
        ["Dev with Manushya", "5 points, either way round", "6 points in one direction and 5 in the other"],
        ["Dev with Rakshasa", "0 points", "1 point in some tables"],
        ["Manushya with Rakshasa", "1 point", "0 in most tables"],
        [
          "Does it matter who is the boy and who is the girl?",
          "No — the table is symmetric",
          "Yes in the classical reading; swapping the two can change the score",
        ],
      ],
    },
    {
      type: "p",
      text: 'The asymmetry in the last row is real and goes back to the source texts. Raman\'s Muhurtha states it in words rather than numbers: a Manusha or a Deva man should not marry a Rakshasa girl unless there are other neutralising factors, but a marriage between a Rakshasa man and a Deva or Manusha girl is "passable". In other words, the classical worry is specifically about a Rakshasa gana bride with a Dev or Manushya gana groom; the reverse arrangement is treated more leniently. Modern graded tables try to encode that as a 1 in one cell and a 0 in its mirror — and, honestly, they do not all encode it the same way round.',
    },
    {
      type: "p",
      text: "What this means for you is simple. If two kundli milan reports disagree by a point or two, Gana is the first place to look, and neither site is necessarily wrong. What almost never differs is which nakshatra belongs to which gana, so check the gana labels first — if those agree, the disagreement is only about the scoring table, and it is worth at most a few points out of 36.",
    },
    {
      type: "h2",
      text: "Gana Dosha kya hota hai?",
    },
    {
      type: "p",
      text: "Gana Dosha (also written gan dosh) is the name families give to a Gana koota score of 0 — and some write-ups extend it to the 1-point result as well. That is the whole definition. It is a label for one cell in a scoring table, not a condition that either person carries around. The same girl can show Gana Dosha with one boy and full marks with another, because the score describes the pair, not the person.",
    },
    {
      type: "p",
      text: 'It is also a less standardised term than Nadi Dosha or Bhakoot Dosha. Plenty of matching reports never print the phrase "Gana Dosha" at all, and simply show the row as 0 of 6 or 1 of 6. Astrojanta\'s tool is one of them — more on that below.',
    },
    {
      type: "h2",
      text: "Rakshasa gana aur Manushya gana marriage: the question families actually ask",
    },
    {
      type: "p",
      text: "This is the single most searched Gana question in India, so here is the plain answer. Under the table Astrojanta uses, a Manushya–Rakshasa pairing scores 1 of 6, so the couple loses 5 of the 36 gun. Under the tables that give it 0, they lose 6. A Dev–Rakshasa pairing scores 0 here, so it costs the full 6. That is the entire arithmetic effect: at worst, six points out of thirty-six.",
    },
    {
      type: "p",
      text: "What the tradition is actually describing is a difference in how two people react when something goes wrong at home. The classical picture is that a Dev gana nature smooths things over and withdraws from conflict, while a Rakshasa gana nature meets it head on and would rather have the argument than leave it unsaid. Manushya sits in between, practical and worldly. When those styles differ, the tradition expects more friction in daily family life, especially in a joint family where several temperaments share a house.",
    },
    {
      type: "p",
      text: "That is a reasonable thing for a tradition to notice, and it is also something a couple can talk about openly in a way they cannot talk about, say, a planetary period. It is not a prediction of quarrels, separation or anything else, and about a fifth of all random pairings land in each of these cells — which should tell you how many ordinary, long, happy marriages sit inside them.",
    },
    {
      type: "h2",
      text: "Kundli matching mein gana kaise check karein",
    },
    {
      type: "p",
      text: "You only need the two Moon nakshatras. The steps are short:",
    },
    {
      type: "ul",
      items: [
        "Collect both sets of birth details — date, exact time and place of birth for the boy and the girl. Indian birth records are in Indian Standard Time (IST, UTC+5:30), so enter the time exactly as written on the certificate rather than converting it; for a birth abroad, enter the local time and city.",
        "Open the [free kundli matching tool](/matching) and enter both charts. It works out each person's Moon sign and nakshatra and scores all eight kootas.",
        "Look up each nakshatra in the 27-nakshatra table above to see the gana, or read the Gana row of the result directly.",
        "Read the Gana row as a score out of 6. A 6 or 5 needs no further thought. A 1 or 0 is worth understanding — note both nakshatras, both Moon signs and both Moon-sign lords, then read the cancellation rules below.",
        "Birth time matters, but less here than for Nadi. The Moon crosses about one nakshatra a day, so an hour's error only changes the gana if the Moon was near a nakshatra boundary. Padas never change the gana.",
      ],
    },
    {
      type: "h2",
      text: "Astrojanta ka matching tool Gana ke liye kya karta hai (honestly)",
    },
    {
      type: "p",
      text: "Because families make real decisions with these numbers, here is exactly what our tool does with Gana, in plain words:",
    },
    {
      type: "ul",
      items: [
        "It calculates each person's sidereal Moon position using the open-source Astronomy Engine ephemeris with the Lahiri ayanamsa (not Swiss Ephemeris, though it follows the same Lahiri convention), and reads the Moon's nakshatra from it.",
        "It maps each nakshatra to Dev, Manushya or Rakshasa using the standard nine-nine-nine list in the table above.",
        "It scores Gana with the symmetric table: 6 for the same gana, 5 for Dev with Manushya, 1 for Manushya with Rakshasa and 0 for Dev with Rakshasa. Swapping the boy and the girl never changes the Gana score in our tool.",
        'It shows Gana as one row of the Eight kootas card, with the score out of 6 and a one-line note — "Same gana — temperaments align", "Partial gana match" or "Deva–Rakshasa mismatch".',
        'It does not print the words "Gana Dosha" anywhere. The Traditional cautions box in the result only ever flags Nadi dosha and Bhakoot dosha, so a 0 in Gana will show as a 0 and nothing more.',
        "It does not apply any Gana parihar. No cancellation rule is checked and no points are added back; the total out of 36 is always the raw total.",
        "It does not compare Navamsa (D9) charts and does not check Manglik Dosha — that is a separate check on the [Manglik page](/manglik).",
      ],
    },
    {
      type: "p",
      text: "This is the same conservative approach described in our [Nadi Dosha guide](/blog/nadi-dosha) and [Bhakoot Dosha guide](/blog/bhakoot-dosha): show the raw traditional score, and leave the exceptions to a human reading of both charts, because schools apply them differently. Our [methodology page](/about-methodology) explains how the underlying calculations are done.",
    },
    {
      type: "p",
      text: "One useful hint inside the result: the Graha Maitri row compares the same two Moon-sign lords that the main Gana cancellation rule uses. If Graha Maitri shows 5 of 5, those two lords are either the same planet or mutual natural friends in our friendship table — which is precisely the classical condition for setting Gana Dosha aside. It is a hint, not an automatic cancellation.",
    },
    {
      type: "h2",
      text: "Gana Dosha cancellation: kab maana jata hai ki dosha nahi hai? (parihar)",
    },
    {
      type: "p",
      text: "Classical matching tradition gives several conditions under which a weak Gana score is not treated as a problem. The ones most commonly cited are:",
    },
    {
      type: "ul",
      items: [
        "Friendly or identical Moon-sign lords. This is the main one. Raman's Muhurtha puts it directly: the evil due to the bride being born in a Rakshasa gana star may be ignored when the Moon signs stand 2/12, 5/9 or 6/8 from each other and the lords of those signs are the same planet or mutual friends. Several other sources state the sign-lord friendship condition on its own, without the rashi-distance requirement.",
        "Good Tara agreement. Some sources pair the sign-lord rule with a clean Tara (birth-star) count, treating Gana Dosha as not applying when the Tara koota is satisfactory.",
        "Same Moon sign with different nakshatras, or the same nakshatra in different Moon signs. This is the same exception commonly quoted for Nadi Dosha, and a number of texts extend it to Gana.",
        "Distance between the birth stars. Raman's Muhurtha adds, at the end of the Gana section, that if the bride's nakshatra is beyond the 14th from the bridegroom's, the evil may be ignored.",
      ],
    },
    {
      type: "p",
      text: "Two honest caveats. First, not every school accepts that Gana has a parihar at all; some astrologers hold that the Gana score is simply the score, and that the right response to a low one is to weigh it against the rest of the chart rather than to cancel it. Second, a parihar never changes the printed number — Gana still shows 0 or 1 in the 36-gun table. What changes is how much weight that number is given.",
    },
    {
      type: "p",
      text: "So, as with Nadi and Bhakoot, there is no single rulebook followed by every pandit in India. If you consult one, ask which exception they are applying and why. A calm, specific answer is a good sign; a vague answer followed by an expensive puja is not.",
    },
    {
      type: "h2",
      text: "Gana Dosha ke effects: calmly explained",
    },
    {
      type: "p",
      text: 'Relatives can attach very large warnings to this one small koota — "Rakshasa gana hai, swabhav theek nahi hoga", "roz jhagda hoga", "nibhega nahi". It helps to separate what the tradition says from what it cannot tell you.',
    },
    {
      type: "ul",
      items: [
        "Tradition reads Gana as temperament — the default style each person brings to disagreement and daily family life. Respecting that as one part of matching is reasonable.",
        "It is not a character assessment. The names Dev, Manushya and Rakshasa classify birth stars, not people, and no nakshatra makes anyone good or bad, gentle or aggressive.",
        'It is not a prediction of quarrels or separation. Older books use strong language about "prohibited ganas", but a six-point koota cannot forecast how two adults will treat each other.',
        "It is one koota out of eight, and the smallest of the three big ones. Losing all of Gana still leaves 30 of 36 available, and the usual rule of thumb treats 18 or more as acceptable.",
      ],
    },
    {
      type: "p",
      text: "Our view at Astrojanta is the same as for every other koota: do not reject a rishta on Gana alone, and do not wave a low score away without a look either. Check the exceptions, the overall score and both individual kundlis — then decide as a family, with the couple's own wishes at the centre.",
    },
    {
      type: "h2",
      text: "Gana kam ho to kya dekhein? What to check before shaadi",
    },
    {
      type: "p",
      text: "If your match shows 0 or 1 in Gana, here is what an experienced astrologer will usually look at before giving an opinion. Several of these you can see yourself in a free [kundli](/kundli):",
    },
    {
      type: "ul",
      items: [
        "The overall gun score. Gana is 6 of 36. A pair at 25 gun after losing Gana is in a very different position from one at 14. See our [gun milan guide](/blog/kundli-milan-online-free) for the usual score ranges.",
        "The Nadi and Bhakoot rows, which carry 8 and 7 points. A clean Nadi and Bhakoot alongside a weak Gana is a far better picture than the other way round; read [Nadi Dosha](/blog/nadi-dosha) and Bhakoot dosha ([bhakut in kundli](/blog/bhakoot-dosha)) for those.",
        "The Graha Maitri row and the two Moon-sign lords, since friendly or identical lords are the main classical Gana exception.",
        "The 7th house and its lord in each chart — the primary indicators of marriage and partnership in the individual kundli.",
        "Venus (Shukra), and for the bride traditionally also Jupiter (Guru), as the natural significators of marriage and the spouse.",
        "The Navamsa (D9) chart. Many astrologers consider D9 essential for marriage, and a strong Navamsa can outweigh a weak koota. Astrojanta's matching tool does not compare D9 charts, so this needs a fuller reading.",
        "The running Vimshottari dasha of both people around and after the wedding; our [Mahadasha guide](/blog/vimshottari-mahadasha) explains how to find it. Timing often explains more about early married life than any matching score.",
        "Manglik status, which is checked separately from the eight kootas.",
      ],
    },
    {
      type: "p",
      text: "If you want a plain-language walk-through of a specific result — why Gana came to 1, what the sign lords are, how the rest of the score looks — you can ask our [AI astrologer](/ai-astrologer). Treat it as an explanation, not a verdict, and involve your family astrologer for the final view if that is your custom.",
    },
    {
      type: "h2",
      text: "Gana aur baaki koots: Varna, Bhakoot, Nadi aur Manglik",
    },
    {
      type: "p",
      text: "Gana sits sixth among the eight kootas. Varna (1 point) looks at spiritual temperament from the Moon sign and is explained in our [Varna Koota guide](/blog/varna-koota-meaning). Yoni (4 points) compares the animal symbols of the two nakshatras. Bhakoot (7 points) compares the two Moon signs, and Nadi (8 points) compares the nakshatras' nadi. Gana, Bhakoot and Nadi together carry 21 of the 36 gun, which is why these three come up most often in family conversations.",
    },
    {
      type: "p",
      text: "Gana, Yoni and Nadi are all read from the same janma nakshatra, so they tend to move together: if the birth time is wrong enough to change the nakshatra, three kootas change at once. Bhakoot and Varna depend on the Moon sign instead, which is why a small time correction can leave them untouched while Gana shifts.",
    },
    {
      type: "p",
      text: "Manglik Dosha is a separate matter altogether. It is not one of the eight kootas and does not change the 36-gun score; it comes from where Mars sits in each person's own chart. A match can score a full 6 in Gana and still need a Manglik check, or the reverse. You can check it with our free [Manglik tool](/manglik), and read the calm explanation in [Manglik Dosha meaning](/blog/manglik-dosha-meaning).",
    },
    {
      type: "h2",
      text: "Gana Dosha upay: simple, optional notes",
    },
    {
      type: "p",
      text: "You do not need to buy anything because of a low Gana score. Check the exceptions first — many cases already meet one of them. If your family still wishes to observe something, these are the low-cost, traditional options people commonly follow:",
    },
    {
      type: "ul",
      items: [
        "Follow your own family or community custom. Some families ask the family priest for a simple shanti path or prayer before the wedding; others do nothing at all. Both are legitimate choices.",
        "Worship of the nakshatra deities or of the two Moon-sign lords, done together at home or at a local temple.",
        "Daan and seva offered sincerely — food, clothing or help to people who need it. Most traditions agree on this, and it costs only what you choose to give.",
        'An honest conversation. Since Gana is about temperament, simply talking about how each of you handles an argument, and what each family expects day to day, is a sensible "upay" in any tradition — and the only one that reliably helps.',
      ],
    },
    {
      type: "p",
      text: "Be wary of anyone who says a costly puja, a gemstone or a special ritual is compulsory for Gana Dosha, or who uses the word Rakshasa to frighten a family into a purchase. A genuine astrologer explains the scoring, the exceptions and the whole chart first, and accepts that the decision is yours.",
    },
    {
      type: "h2",
      text: "Bottom line",
    },
    {
      type: "p",
      text: "Gana koota sorts the 27 nakshatras into Dev, Manushya and Rakshasa — nine each — and compares the boy's gana with the girl's for 6 of the 36 gun. Same gana scores the full 6, including Rakshasa with Rakshasa; Dev with Manushya scores 5; the crossings involving Rakshasa score 1 or 0, and that zero is what families call Gana Dosha. Published tables genuinely differ on those last cells, the classical texts worry mainly about a Rakshasa gana bride with a Dev or Manushya groom, and well-known exceptions set the whole thing aside when the Moon-sign lords are the same or friendly. Six points out of thirty-six is not a reason to end a rishta. Find both nakshatras, read the whole score, look at the charts — start with the [free kundli matching tool](/matching).",
    },
  ],
  faqs: [
    {
      q: "Gana kya hota hai?",
      a: "Gana is a classical grouping of the 27 nakshatras into three classes — Dev, Manushya and Rakshasa — with nine nakshatras in each. Your gana comes from the nakshatra the Moon occupied at your birth, and it is compared in kundli milan as the sixth koota, worth 6 of the 36 gun.",
    },
    {
      q: "Gana Dosha kya hota hai?",
      a: "Gana Dosha is the name families give to a Gana koota score of 0 — a Dev and Rakshasa pairing in the table Astrojanta uses — and some write-ups extend it to the 1-point result too. It describes the pair, not a person, and the same person can score 6 with a different partner.",
    },
    {
      q: "How many points is Gana in kundli matching?",
      a: "Gana carries 6 of the 36 gun, making it the third-heaviest koota after Nadi (8) and Bhakoot (7). Same gana scores 6, Dev with Manushya scores 5, and the pairings with Rakshasa score 1 or 0 depending on the table used.",
    },
    {
      q: "Which nakshatras belong to which gana?",
      a: "Dev: Ashwini, Mrigashira, Punarvasu, Pushya, Hasta, Swati, Anuradha, Shravana, Revati. Manushya: Bharani, Rohini, Ardra, Purva Phalguni, Uttara Phalguni, Purva Ashadha, Uttara Ashadha, Purva Bhadrapada, Uttara Bhadrapada. Rakshasa: Krittika, Ashlesha, Magha, Chitra, Vishakha, Jyeshtha, Mula, Dhanishta, Shatabhisha.",
    },
    {
      q: "Can a Rakshasa gana boy marry a Manushya gana girl?",
      a: "Yes. That pairing scores 1 of 6 in the table Astrojanta uses and 0 in some others, so at most it costs 6 of the 36 gun. Classical sources treat a Rakshasa gana groom with a Manushya or Dev gana bride more leniently than the reverse arrangement. Look at the full score and both charts rather than this row alone.",
    },
    {
      q: "Is Rakshasa gana bad?",
      a: "No. Rakshasa is the name of a class of birth stars that the tradition calls forceful and independent; it is not a judgement on anyone's character. Two Rakshasa gana nakshatras together score the full 6 points, exactly like two Dev gana nakshatras.",
    },
    {
      q: "Why do two websites show different Gana scores for the same couple?",
      a: "Because Gana is the one koota where published tables differ. Sources disagree on whether Dev–Manushya is 5 or 6, on which of the two Rakshasa crossings keeps a single point, and on whether swapping the boy and girl changes the score. The nakshatra-to-gana list itself is almost always the same.",
    },
    {
      q: "Does Astrojanta's matching tool flag Gana Dosha?",
      a: 'No. It shows Gana as a row scored out of 6 with a short note, but it never prints the words "Gana Dosha". The Traditional cautions box in the result only flags Nadi dosha and Bhakoot dosha.',
    },
    {
      q: "When is Gana Dosha cancelled?",
      a: "The most commonly cited exception is that the two Moon-sign lords are the same planet or mutual friends; some sources add good Tara agreement, the same Moon sign with different nakshatras, or a large distance between the two birth stars. Schools differ, and some do not accept a Gana parihar at all.",
    },
    {
      q: "Does gana depend on the nakshatra pada?",
      a: "No. Gana is assigned to the whole nakshatra, so all four padas share the same gana. A birth-time correction only changes your gana if it moves the Moon into a different nakshatra altogether.",
    },
    {
      q: "Is a puja compulsory for Gana Dosha?",
      a: "No. Gana is worth 6 of 36, many cases already meet a classical exception, and no remedy is required. If your family wishes, simple prayer, a shanti path through your family priest or sincere daan is traditional; no paid ritual or gemstone is needed.",
    },
  ],
};

const kitneGunMilneChahiye: Post = {
  slug: "kitne-gun-milne-chahiye",
  title: "Kitne Gun Milne Chahiye Shaadi Ke Liye?",
  h1: "Kitne Gun Milne Chahiye – The 36-Gun Ashtakoot Breakdown, Score Bands, and What to Do When Kundli Milan Comes Below 18",
  description:
    "18 of 36 gun is the traditional minimum for shaadi. Score bands, why Nadi aur Bhakoot outweigh the total, kam gun milne par kya karein, plus a free check.",
  keyword: "kitne gun milne chahiye",
  published: "2026-11-12",
  updated: "2026-12-18",
  intro:
    "Eighteen. If you want the number and nothing else: 18 out of 36 gun is the minimum that traditional kundli milan treats as acceptable for marriage, and most Indian families are comfortable once the score reaches 25 or more. But the total is a summary of eight separate checks carried out on two charts, and summaries hide things — which is why a 28-gun match can worry a pandit while a 20-gun match is cleared without discussion. This guide explains how the 36 gun are built up koota by koota, what each score band conventionally means, why the total on its own is the least useful part of the report, and — the question most people are really asking — what to actually do when the number comes in below 18. You can run both charts first with the free [kundli matching tool](/matching) and read this with your own score in front of you.",
  body: [
    {
      type: "p",
      text: "Written in plain English, with the Hinglish words families use during a rishta: gun, koot, milan, dosha, parihar, shaadi.",
    },

    { type: "h2", text: "Seedha jawab: kitne gun milne chahiye?" },
    {
      type: "p",
      text: "The convention used across North and Central India is that 18 of 36 is the pass mark. Below 18, classical practice advises against the match or asks for a much closer look; from 18 to 24 the match is called average or workable; from 25 to 32 it is considered very good; and anything above 32 is treated as excellent and is genuinely rare. Those four bands are what almost every pandit, matrimonial site and online calculator is working from.",
    },
    {
      type: "p",
      text: "Two things are worth saying immediately, because they change how much weight the number deserves. First, these bands are a widely shared convention rather than a single classical decree — you will find respected sources that put the comfortable range at 21 and others that start it at 24, and no text fixes the cut-offs the way a syllabus fixes pass marks. Second, the score is a sum, and a sum can conceal the shape of what it is summing. The rest of this guide is mostly about that second point.",
    },

    { type: "h2", text: "36 gun kaise bante hain: the Ashtakoot breakdown" },
    {
      type: "p",
      text: "Ashtakoot means eight factors. Each koota compares one aspect of the two charts and carries a fixed maximum, and the eight maximums add up to 36. Every one of them is calculated from just two things per person: the Moon sign (rashi) and the Moon's birth star (nakshatra). Nothing else in either chart enters the 36-gun total — not the Lagna, not the Sun, not Mars.",
    },
    {
      type: "table",
      head: ["Koota", "Max gun", "What it compares"],
      rows: [
        ["Varna", "1", "Spiritual temperament, from the varna of each Moon sign"],
        ["Vashya", "2", "Mutual influence — who naturally gives way to whom"],
        ["Tara", "3", "Wellbeing, counted both ways between the two nakshatras"],
        ["Yoni", "4", "Physical and intimate compatibility, via the nakshatra's animal symbol"],
        ["Graha Maitri", "5", "Mental wavelength, from the friendship between the two Moon-sign lords"],
        ["Gana", "6", "Temperament class: Dev, Manushya or Rakshasa"],
        ["Bhakoot", "7", "Family welfare and finances, from the distance between the Moon signs"],
        ["Nadi", "8", "Constitution and progeny, from the Adi, Madhya or Antya nadi"],
        ["Total", "36", "The Ashtakoot gun milan score"],
      ],
    },
    {
      type: "p",
      text: "Each koota has its own guide here if you want the detail: [Varna](/blog/varna-koota-meaning) for the single point everyone ignores, [Gana](/blog/gana-dosha) for the Dev/Manushya/Rakshasa classes, [Bhakoot](/blog/bhakoot-dosha) for the 2/12, 5/9 and 6/8 rashi positions, and [Nadi](/blog/nadi-dosha) for the heaviest koota of all. Our [kundli milan online free](/blog/kundli-milan-online-free) guide walks through the whole process end to end.",
    },

    { type: "h3", text: "Why the eight are not equal" },
    {
      type: "p",
      text: "The weighting is the single most important thing to understand about the total, and it is the reason two matches on the same score can be in completely different positions. Nadi alone is 8 points and Bhakoot is 7, so those two carry 15 of the 36 between them. Add Gana at 6 and the top three account for 21 — well over half the available score. Varna, at 1 point, is worth less than a thirtieth of the total.",
    },
    {
      type: "p",
      text: "There is a neat way to see how uneven the weighting is: the five smallest kootas — Varna, Vashya, Tara, Yoni and Graha Maitri — add up to 15 points, which is exactly what Nadi and Bhakoot are worth between them. Half the system rests on two rows. So two couples can both score 20 and be in entirely different positions. One loses Nadi, Bhakoot and Varna and keeps everything else; the other keeps Nadi and Bhakoot at full marks and loses Gana, Graha Maitri, Yoni and Varna. Both reports print 20 of 36, and no astrologer would read them the same way. Always read the rows, not just the last line.",
    },

    { type: "example", example: "gunMilan", heading: "Do asli scorecards: clear match aur low match" },
    { type: "h2", text: "Score bands: 18 se kam, 18–24, 25–32, 33–36" },
    {
      type: "table",
      head: ["Score", "Common label", "What it usually means in practice"],
      rows: [
        [
          "Below 18",
          "Not advised",
          "Traditionally discouraged. Most families either look closely for cancellations or move on to another rishta",
        ],
        [
          "18 to 24",
          "Average / acceptable",
          "Workable, and very common. Usually fine when Nadi and Bhakoot are clear and both charts are sound",
        ],
        ["25 to 32", "Very good", "The range most families are happy with; doshas are still checked separately"],
        [
          "33 to 36",
          "Excellent",
          "Rare. Looks ideal on paper, and astrologers still check the 7th house, Navamsa and Manglik status",
        ],
      ],
    },
    {
      type: "p",
      text: "A 36 of 36 is a curiosity rather than a goal: it requires all eight kootas to reach their maximum at once, and some pairings cannot get there at all — Varna, for instance, awards its single point only when the boy's varna is not lower than the girl's. A score in the twenties with the heavy kootas clean is a better practical position than a high score with a dosha sitting inside it.",
    },

    { type: "h3", text: "Astrojanta ke tool ki lines kahan hain (honestly)" },
    {
      type: "p",
      text: 'Our own [matching tool](/matching) labels the bands slightly differently from the convention above, and you should know that before comparing its badge with a pandit\'s wording. It calls 28 and above excellent, 24 to 27 good, 18 to 23 average, and anything below 18 "Below 18 — traditionally not advised". So a 26-gun match reads as "Good match" in our tool while the common convention would call the same score very good. The underlying koota scores are the same; only the labels on the bands differ.',
    },
    {
      type: "p",
      text: 'Two more limits worth knowing. The tool\'s "Traditional cautions" box flags only two things — Nadi dosha and Bhakoot dosha — so it will not warn you about Gana or anything else. And it does not check Manglik status or compare Navamsa charts at all; Manglik is a separate check on the [Manglik page](/manglik). Our [methodology page](/about-methodology) describes how the underlying calculations are done.',
    },

    { type: "h2", text: "Total alone kaafi nahi: Nadi, Bhakoot aur Manglik" },
    {
      type: "p",
      text: "When a koota scores zero, two separate things happen: points are lost, and in the case of Nadi and Bhakoot the result also acquires a name. Nadi dosha and Bhakoot dosha are flagged as conditions in their own right, not merely as missing points, and that naming is why families react to them so strongly. A 28-gun match carrying Nadi dosha routinely causes more discussion than a 21-gun match with every heavy koota clear.",
    },
    {
      type: "p",
      text: "Here is the part that most online reports never tell you, and it matters more than any band: the classical exceptions can set a dosha aside without changing the printed number at all. [Nadi dosha](/blog/nadi-dosha) is commonly considered cancelled when the two share a rashi but not a nakshatra, or a nakshatra but not a rashi, or the same nakshatra in different padas. [Bhakoot dosha](/blog/bhakoot-dosha) is commonly set aside when both Moon-sign lords are the same planet or natural friends. The calculator still shows 0 of 8 or 0 of 7, and the total still looks low, while an astrologer applying the parihar reads the same chart as substantially clear. If your score is low, this is the first place to look.",
    },
    {
      type: "p",
      text: "[Manglik dosha](/blog/manglik-dosha-meaning) sits outside the system entirely. It comes from where Mars falls in each person's own chart, it is not one of the eight kootas, and it never changes the 36-gun total. A couple can score 30 and still need a Manglik conversation, or score 17 with no Manglik question at all.",
    },

    { type: "h2", text: "18 se kam gun mile to kya karein" },
    {
      type: "p",
      text: "A score below 18 is a reason to look more carefully, not a reason to panic or to end a rishta by text message. Work through these in order — the early steps resolve a surprising number of low scores on their own.",
    },
    {
      type: "ul",
      items: [
        "Check the birth details before anything else. This is the most common cause of a wrong score and the easiest to fix. Four of the eight kootas — Nadi, Gana, Yoni and Tara, worth 21 points together — are read from the nakshatra, and the Moon crosses a nakshatra in roughly a day. An error of a few hours in the birth time, or the wrong city, can move the Moon into the next star and change four rows at once. Use the time on the birth certificate, in IST for Indian births, and the actual city of birth rather than the family's home town.",
        "Read the rows and find the zeros. A total tells you nothing about its shape. Note exactly which kootas scored zero and how heavy they were, because losing Nadi and Bhakoot is a different situation from losing five small kootas.",
        "Apply the cancellations (parihar). Check the Nadi and Bhakoot exceptions described above against your own two charts. A great many low scores are low on paper and clear in practice once the exceptions are applied.",
        "Look at the two individual charts, not just the comparison. The 7th house and its lord are the primary marriage indicators in each kundli, with Venus for both partners and traditionally Jupiter for the bride. A sound 7th house in both charts carries real weight against a modest total. Start with a free [kundli](/kundli) for each person.",
        "Check Graha Maitri and the Moon signs. Graha Maitri is 5 points of mental compatibility and is also the basis of the main Bhakoot exception, so friendly or identical Moon-sign lords help twice over. The [Moon sign and Nakshatra finder](/moon-sign) gives you both quickly.",
        "Ask about the Navamsa (D9). Most astrologers consider the Navamsa essential for marriage, and a strong D9 can outweigh a weak Ashtakoot total. Our tool does not compare D9 charts, so this genuinely needs a human reading.",
        "Look at the timing. The running Vimshottari dasha of both people around the wedding often explains more about early married life than any koota does; our [Mahadasha guide](/blog/vimshottari-mahadasha) explains how to find it, and [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) shows how dasha, the 7th house and Navamsa are read together.",
        "Then consult a learned astrologer with both full charts. Not a screenshot of the score — the complete birth details for both people. Ask specifically which kootas failed, whether any parihar applies, and what the D9 and the 7th houses look like.",
      ],
    },
    {
      type: "p",
      text: "If you want a particular row explained before you sit down with an astrologer — why Bhakoot came to 0, what your two Moon-sign lords are, how the rest of the score reads — you can ask our [AI astrologer](/ai-astrologer) in Hindi, Hinglish or English. Treat it as an explanation of the calculation, not as a verdict on a marriage.",
    },

    { type: "h2", text: "Kam gun milne par shaadi: how families actually decide" },
    {
      type: "p",
      text: "Plenty of Indian marriages have taken place below 18 gun, including arranged matches cleared by astrologers who looked past the total and found the cancellations. Plenty of high-scoring matches have struggled. Ashtakoot milan compares two Moon positions; it does not measure values, honesty, temper, how two families behave with each other, or whether either person wants the same life. Those are the things a couple and their families have to assess themselves.",
    },
    {
      type: "p",
      text: "Where couples have already chosen each other — increasingly common across Indian cities and in NRI families — a low score is best used as a conversation starter rather than an obstacle. Ask what the weak kootas describe, discuss whether that pattern sounds familiar, and let the chart inform the conversation instead of ending it. Astrology is a lens for reflection, not certainty, and it is not a substitute for medical, legal or financial advice.",
    },

    { type: "h2", text: "Upay: sensible, optional and cheap" },
    {
      type: "p",
      text: "Nothing on this list is compulsory, and a low gun score by itself does not require a remedy. Check the exceptions first, because many matches already meet one. If your family still wishes to observe something, these are the traditional low-cost options:",
    },
    {
      type: "ul",
      items: [
        "Follow your own family or community custom — many families simply ask their priest for a short shanti path before the wedding, and many do nothing at all.",
        "Worship of the two Moon-sign lords, or of the nakshatra deities, done at home or at a local temple.",
        "Daan and seva given sincerely: food, clothing or help to people who genuinely need it. This costs only what you choose to give.",
        "An honest conversation between the couple about money, family expectations and how each of them behaves in an argument — the practical version of almost every classical upay.",
      ],
    },
    {
      type: "p",
      text: 'Be careful of anyone who quotes a large figure to "fix" a low score, insists that only their puja can save the match, or describes a partner\'s wellbeing in frightening terms. A genuine astrologer explains which kootas failed, which exceptions apply and what the full charts show, and accepts that the decision belongs to your family.',
    },

    { type: "h2", text: "Myths vs facts" },
    {
      type: "table",
      head: ["Myth", "Fact"],
      rows: [
        [
          "Below 18 means the marriage will fail",
          "It means the traditional filter advises a closer look. Cancellations, the individual charts and the Navamsa all still have to be read",
        ],
        [
          "A higher score always means a happier marriage",
          "The score compares two Moon positions only. It cannot see values, communication or how either family behaves",
        ],
        [
          "36 of 36 is the goal",
          "It is extremely rare and still does not remove the need to check the 7th house, Navamsa and Manglik status",
        ],
        [
          "All 36 points matter equally",
          "Nadi and Bhakoot carry 15 points between them; Varna carries 1. Which points you lost matters more than how many",
        ],
        [
          "An online score is the final word",
          "Calculators print the raw koota scores. The classical exceptions that set a dosha aside are usually applied by a human, not by the tool",
        ],
        [
          "A low score needs an expensive puja",
          "No remedy is required. Check the parihar first; the traditional options are prayer, daan and conversation, and they cost nothing",
        ],
        [
          "Name-based matching is good enough",
          "Matching by name guesses the nakshatra from the first syllable. Date, exact time and place of birth are far more reliable",
        ],
      ],
    },

    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "Eighteen of 36 is the traditional minimum, 25 and above is the range most families are comfortable with, and 33 or more is rare. But the total is built from eight unequal checks on two Moon positions, and Nadi and Bhakoot alone decide 15 of the points — so which rows failed tells you far more than the sum does. If your score came in below 18, verify the birth details, find the zeros, apply the cancellations, read both full charts and then take it to an astrologer who will look at all of it. Run both charts free with the [gun milan](/matching) tool, check [Manglik status](/manglik) separately for each person, and treat the number as the beginning of the conversation rather than the end of it.",
    },
    {
      type: "p",
      text: "Once the match looks right and the wedding is planned for early 2027, the 8 confirmed dates for that month, with windows and nakshatras, are in [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat).",
    },
    {
      type: "p",
      text: "Gun theek hon aur tareekh chunni ho, to [shaadi ki shubh tarikh](/blog/vivah-muhurat-2027) mahine ke hisaab se wahan dekh sakte hain.",
    },
  ],
  faqs: [
    {
      q: "Kundli milan me kitne gun milne chahiye?",
      a: "At least 18 of 36 is the traditional minimum for marriage. 18 to 24 is considered average or workable, 25 to 32 is very good, and above 32 is excellent and rare. Astrologers read the score alongside Nadi, Bhakoot and Manglik checks rather than on its own.",
    },
    {
      q: "36 me se kitne gun milne chahiye for a good match?",
      a: "25 or more out of 36 is the range most Indian families treat as a good match. Anything from 18 upwards is traditionally acceptable, provided the heavy kootas — Nadi (8 points) and Bhakoot (7 points) — are clear or their classical exceptions apply.",
    },
    {
      q: "18 se kam gun mile to shaadi ho sakti hai?",
      a: "Traditional practice advises a closer look rather than an automatic no. Check the birth details first, see which kootas scored zero, and check whether the Nadi or Bhakoot exceptions apply — these can set a dosha aside without changing the printed total. Then have both full charts read, including the Navamsa and the 7th house.",
    },
    {
      q: "What are the 8 koots in the 36 gun milan chart?",
      a: "Varna (1), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7) and Nadi (8), adding up to 36. All eight are calculated from the Moon sign and Moon nakshatra of each partner.",
    },
    {
      q: "Why does my ashtakoot score look low when the astrologer says the match is fine?",
      a: "Most likely because a classical exception applies. Nadi dosha is commonly considered cancelled when the pair share a rashi but not a nakshatra, or a nakshatra but not a rashi; Bhakoot dosha is commonly set aside when the two Moon-sign lords are the same planet or friends. Calculators print the raw zero, while an astrologer applies the parihar.",
    },
    {
      q: "Is a 36 out of 36 gun milan score possible?",
      a: "It is possible but extremely rare, and it is not really a target. Even at 36, astrologers still check Manglik status, the 7th house and the Navamsa chart, none of which form part of the Ashtakoot total.",
    },
    {
      q: "Which gun matter most in kundli matching?",
      a: "Nadi at 8 points and Bhakoot at 7 carry the most weight, with Gana at 6 next. Those three decide 21 of the 36 points, which is why losing them concerns astrologers far more than losing Varna, worth a single point.",
    },
    {
      q: "Does a low guna milan score mean the marriage will have problems?",
      a: "No. The score is a traditional filter based only on the two Moon positions, so it cannot assess values, communication, finances or how two families get along. Many marriages below 18 gun do well and many high-scoring ones struggle.",
    },
    {
      q: "Can a wrong birth time change my gun milan score?",
      a: "Yes, noticeably. Nadi, Gana, Yoni and Tara are all read from the nakshatra and are worth 21 points together, and the Moon changes nakshatra roughly every day. A few hours' error, or the wrong birth city, can move the Moon into the next star and change four rows at once.",
    },
    {
      q: "Does Astrojanta's matching tool check Manglik dosha?",
      a: "No. The matching tool scores the eight kootas and flags Nadi and Bhakoot dosha only. Manglik is checked separately for each person on the free Manglik page, because it comes from Mars's house position rather than from the Moon.",
    },
    {
      q: "Is gun milan needed for a love marriage?",
      a: "It is entirely a family choice and not a requirement. Many couples who have already chosen each other run kundli milan to reassure their parents; in that situation the most useful part of the report is a clear explanation of any dosha and its exceptions, so the conversation at home rests on facts rather than fear.",
    },
  ],
};

const vivahMuhurat2027: Post = {
  slug: "vivah-muhurat-2027",
  title: "Vivah Muhurat 2027: Shaadi Ki Shubh Tarikh",
  h1: "Vivah Muhurat 2027 – Shaadi Ki Shubh Tarikh, Month by Month, with New Delhi IST Windows",
  description:
    "2027 ki shubh shaadi tarikh, month by month, IST mein. May-June mein zyada dates, August se October band. Pehle gun milan karein, phir muhurat chunein.",
  keyword: "vivah muhurat 2027",
  published: "2026-11-16",
  updated: "2026-12-14",
  intro:
    "Drik Panchang (New Delhi) 2027 mein shaadi ki 96 shubh tarikh deta hai, 15 January se 14 December tak; is page par woh 94 hain jin par Drik aur GaneshaSpeaks dono sehmat hain. Baaki do, 24 January aur 1 July, sirf Drik par hain, GaneshaSpeaks par nahi, isliye unhein table se bahar rakh kar neeche alag se bataya gaya hai. May (18 dates) aur June (16) sabse khule mahine hain; August, September aur October mein ek bhi date nahi hai. Neeche har mahine ki table hai — tarikh, din, muhurat window New Delhi IST mein, nakshatra aur tithi — plus yeh samjhaya gaya hai ki jo mahine band hain woh kyun band hain. Ek baat shuru mein hi saaf kar dein: yeh panchang shuddhi hai, lagna shuddhi nahi. Date shortlist karne ke liye isko use karein, phir [kundli matching](/matching) se dono charts dekhein aur final tarikh apne purohit se confirm karayein.",
  body: [
    {
      type: "p",
      text: "Written in plain English, with the Hinglish words families actually use while fixing a shaadi: muhurat, tarikh, shubh din, lagna, gun milan, panchang.",
    },
    { type: "h2", text: "Seedha jawab: 2027 mein shaadi ki shubh tarikh kab hai?" },
    {
      type: "p",
      text: "The North Indian wedding season in 2027 runs from 15 January to 14 December, and inside that stretch there are 94 shubh days that both of the panchangs we checked agree on. May is the busiest month with 18 dates and June follows with 16, so a little over a third of the year's muhurats sit in those two months alone. August, September and October have no dates at all.",
    },
    {
      type: "p",
      text: "Everything below is calculated for New Delhi and written in IST. The windows are panchang shuddhi only: they check tithi, nakshatra, yoga and the solar month, but they do not check your lagna and they know nothing about the couple's own kundlis. Treat this as a shortlist to take to your family purohit, not as a finished decision.",
    },
    { type: "h2", text: "Yeh list kaise bani" },
    {
      type: "p",
      text: "Most wedding-date pages copy one panchang and present it as settled. We cross-checked two independent North Indian lists instead, and publish only the dates where both agree.",
    },
    {
      type: "ul",
      items: [
        "Drik Panchang's 2027 marriage dates page for New Delhi is the primary source. It lists 96 shubh days for the year, and gives the reason on every day it rejects.",
        "GaneshaSpeaks' 2027 marriage muhurat list is the cross-check. Its dates are nearly identical; its clock times usually differ by a few minutes because of rounding and sunrise assumptions.",
        "94 dates appear on both lists. Those 94 are what the month tables below contain.",
        "Three dates appear on only one of the two: 24 January and 1 July are on Drik but not GaneshaSpeaks, and 8 May is on GaneshaSpeaks but not Drik. They are kept out of the tables and explained further down.",
      ],
    },
    {
      type: "p",
      text: "The windows, nakshatra and tithi in the tables are Drik Panchang's New Delhi figures, rechecked against the live page on 16 November 2026. Panchang pages do get revised, so if you are reading this much later, it is worth opening the source again before you book anything.",
    },
    {
      type: "p",
      text: "One convention note, because it changes which dates you see: this is a North Indian, Purnimant list. Tamil, Bengali, Marathi and Mithila panchangs apply different rules and will not always match, and stricter engines that also demand lagna shuddhi publish far fewer dates than 94.",
    },
    { type: "h2", text: "Saal ka naksha: kaunsa mahina khula, kaunsa band" },
    {
      type: "table",
      head: ["Month", "Confirmed dates", "What is happening"],
      rows: [
        ["January", "8", "Opens 15 Jan, after Dhanu Kharmas ends at Makar Sankranti"],
        ["February", "13", "Fully open; Vasant Panchami on 11 Feb is also a muhurat day"],
        ["March", "7", "Closes 14 Mar; Meena Kharmas begins 15 Mar"],
        ["April", "9", "Reopens 18 Apr, after Mesha Sankranti on 14 Apr"],
        ["May", "18", "Busiest month of the year; Akshaya Tritiya on 9 May is also a muhurat day"],
        ["June", "16", "Second busiest; season still fully open"],
        ["July", "5", "Last date 12 Jul; Chaturmas begins with Devshayani Ekadashi on 14 Jul"],
        ["August", "0", "Chaturmas, with Shukra asta from 21 Jul and Guru asta from 17 Aug"],
        ["September", "0", "Chaturmas continues; Kanya solar month and Pitru Paksha also fall here"],
        ["October", "0", "Chaturmas continues through to early November"],
        ["November", "11", "Reopens 10 Nov at 09:11 AM, on Dev Uthani Ekadashi"],
        ["December", "7", "Last date 14 Dec; Dhanu Kharmas begins 16 Dec"],
      ],
    },
    {
      type: "p",
      text: "If you have flexibility, the practical reading is simple: aim for late April through June if you want the widest choice, or November if a winter wedding suits the family better. January and December are open but short, and the three monsoon months are closed on every North Indian list.",
    },
    { type: "h2", text: "Month-by-month vivah muhurat 2027 (New Delhi, IST)" },
    {
      type: "p",
      text: "Each row is one panchang day. Where a window runs past midnight, the end time carries the next calendar date in brackets — a panchang day runs sunrise to sunrise, so a 2 AM window still belongs to the previous day's listing. A few days carry two separate windows, shown separated by a semicolon.",
    },
    { type: "h3", text: "January 2027 — 8 dates" },
    {
      type: "p",
      text: "No dates from 1 to 14 January: the Sun is still in Dhanu, which is Kharmas. Makar Sankranti's moment is 09:14 PM on 14 January, and the first muhurat of the year opens after sunrise the next morning. Har January date ki window ki lambai, din ya raat, aur 24 January ka detail [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein hai.",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["15 Jan", "Friday", "07:15 AM to 02:13 PM", "Revati", "Saptami"],
        ["18 Jan", "Monday", "09:05 PM to 09:12 PM", "Rohini, Krittika", "Ekadashi"],
        ["19 Jan", "Tuesday", "07:49 AM to 07:14 AM (20 Jan)", "Rohini, Mrigashira", "Dwadashi, Trayodashi"],
        ["20 Jan", "Wednesday", "07:14 AM to 04:17 PM", "Mrigashira", "Trayodashi"],
        ["26 Jan", "Tuesday", "08:18 PM to 07:12 AM (27 Jan)", "Uttara Phalguni, Hasta", "Panchami, Shashthi"],
        ["27 Jan", "Wednesday", "07:12 AM to 11:56 PM", "Hasta", "Shashthi"],
        ["30 Jan", "Saturday", "03:55 AM to 07:10 AM (31 Jan)", "Anuradha", "Navami"],
        ["31 Jan", "Sunday", "07:10 AM to 07:34 PM", "Anuradha", "Dashami"],
      ],
    },
    { type: "h3", text: "February 2027 — 13 dates" },
    {
      type: "p",
      text: "A fully open month and the strongest of the first quarter. 11 February is Vasant Panchami and also carries a long muhurat window, which is why that date gets booked early in many families.",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["2 Feb", "Tuesday", "05:47 PM to 07:08 AM (3 Feb)", "Mula", "Dwadashi"],
        ["3 Feb", "Wednesday", "07:08 AM to 12:26 PM", "Mula", "Dwadashi"],
        ["9 Feb", "Tuesday", "03:40 AM to 07:04 AM (10 Feb)", "Uttara Bhadrapada", "Chaturthi"],
        [
          "10 Feb",
          "Wednesday",
          "07:04 AM to 02:45 PM; 03:04 AM to 07:03 AM (11 Feb)",
          "Uttara Bhadrapada / Uttara Bhadrapada, Revati",
          "Chaturthi / Panchami",
        ],
        ["11 Feb", "Thursday", "07:03 AM to 11:30 PM", "Revati", "Panchami"],
        ["14 Feb", "Sunday", "04:46 AM to 07:00 AM (15 Feb)", "Rohini", "Navami"],
        ["15 Feb", "Monday", "07:00 AM to 12:33 PM", "Rohini", "Navami"],
        ["21 Feb", "Sunday", "11:27 AM to 01:50 PM", "Magha", "Pratipada"],
        ["22 Feb", "Monday", "11:54 AM to 06:53 AM (23 Feb)", "Uttara Phalguni", "Dwitiya, Tritiya"],
        ["25 Feb", "Thursday", "09:32 AM to 06:50 AM (26 Feb)", "Swati", "Panchami, Shashthi"],
        ["26 Feb", "Friday", "06:50 AM to 10:13 AM", "Swati", "Shashthi"],
        ["27 Feb", "Saturday", "10:08 PM to 06:48 AM (28 Feb)", "Anuradha", "Ashtami"],
        ["28 Feb", "Sunday", "06:48 AM to 01:47 PM", "Anuradha", "Ashtami"],
      ],
    },
    { type: "h3", text: "March 2027 — 7 dates" },
    {
      type: "p",
      text: "The season closes mid-month. Meena Sankranti falls at 07:04 AM on 15 March and Kharmas runs from there to mid-April. The 14 March window ends at 06:31 AM on 15 March, just before that boundary. Window lengths, the festival clashes and the full reject list for the month are in [March 2027 shaadi muhurat](/blog/march-2027-shaadi-muhurat).",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["1 Mar", "Monday", "11:12 PM to 06:46 AM (2 Mar)", "Mula", "Navami, Dashami"],
        ["2 Mar", "Tuesday", "06:46 AM to 03:24 PM", "Mula", "Dashami"],
        ["3 Mar", "Wednesday", "01:06 AM to 06:44 AM (4 Mar)", "Uttara Ashadha", "Ekadashi"],
        ["4 Mar", "Thursday", "06:44 AM to 01:35 AM (5 Mar)", "Uttara Ashadha", "Dwadashi"],
        ["9 Mar", "Tuesday", "09:58 AM to 06:37 AM (10 Mar)", "Uttara Bhadrapada", "Pratipada, Dwitiya"],
        ["10 Mar", "Wednesday", "06:37 AM to 05:13 AM (11 Mar)", "Uttara Bhadrapada, Revati", "Dwitiya, Tritiya"],
        ["14 Mar", "Sunday", "05:10 PM to 06:31 AM (15 Mar)", "Rohini", "Saptami"],
      ],
    },
    {
      type: "p",
      text: "One caveat on 14 March: Holashtak, the eight days before Holi, is placed differently by different almanacs, and some start it on 14 March. Drik still lists the muhurat. If your family observes Holashtak, confirm this one date with your purohit.",
    },
    { type: "h3", text: "April 2027 — 9 dates" },
    {
      type: "p",
      text: "Meena Kharmas ends at Mesha Sankranti, 03:33 PM on 14 April. The first muhurat is on 18 April; 15 to 17 April are rejected for other panchang reasons rather than Kharmas. Window lengths, the three weekend dates and the full reject list for the month are in [April 2027 shaadi muhurat](/blog/april-2027-shaadi-muhurat).",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["18 Apr", "Sunday", "06:05 AM to 09:58 PM", "Uttara Phalguni", "Dwadashi, Trayodashi"],
        ["19 Apr", "Monday", "07:44 PM to 04:40 AM (20 Apr)", "Hasta", "Chaturdashi"],
        ["21 Apr", "Wednesday", "04:10 PM to 04:43 AM (22 Apr)", "Swati", "Pratipada, Dwitiya"],
        ["23 Apr", "Friday", "02:13 PM to 03:53 PM; 04:20 AM to 05:47 AM (24 Apr)", "Anuradha", "Tritiya / Chaturthi"],
        ["24 Apr", "Saturday", "05:47 AM to 06:56 AM", "Anuradha", "Chaturthi"],
        ["25 Apr", "Sunday", "03:35 PM to 05:45 AM (26 Apr)", "Mula", "Panchami"],
        ["26 Apr", "Monday", "05:45 AM to 11:29 AM", "Mula", "Panchami, Shashthi"],
        ["27 Apr", "Tuesday", "11:13 PM to 05:43 AM (28 Apr)", "Uttara Ashadha", "Saptami"],
        ["28 Apr", "Wednesday", "05:43 AM to 05:30 PM", "Uttara Ashadha", "Saptami, Ashtami"],
      ],
    },
    { type: "h3", text: "May 2027 — 18 dates" },
    {
      type: "p",
      text: "The busiest month of 2027. 9 May is Akshaya Tritiya and also a muhurat day, and the long mid-month run from 13 to 25 May gives more usable options than any other stretch in the year.",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["4 May", "Tuesday", "04:14 PM to 07:30 PM", "Revati", "Trayodashi"],
        ["7 May", "Friday", "11:42 PM to 05:35 AM (8 May)", "Rohini", "Dwitiya"],
        ["9 May", "Sunday", "05:35 AM to 07:42 PM", "Mrigashira", "Tritiya, Chaturthi"],
        ["13 May", "Thursday", "07:26 PM to 05:31 AM (14 May)", "Magha", "Ashtami, Navami"],
        ["14 May", "Friday", "05:31 AM to 08:50 AM", "Magha", "Navami"],
        ["15 May", "Saturday", "12:00 PM to 05:30 AM (16 May)", "Uttara Phalguni", "Dashami, Ekadashi"],
        ["16 May", "Sunday", "02:43 AM to 05:29 AM (17 May)", "Hasta", "Dwadashi"],
        ["17 May", "Monday", "05:29 AM to 11:29 AM", "Hasta", "Dwadashi"],
        ["18 May", "Tuesday", "11:55 PM to 05:28 AM (19 May)", "Swati", "Chaturdashi"],
        ["19 May", "Wednesday", "05:28 AM to 12:19 PM", "Swati", "Chaturdashi"],
        ["20 May", "Thursday", "10:26 PM to 05:27 AM (21 May)", "Anuradha", "Pratipada"],
        ["21 May", "Friday", "05:27 AM to 02:51 PM", "Anuradha", "Pratipada"],
        ["22 May", "Saturday", "11:27 PM to 05:27 AM (23 May)", "Mula", "Tritiya"],
        ["23 May", "Sunday", "05:27 AM to 07:41 AM", "Mula", "Tritiya"],
        ["24 May", "Monday", "10:07 PM to 05:26 AM (25 May)", "Uttara Ashadha", "Panchami"],
        ["25 May", "Tuesday", "05:26 AM to 01:12 AM (26 May)", "Uttara Ashadha", "Panchami"],
        ["30 May", "Sunday", "11:32 AM to 09:54 PM", "Uttara Bhadrapada", "Dashami"],
        ["31 May", "Monday", "10:02 AM to 05:24 AM (1 Jun)", "Uttara Bhadrapada, Revati", "Ekadashi"],
      ],
    },
    { type: "h3", text: "June 2027 — 16 dates" },
    {
      type: "p",
      text: "Still wide open, and the last full month of the season. 27 June carries a near-24-hour window, which is unusually generous and useful if your pheras timing is awkward.",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["1 Jun", "Tuesday", "05:24 AM to 06:46 AM", "Revati", "Ekadashi"],
        ["5 Jun", "Saturday", "11:35 AM to 12:10 PM", "Mrigashira", "Pratipada"],
        ["9 Jun", "Wednesday", "01:26 AM to 05:23 AM (10 Jun)", "Magha", "Shashthi"],
        ["10 Jun", "Thursday", "05:23 AM to 03:24 PM", "Magha", "Shashthi, Saptami"],
        ["11 Jun", "Friday", "05:27 PM to 05:23 AM (12 Jun)", "Uttara Phalguni", "Ashtami, Navami"],
        ["12 Jun", "Saturday", "05:23 AM to 10:48 AM", "Uttara Phalguni", "Navami"],
        ["13 Jun", "Sunday", "09:05 AM to 04:59 PM", "Hasta", "Dashami"],
        ["15 Jun", "Tuesday", "06:46 AM to 06:23 PM", "Swati", "Dwadashi"],
        ["16 Jun", "Wednesday", "07:44 PM to 05:23 AM (17 Jun)", "Anuradha", "Trayodashi, Chaturdashi"],
        ["17 Jun", "Thursday", "05:23 AM to 09:30 PM", "Anuradha", "Chaturdashi"],
        ["19 Jun", "Saturday", "06:18 AM to 02:12 AM (20 Jun)", "Mula", "Pratipada"],
        ["20 Jun", "Sunday", "05:03 AM to 05:24 AM (21 Jun)", "Uttara Ashadha, Purva Ashadha", "Dwitiya"],
        ["21 Jun", "Monday", "05:24 AM to 11:50 PM", "Uttara Ashadha", "Dwitiya, Tritiya"],
        ["26 Jun", "Saturday", "07:22 PM to 05:25 AM (27 Jun)", "Uttara Bhadrapada", "Saptami, Ashtami"],
        ["27 Jun", "Sunday", "05:25 AM to 05:26 AM (28 Jun)", "Uttara Bhadrapada, Revati", "Ashtami, Navami"],
        ["28 Jun", "Monday", "05:26 AM to 11:45 AM", "Revati", "Navami"],
      ],
    },
    { type: "h3", text: "July 2027 — 5 dates" },
    {
      type: "p",
      text: "The season ends on 12 July. Devshayani Ekadashi is 14 July, and Drik marks 13 July as partial Chaturmas, so 12 July is the last confirmed date before the long break.",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["7 Jul", "Wednesday", "06:43 PM to 11:58 PM", "Magha", "Panchami"],
        ["8 Jul", "Thursday", "12:18 AM to 05:30 AM (9 Jul)", "Uttara Phalguni", "Shashthi"],
        ["9 Jul", "Friday", "05:30 AM to 06:16 PM", "Uttara Phalguni", "Shashthi, Saptami"],
        ["11 Jul", "Sunday", "11:05 PM to 05:31 AM (12 Jul)", "Swati", "Navami"],
        ["12 Jul", "Monday", "05:31 AM to 11:56 PM", "Swati", "Navami, Dashami"],
      ],
    },
    {
      type: "p",
      text: "Some stricter engines list 14, 15 and 16 July. Those fall after Devshayani Ekadashi, so a North Indian panchang treats them as Chaturmas and does not allow a vivah muhurat there. We have left them out.",
    },
    { type: "h3", text: "August, September aur October 2027 — koi date nahi" },
    {
      type: "p",
      text: "All three months are empty on both lists, and the reasons stack on top of each other rather than being a single rule:",
    },
    {
      type: "ul",
      items: [
        "Chaturmas runs from Devshayani Ekadashi on 14 July to Dev Uthani Ekadashi on 10 November. Traditionally Vishnu is in yoga nidra during this period and weddings are not performed.",
        "Shukra asta (Venus combust) runs 21 July to 9 September on Drik's New Delhi reckoning. Venus is the karaka of marriage, so its asta is a standard bar on vivah muhurat in its own right.",
        "Guru asta (Jupiter combust) runs 17 August to 13 September. Jupiter is the other marriage karaka, and for a few weeks both are set at once.",
        "The Sun is in Kanya from 17 September to 18 October, which many traditions treat as a prohibited solar month.",
        "Pitru Paksha falls in the second half of September, and no auspicious new beginning is started during it.",
      ],
    },
    {
      type: "p",
      text: "Note that the two asta windows sit entirely inside Chaturmas in 2027, so they do not close any date that would otherwise have been open. They are worth knowing because they explain why the gap stays shut even on calendars that treat Chaturmas loosely.",
    },
    { type: "h3", text: "November 2027 — 11 dates" },
    {
      type: "p",
      text: "The season reopens on 10 November, Dev Uthani or Prabodhini Ekadashi. Drik's first window starts at 09:11 AM, which is exactly when the Ekadashi tithi ends in New Delhi. This is the traditional start of the winter wedding season across North India.",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["10 Nov", "Wednesday", "09:11 AM to 11:40 PM", "Uttara Bhadrapada", "Dwadashi"],
        ["11 Nov", "Thursday", "10:57 PM to 01:42 AM (12 Nov)", "Revati", "Trayodashi"],
        ["15 Nov", "Monday", "03:21 PM to 06:00 AM (16 Nov)", "Rohini", "Dwitiya"],
        [
          "16 Nov",
          "Tuesday",
          "06:44 AM to 04:42 PM; 03:41 AM to 04:42 AM (17 Nov)",
          "Mrigashira",
          "Tritiya / Chaturthi",
        ],
        ["20 Nov", "Saturday", "04:48 AM to 06:48 AM (21 Nov)", "Magha", "Ashtami"],
        ["21 Nov", "Sunday", "06:48 AM to 07:25 PM", "Magha", "Ashtami, Navami"],
        ["23 Nov", "Tuesday", "02:08 PM to 06:51 AM (24 Nov)", "Uttara Phalguni, Hasta", "Ekadashi"],
        ["24 Nov", "Wednesday", "06:51 AM to 06:53 PM", "Hasta", "Ekadashi, Dwadashi"],
        ["25 Nov", "Thursday", "06:17 PM to 06:52 AM (26 Nov)", "Swati", "Trayodashi"],
        ["26 Nov", "Friday", "06:52 AM to 09:47 AM", "Swati", "Trayodashi"],
        ["29 Nov", "Monday", "02:12 AM to 02:30 AM (30 Nov)", "Mula", "Dwitiya"],
      ],
    },
    { type: "h3", text: "December 2027 — 7 dates" },
    {
      type: "p",
      text: "The last date of the year is 14 December. Dhanu Sankranti is at 04:42 PM on 16 December, and Kharmas then runs into January 2028.",
    },
    {
      type: "table",
      head: ["Date", "Day", "Muhurat window (New Delhi, IST)", "Nakshatra", "Tithi"],
      rows: [
        ["2 Dec", "Thursday", "01:43 PM to 02:29 AM (3 Dec)", "Uttara Ashadha", "Panchami"],
        ["7 Dec", "Tuesday", "02:14 PM to 06:57 AM (8 Dec)", "Uttara Bhadrapada", "Navami, Dashami"],
        ["8 Dec", "Wednesday", "06:35 AM to 07:02 AM (9 Dec)", "Revati", "Ekadashi"],
        ["9 Dec", "Thursday", "07:02 AM to 11:08 AM", "Revati", "Ekadashi"],
        ["12 Dec", "Sunday", "04:41 PM to 11:54 PM", "Rohini", "Chaturdashi"],
        ["13 Dec", "Monday", "10:49 AM to 07:05 AM (14 Dec)", "Rohini, Mrigashira", "Purnima, Pratipada"],
        ["14 Dec", "Tuesday", "07:05 AM to 01:24 PM", "Mrigashira", "Pratipada"],
      ],
    },
    { type: "h2", text: "Band periods ka timeline" },
    {
      type: "p",
      text: "Put together, 2027 has four closed stretches. Knowing the boundary times helps when a date sits right on the edge:",
    },
    {
      type: "table",
      head: ["Closed period", "From", "To", "Why"],
      rows: [
        [
          "Dhanu Kharmas",
          "Running at the start of 2027",
          "Makar Sankranti, 09:14 PM on 14 Jan",
          "Sun in Dhanu — a prohibited solar month",
        ],
        [
          "Meena Kharmas",
          "Meena Sankranti, 07:04 AM on 15 Mar",
          "Mesha Sankranti, 03:33 PM on 14 Apr",
          "Sun in Meena; Holi falls inside this stretch",
        ],
        [
          "Chaturmas",
          "Devshayani Ekadashi, 14 Jul",
          "Dev Uthani Ekadashi, 10 Nov",
          "Shukra and Guru asta, Kanya solar month and Pitru Paksha all sit inside it",
        ],
        [
          "Dhanu Kharmas again",
          "Dhanu Sankranti, 04:42 PM on 16 Dec",
          "Continues into January 2028",
          "Sun back in Dhanu",
        ],
      ],
    },
    {
      type: "p",
      text: 'A naming point that causes real confusion: some sites call Kharmas "Malmas". Adhik Maas, the extra lunar month, is a different thing altogether, and 2027 does not have one. 2026 did. If a 2027 list shows an adhik maas, it has probably been copied from last year.',
    },
    { type: "h3", text: "Festival days that are also muhurat days" },
    {
      type: "p",
      text: "Four well-known days in 2027 fall on confirmed muhurat dates, which makes them popular and worth deciding on early:",
    },
    {
      type: "ul",
      items: [
        "Makar Sankranti, 15 January — the first muhurat of the year opens the same morning, 07:15 AM to 02:13 PM under Revati.",
        "Vasant Panchami, 11 February — a long window, 07:03 AM to 11:30 PM under Revati.",
        "Akshaya Tritiya, 9 May — 05:35 AM to 07:42 PM under Mrigashira.",
        "Dev Uthani Ekadashi, 10 November — the season reopens at 09:11 AM and runs to 11:40 PM.",
      ],
    },
    {
      type: "p",
      text: "Some traditions treat Vasant Panchami and Akshaya Tritiya as abujha days that need no separate muhurat. Even so, the lagna and the couple's charts are still checked before the date is fixed.",
    },
    { type: "h2", text: "Chhoti windows: dhyan dein" },
    {
      type: "p",
      text: "A date being listed does not mean the whole day is usable. Several 2027 windows are very short, and a wedding needs the pheras to finish inside the muhurat, not just to start in it:",
    },
    {
      type: "ul",
      items: [
        "18 January — 09:05 PM to 09:12 PM, about seven minutes.",
        "29 November — 02:12 AM to 02:30 AM, about eighteen minutes.",
        "5 June — 11:35 AM to 12:10 PM, about thirty-five minutes.",
        "24 April, 23 May and 1 June each give roughly an hour or less.",
      ],
    },
    {
      type: "p",
      text: "If your family's rituals run long, ask your purohit whether a short window is workable before you commit a venue to it. Longer windows on 18 April, 11 February and 27 June are far easier to plan around.",
    },
    { type: "h2", text: "Jin dates par panchang aapas mein alag hain" },
    {
      type: "p",
      text: "Three dates did not make the list of 94 because only one of the two sources allows them. We are naming them rather than hiding them, because a family should not book a hall on a date that half the panchangs reject:",
    },
    {
      type: "ul",
      items: [
        "24 January — on Drik Panchang (10:20 AM to 09:29 PM, Magha) but absent from GaneshaSpeaks.",
        "1 July — on Drik Panchang (02:50 AM to 05:27 AM on 2 July, Rohini) but absent from GaneshaSpeaks.",
        "8 May — on GaneshaSpeaks but rejected by Drik, which marks a prohibited yoga on that day.",
      ],
    },
    {
      type: "p",
      text: "None of these is automatically wrong. They are dates where the almanacs genuinely disagree, so they need your purohit's view rather than a website's.",
    },
    { type: "h2", text: "Pehle milan, phir muhurat" },
    {
      type: "p",
      text: "A muhurat tells you when the sky is considered favourable. It says nothing about whether two particular people are being matched well, and that is the part most families decide first. The usual order is: match the kundlis, then shortlist dates, then take the shortlist to the purohit for lagna shuddhi.",
    },
    {
      type: "ul",
      items: [
        "Run both charts through the free [kundli matching tool](/matching) to see the 36 gun and the koota-by-koota breakdown.",
        "If the score looks low, our guide to [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) explains the bands and what a total below 18 actually calls for.",
        "Check Manglik status separately for each person — it is not part of the 36 gun. Run the free [Manglik dosha calculator](/manglik) for both, and the [Manglik dosha guide](/blog/manglik-dosha-meaning) covers the houses, the cancellation rules and the age-28 belief.",
        "A free [kundli](/kundli) for each person shows the Lagna, Moon sign, nakshatra and running dasha, which is what a purohit will ask for when choosing between two dates. Individual timing windows — 7th house, Navamsa and dasha — are explained in [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar).",
      ],
    },
    {
      type: "p",
      text: "Once you have two or three dates that work for both families, the purohit's lagna shuddhi is what narrows them to one. That step needs both birth charts and cannot be done from a list.",
    },
    { type: "h2", text: "Is list ko kaise padhein" },
    {
      type: "ul",
      items: [
        "All times are New Delhi, IST. Sunrise shifts across India, so a window in Chennai, Kolkata or Ahmedabad can start and end at a different clock time. For NRI families the shift is larger still.",
        "This is panchang shuddhi, not lagna shuddhi. A full muhurat also checks the wedding lagna and both kundlis, and that is a purohit's job.",
        "Do not mix lists. Pick one panchang tradition and stay with it; blending a date from one and a time from another is how families end up with a window that does not exist in either.",
        "Regional panchangs differ. Tamil, Bengali, Marathi and Mithila calendars apply their own rules, and a South Indian list may treat Chaturmas differently.",
        "Dates can be revised. Panchang publishers correct their pages; check the source again if you are planning far ahead.",
      ],
    },
    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "2027 has 94 vivah muhurat dates that both Drik Panchang and GaneshaSpeaks agree on, from 15 January to 14 December. May and June carry 34 of them between them, November reopens the season on Dev Uthani Ekadashi, and August to October are closed on every North Indian list because Chaturmas, the two asta periods, the Kanya solar month and Pitru Paksha overlap there. Three further dates are disputed between the two sources and are listed above so you can ask about them. Shortlist two or three that suit both families, check the match first with [kundli matching](/matching), and let your purohit settle the final lagna.",
    },
  ],
  faqs: [
    {
      q: "2027 mein shaadi ki kitni shubh tarikh hain?",
      a: "94 dates are confirmed by both of the panchangs we checked, Drik Panchang and GaneshaSpeaks, running from 15 January to 14 December 2027. Drik alone lists 96; the difference is 24 January and 1 July, which GaneshaSpeaks does not carry. We publish the 94 that both agree on.",
    },
    {
      q: "2027 mein sabse zyada shaadi ki tarikh kis mahine mein hain?",
      a: "May, with 18 confirmed dates, followed by June with 16 and February with 13. Those three months hold about half of the year's muhurats, so late spring gives you the widest choice of dates.",
    },
    {
      q: "August, September aur October 2027 mein shaadi kyun nahi ho sakti?",
      a: "Chaturmas runs from Devshayani Ekadashi on 14 July to Dev Uthani Ekadashi on 10 November, and weddings are traditionally not performed during it. Shukra asta (21 July to 9 September), Guru asta (17 August to 13 September), the Sun in Kanya (17 September to 18 October) and Pitru Paksha in late September all fall inside the same gap.",
    },
    {
      q: "Kharmas 2027 kab hai?",
      a: "Twice. The Sun is in Dhanu until Makar Sankranti at 09:14 PM on 14 January, and in Meena from 07:04 AM on 15 March to Mesha Sankranti at 03:33 PM on 14 April. A third Kharmas begins at Dhanu Sankranti, 04:42 PM on 16 December, and runs into 2028.",
    },
    {
      q: "Chaturmas 2027 kab khatam hoga?",
      a: "On Dev Uthani (Prabodhini) Ekadashi, Wednesday 10 November 2027. The first muhurat of the winter season starts at 09:11 AM that day, which is when the Ekadashi tithi ends in New Delhi.",
    },
    {
      q: "Kya yeh dates poore India ke liye same hain?",
      a: "The dates are mostly the same across North India, but the clock times are not. These windows are calculated for New Delhi, and sunrise shifts as you move east or west, so a window in Kolkata or Ahmedabad will open and close at a different time. Tamil, Bengali, Marathi and Mithila panchangs can also differ on the dates themselves.",
    },
    {
      q: "Aadhi raat ke baad ka muhurat valid hota hai?",
      a: "Yes. A panchang day runs from sunrise to sunrise, so a window at 2 AM belongs to the previous day's listing, not the new calendar date. In the tables above those windows show the next calendar date in brackets so you can see which night is meant.",
    },
    {
      q: "Kya muhurat ke liye kundli milan zaroori hai?",
      a: "They answer different questions. A muhurat says when the sky is considered favourable; kundli milan looks at whether two particular people are matched well. Most families match the kundlis first, shortlist muhurat dates after that, and then ask the purohit for lagna shuddhi on the shortlist.",
    },
    {
      q: "Kya yeh list purohit ki jagah le sakti hai?",
      a: "No. This is panchang shuddhi only — tithi, nakshatra, yoga and the solar month. It does not check the wedding lagna and it has no information about the couple's own charts. Use it to shortlist dates, then take the shortlist to your family purohit.",
    },
    {
      q: "8 May 2027 ko shaadi ho sakti hai?",
      a: "The two sources disagree. GaneshaSpeaks lists 8 May as a muhurat day, while Drik Panchang rejects it for a prohibited yoga. Because it is not confirmed by both, we have kept it out of the month tables. If that date matters to your family, ask your purohit to look at it directly.",
    },
  ],
};

const saal2027KaisaRahega: Post = {
  slug: "saal-2027-kaisa-rahega",
  title: "Saal 2027: Career, Paisa, Shaadi ke Do Daur",
  h1: "Saal 2027 Kaisa Rahega? Career, Paisa, Shaadi aur Sehat — Saal ke Do Daur Mein",
  description:
    "Saal 2027 career, paisa, shaadi aur sehat ke hisaab se kaisa? Jan–June Guru uchch, 3 June se Shani Mesh — do daur, life areas, phir rashi notes.",
  keyword: "saal 2027 kaisa rahega",
  published: "2026-11-17",
  updated: "2026-12-22",
  intro:
    "Yeh page saal 2027 ko life areas se padhta hai — naukri, paisa, shaadi, sehat — aur dikhata hai ki saal do dauron mein kyun bat'ta hai: January se June tak Guru Kark mein uchch, aur 3 June se Shani Mesh mein. Har rashi ke short notes yahan hain, lekin rashi-by-rashi poora varshik yearbook [Rashifal 2027](/blog/rashifal-2027) mein hai. Pehle gochar ki IST dates, phir life-area framing, phir Mesh se Meen tak short notes. Sab Vedic (sidereal, Lahiri) system mein.",
  body: [
    { type: "h2", text: "Seedha jawab: 2027 career, paisa aur shaadi ke liye kaisa?" },
    {
      type: "p",
      text: "Short mein: 2027 do hisson ka saal hai. January se June tak Guru (Jupiter) apni uchch rashi Kark mein rehta hai, jo naye kaam, padhai, shaadi ki baat aur family plans ke liye sahara deta hai. 3 June se Shani (Saturn) pehli baar lagbhag 30 saal baad Mesh mein aata hai, jahan woh neech maana jaata hai — isliye saal ka doosra hissa mehnat, discipline, karz chukane aur cheezein sambhalne ka hai. Rahu Makar mein aur Ketu Kark mein poore saal rehte hain, to career ki bhookh aur ghar-parivaar se judi bhavnaayein background mein chalti rahengi.",
    },
    {
      type: "p",
      text: "Iska practical matlab: jo shuru karna hai — job change, admission, rishta pakka karna, naya kaam — use pehle chhe mahine mein plan karein. June ke baad naye bade risk kam aur jo shuru kiya hai use mazboot karne par zyada dhyan dein. Yeh dar ki baat nahi, bas timing ki samajh hai.",
    },

    { type: "h2", text: "2027 ke bade grah gochar (dates IST mein)" },
    {
      type: "p",
      text: "Saal ka mood dheemi chalne wale grah banate hain: Shani ek rashi mein lagbhag dhai saal, Guru lagbhag ek saal, aur Rahu–Ketu lagbhag dedh saal rehte hain. Neeche 2027 ke main badlav hain. Har date humne kam se kam do panchang sources (Drik Panchang aur ProKerala) se milaayi hai. Ghante-minute har panchang mein thode alag hote hain, isliye yahan sirf tarikh di gayi hai. Budh (Mercury) tez chalta hai, isliye woh is table mein nahi hai; Budh vakri ka matlab samajhna ho to [Budh vakri 2026](/blog/mercury-retrograde-2026) guide dekhein.",
    },
    {
      type: "table",
      head: ["Tarikh (IST)", "Gochar", "Kya matlab hai"],
      rows: [
        ["5 Dec 2026", "Rahu Makar mein, Ketu Kark mein", "Poore 2027 yahi rehte hain; agla badlav mid-2028 mein"],
        [
          "10 Jan 2027",
          "Mangal vakri (Simha mein)",
          "1 April tak jaldbazi wale property, vahan, court ke faisle taalein",
        ],
        ["25 Jan 2027", "Guru vakri hokar Kark mein (uchch)", "Saal ka sabse shubh daur shuru — 26 June tak"],
        ["10 Mar 2027", "Mangal vakri hi Kark mein lautta hai", "Gussa aur jaldbazi par control rakhein"],
        ["1 Apr 2027", "Mangal margi", "Ruke kaam dheere-dheere chalne lagte hain"],
        ["13 Apr 2027", "Guru margi (Kark mein)", "Guru ke shubh phal zyada saaf dikhne lagte hain"],
        [
          "3 Jun 2027",
          "Shani Meena se Mesh mein (neech)",
          "Mehnat aur zimmedari ka daur; Sade Sati/Dhaiya badalte hain",
        ],
        ["26 Jun 2027", "Guru wapas Simha mein", "Uchch Guru ka daur khatam; dhyan ab consolidation par"],
        [
          "2 Aug 2027",
          "Surya grahan (India mein aanshik)",
          "Shaam lagbhag 3:50–5:05 PM (Delhi), shehar ke hisaab se alag",
        ],
        ["9 Aug 2027", "Shani vakri (Mesh mein)", "Purane kaam, karz aur adhoore vaade dobara saamne aate hain"],
        ["20 Oct 2027", "Shani vakri hi Meena mein lautta hai", "June wale badlav kuch mahine ke liye ulat jaate hain"],
        ["26 Nov 2027", "Guru Kanya mein", "Naye saal 2028 ki taiyaari ka mood"],
        ["24 Dec 2027", "Shani margi (Meena mein)", "Saal ke aakhir mein cheezein phir se aage badhti hain"],
      ],
    },
    {
      type: "p",
      text: "Do baatein dhyan rakhein. Pehli, Western (tropical) horoscope mein yeh dates alag dikhti hain, kyunki woh zodiac Vedic se lagbhag 24° aage chalta hai — isliye magazine wala sun sign rashifal yahan se match nahi karega. Doosri, kuch panchang Rahu–Ketu ka true node lete hain, jisme Makar–Kark mein badlav 25 November 2026 ko hua; mean node se yeh 5 December 2026 hai. Dono mein 2027 ki poori tasveer ek jaisi hi rehti hai. Detailed timings ke liye hamara [Rashifal 2027](/blog/rashifal-2027) dekhein.",
    },

    { type: "h2", text: "2027 kiska saal hai? Samvat 2084 ka Raja aur Mantri" },
    {
      type: "p",
      text: "Hindu nav varsh, yani Vikram Samvat 2084, Chaitra Shukla Pratipada, Budhvar 7 April 2027 se shuru hoga. Pratipada tithi 7 April subah 5:20 AM se 8 April subah 4:28 AM IST tak rahegi. Is saal Raja bhi Budh hain aur Mantri bhi Budh, kyunki varsh Budhvar ko shuru ho raha hai aur Mesh Sankranti (14 April 2027) bhi Budhvar ko hai. Senadhipati Mangal, Dhanadhipati Shukra, Dhanyadhipati Guru, Sasyadhipati Shani, Meghadhipati Mangal aur Rasadhipati Surya hain. Drik Panchang ke anusaar North mein varsh Raudra samvatsara se shuru hota hai (South mein Plavanga, Shaka 1949). Budh buddhi, baatcheet aur vyapar ke grah hain, isliye yeh saal soch-samajhkar faisle lene aur samvaad se masle sulajhane ka maana jaata hai.",
    },
    {
      type: "p",
      text: "Source: [Drik Panchang, Nutan Varsh Prarambha 2027 (New Delhi)](https://www.drikpanchang.com/festivals/samvat-newyear/new-hindu-samvata-year-begins.html)",
    },

    { type: "h2", text: "Sade Sati aur Shani Dhaiya 2027 mein kiske upar?" },
    {
      type: "p",
      text: "Shani ke rashi badalne se 2027 mein Sade Sati aur Dhaiya do baar badalti hai. Ghabraane ki zaroorat nahi — Sade Sati ka matlab sirf itna hai ki zindagi mehnat, sabr aur imaandaari maangti hai. Bahut log isi daur mein apni sabse mazboot neev banate hain.",
    },
    {
      type: "table",
      head: ["Daur", "Sade Sati", "Shani Dhaiya"],
      rows: [
        [
          "1 Jan – 2 Jun 2027 (Shani Meena mein)",
          "Kumbh (aakhri charan), Meen (beech ka), Mesh (pehla)",
          "Simha (ashtam), Dhanu (kantak)",
        ],
        [
          "3 Jun – 19 Oct 2027 (Shani Mesh mein)",
          "Meen (aakhri), Mesh (beech ka), Vrishabh (shuru)",
          "Kanya (ashtam), Makar (kantak)",
        ],
        [
          "20 Oct – 31 Dec 2027 (Shani phir Meena mein)",
          "Kumbh, Meen, Mesh (pehle jaisa)",
          "Simha, Dhanu (pehle jaisa)",
        ],
      ],
    },
    {
      type: "p",
      text: "Kumbh ki Sade Sati aur Simha–Dhanu ki Dhaiya poori tarah 23 February 2028 ko khatam hoti hai, jab Shani pakke taur par Mesh mein aata hai. Sade Sati ke teen charan aur saral upay hamari [Shani Sade Sati guide](/blog/shani-sade-sati-2026) mein detail mein hain.",
    },

    { type: "h2", text: "Pehle apni sahi rashi jaanein" },
    {
      type: "p",
      text: "Yeh bhavishya Chandra rashi (janam ke samay Chandrama jis rashi mein tha) se padha jaata hai — naam ke pehle akshar wali rashi ya English sun sign se nahi. Agar aapko apni rashi pakki nahi pata, to [free kundli](/kundli) banakar ya [Chandra rashi calculator](/moon-sign) se ek minute mein dekh lein; wahi aapka Lagna aur chal rahi dasha bhi dikhayega. Har rashi ka hissa neeche classical gochar niyam par hai: Shani aur Rahu–Ketu 3rd, 6th aur 11th bhaav mein achhe maane jaate hain, aur Guru 2nd, 5th, 7th, 9th aur 11th mein.",
    },
    {
      type: "table",
      head: ["Rashi", "2027 ek line mein", "Achha samay", "Saavdhani ka samay"],
      rows: [
        ["Mesh", "Mehnat badhegi, career mein mauke bhi", "Jan, July–Nov", "June–Oct (Sade Sati ka shikhar)"],
        ["Vrishabh", "Pehla hissa labh ka, doosra kharche ka", "Jan–May", "June–Oct"],
        ["Mithun", "Paisa aur career dono ka saath", "Feb–Oct", "Rahu ki wajah se risky investment"],
        ["Kark", "Guru aapki rashi par — sammaan aur rishte", "Feb–June", "Rishta pakka karne mein jaldbazi"],
        ["Simha", "Pratiyogita mein jeet, kharche par nazar", "July–Nov", "Jan–May (ashtam Shani)"],
        ["Kanya", "Labh ka pehla hissa, phir dhairya", "Feb–June", "June–Oct (ashtam Shani)"],
        ["Tula", "Kaam mein tarakki aur dushmanon par jeet", "Jan–May, July–Nov", "June–Oct mein partnership"],
        ["Vrishchik", "Saal ki sabse supportive rashi", "Lagbhag poora saal", "Kam — bas ahankaar se bachein"],
        ["Dhanu", "Padhai, dharam aur career mein badhat", "June–Dec", "Jan–May (kantak Shani)"],
        ["Makar", "Rishton ke liye achha, ghar par dhyan", "Feb–June", "June–Oct (kantak Shani)"],
        ["Kumbh", "Sade Sati mein beech mein raahat", "June–Oct", "Kharche aur neend"],
        ["Meen", "Santaan, padhai aur labh ke yog", "Feb–June", "Sehat aur thakaan"],
      ],
    },

    { type: "h2", text: "Har rashi par 2027 ke life areas (short notes — poora yearbook alag)" },
    {
      type: "p",
      text: "Neeche Mesh se Meen tak short life-area notes hain — career, paisa, rishte, sehat. Yeh overview hai, har rashi ka poora varshik section nahi. Poora 12-rashi yearbook [Rashifal 2027](/blog/rashifal-2027) mein hai; wahan lucky rashi, vivah yog aur rashi-wise upay bhi alag se padhe gaye hain.",
    },

    { type: "h3", text: "Mesh rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Mesh rashifal 2027 padhein](/blog/rashifal-2027#mesh-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani 12th bhaav se aapki rashi par aata hai (3 June – 19 October), yaani Sade Sati ka sabse bhaari hissa. Guru 4th aur phir 5th bhaav mein, aur Rahu poore saal 10th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: Rahu 10th mein ambition aur achanak mauke deta hai — tech, sales aur public-facing kaam mein khaas. June ke baad kaam ka bojh badhega aur pehchaan dheere milegi; nayi offer haath mein aaye bina job na chhodein.",
        "Paisa: kamaai theek rahegi, par ghar, vahan ya mata-pita par kharcha badh sakta hai. Jan–March (Mangal vakri) mein bada loan lene se pehle do baar sochein.",
        "Rishte / shaadi: July se November (Guru 5th mein) prem aur rishta pakka karne ke liye behtar. Shani ke daur mein ahankaar aur rukhe shabd se bachein.",
        "Sehat: June se neend, jodon aur stress par dhyan dein. Fixed routine sabse badi dawa hai.",
        "Upay: Mangalvaar aur Shanivaar ko Hanuman Chalisa, aur kisi zaroorat-mand ki chupchaap madad.",
      ],
    },

    { type: "h3", text: "Vrishabh rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Vrishabh rashifal 2027 padhein](/blog/rashifal-2027#vrishabh-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani June tak 11th bhaav mein (bahut achha), phir 3 June se 12th mein — yahin se aapki Sade Sati shuru hoti hai, jo 20 October ko kuch mahine ke liye ruk jaati hai. Guru 3rd aur 4th mein, Rahu 9th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: January se May kai saalon ka sabse achha samay ho sakta hai — promotion, network aur labh. Jo karna hai, jaldi karein. June ke baad travel aur kaam ka bojh badhega.",
        "Paisa: shuruaati mahinon mein achhi kamaai; June ke baad videsh, hospital ya ghar par kharche. Savings pehle hi bana lein.",
        "Rishte / shaadi: parivaar ka saath rahega; pehle hisse mein baat aage badh sakti hai. June ke baad doori ya travel rishton ki pariksha le sakta hai.",
        "Sehat: saal ke doosre hisse mein neend aur aankhon ka khayal rakhein.",
        "Upay: Shukravaar ko safed chawal ya doodh ka daan, aur guru-bado ka aadar (Rahu 9th mein).",
      ],
    },

    { type: "h3", text: "Mithun rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Mithun rashifal 2027 padhein](/blog/rashifal-2027#mithun-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani 10th mein, phir June–October 11th mein (labh). Guru January–June aapke 2nd bhaav (dhan) mein, phir 3rd mein. Rahu 8th aur Ketu 2nd mein poore saal.",
    },
    {
      type: "ul",
      items: [
        "Career: mehnat ka seedha phal milega — June se October mein increment, seniors ka saath aur labh ke yog.",
        "Paisa: Guru 2nd mein savings badhata hai. Rahu 8th mein hai, isliye crypto, satta aur jaldi paisa banane wali schemes se door rahein.",
        "Rishte / shaadi: February se June family function aur sagai ke liye achha. Ketu 2nd mein bolne ko rukha bana sakta hai — naram shabd rakhein.",
        "Sehat: gaadi dhyan se chalayein aur chhote lakshan ko nazarandaz na karein; regular check-up karayein.",
        "Upay: Budhvaar ko gaay ko hara chaara aur Ganesh ji ka dhyan.",
      ],
    },

    { type: "h3", text: "Kark rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Kark rashifal 2027 padhein](/blog/rashifal-2027#kark-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "25 January se 26 June tak uchch Guru seedha aapki rashi par hai — yeh aapke saal ki sabse badi khabar hai. Phir Guru 2nd bhaav mein. Shani 9th mein, aur June–October 10th mein. Ketu aapki rashi par aur Rahu 7th mein poore saal.",
    },
    {
      type: "ul",
      items: [
        "Career: pehle hisse mein sammaan, salah dene wali bhoomika aur padhai mein safalta. June–October mein zimmedari bhaari par career ki asli neev banegi.",
        "Paisa: late June ke baad (Guru 2nd mein) savings aur family dhan mein sudhaar.",
        "Rishte / shaadi: Guru shaadi ka yog banata hai, par Rahu 7th mein kehta hai ki rishta dhyan se parkhein — [kundli milan](/matching) aur saare tathya check karke hi haan karein.",
        "Sehat: Ketu rashi par bechaini ya akelapan de sakta hai; dhyan (meditation) aur neend ka routine madad karta hai.",
        "Upay: Somvaar ko Shivling par jal aur 'Om Namah Shivaya' ka jaap.",
      ],
    },

    { type: "h3", text: "Simha rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Simha rashifal 2027 padhein](/blog/rashifal-2027#singh-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani 8th bhaav mein (ashtam Shani Dhaiya), sirf June–October mein 9th mein jaakar raahat deta hai. Guru January–June 12th mein, 26 June se wapas aapki rashi par, aur 26 November se 2nd mein. Rahu 6th mein (achha) aur Ketu 12th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: Rahu 6th mein competition, exam aur vivaad mein jeet dilata hai. June se October seniors ya pita ka saath milega.",
        "Paisa: pehle hisse mein travel, hospital ya dharmik kaam par kharcha; November ke baad Guru 2nd mein savings behtar.",
        "Rishte / shaadi: rishte sthir par sabr maangte hain; July ke baad Guru rashi par aane se shaadi ki baat ke liye behtar samay.",
        "Sehat: ashtam Shani mein purani bimariyon par dhyan, safe driving aur health insurance zaroor.",
        "Upay: suryoday par Surya ko jal, aur Ravivaar ko Aditya Hridayam ka paath.",
      ],
    },

    { type: "h3", text: "Kanya rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Kanya rashifal 2027 padhein](/blog/rashifal-2027#kanya-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani 7th mein, aur 3 June – 19 October 8th mein (ashtam Dhaiya). Guru January–June 11th bhaav (labh) mein, phir 12th mein, aur 26 November se aapki rashi par. Rahu 5th mein aur Ketu 11th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: February se June labh, network aur badi ichha poori hone ka samay. June ke baad dhairya — achanak badlav aaye to shaant rehkar faisla karein.",
        "Paisa: pehle hisse mein achhi kamaai; June ke baad stock aur speculation (Rahu 5th) mein savdhaani.",
        "Rishte / shaadi: Shani 7th mein partner se dheeraj maangta hai; shaadi ki baat pehle hisse mein behtar chalegi. Saal ke aakhir mein Guru rashi par aane se phir sahara.",
        "Sehat: June–October mein pet, neend aur stress par dhyan; bachchon ki padhai par bhi nazar rakhein.",
        "Upay: Budhvaar ko hare moong ka daan aur rozana kuch der dhyan.",
      ],
    },

    { type: "h3", text: "Tula rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Tula rashifal 2027 padhein](/blog/rashifal-2027#tula-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani 6th bhaav mein (bahut achha) — sirf June–October 7th mein. Guru January–June 10th mein, phir 11th (labh) mein, aur November ke aakhir se 12th mein. Rahu 4th aur Ketu 10th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: 6th ka Shani dushmanon aur competition par jeet aur karz se mukti deta hai. Pehle hisse mein naukri mein tarakki ke yog; July–November mein labh.",
        "Paisa: July se November achhi kamaai aur purane paise wapas aane ke yog. Ghar ya property ka faisla (Rahu 4th) kagaz poore check karke hi lein.",
        "Rishte / shaadi: June–October mein Shani 7th mein — partner ke saath dheeraj rakhein aur business partnership soch-samajhkar karein.",
        "Sehat: Shani 6th mein sehat sudharne ka achha samay hai — exercise ki aadat isi saal daalein.",
        "Upay: Shukravaar ko Maa Lakshmi ki aarti aur zaroorat-mand ko safed kapda daan.",
      ],
    },

    { type: "h3", text: "Vrishchik rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Vrishchik rashifal 2027 padhein](/blog/rashifal-2027#vrishchik-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Classical gochar ke hisaab se 2027 aapke liye sabse supportive saalon mein se ek hai. Shani 5th mein, aur June–October 6th mein. Guru January–June 9th (bhagya) mein, phir 10th mein, aur November ke aakhir se 11th mein. Rahu poore saal 3rd bhaav mein — himmat aur pahal ka grah.",
    },
    {
      type: "ul",
      items: [
        "Career: bhagya ka saath, naya role ya business ki shuruaat, aur saal ke aakhir mein labh. Rahu 3rd mein media, marketing aur apna kaam shuru karne mein madad karta hai.",
        "Paisa: kamaai ke kai raste; bas ahankaar mein aakar bina soche bada risk na lein.",
        "Rishte / shaadi: pehla hissa shaadi aur dharmik yatra ke liye achha. Shani 5th mein bachchon aur prem sambandh mein zimmedari maangta hai.",
        "Sehat: aam taur par theek; June–October mein routine aur khaan-paan sudharne ka badhiya mauka.",
        "Upay: Mangalvaar ko Hanuman ji ko gud-chana aur chhote bhai-behno ki madad.",
      ],
    },

    { type: "h3", text: "Dhanu rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Dhanu rashifal 2027 padhein](/blog/rashifal-2027#dhanu-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani 4th bhaav mein (kantak Dhaiya), June–October 5th mein. Guru January–June 8th mein, 26 June se 9th (bhagya) mein, aur 26 November se 10th mein. Rahu 2nd aur Ketu 8th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: pehle hisse mein dheemi raftaar; July ke baad bhagya aur guruon ka saath, aur saal ke aakhir mein career mein tarakki ke yog.",
        "Paisa: Rahu 2nd mein achanak kamaai bhi de sakta hai aur achanak kharcha bhi — bajat banaakar chalein aur kisi ko bina likhit ke udhaar na dein.",
        "Rishte / shaadi: ghar mein mata-pita ki sehat par dhyan; July ke baad shaadi aur shubh kaam ke liye behtar samay.",
        "Sehat: January–June mein check-up na taalein. Ketu 8th mein achanak badlav ka sanket deta hai, isliye bachat aur health insurance theek rakhein.",
        "Upay: Guruvaar ko chane ki daal ya kitaabon ka daan, aur guruon ka aadar.",
      ],
    },

    { type: "h3", text: "Makar rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Makar rashifal 2027 padhein](/blog/rashifal-2027#makar-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Rahu poore saal aapki rashi par aur Ketu 7th mein. Shani 3rd bhaav mein (bahut achha), sirf 3 June – 19 October 4th mein (kantak Dhaiya). Guru January–June 7th mein (uchch), phir 8th mein, aur November ke aakhir se 9th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: Shani 3rd mein himmat aur lagataar mehnat ka phal deta hai. Rahu rashi par bade sapne dikhata hai — plan zameen se jude rakhein.",
        "Paisa: pehle hisse mein partnership se labh; July–November mein achanak kharche aur tax/insurance ka dhyan rakhein.",
        "Rishte / shaadi: uchch Guru 7th mein — February se June shaadi ke liye saal ka sabse achha samay. Ketu 7th mein kehta hai ki partner ki baat dhyan se sunein.",
        "Sehat: June–October ghar aur mata ki sehat par dhyan; khud ke liye neend aur khaan-paan sudhaarein.",
        "Upay: Shanivaar ko sarson ke tel ka diya aur mazdooron ya bujurgon ki seva.",
      ],
    },

    { type: "h3", text: "Kumbh rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Kumbh rashifal 2027 padhein](/blog/rashifal-2027#kumbh-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Aapki Sade Sati ka aakhri charan chal raha hai, par 3 June se 19 October tak Shani 3rd bhaav mein jaakar achhi raahat deta hai. Guru January–June 6th mein, phir 7th mein, aur November ke aakhir se 8th mein. Rahu 12th aur Ketu 6th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: June–October mein himmat, naye mauke aur ruke kaam chalne lagte hain. Ketu 6th mein competition aur vivaad mein madad karta hai.",
        "Paisa: Rahu 12th mein kharche aur videsh se jude kaam badhata hai — budget banayein aur faltoo subscription ya EMI se bachein.",
        "Rishte / shaadi: 26 June se 26 November tak Guru 7th mein — shaadi aur partnership ke liye achha samay.",
        "Sehat: neend aur aankhon par dhyan; raat ko der tak screen se bachein.",
        "Upay: Shanivaar ko kaale til ya kambal ka daan aur Hanuman Chalisa.",
      ],
    },

    { type: "h3", text: "Meen rashi 2027 kaisa rahega" },
    {
      type: "p",
      text: "[Poori Meen rashifal 2027 padhein](/blog/rashifal-2027#meen-rashifal-2027) — career, shaadi, dhan aur upay ke saath.",
    },
    {
      type: "p",
      text: "Shani aapki rashi par (Sade Sati ka beech ka hissa), June–October 2nd mein. Guru January–June 5th mein (uchch), phir 6th mein, aur November ke aakhir se 7th mein. Rahu poore saal 11th mein (labh) aur Ketu 5th mein.",
    },
    {
      type: "ul",
      items: [
        "Career: Rahu 11th mein network, bade logon se sampark aur labh deta hai. Shani mehnat maangta hai par pakki pehchaan bhi deta hai.",
        "Paisa: kamaai ke yog achhe; June–October mein family kharche aur bolchaal mein savdhaani.",
        "Rishte / shaadi: February–June prem, santaan aur padhai ke liye achha. Saal ke aakhir mein Guru 7th mein shaadi ki baat ko sahara deta hai.",
        "Sehat: thakaan aur pairon ka dhyan rakhein; halki exercise aur samay par khaana.",
        "Upay: Guruvaar ko peeli daal ka daan aur Vishnu Sahasranama ya 'Om Namo Bhagavate Vasudevaya' ka jaap.",
      ],
    },

    { type: "h2", text: "2027 mahine-dar-mahine: kab kya dhyan rakhein" },
    {
      type: "ul",
      items: [
        "January: 10 January se Mangal vakri — jaldi mein property, gaadi ya court ka faisla na lein. 14–15 January par [Makar Sankranti 2027](/blog/makar-sankranti-2027); 25 January se uchch Guru. Poora masik padhaav [January 2027 rashifal](/blog/january-2027-rashifal) mein.",
        "February–March: Guru ke sahare padhai, admission aur rishte ki baat ke liye achha. Mangal 10 March ko Kark mein lautta hai, isliye gusse aur jaldbazi par lagaam.",
        "April: 1 April ko Mangal margi aur 13 April ko Guru margi — ruke kaam aage badhne lagte hain.",
        "May: June se pehle ka aakhri pura mahina; zaroori shuruaat aur bade documents isi mein poore karna samajhdaari hai.",
        "June: 3 June ko Shani Mesh mein aur 26 June ko Guru Simha mein — Sade Sati aur Dhaiya badalti hai, mood mehnat aur consolidation ka.",
        "July–August: 2 August ko Surya grahan India mein aanshik roop se dikhega (shaam ko, shehar ke hisaab se time alag). Sutak aur niyam apne sthaniya panchang se dekhein. 9 August se Shani vakri.",
        "September–October: purane kaam, karz aur adhoore vaade nipataane ka samay. 20 October ko Shani wapas Meena mein.",
        "November–December: 26 November ko Guru Kanya mein aur 24 December ko Shani margi — saal shaant tareeke se khatam hota hai aur 2028 ki planning ka achha samay.",
      ],
    },
    {
      type: "p",
      text: "Shaadi ki taiyaari kar rahe hain? 2027 ki shubh tarikhein mahine-dar-mahine hamari [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) list mein hain.",
    },

    { type: "h2", text: "Sabhi rashiyon ke liye 2027 ki 5 samajhdaar baatein" },
    {
      type: "ul",
      items: [
        "Bade kaam pehle hisse mein: job change, admission, sagai ya naya kaam — January se June ke beech plan karein.",
        "June ke baad emergency fund: Shani ka daur kharche aur zimmedari laata hai, isliye kam se kam 3–6 mahine ka kharcha alag rakhein.",
        "Shortcut se door: Rahu ka saal hai — 'jaldi ameer' schemes, satta aur bina kagaz ke deal se bachein.",
        "Upay saral rakhein: daan, jaap, seva aur ek fixed routine kaafi hai. Mehngi puja ya ratna sirf yearly rashifal dekhkar na lein; pehle poori kundli dikhayein.",
        "Rashifal ko mausam ki tarah lein: yeh general trend hai. Aapke saal ki asli timing aapki dasha batati hai — [Vimshottari Mahadasha guide](/blog/vimshottari-mahadasha) mein samjhein ki dasha kaise kaam karti hai.",
      ],
    },

    { type: "h2", text: "Is overview ke baad personal chart kaise padhein" },
    {
      type: "p",
      text: "Ek hi rashi ke laakhon log hote hain, isliye rashi wala bhavishya sirf shuruaat hai. Aapka asli 2027 aapke Lagna, grahon ki janam ki sthiti aur chal rahi Mahadasha–Antardasha se tay hota hai. Astrojanta par apni [free Vedic kundli](/kundli) banayein — usmein dikhega ki Shani aur Guru 2027 mein aapke kis bhaav se guzar rahe hain. Phir [AI astrologer](/ai-astrologer) se Hindi ya English mein seedha poochein: '2027 mein meri naukri kab lagegi?', 'Shaadi ka yog kab hai?' ya 'Ghar kharidne ka sahi samay kya hai?'. Detailed varshik bhavishya ke liye [Rashifal 2027](/blog/rashifal-2027) bhi padhein.",
    },
  ],
  faqs: [
    {
      q: "Saal 2027 kaisa rahega?",
      a: "2027 do hisson ka saal hai. 25 January se 26 June tak Guru apni uchch rashi Kark mein rehta hai, jo shaadi, padhai aur naye kaam ke liye achha hai. 3 June se Shani Mesh mein aata hai, jisse saal ka doosra hissa mehnat, discipline aur cheezein sambhalne ka banta hai.",
    },
    {
      q: "2027 mein Shani kis rashi mein jayega?",
      a: "Shani 3 June 2027 ko Meena se Mesh mein jaata hai, 9 August ko vakri hota hai, 20 October ko wapas Meena mein aata hai aur 24 December ko margi hota hai. Pakke taur par Mesh mein 23 February 2028 ko aata hai (Vedic, Lahiri, IST).",
    },
    {
      q: "2027 mein Guru kahan rahega?",
      a: "Guru saal ki shuruaat Simha mein karta hai, 25 January ko vakri hokar Kark (uchch) mein aata hai, 13 April ko margi hota hai, 26 June ko Simha mein aur 26 November ko Kanya mein jaata hai.",
    },
    {
      q: "Kya 2027 mein Rahu–Ketu rashi badlenge?",
      a: "Nahi. Rahu Makar mein aur Ketu Kark mein 5 December 2026 (mean node) se hain aur poore 2027 wahi rehte hain. Agla badlav 2028 ke beech mein hoga.",
    },
    {
      q: "2027 mein Sade Sati kis rashi par hai?",
      a: "Kumbh, Meen aur Mesh par saal ke zyaadatar hisse mein. 3 June se 19 October tak Shani Mesh mein rehta hai, us beech Vrishabh ki Sade Sati shuru hoti hai aur Kumbh ko raahat milti hai. 20 October se phir pehle wali sthiti lautti hai.",
    },
    {
      q: "2027 mein kis rashi ke liye sabse achha saal hai?",
      a: "Classical gochar niyam se Vrishchik sabse zyada supported dikhti hai; Tula, Makar aur pehle hisse mein Kark, Kanya aur Vrishabh ko bhi achha sahara hai. Lekin aapki apni dasha is tasveer ko badal sakti hai.",
    },
    {
      q: "2027 mein shaadi ke yog kab hain?",
      a: "Sabse mazboot daur 25 January se 26 June 2027 hai, jab Guru uchch ka hai — khaas kar Kark, Makar, Meen aur Vrishchik Chandra rashi walon ke liye. Tarikh chunne se pehle kundli milan zaroor karein.",
    },
    {
      q: "Kya 2027 mein India mein grahan dikhega?",
      a: "Haan. 2 August 2027 ka Surya grahan India mein aanshik roop se shaam ko dikhega (Delhi mein lagbhag 3:50 se 5:05 PM IST; har shehar mein time alag). Sutak ke niyam apne sthaniya panchang se confirm karein.",
    },
    {
      q: "Rashifal sun sign se padhein ya Moon sign se?",
      a: "Vedic jyotish mein bhavishya Chandra rashi (Moon sign) se padha jaata hai. Western sun sign aksar alag hoti hai, isliye pehle free kundli se apni sahi rashi dekh lein.",
    },
    {
      q: "2027 kiska saal hai?",
      a: "Vikram Samvat 2084 Budhvar, 7 April 2027 ko shuru hoga. Is saal Raja aur Mantri dono Budh hain; Senadhipati Mangal aur Dhanadhipati Shukra hain.",
    },
  ],
};

const sadeSati2027: Post = {
  slug: "sade-sati-2027",
  title: "Sade Sati 2027: Kin Rashiyon Par, Dates & Upay",
  h1: "Sade Sati 2027 aur Shani Gochar 2027 – Kin Rashiyon Par Sade Sati aur Dhaiya, Dates (IST) aur Saral Upay",
  description:
    "2027 mein Sade Sati kis rashi par? Shani 3 June ko Mesh mein, 20 Oct ko wapas Meen mein. Rashi-wise phase, Dhaiya, IST dates aur shaant, saral upay jaanein.",
  keyword: "sade sati 2027",
  published: "2026-11-18",
  updated: "2026-12-07",
  intro:
    "2027 mein Shani (Saturn) ek hi saal mein do baar rashi badalta hai — 3 June ko Meen se Mesh mein, aur vakri hokar 20 October ko wapas Meen mein. Isliye 2027 mein Sade Sati aur Shani Dhaiya ki list bhi do baar badalti hai, aur bahut log confuse ho jaate hain ki unki Sade Sati shuru hui, khatam hui ya ruki. Is guide mein seedha jawab hai: kin rashiyon par kab Sade Sati hai, kaunsa charan (phase) chal raha hai, Dhaiya kis par hai, aur is daur ko shaanti se kaise sambhalein. Sab kuch Vedic (sidereal, Lahiri) system mein aur aapki Chandra rashi (Moon sign) se hai. Dar ki koi baat nahi — Sade Sati mehnat aur sabr ka samay hai, sazaa nahi.",
  body: [
    { type: "h2", text: "Short answer: 2027 mein Sade Sati kis rashi par hai?" },
    {
      type: "ul",
      items: [
        "1 January – 2 June 2027: Sade Sati Mesh (pehla charan), Meen (beech ka, peak) aur Kumbh (aakhri charan) par. Dhaiya Simha aur Dhanu par.",
        "3 June – 19 October 2027: Shani Mesh mein. Sade Sati Vrishabh (shuru), Mesh (peak) aur Meen (aakhri charan) par. Kumbh ko raahat. Dhaiya Kanya aur Makar par.",
        "20 October – 31 December 2027: Shani wapas Meen mein, to January wali sthiti laut aati hai — Mesh, Meen, Kumbh par Sade Sati aur Simha, Dhanu par Dhaiya.",
        "Mithun, Kark, Tula aur Vrishchik par 2027 mein na Sade Sati hai, na Dhaiya.",
      ],
    },
    {
      type: "p",
      text: "Abhi (2026) ki Sade Sati aur Dhaiya ka status [Sade Sati 2026](/blog/shani-sade-sati-2026) mein hai — Shani poore saal Meen rashi mein rehta hai.",
    },
    {
      type: "p",
      text: "Apni sahi Chandra rashi nahi pata? [Chandra rashi calculator](/moon-sign) se ek minute mein free dekh lein — naam rashi ya English sun sign se Sade Sati nahi dekhi jaati.",
    },

    { type: "h2", text: "Shani gochar 2027: saari zaroori dates (IST)" },
    {
      type: "p",
      text: "Shani saal ki shuruaat Meen rashi mein margi (seedhi chaal) mein karta hai. Neeche har date humne Drik Panchang aur ProKerala dono se milaayi hai, aur Sade Sati ke daur AstroSage ki rashi-wise tables se bhi check kiye hain. Ghante-minute har panchang mein thode alag hote hain, isliye yahan sirf tarikh di gayi hai. Is saal ke grahan (eclipse) ki dates aur sutak ke liye [Grahan 2027](/blog/grahan-2027) dekhein.",
    },
    {
      type: "table",
      head: ["Tarikh (IST)", "Shani ki chaal", "Sade Sati / Dhaiya par asar"],
      rows: [
        [
          "3 June 2027",
          "Shani Meen se Mesh mein (neech rashi)",
          "Vrishabh ki Sade Sati shuru; Kumbh ko raahat; Kanya, Makar par Dhaiya",
        ],
        [
          "9 August 2027",
          "Shani vakri (Mesh mein)",
          "List nahi badalti; purane kaam aur zimmedariyan dobara saamne aati hain",
        ],
        ["20 October 2027", "Shani vakri hi Meen mein lautta hai", "January wali list laut aati hai"],
        ["24 December 2027", "Shani margi (Meen mein)", "Saal ke aakhir mein cheezein phir se aage badhti hain"],
        [
          "Around 23 February 2028",
          "Shani pakke taur par Mesh mein",
          "Kumbh ki Sade Sati aur Simha–Dhanu ki Dhaiya poori tarah khatam",
        ],
      ],
    },
    {
      type: "p",
      text: "Western (tropical) websites Shani ko 2026 mein hi Aries mein dikhate hain, kyunki unka zodiac Vedic se lagbhag 24° aage chalta hai. Indian panchang aur Sade Sati ke liye sidereal (Lahiri) dates hi sahi hain.",
    },

    { type: "h2", text: "Sade Sati kya hai? (short mein)" },
    {
      type: "p",
      text: "Jab Shani aapki Chandra rashi se 12th, 1st aur 2nd rashi se guzarta hai, to lagbhag saadhe saat saal ka yeh daur Sade Sati kehlata hai — har rashi mein lagbhag dhai saal, yaani teen charan: chadhti (pehla), madhya ya peak (doosra) aur utarti (aakhri). Shani Dhaiya (chhoti panoti) dhai saal ka daur hai jab Shani Chandra se 4th (Kantak Shani) ya 8th (Ashtama Shani) mein hota hai. Teeno charan ka detail, myths aur purane saalon ki dates hamari [Shani Sade Sati 2026 guide](/blog/shani-sade-sati-2026) mein hain.",
    },
    {
      type: "p",
      text: "Sade Sati ka matlab har cheez kharab hona nahi hai. Shani discipline, imaandaari aur lambi mehnat ka grah hai. Bahut log isi daur mein career ki pakki neev banate hain, karz chukate hain aur zindagi ko simple karte hain. Asli asar aapki kundli mein Shani ki sthiti aur chal rahi dasha se tay hota hai.",
    },

    { type: "h2", text: "Rashi-wise Sade Sati aur Dhaiya 2027 (table)" },
    {
      type: "table",
      head: ["Rashi", "1 Jan – 2 Jun", "3 Jun – 19 Oct", "20 Oct – 31 Dec"],
      rows: [
        ["Mesh", "Sade Sati – pehla charan", "Sade Sati – peak", "Sade Sati – pehla charan"],
        ["Vrishabh", "Nahi", "Sade Sati – shuru (pehla charan)", "Nahi (Feb 2028 se phir)"],
        ["Mithun", "Nahi", "Nahi", "Nahi"],
        ["Kark", "Nahi", "Nahi", "Nahi"],
        ["Simha", "Ashtama Shani (Dhaiya)", "Nahi", "Ashtama Shani (Dhaiya)"],
        ["Kanya", "Nahi", "Ashtama Shani (Dhaiya)", "Nahi (Feb 2028 se phir)"],
        ["Tula", "Nahi", "Nahi", "Nahi"],
        ["Vrishchik", "Nahi", "Nahi", "Nahi"],
        ["Dhanu", "Kantak Shani (Dhaiya)", "Nahi", "Kantak Shani (Dhaiya)"],
        ["Makar", "Nahi", "Kantak Shani (Dhaiya)", "Nahi (Feb 2028 se phir)"],
        ["Kumbh", "Sade Sati – aakhri charan", "Nahi (raahat)", "Sade Sati – aakhri charan"],
        ["Meen", "Sade Sati – peak", "Sade Sati – aakhri charan", "Sade Sati – peak"],
      ],
    },

    { type: "h2", text: "Prabhavit rashiyon ke liye 2027 ka matlab" },
    { type: "h3", text: "Mesh rashi: Sade Sati ka peak (June–October)" },
    {
      type: "p",
      text: "Shani aapki rashi par aata hai, to kaam ka bojh, zimmedari aur thakaan badh sakti hai, aur mehnat ka phal dheere milta hai. Bina nayi offer ke naukri na chhodein, bade loan soch-samajhkar lein, aur neend aur routine ko pakka rakhein. October ke baad thodi saans lene ki jagah milti hai, par Sade Sati 2028 se phir peak mein chalegi — isliye 2027 ko planning ka saal banayein.",
    },
    { type: "h3", text: "Vrishabh rashi: Sade Sati ki shuruaat" },
    {
      type: "p",
      text: "3 June se aapki Sade Sati shuru hoti hai (pehla charan, Shani 12th mein). Kharche, travel aur neend par asar dikh sakta hai. June se pehle ke mahine achhe hain — savings aur zaroori kaam tab tak nipta lein. 20 October se February 2028 tak yeh daur ruka rehta hai, phir pakke taur par shuru hota hai.",
    },
    { type: "h3", text: "Meen rashi: peak se aakhri charan tak" },
    {
      type: "p",
      text: "June tak Shani aapki rashi par hai (peak). June se October aakhri charan mein thodi raahat — par bolchaal aur family kharchon par dhyan rakhein. October se February 2028 tak peak phir laut-ta hai. Sehat, khaan-paan aur ek fixed routine is saal sabse bada sahara hai.",
    },
    { type: "h3", text: "Kumbh rashi: lagbhag khatam, beech mein raahat" },
    {
      type: "p",
      text: "Aapki Sade Sati ka aakhri charan chal raha hai. 3 June se 19 October tak Shani aapse 3rd bhaav mein hota hai, jo achha maana jaata hai — ruke kaam chalne lagte hain aur himmat badhti hai. 20 October se thode samay ke liye aakhri charan wapas aata hai, aur Sade Sati poori tarah lagbhag 23 February 2028 ko khatam hoti hai.",
    },
    { type: "h3", text: "Simha aur Dhanu: Dhaiya mein beech ki chhutti" },
    {
      type: "p",
      text: "Simha par Ashtama Shani aur Dhanu par Kantak Shani June tak, aur phir 20 October se February 2028 tak rehta hai. June–October mein dono ko raahat milti hai. Simha wale sehat aur safe driving par dhyan dein; Dhanu wale ghar, property aur mata-pita ki sehat ke maamlon mein jaldbazi na karein.",
    },
    { type: "h3", text: "Kanya aur Makar: June–October mein Dhaiya" },
    {
      type: "p",
      text: "3 June se 19 October tak Kanya par Ashtama Shani aur Makar par Kantak Shani rehta hai; yeh Dhaiya February 2028 se phir pakke taur par chalegi. Kanya wale achanak badlav mein shaant rehkar faisla karein aur health insurance theek rakhein. Makar wale ghar aur kaam ke beech balance banayein aur bade property faisle kagaz poore dekhkar hi lein.",
    },
    { type: "h3", text: "Mithun, Kark, Tula aur Vrishchik" },
    {
      type: "p",
      text: "In rashiyon par 2027 mein na Sade Sati hai na Dhaiya. Mithun aur Vrishchik ke liye Shani June–October mein achhe bhaav (11th aur 6th) se guzarta hai, aur Tula ke liye saal ke zyaadatar hisse mein 6th se. Poore saal ka haal [saal 2027 ka poora overview](/blog/saal-2027-kaisa-rahega) aur [Rashifal 2027](/blog/rashifal-2027) mein padhein.",
    },

    { type: "h2", text: "Shani vakri 2027 se ghabraayein nahi" },
    {
      type: "p",
      text: "9 August se 24 December tak Shani vakri hai. Vakri ka matlab grah ulta nahi chal raha, sirf dharti se aisa dikhta hai. Jyotish mein ise purane kaam dobara dekhne, adhoore vaade poore karne aur karz nipataane ka samay maana jaata hai. Isi vakri chaal ki wajah se Shani 20 October ko Meen mein lautta hai — isliye June mein shuru hui Sade Sati ya Dhaiya kuch mahine ruk jaati hai, aur khatam hone wali kuch mahine aur chalti hai.",
    },

    { type: "h2", text: "Sade Sati ya Dhaiya mein practical salah" },
    {
      type: "ul",
      items: [
        "Routine pakka rakhein: samay par sona, halki exercise aur khaan-paan — Shani discipline pasand karta hai.",
        "Paisa: 3–6 mahine ka emergency fund, kam EMI, aur bina kagaz ke udhaar ya 'jaldi ameer' schemes se door.",
        "Career: shortcut nahi, lagataar mehnat; naukri badalni ho to nayi offer haath mein aane ke baad hi.",
        "Rishte: bado aur kaam karne walon ke saath izzat se pesh aayein; rukhe shabd se bachein.",
        "Sehat: purani takleef ho to check-up na taalein, aur gaadi dhyan se chalayein.",
        "Shaadi aur bade faisle Sade Sati mein bhi ho sakte hain — bas kundli milan aur sahi muhurat dekhkar.",
      ],
    },

    { type: "h2", text: "Saral paramparik upay (optional)" },
    {
      type: "p",
      text: "Yeh upay paramparik aur bilkul optional hain — inka asli fayda mann ki shaanti aur achhi aadatein hain. Koi ek chunein aur 40 din tak niyam se karein:",
    },
    {
      type: "ul",
      items: [
        "Shanivaar ko Hanuman Chalisa ka paath, ya 'Om Sham Shanaischaraya Namah' ka jaap.",
        "Shanivaar ko sarson ke tel ka diya, aur apni shraddha ke anusaar kaale til, urad ya kambal ka daan.",
        "Bujurgon, mazdooron aur zaroorat-mand logon ki madad — Shani ke liye sabse bada upay seva maani jaati hai.",
        "Imaandaari aur samay ki pabandi — Shani in gunon ko hi inaam deta hai.",
        "Neelam ya koi bhi ratna sirf Sade Sati sunkar na pehnein, aur mehngi puja ka dabav na lein. Pehle poori kundli dikhayein.",
      ],
    },

    { type: "h2", text: "Apni Sade Sati kaise check karein" },
    {
      type: "p",
      text: "Sabse pehle free [Sade Sati calculator](/sade-sati) se check karein — woh aapki Chandra rashi nikal kar batata hai ki Sade Sati chal rahi hai ya nahi, kaunsa phase hai, aur Shani ki relevant rashi periods. Chandra rashi alag se dekhni ho to [Moon sign calculator](/moon-sign) use karein. Phir apni [free kundli](/kundli) banayein — usmein Lagna aur chal rahi dasha dikhti hai. Sade Sati ka asar bahut had tak aapki Mahadasha par depend karta hai; isko samajhne ke liye hamari [Vimshottari Mahadasha guide](/blog/vimshottari-mahadasha) padhein. Koi sawaal ho to [AI astrologer](/ai-astrologer) se Hindi ya English mein poochein, jaise 'Meri Sade Sati kab khatam hogi?'.",
    },
  ],
  faqs: [
    {
      q: "2027 mein Sade Sati kis rashi par hai?",
      a: "1 January se 2 June aur 20 October se 31 December tak Mesh, Meen aur Kumbh par. 3 June se 19 October tak, jab Shani Mesh mein hai, Vrishabh, Mesh aur Meen par — us beech Kumbh ko raahat milti hai.",
    },
    {
      q: "2027 mein Shani kab rashi badlega?",
      a: "Shani 3 June 2027 ko Meen se Mesh mein jaata hai, 9 August ko vakri hota hai, 20 October ko wapas Meen mein aata hai aur 24 December ko margi hota hai. Pakke taur par Mesh mein lagbhag 23 February 2028 ko aata hai (Vedic, Lahiri, IST).",
    },
    {
      q: "2027 mein Shani Dhaiya kis rashi par hai?",
      a: "Shani Meen mein ho tab (January–2 June aur 20 October se) Simha (Ashtama) aur Dhanu (Kantak) par. Shani Mesh mein ho tab (3 June–19 October) Kanya (Ashtama) aur Makar (Kantak) par.",
    },
    {
      q: "Vrishabh rashi ki Sade Sati kab shuru hogi?",
      a: "3 June 2027 ko, jab Shani Mesh mein aata hai. 20 October 2027 se February 2028 tak yeh ruk jaati hai aur lagbhag 23 February 2028 se pakke taur par chalti hai.",
    },
    {
      q: "Kumbh rashi ki Sade Sati kab khatam hogi?",
      a: "3 June 2027 se kuch mahine raahat milti hai, par Shani 20 October ko Meen mein lautta hai to aakhri charan wapas aata hai. Poori tarah Sade Sati lagbhag 23 February 2028 ko khatam hoti hai.",
    },
    {
      q: "Kya Sade Sati mein shaadi ya naya kaam kar sakte hain?",
      a: "Haan. Sade Sati mein shaadi, job ya naya kaam mana nahi hai. Kundli milan, apni dasha aur sahi muhurat dekhkar faisla karein, aur jaldbazi ki jagah planning se chalein.",
    },
  ],
};

const naamSeGunMilan: Post = {
  slug: "naam-se-gun-milan",
  title: "Gun Milan by Name: Naam Se Milan Kitna Sahi?",
  h1: "Gun Milan by Name – Naam Se Kundli Milan Kaise Hota Hai, Kitna Sahi Hai, aur Kab Use Karein",
  description:
    "Gun milan by name kaise hota hai? Naam ke pehle akshar se rashi-nakshatra, 36 gun, aur iski asli seemayein. Janam tarikh ho to sahi milan free mein karein.",
  keyword: "gun milan by name",
  published: "2026-11-19",
  updated: "2026-12-18",
  intro:
    "Yeh page ek alag sawaal ka jawab deta hai: jab janam samay ya jagah clear na ho, to kya naam se gun milan ho sakta hai — aur us andaze ki hadd kahan hai. Poora 36-gun DOB milan [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) hai; aath kootas ka matlab [kundli milan](/blog/kundli-milan-online-free) mein. Gujarati rashi-akshar / janmakshar wala raasta [janmakshar matching](/blog/janmakshar-matching) par hai. Rishta aaya hai, par ladke ya ladki ka janam samay kisi ko yaad nahi — to ghar mein yahi sawaal uthta hai. Haan, naam se andaza ho sakta hai, aur yeh sadiyon purani paddhati hai, lekin nakshatra-based kootas (Nadi, Gana, Yoni, Tara) bina birth star ke imaandaari se nahi bante.",
  body: [
    { type: "h2", text: "Short answer: naam se gun milan kitna sahi hai?" },
    {
      type: "ul",
      items: [
        "Naam se milan mein har vyakti ke naam ke pehle akshar (syllable) se uska nakshatra aur rashi maan liya jaata hai, phir wahi 36 gun wala Ashtakoot milan kiya jaata hai.",
        "Yeh tabhi sahi hai jab dono ke naam janam nakshatra ke akshar se rakhe gaye hon (namkaran ki parampara se). Aaj zyaadatar naam pasand se rakhe jaate hain, isliye result aksar galat rashi par chal jaata hai.",
        "Naam se Manglik dosha, Lagna, 7th bhaav, Navamsa aur dasha bilkul nahi dekhe ja sakte.",
        "Agar dono ki janam tarikh aur jagah pata hai — samay na bhi pata ho — to woh milan naam se kahin zyaada bharosemand hai. Astrojanta ka [free kundli milan](/matching) isi tarah kaam karta hai. Step-by-step [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) guide mein hai.",
      ],
    },

    { type: "h2", text: "Naam se kundli milan kaise kaam karta hai" },
    {
      type: "p",
      text: "Vedic jyotish mein zodiac ke 27 nakshatra hain, aur har nakshatra ke 4 charan (pada) — kul 108 pada. Har pada ka ek akshar tay hai, jise avakahada chakra ya namakshar chart kehte hain. Paramparik namkaran mein bachche ka naam usi akshar se shuru kiya jaata tha jis pada mein janam ke samay Chandrama tha. Jaise Ashwini nakshatra ke pehle pada ka akshar 'Chu' hai, to us samay paida hue bachche ka naam 'Chu' se rakha jaata tha.",
    },
    {
      type: "p",
      text: "Naam se milan isi chain ko ulta chalata hai: naam ka pehla akshar dekho, chart mein uska pada dhoondho, aur us pada ka nakshatra aur rashi ko vyakti ki Chandra rashi maan lo. Phir dono ke liye 8 koot ke ank jod kar 36 mein se score nikalta hai. Is tarah nikli rashi ko naam rashi kehte hain — yeh janma rashi (janam ke samay Chandrama ki asli rashi) se alag ho sakti hai.",
    },
    {
      type: "ul",
      items: [
        "Janma naam lein, pet name ya school wala spelling nahi. Ghar ke bado se poochein ki namkaran mein kaunsa naam rakha gaya tha.",
        "Akshar ki awaaz dekhein, English spelling nahi. 'Ta' Simha mein ट hai aur Tula mein त; 'Da' Kark mein ड aur Kumbh mein द. Devanagari mein likhkar dekhna sabse saaf hai.",
        "Jahan naam ka akshar do jagah fit ho ya chart mein na mile, wahan result ko anumaan hi samjhein.",
      ],
    },

    { type: "h2", text: "Naam akshar se rashi: compact chart" },
    {
      type: "p",
      text: "Har rashi mein 9 pada aate hain, isliye har rashi ke 9 akshar hain. Yeh North Indian (Hindi panchang) parampara ka chart hai, jise humne kai published namakshar tables se milaya hai. Kuch cells mein regional farak hai — neeche note dekhein.",
    },
    {
      type: "table",
      head: ["Rashi", "Naam ke pehle akshar"],
      rows: [
        ["Mesh", "Chu, Che, Cho, La, Li, Lu, Le, Lo, A (चू चे चो ला ली लू ले लो अ)"],
        ["Vrishabh", "I, U, E, O, Va, Vi, Vu, Ve, Vo (इ उ ए ओ वा वी वू वे वो)"],
        ["Mithun", "Ka, Ki, Ku, Gha, Ng, Chha, Ke, Ko, Ha (का की कू घ ङ छ के को हा)"],
        ["Kark", "Hi, Hu, He, Ho, Da, Di, Du, De, Do (ही हू हे हो डा डी डू डे डो)"],
        ["Simha", "Ma, Mi, Mu, Me, Mo, Ta, Ti, Tu, Te (मा मी मू मे मो टा टी टू टे)"],
        ["Kanya", "To, Pa, Pi, Pu, Sha, Na, Tha, Pe, Po (टो पा पी पू ष ण ठ पे पो)"],
        ["Tula", "Ra, Ri, Ru, Re, Ro, Ta, Ti, Tu, Te (रा री रू रे रो ता ती तू ते)"],
        ["Vrishchik", "To, Na, Ni, Nu, Ne, No, Ya, Yi, Yu (तो ना नी नू ने नो या यी यू)"],
        ["Dhanu", "Ye, Yo, Bha, Bhi, Bhu, Dha, Pha, Dha, Bhe (ये यो भा भी भू धा फा ढा भे)"],
        ["Makar", "Bho, Ja, Ji, Khi, Khu, Khe, Kho, Ga, Gi (भो जा जी खी खू खे खो गा गी)"],
        ["Kumbh", "Gu, Ge, Go, Sa, Si, Su, Se, So, Da (गू गे गो सा सी सू से सो दा)"],
        ["Meen", "Di, Du, Tha, Jha, Na, De, Do, Cha, Chi (दी दू थ झ ञ दे दो चा ची)"],
      ],
    },
    {
      type: "p",
      text: "Regional farak: kuch panchang Shravana nakshatra (Makar) ke akshar Khi, Khu, Khe, Kho ki jagah Ju, Je, Jo, Gha dete hain, aur Uttara Bhadrapada (Meen) ke aakhri pada ko ञ ki jagah 'Da' likhte hain. Tamil aur Telugu parampara ke apne chart hote hain. Apne parivaar ke pandit jo chart use karte hain, wahi follow karein.",
    },

    { type: "h2", text: "8 koot aur naam se kya-kya nikal sakta hai" },
    {
      type: "p",
      text: "Ashtakoot gun milan mein 8 koot hain jinke kul 36 ank hain. Inme se 4 koot dono ki Chandra rashi se, aur 4 dono ke nakshatra se nikalte hain. Naam se dono ka anumaan lag jaata hai, isliye score to ban jaata hai — par har ank utna hi pakka hai jitna woh anumaan.",
    },
    {
      type: "table",
      head: ["Koot", "Ank", "Kis par based", "Naam se?"],
      rows: [
        ["Varna", "1", "Rashi", "Anumaan"],
        ["Vashya", "2", "Rashi", "Anumaan"],
        ["Tara", "3", "Nakshatra", "Anumaan"],
        ["Yoni", "4", "Nakshatra", "Anumaan"],
        ["Graha Maitri", "5", "Rashi ke swami", "Anumaan"],
        ["Gana", "6", "Nakshatra", "Anumaan"],
        ["Bhakoot", "7", "Rashi", "Anumaan"],
        ["Nadi", "8", "Nakshatra", "Anumaan"],
        ["Manglik (Mangal dosha)", "—", "Mangal ka bhaav, Lagna se", "Nahi"],
        ["Lagna, 7th bhaav, Navamsa, dasha", "—", "Janam samay", "Nahi"],
      ],
    },
    {
      type: "p",
      text: "Sabse bhaari koot Nadi (8) aur Bhakoot (7) hain, aur dono naam ke anumaan par hi tike hote hain. Isliye naam se aaya Nadi ya Bhakoot dosha dekhkar rishta todne ka faisla na karein. Inke niyam aur parihar hamari [Nadi dosha](/blog/nadi-dosha), [Bhakoot dosha](/blog/bhakoot-dosha) aur [Gana dosha](/blog/gana-dosha) guides mein detail mein hain. Kitne gun kaafi hain, yeh [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein samjhaya gaya hai.",
    },

    { type: "h2", text: "Naam se milan ki asli seemayein (honest baat)" },
    {
      type: "ul",
      items: [
        "Naam pasand se rakha ho to rashi hi galat: aaj kal zyaadatar naam janam akshar se nahi rakhe jaate. Tab naam rashi aur janma rashi alag hoti hai, aur poora score galat rashi par ban jaata hai.",
        "Ek akshar, kai sambhavna: English spelling mein 'Ta', 'Da', 'Na' jaise akshar do alag rashiyon mein aate hain.",
        "Manglik nahi dikhta: Mangal dosha Lagna se Mangal ke bhaav par depend karta hai, jo naam se pata hi nahi chal sakta.",
        "Baaki kundli gayab: 7th bhaav, Navamsa aur dasha — jo shaadi ke liye bahut maayne rakhte hain — naam se nahi dekhe ja sakte.",
        "Popular websites bhi yahi maanti hain: janam tarikh, samay aur sthaan se kiya gaya milan hi sabse sahi hai; naam wala milan tab ka vikalp hai jab janam vivaran bilkul na ho.",
      ],
    },

    { type: "h2", text: "Kab naam se milan theek hai, kab nahi" },
    {
      type: "ul",
      items: [
        "Theek hai: jab dono mein se kisi ka janam vivaran bilkul pata na ho, aur naam janam akshar se rakha gaya ho — tab yeh ek shuruaati andaaza deta hai.",
        "Behtar vikalp: agar sirf janam samay nahi pata, par tarikh aur jagah pata hai, to naam se milan karne ki zaroorat nahi. Chandrama ek nakshatra mein lagbhag ek din aur ek rashi mein lagbhag dhai din rehta hai, isliye tarikh se zyaadatar din rashi aur nakshatra pakke nikal aate hain.",
        "Na karein: naam wale score ke bharose rishta pakka ya radd karna. Pehle janam vivaran dhoondhne ki koshish karein — hospital record, purani janam patri, ya bado se poochkar.",
      ],
    },

    { type: "h2", text: "Astrojanta par milan kaise karein" },
    {
      type: "p",
      text: "Astrojanta ka [gun milan tool](/matching) naam se nahi, janam vivaran se milan karta hai — kyunki wahi zyaada sahi hai. Dono ke liye naam (sirf pehchaan ke liye), janam tarikh aur janam sthaan daalein; janam samay pata ho to woh bhi. Samay nahi pata to 'time unknown' tick karein — tool us din dopahar 12 baje ke hisaab se Chandrama ki sthiti leta hai. Result mein dono ki Chandra rashi aur nakshatra, 36 mein se score aur aathon koot ke ank alag-alag dikhte hain, saath mein paramparik cautions bhi.",
    },
    {
      type: "p",
      text: "Sirf apni asli Chandra rashi aur nakshatra dekhna ho to [Moon sign calculator](/moon-sign) use karein — isse aap jaan sakte hain ki aapki naam rashi aur janma rashi same hai ya nahi. Poori kundli, Lagna, Manglik aur dasha ke liye [free kundli](/kundli) banayein. Date, time aur place se milan kaise karein, [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) mein hai; 8 koot aur dosha ka overview [kundli milan guide](/blog/kundli-milan-online-free) mein hai.",
    },
  ],
  faqs: [
    {
      q: "Kya naam se gun milan ho sakta hai?",
      a: "Haan. Naam ke pehle akshar se nakshatra aur rashi maan kar 36 gun ka milan kiya jaata hai. Par yeh tabhi sahi hai jab naam janam nakshatra ke akshar se rakha gaya ho; warna yeh sirf anumaan hai.",
    },
    {
      q: "Naam se kundli milan aur janam tarikh se milan mein kya farak hai?",
      a: "Naam se milan mein rashi aur nakshatra ek chart se maan liye jaate hain. Janam tarikh, jagah aur samay se milan mein Chandrama ki asli sthiti calculate hoti hai, isliye woh kahin zyaada sahi hai aur usmein Manglik bhi dekha ja sakta hai.",
    },
    {
      q: "Naam rashi aur janma rashi alag kyun hoti hai?",
      a: "Janma rashi janam ke samay Chandrama ki rashi hai. Naam rashi naam ke pehle akshar se nikalti hai. Agar naam janam akshar se nahi rakha gaya, to dono alag ho sakti hain — aur jyotish mein janma rashi hi maani jaati hai.",
    },
    {
      q: "Janam samay nahi pata to kya karein?",
      a: "Janam tarikh aur jagah se milan karein. Zyaadatar dinon mein isse Chandra rashi aur nakshatra sahi nikal aate hain, jo 36 gun ke liye kaafi hai. Sirf Lagna aur Manglik ke liye samay chahiye hota hai.",
    },
    {
      q: "Kya naam se Manglik dosha pata chal sakta hai?",
      a: "Nahi. Manglik dosha Lagna se Mangal ke bhaav par depend karta hai, jiske liye janam tarikh, samay aur jagah chahiye. Naam se yeh nahi dekha ja sakta.",
    },
    {
      q: "Kya Astrojanta par naam se milan hota hai?",
      a: "Nahi. Astrojanta ka kundli milan janam tarikh aur jagah se hota hai (samay optional), kyunki yeh naam wale anumaan se zyaada sahi hai. Apni sahi rashi jaanne ke liye Moon sign calculator bhi free hai.",
    },
    {
      q: "Gujarati janmakshar se milan isse alag hai kya?",
      a: "Haan, aur woh zyaada bharosemand hai. Janmakshar par rashi aur nakshatra-charan pehle se likhe hote hain, isliye naam ke akshar se anumaan lagane ki zaroorat nahi padti — poori detail [janmakshar matching](/blog/janmakshar-matching) guide mein hai.",
    },
  ],
};

const grahan2027: Post = {
  slug: "grahan-2027",
  title: "Grahan 2027: Surya-Chandra Grahan Dates & Sutak",
  h1: "Grahan 2027 – Surya Grahan aur Chandra Grahan Ki Dates (IST), India Mein Kaun Sa Dikhega, Sutak aur Saral Niyam",
  description:
    "2027 mein 5 grahan, par India mein sirf 2 August ka Surya Grahan dikhega. Sabhi dates IST mein, shehar-wise time, sutak aur shaant, saral niyam yahan jaanein.",
  keyword: "grahan 2027",
  published: "2026-11-19",
  updated: "2026-12-02",
  intro:
    "2027 mein kitne grahan hain, kaun sa India mein dikhega, aur sutak kab lagega? Yeh sawaal har saal ghar-ghar mein poocha jaata hai. Achhi khabar yeh hai ki 2027 mein jawab simple hai: duniya bhar mein 5 grahan hain (2 Surya, 3 Chandra), lekin India mein sirf ek hi asli roop se dikhega — 2 August 2027 ka aanshik Surya Grahan, shaam ke samay. Neeche har grahan ki date IST mein, India mein visibility, 2 August ke shehar-wise timings, sutak ka niyam, aur paramparik niyam diye gaye hain — shaant tareeke se, bina dar ke. Har date humne kam se kam do bharosemand sources (NASA eclipse catalogue, timeanddate.com aur panchang sources) se milaayi hai.",
  body: [
    { type: "h2", text: "Short answer: Grahan 2027 India mein" },
    {
      type: "ul",
      items: [
        "India mein dikhne wala grahan: sirf ek — Somvaar, 2 August 2027 ka Surya Grahan, jo India se aanshik (partial) dikhega. Delhi mein lagbhag 3:53 PM se 5:02 PM IST.",
        "Sutak: sirf 2 August ke Surya Grahan ka, kyunki wahi India mein dikhega. Sutak grahan shuru hone se lagbhag 12 ghante pehle lagta hai aur grahan khatam hone par khatam hota hai.",
        "6 February 2027 ka Surya Grahan (valayakar/annular) India mein nahi dikhega — koi sutak nahi.",
        "21 February, 18 July aur 17 August 2027 ke Chandra Grahan sirf penumbral (upchhaya) hain. Chandrama dikhne mein kaala nahi hota, isliye paramparik roop se inhe grahan nahi maana jaata aur sutak nahi lagta. 17 August wala India se dikhega bhi nahi.",
      ],
    },

    { type: "h2", text: "Grahan 2027 ki saari dates (IST)" },
    {
      type: "table",
      head: ["Tarikh (IST)", "Grahan", "India mein?", "Sutak"],
      rows: [
        ["Shanivaar, 6 Feb 2027", "Surya Grahan (valayakar / annular)", "Nahi dikhega", "Nahi"],
        [
          "Ravivaar, 21 Feb 2027 (subah lagbhag 2:43–6:42 AM)",
          "Chandra Grahan (penumbral / upchhaya)",
          "Chandrama upar hoga, par aankh se farak nahi dikhega",
          "Nahi",
        ],
        [
          "Ravivaar, 18 Jul 2027 (raat lagbhag 9:30 PM)",
          "Chandra Grahan (bahut halka penumbral)",
          "Farak dikhne layak nahi",
          "Nahi",
        ],
        [
          "Somvaar, 2 Aug 2027 (Delhi lagbhag 3:53–5:02 PM)",
          "Surya Grahan (purna/total; India se aanshik)",
          "Haan, aanshik",
          "Haan",
        ],
        ["Mangalvaar, 17 Aug 2027", "Chandra Grahan (penumbral)", "Nahi dikhega", "Nahi"],
      ],
    },
    {
      type: "p",
      text: "18 July wala grahan itna halka hai ki sources mein bhi farak hai: NASA ke catalogue mein yeh penumbral Chandra Grahan hai, jabki timeanddate.com ise 'almost' eclipse kehta hai. Dono hi haalat mein yeh aankh se nahi dikhega aur iska koi sutak nahi.",
    },

    { type: "h2", text: "2 August 2027 Surya Grahan: shehar-wise timings" },
    {
      type: "p",
      text: "Duniya mein yeh purna (total) Surya Grahan hai — poora andhera North Africa aur Middle East ke kuch hisson mein hoga. India mein Chandrama Surya ka sirf ek hissa dhakega, aur grahan suryast se pehle khatam ho jaayega. Uttar India mein Surya ka chhota hissa (Delhi mein lagbhag 8% area) dhakega, jabki Dakshin aur Pashchim India mein zyaada. Grahan ke samay Surya aur Chandrama dono Kark rashi aur Pushya nakshatra mein honge.",
    },
    {
      type: "table",
      head: ["Shehar", "Shuru (sparsh)", "Khatam (moksh)"],
      rows: [
        ["Delhi", "3:53 PM", "5:02 PM"],
        ["Mumbai", "3:47 PM", "5:31 PM"],
        ["Ahmedabad", "3:44 PM", "5:21 PM"],
        ["Jaipur", "3:50 PM", "5:09 PM"],
        ["Lucknow", "4:01 PM", "5:05 PM"],
        ["Kolkata", "4:14 PM", "5:12 PM"],
        ["Hyderabad", "3:58 PM", "5:33 PM"],
        ["Bengaluru", "3:58 PM", "5:43 PM"],
        ["Chennai", "4:02 PM", "5:41 PM"],
      ],
    },
    {
      type: "p",
      text: "Timings IST mein hain aur alag sources mein ek-do minute ka farak ho sakta hai (jaise timeanddate.com Delhi ke liye 3:52/3:53 PM se 5:02/5:03 PM deta hai). Apne shehar ka exact time apne sthaniya panchang se confirm karein.",
    },

    { type: "h2", text: "Sutak kab lagega? (2 August 2027)" },
    {
      type: "p",
      text: "Parampara ke anusaar Surya Grahan ka sutak 4 prahar (lagbhag 12 ghante) pehle aur Chandra Grahan ka 3 prahar (lagbhag 9 ghante) pehle lagta hai, aur grahan khatam hote hi khatam hota hai. Sutak sirf wahan maana jaata hai jahan grahan dikhta hai, aur penumbral Chandra Grahan mein nahi.",
    },
    {
      type: "ul",
      items: [
        "Delhi mein grahan 3:53 PM par shuru hota hai, isliye sutak 2 August ki subah, lagbhag 3–4 AM ke beech se shuru hoga aur 5:02 PM par khatam.",
        "Exact shuruaati samay panchang ke method par depend karta hai: kuch panchang seedhe 12 ghante ginte hain (Delhi lagbhag 3:53 AM), aur kuch us din-raat ki asli lambai se prahar ginte hain (Delhi lagbhag 3:05 AM). Isliye hum ek pakka minute nahi de rahe — apne parivaar ka panchang follow karein.",
        "Bachchon, bujurgon, beemar logon aur garbhvati mahilaon ke liye parampara mein sutak ka niyam kaafi chhota ya dheela rakha gaya hai.",
      ],
    },

    { type: "h2", text: "Grahan ke paramparik niyam (sab optional)" },
    {
      type: "p",
      text: "Yeh niyam aastha aur parampara ke hain; inhe maanna ya na maanna aapki apni marzi hai. Bahut se parivaar inhe shaanti aur dhyan ke samay ki tarah lete hain:",
    },
    {
      type: "ul",
      items: [
        "Grahan ke dauraan jaap, dhyan ya bhajan — jaise Gayatri mantra ya apne isht ka naam.",
        "Sutak mein khana banana ya khana taalna; khane-peene ki cheezon mein tulsi patta daalna.",
        "Grahan ke baad snaan, ghar ki safai aur apni shraddha ke anusaar daan.",
        "Mandir sutak mein band rehte hain aur grahan ke baad khulte hain.",
        "Shubh kaam (sagai, griha pravesh) us din na rakhna. Waise bhi 2027 ki shaadi ki tarikhon ke liye hamari [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) list dekhein.",
      ],
    },

    { type: "h2", text: "Ek niyam jo zaroor maanein: Surya ko seedha na dekhein" },
    {
      type: "p",
      text: "Aanshik Surya Grahan mein bhi Surya ko nangi aankh, dhoop ke chashme, X-ray film ya phone screen se dekhna aankhon ko nuksaan pahuncha sakta hai. Dekhna ho to sirf certified eclipse glasses (ISO 12312-2) use karein, ya pinhole projector se deewar par parchhayi dekhein. Yeh vigyan ki baat hai, aastha ki nahi — aur sabke liye hai.",
    },

    { type: "h2", text: "Garbhvati mahilayein aur grahan: myths aur sach" },
    {
      type: "p",
      text: "Bahut gharon mein garbhvati mahilaon ko grahan mein bahar na nikalne, chaaku-kainchi na chalane ya let kar rehne ko kaha jaata hai. Imaandaari se kahein to aisa koi vaigyanik saboot nahi hai ki grahan ki roshni ya chhaaya garbh mein bachche ko nuksaan karti hai, ya kaatne-chhilne se bachche par nishaan aata hai. Grahan sirf Surya, Prithvi aur Chandrama ki ek seedh hai.",
    },
    {
      type: "ul",
      items: [
        "Agar parivaar ki parampara maanne se mann ko shaanti milti hai, to aaraam karna bilkul theek hai.",
        "Lekin dar ke maare khana-paani ya dawai na chhodein — garbhavastha mein samay par khana, paani aur doctor ki batayi dawai zyaada zaroori hai.",
        "Surya ko seedha na dekhna har kisi ke liye zaroori hai, garbhvati ho ya na ho.",
        "Koi bhi chinta ho to apne doctor se baat karein; grahan ke naam par mehngi puja ya upay ka dabav na lein.",
      ],
    },

    { type: "h2", text: "Kya grahan ka asar rashi par hota hai?" },
    {
      type: "p",
      text: "Jyotish mein maana jaata hai ki grahan jis rashi aur nakshatra mein ho, us rashi walon ke liye woh samay dhyan aur sanyam ka hota hai — 2027 mein India mein dikhne wala grahan Kark rashi, Pushya nakshatra mein hai. Par yeh ek din ki ghatna hai; aapke saal ka asli mood Shani, Guru aur Rahu–Ketu jaise dheemi chaal wale grah banate hain. Uske liye padhein: [saal 2027 ka poora overview](/blog/saal-2027-kaisa-rahega), [Rashifal 2027](/blog/rashifal-2027) aur [Sade Sati 2027](/blog/sade-sati-2027). Apni Chandra rashi nahi pata to [Moon sign calculator](/moon-sign) se dekhein, aur poori jaankari ke liye [free kundli](/kundli) banayein.",
    },
    {
      type: "p",
      text: "Budh (Mercury) ke vakri daur ka alag guide bhi hai: [Budh vakri 2026](/blog/mercury-retrograde-2026) mein teeno daur ki dates aur asar diye gaye hain.",
    },
  ],
  faqs: [
    {
      q: "2027 mein kitne grahan hain?",
      a: "Kul 5: do Surya Grahan (6 February aur 2 August) aur teen Chandra Grahan (21 February, 18 July aur 17 August). Teeno Chandra Grahan sirf penumbral hain.",
    },
    {
      q: "2027 mein India mein kaun sa grahan dikhega?",
      a: "Sirf 2 August 2027 ka Surya Grahan, jo India se aanshik dikhega — Delhi mein lagbhag 3:53 PM se 5:02 PM IST, aur Mumbai, Chennai, Bengaluru jaise shehron mein thoda der tak.",
    },
    {
      q: "2 August 2027 ke Surya Grahan ka sutak kab lagega?",
      a: "Grahan shuru hone se lagbhag 12 ghante pehle, yaani Delhi mein 2 August ki subah lagbhag 3–4 AM ke beech, aur grahan khatam hone (Delhi lagbhag 5:02 PM) par khatam. Exact minute panchang ke method par depend karta hai.",
    },
    {
      q: "Kya penumbral Chandra Grahan mein sutak lagta hai?",
      a: "Nahi. Penumbral (upchhaya) Chandra Grahan mein Chandrama dikhne mein kaala nahi hota, isliye paramparik panchang ise grahan nahi maante aur sutak nahi lagta.",
    },
    {
      q: "Kya grahan garbhvati mahilaon ke liye khatarnak hai?",
      a: "Aisa koi vaigyanik saboot nahi hai ki grahan garbh mein bachche ko nuksaan karta hai. Paramparik niyam maanna aapki marzi hai, par khana, paani aur dawai na chhodein, aur Surya ko seedha bilkul na dekhein.",
    },
    {
      q: "Surya Grahan ko kaise dekhein?",
      a: "Sirf certified eclipse glasses (ISO 12312-2) ya pinhole projector se. Dhoop ka chashma, X-ray film ya phone screen surakshit nahi hain, chahe Surya ka chhota hissa hi dhaka ho.",
    },
  ],
};

const grihaPraveshMuhurat2027: Post = {
  slug: "griha-pravesh-muhurat-2027",
  title: "Griha Pravesh Muhurat 2027: Month-wise 45 Dates",
  h1: "Griha Pravesh Muhurat 2027 – Naye Ghar Mein Pravesh Ki 45 Shubh Tarikhein, Month-wise Time ke Saath",
  description:
    "Griha Pravesh Muhurat 2027: 45 shubh tarikhein, month-wise time, nakshatra aur tithi ke saath. Kharmas, Shukra-Guru asta aur Jul–Oct ka gap bhi saaf samjhaya.",
  keyword: "griha pravesh muhurat 2027",
  published: "2026-11-20",
  updated: "2026-11-20",
  intro:
    "2027 mein griha pravesh ke liye New Delhi ke panchang ke hisaab se kul 45 shubh din hain — sabse zyaada March (10), May (8) aur November (8) mein, aur July se October tak ek bhi nahi. Neeche har mahine ki tarikh, muhurat ka samay (IST), nakshatra aur tithi di gayi hai, taaki aap shifting, packers aur chhutti pehle se plan kar sakein. Saari tarikhein humne Drik Panchang (New Delhi, North Indian panchang) se li hain aur ek doosre independent panchang se ek-ek karke milaayi hain.",
  body: [
    { type: "h2", text: "Short answer: Griha Pravesh 2027 kab kar sakte hain?" },
    {
      type: "table",
      head: ["Mahina", "Shubh tarikhein", "Kitne din"],
      rows: [
        ["January", "1", "1"],
        ["February", "10, 11, 15, 22, 24, 25, 27", "7"],
        ["March", "3, 4, 10, 11, 15, 22, 24, 26, 27, 31", "10"],
        ["April", "1", "1"],
        ["May", "7, 8, 15, 17, 20, 21, 24, 31", "8"],
        ["June", "5, 14, 16, 21, 26", "5"],
        ["July – October", "Koi muhurat nahi", "0"],
        ["November", "1, 4, 5, 10, 11, 12, 15, 22", "8"],
        ["December", "2, 8, 9, 13, 22", "5"],
      ],
    },
    {
      type: "p",
      text: "Weekend chahiye? 2027 mein sirf Shanivaar wale din milte hain — 27 February, 27 March, 8 May, 15 May, 5 June aur 26 June — kyunki griha pravesh paramparik roop se Ravivaar aur Mangalvaar ko nahi kiya jaata.",
    },

    { type: "h2", text: "Griha Pravesh Muhurat 2027: month-wise tarikh aur samay" },
    {
      type: "p",
      text: "Samay New Delhi ke liye IST mein hai. Panchang ka din sunrise se agle sunrise tak chalta hai, isliye kai muhurat raat se agli subah tak jaate hain — jaise '10:43 PM – 16 Feb, 6:59 AM'. Doosre panchang mein ek-do minute ka farak normal hai. * wali tarikhein kharmas mein padti hain (neeche dekhein).",
    },
    { type: "h3", text: "Griha Pravesh Muhurat January 2027 (1 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [["1 Jan (Shukravaar) *", "1:09 PM – 5:29 PM", "Chitra", "Dashami"]],
    },
    { type: "h3", text: "Griha Pravesh Muhurat February 2027 (7 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["10 Feb (Budhvaar)", "11 Feb, 3:04 AM – 7:03 AM", "Uttara Bhadrapada, Revati", "Panchami"],
        ["11 Feb (Guruvaar)", "7:03 AM – 12 Feb, 3:18 AM", "Revati", "Panchami"],
        ["15 Feb (Somvaar)", "10:43 PM – 16 Feb, 6:59 AM", "Rohini, Mrigashira", "Dashami"],
        ["22 Feb (Somvaar)", "11:54 AM – 23 Feb, 6:53 AM", "Uttara Phalguni", "Dwitiya, Tritiya"],
        ["24 Feb (Budhvaar)", "8:39 PM – 25 Feb, 6:51 AM", "Chitra", "Panchami"],
        ["25 Feb (Guruvaar)", "6:51 AM – 9:32 AM", "Chitra", "Panchami"],
        ["27 Feb (Shanivaar)", "11:39 AM – 9:54 PM", "Anuradha", "Saptami"],
      ],
    },
    { type: "h3", text: "Griha Pravesh Muhurat March 2027 (10 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["3 Mar (Budhvaar)", "10:34 PM – 4 Mar, 6:44 AM", "Uttara Ashadha", "Ekadashi"],
        ["4 Mar (Guruvaar)", "6:44 AM – 7:24 AM", "Uttara Ashadha", "Dwadashi, Ekadashi"],
        ["10 Mar (Budhvaar)", "6:37 AM – 11 Mar, 6:36 AM", "Uttara Bhadrapada, Revati", "Dwitiya, Tritiya"],
        ["11 Mar (Guruvaar)", "6:36 AM – 11:19 AM", "Revati", "Tritiya"],
        ["15 Mar (Somvaar) *", "6:31 AM – 10:50 AM", "Rohini, Mrigashira", "Saptami"],
        ["22 Mar (Somvaar) *", "4:13 PM – 8:45 PM", "Uttara Phalguni", "Pratipada"],
        ["24 Mar (Budhvaar) *", "6:21 AM – 7:25 PM", "Chitra", "Dwitiya, Tritiya"],
        ["26 Mar (Shukravaar) *", "8:35 PM – 27 Mar, 6:17 AM", "Anuradha", "Panchami"],
        ["27 Mar (Shanivaar) *", "6:17 AM – 1:33 PM", "Anuradha", "Panchami"],
        ["31 Mar (Budhvaar) *", "10:16 PM – 1 Apr, 6:12 AM", "Uttara Ashadha", "Dashami"],
      ],
    },
    { type: "h3", text: "Griha Pravesh Muhurat April 2027 (1 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [["1 Apr (Guruvaar) *", "6:12 AM – 9:25 AM", "Uttara Ashadha", "Dashami"]],
    },
    { type: "h3", text: "Griha Pravesh Muhurat May 2027 (8 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["7 May (Shukravaar)", "11:42 PM – 8 May, 5:35 AM", "Rohini", "Dwitiya"],
        ["8 May (Shanivaar)", "Poora din (5:35 AM – agle din 5:35 AM)", "Rohini, Mrigashira", "Dwitiya, Tritiya"],
        ["15 May (Shanivaar)", "12:00 PM – 16 May, 5:30 AM", "Uttara Phalguni", "Dashami, Ekadashi"],
        ["17 May (Somvaar)", "4:28 PM – 18 May, 5:29 AM", "Chitra", "Trayodashi"],
        ["20 May (Guruvaar)", "4:28 PM – 21 May, 5:27 AM", "Anuradha", "Pratipada"],
        ["21 May (Shukravaar)", "5:27 AM – 2:51 PM", "Anuradha", "Pratipada"],
        ["24 May (Somvaar)", "10:58 PM – 25 May, 5:26 AM", "Uttara Ashadha", "Panchami"],
        [
          "31 May (Somvaar)",
          "Poora din (5:24 AM – agle din 5:24 AM)",
          "Uttara Bhadrapada, Revati",
          "Dashami, Ekadashi",
        ],
      ],
    },
    { type: "h3", text: "Griha Pravesh Muhurat June 2027 (5 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["5 Jun (Shanivaar)", "9:58 PM – 6 Jun, 4:36 AM", "Mrigashira", "Dwitiya"],
        ["14 Jun (Somvaar)", "5:23 AM – 5:28 PM", "Chitra", "Ekadashi"],
        ["16 Jun (Budhvaar)", "7:44 PM – 17 Jun, 3:20 AM", "Anuradha", "Trayodashi"],
        ["21 Jun (Somvaar)", "Poora din (5:24 AM – agle din 5:24 AM)", "Uttara Ashadha", "Dwitiya, Tritiya"],
        ["26 Jun (Shanivaar)", "7:22 PM – 9:51 PM", "Uttara Bhadrapada", "Saptami"],
      ],
    },
    { type: "h3", text: "Griha Pravesh Muhurat November 2027 (8 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["1 Nov (Somvaar)", "6:33 AM – 9:57 AM", "Anuradha", "Tritiya"],
        ["4 Nov (Guruvaar)", "9:37 PM – 5 Nov, 6:36 AM", "Uttara Ashadha", "Saptami"],
        ["5 Nov (Shukravaar)", "6:36 AM – 6:19 PM", "Uttara Ashadha", "Saptami"],
        ["10 Nov (Budhvaar)", "6:39 AM – 9:11 AM", "Uttara Bhadrapada", "Ekadashi"],
        ["11 Nov (Guruvaar)", "10:07 AM – 12 Nov, 6:41 AM", "Revati", "Trayodashi"],
        ["12 Nov (Shukravaar)", "6:41 AM – 7:55 AM", "Revati", "Trayodashi"],
        ["15 Nov (Somvaar)", "7:05 AM – 16 Nov ki subah tak", "Rohini", "Dwitiya"],
        ["22 Nov (Somvaar)", "8:43 PM – 23 Nov, 6:50 AM", "Uttara Phalguni", "Dashami"],
      ],
    },
    { type: "h3", text: "Griha Pravesh Muhurat December 2027 (5 din)" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["2 Dec (Guruvaar)", "1:43 PM – 3 Dec, 2:29 AM", "Uttara Ashadha", "Panchami"],
        ["8 Dec (Budhvaar)", "7:01 AM – 9 Dec, 7:02 AM", "Uttara Bhadrapada, Revati", "Dashami, Ekadashi"],
        ["9 Dec (Guruvaar)", "7:02 AM – 5:27 PM", "Revati", "Ekadashi"],
        ["13 Dec (Somvaar)", "9:38 PM – 14 Dec, 7:05 AM", "Mrigashira", "Pratipada"],
        ["22 Dec (Budhvaar) *", "7:10 AM – 23 Dec, 12:09 AM", "Chitra", "Dashami"],
      ],
    },

    { type: "h2", text: "Kharmas wali tarikhein (*): kya karein?" },
    {
      type: "p",
      text: "Drik Panchang griha pravesh ke liye mukhya roop se chandra maas, nakshatra, tithi aur vaar dekhta hai, isliye kuch tarikhein kharmas mein bhi aa jaati hain. Bahut se North Indian parivaar kharmas (jab Surya Dhanu ya Meen rashi mein ho) mein griha pravesh nahi karte. Aapka parivaar yeh niyam maanta hai to * wali tarikhein chhod dein:",
    },
    {
      type: "ul",
      items: [
        "Dhanu kharmas: 16 December 2026 (lagbhag 10:30 AM) se 14 January 2027 (raat lagbhag 9:15 PM) tak — isme 1 January 2027 aata hai.",
        "Meen kharmas: 15 March 2027 (subah lagbhag 7:05 AM) se 14 April 2027 tak — isme 15, 22, 24, 26, 27, 31 March aur 1 April aate hain. 15 March ko kharmas muhurat ke beech shuru hota hai.",
        "Agla Dhanu kharmas: 16 December 2027 (shaam) se — isme 22 December 2027 aata hai.",
        "Kharmas na maanne wale parivaar ke liye yeh tarikhein panchang ke hisaab se shubh hi hain. Yeh family parampara ka faisla hai, sahi-galat ka nahi.",
      ],
    },

    { type: "h2", text: "July se October 2027 tak griha pravesh kyun nahi?" },
    {
      type: "ul",
      items: [
        "Chandra maas: griha pravesh paramparik roop se Magh, Phalgun, Vaishakh, Jyeshtha, Kartik aur Margashirsha mein hota hai. Ashadh, Shravan, Bhadrapad aur Ashwin (lagbhag 4 July – 29 October 2027) griha pravesh ke maheene nahi maane jaate. Isi wajah se 8 January – 6 February (Paush) aur 7 April – 6 May (Chaitra) mein bhi muhurat nahi hai.",
        "Shukra asta: lagbhag 17 July se 12 September 2027 tak Shukra asta (aur uske aage-peeche ke din) hai.",
        "Guru asta: August–September 2027 mein Guru bhi asta rahega, lagbhag 15 September tak.",
        "Isliye June ki aakhri tarikh 26 June (Shanivaar) hai aur uske baad seedha 1 November (Somvaar). Agar aapka possession ya lease isi beech hai, to shifting kar lein aur vidhi-vat griha pravesh November mein rakhein — bahut se parivaar aisa hi karte hain.",
      ],
    },

    { type: "h2", text: "Griha pravesh muhurat kaise chuna jaata hai?" },
    {
      type: "ul",
      items: [
        "Nakshatra: Rohini, Mrigashira, Uttara Phalguni, Chitra, Anuradha, Uttara Ashadha, Uttara Bhadrapada aur Revati sabse zyaada liye jaate hain — upar ki har tarikh inhi mein se kisi mein hai.",
        "Tithi: Rikta tithi (Chaturthi, Navami, Chaturdashi) aur Amavasya taali jaati hai.",
        "Vaar: Ravivaar aur Mangalvaar taale jaate hain.",
        "Maas aur grah: upar bataye chandra maas, aur Shukra-Guru asta ke din chhode jaate hain.",
        "Nayi building (apoorva griha pravesh) ke liye yeh niyam sabse sakht maane jaate hain. Kiraye ke ghar mein shifting ke liye kai parivaar sirf ek shubh din aur saadi pooja kaafi maante hain.",
      ],
    },

    { type: "h2", text: "Apne liye best tarikh kaise chunein (practical tips)" },
    {
      type: "ul",
      items: [
        "Pehle practical cheezein: possession letter, bijli-paani connection, painting aur packers ki date. Inke baad bachi tarikhon mein se muhurat chunein.",
        "Lambi window wale din chunein (jaise 22 Feb, 10 Mar, 8 May, 31 May, 21 June, 11 Nov, 8 Dec), taaki traffic ya der hone par bhi samay haath mein rahe.",
        "Doosre shehar mein hain to tarikh aam taur par wahi rehti hai, par samay kuch minute khisak sakta hai — apne sthaniya panchang ya purohit se time confirm karein.",
        "Agar aapke liye janm rashi ya Chandra bal bhi dekhna zaroori hai, to apni [Moon sign](/moon-sign) nikaal kar purohit ko batayein, ya [free kundli](/kundli) bana kar rakhein.",
        "Kisi bhi sawal ke liye hamare [AI astrologer](/ai-astrologer) se Hindi ya Hinglish mein free pooch sakte hain.",
      ],
    },

    { type: "h2", text: "Shaadi ke baad naya ghar? Pehle yeh dekh lein" },
    {
      type: "p",
      text: "Bahut se parivaar shaadi aur naye ghar ki planning ek saath karte hain. Shaadi ki tarikhon ke liye [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) dekhein, aur rishta pakka karne se pehle [kundli milan](/matching) free mein karein. 2027 aapke liye kaisa rahega, yeh [saal 2027 overview](/blog/saal-2027-kaisa-rahega) aur [Rashifal 2027](/blog/rashifal-2027) mein padhein. Grahan ke din bhi log shubh kaam taalte hain — 2027 ki dates [Grahan 2027](/blog/grahan-2027) mein hain (2 August ka Surya Grahan waise bhi muhurat-free period mein hai).",
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Yeh tarikhein New Delhi ke liye Drik Panchang ki general griha pravesh list par aadharit hain aur ek doosre panchang se milaayi gayi hain. Alag sampradaay, South Indian panchang aur doosre shehar mein tarikh ya samay badal sakta hai. Muhurat aastha ka vishay hai — ghar ki khushi aapke parivaar se banti hai, kisi ek tarikh se nahi. Final tarikh tay karne se pehle apne purohit ya sthaniya panchang se confirm karein. Hum koi pooja, ratna ya upay nahi bechte.",
    },
  ],
  faqs: [
    {
      q: "2027 mein griha pravesh ke kitne shubh muhurat hain?",
      a: "New Delhi ke Drik Panchang ke hisaab se 45: January 1, February 7, March 10, April 1, May 8, June 5, November 8 aur December 5. July se October tak koi muhurat nahi hai.",
    },
    {
      q: "January 2027 mein griha pravesh muhurat kab hai?",
      a: "Sirf 1 January 2027 (Shukravaar), dopahar lagbhag 1:09 PM se 5:29 PM. Yeh Dhanu kharmas mein aata hai, isliye kharmas maanne wale parivaar February ki tarikhon (10, 11, 15, 22, 24, 25, 27) ka intezaar karte hain.",
    },
    {
      q: "February 2027 mein griha pravesh ki sabse achhi date kaun si hai?",
      a: "February mein 7 din hain: 10, 11, 15, 22, 24, 25 aur 27. Weekend ke liye 27 February (Shanivaar, 11:39 AM – 9:54 PM) hai, aur lambi window ke liye 22 February (11:54 AM se agli subah tak).",
    },
    {
      q: "July, August, September, October 2027 mein griha pravesh kyun nahi hai?",
      a: "Yeh Ashadh, Shravan, Bhadrapad aur Ashwin ke maheene hain jo griha pravesh ke liye nahi maane jaate, aur isi beech Shukra (lagbhag 17 July – 12 September) aur Guru (August–September) asta bhi hain. Agla muhurat 1 November 2027 ko hai.",
    },
    {
      q: "Kya kiraye ke ghar mein shift hone ke liye bhi muhurat chahiye?",
      a: "Poori vidhi wala griha pravesh aam taur par apne kharide ya banwaye ghar ke liye hota hai. Kiraye ke ghar ke liye bahut se parivaar upar ki list se koi shubh din aur ek saadi pooja kaafi maante hain — yeh aapki parampara par hai.",
    },
    {
      q: "Kya yeh tarikhein har shehar ke liye same hain?",
      a: "India ke zyaadatar shehron mein tarikhein wahi rehti hain, bas samay kuch minute aage-peeche ho sakta hai. Videsh mein tarikh bhi ek din badal sakti hai. Isliye final time apne sthaniya panchang se confirm karein.",
    },
  ],
};

const mundanMuhurat2027: Post = {
  slug: "mundan-muhurat-2027",
  title: "Mundan Muhurat 2027: 18 Shubh Dates, Month-wise",
  h1: "Mundan Muhurat 2027 – Bachche Ke Mundan Sanskar Ki Shubh Tarikhein aur Samay, Month-wise",
  description:
    "Mundan Muhurat 2027: Jan–July ki 18 shubh tarikhein, samay, nakshatra aur tithi ke saath. Aug–Dec mein muhurat kyun nahi aur lists mein farak kyun, sab yahan.",
  keyword: "mundan muhurat 2027",
  published: "2026-11-21",
  updated: "2026-11-21",
  intro:
    "2027 mein bachche ke mundan (chudakarana) ke liye New Delhi ke hisaab se 18 shubh din hain — 20 January se 12 July ke beech; August se December 2027 tak koi mundan muhurat nahi hai. Neeche har mahine ki tarikh, samay (IST), nakshatra aur tithi di gayi hai. Internet par 2027 ki mundan lists mein 24 se 44 tak alag-alag tarikhein dikhti hain, isliye humne sirf wahi din rakhe hain jo Drik Panchang (New Delhi) ki din-wise mundan muhurat aur ek doosre independent panchang — dono mein milte hain.",
  body: [
    { type: "h2", text: "Short answer: Mundan Muhurat 2027" },
    {
      type: "table",
      head: ["Mahina", "Shubh tarikhein", "Kitne din"],
      rows: [
        ["January", "20", "1"],
        ["February", "1, 8, 11, 19, 25", "5"],
        ["March", "10, 11", "2"],
        ["April", "30", "1"],
        ["May", "12, 31", "2"],
        ["June", "2, 7, 14, 23, 24", "5"],
        ["July", "5, 12", "2"],
        ["August – December", "Koi muhurat nahi", "0"],
      ],
    },
    {
      type: "p",
      text: "Sabse saaf (bina kisi chhote dosh ke) samay 2, 7 aur 14 June ko hain. Weekend par koi tarikh nahi, kyunki mundan paramparik roop se sirf Somvaar, Budhvaar, Guruvaar aur Shukravaar ko kiya jaata hai.",
    },

    { type: "h2", text: "Mundan Muhurat 2027: month-wise tarikh aur samay" },
    {
      type: "p",
      text: "Samay New Delhi ke liye IST mein hai, Rahu kaal hata kar. Mundan din mein hi kiya jaata hai, isliye har window subah se shaam ke beech hai. ★ = Drik Panchang ke hisaab se bilkul shubh (bina dosh) hissa; baaki windows ko Drik 'mixed' maanta hai, yaani muhurat theek hai par lagna mein koi chhota dosh hai. † = jyeshth (pehli) santaan ke liye neeche wala niyam dekhein.",
    },
    { type: "h3", text: "Mundan Muhurat January 2027" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [["20 Jan (Budhvaar)", "10:07 AM – 11:32 AM, 1:52 PM – 3:03 PM", "Mrigashira", "Shukla Trayodashi"]],
    },
    { type: "h3", text: "Mundan Muhurat February 2027" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["1 Feb (Somvaar)", "9:52 AM – 10:45 AM, 12:20 PM – 1:11 PM", "Jyeshtha", "Krishna Ekadashi"],
        ["8 Feb (Somvaar)", "9:50 AM – 10:17 AM, 11:52 AM – 1:48 PM", "Shatabhisha", "Shukla Dwitiya"],
        ["11 Feb (Guruvaar)", "8:40 AM – 10:05 AM, 11:40 AM – 1:36 PM", "Revati", "Shukla Panchami"],
        ["19 Feb (Shukravaar)", "8:09 AM – 9:34 AM", "Pushya", "Shukla Trayodashi"],
        ["25 Feb (Guruvaar)", "10:45 AM – 12:41 PM", "Swati", "Krishna Panchami"],
      ],
    },
    { type: "h3", text: "Mundan Muhurat March 2027" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["10 Mar (Budhvaar)", "10:52 AM – 11:50 AM", "Revati", "Shukla Dwitiya"],
        ["11 Mar (Guruvaar)", "6:50 AM – 8:15 AM, 9:50 AM – 10:30 AM", "Revati", "Shukla Tritiya"],
      ],
    },
    { type: "h3", text: "Mundan Muhurat April 2027" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [["30 Apr (Shukravaar)", "5:38 PM – 6:55 PM", "Dhanishta", "Krishna Dashami"]],
    },
    { type: "h3", text: "Mundan Muhurat May 2027" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["12 May (Budhvaar)", "5:47 AM – 11:22 AM", "Pushya", "Shukla Saptami"],
        ["31 May (Somvaar) †", "1:20 PM – 3:36 PM", "Revati", "Krishna Ekadashi"],
      ],
    },
    { type: "h3", text: "Mundan Muhurat June 2027" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["2 Jun (Budhvaar) †", "8:28 AM – 8:45 AM ★, 9:55 AM – 10:55 AM ★", "Ashwini", "Krishna Trayodashi"],
        ["7 Jun (Somvaar) †", "5:23 AM – 7:07 AM ★, 8:51 AM – 10:35 AM", "Punarvasu", "Shukla Tritiya"],
        ["14 Jun (Somvaar) †", "5:23 AM – 7:07 AM ★", "Chitra", "Shukla Ekadashi"],
        ["23 Jun (Budhvaar)", "3:42 PM – 4:15 PM", "Dhanishta", "Krishna Panchami"],
        ["24 Jun (Guruvaar)", "5:24 AM – 7:08 AM, 3:53 PM – 4:21 PM", "Dhanishta, Shatabhisha", "Krishna Panchami"],
      ],
    },
    { type: "h3", text: "Mundan Muhurat July 2027" },
    {
      type: "table",
      head: ["Tarikh", "Muhurat (IST, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["5 Jul (Somvaar)", "5:28 AM – 7:13 AM, 1:18 PM – 3:38 PM", "Punarvasu, Pushya", "Shukla Dwitiya"],
        ["12 Jul (Somvaar)", "12:51 PM – 3:10 PM, 5:29 PM – 7:22 PM", "Swati", "Shukla Dashami"],
      ],
    },

    { type: "h2", text: "Alag websites par alag mundan dates kyun dikhti hain?" },
    {
      type: "p",
      text: "Mundan muhurat ke niyam vivah ya griha pravesh se zyaada baarik hain, aur har panchang inhe thoda alag tareeke se lagata hai. Isi wajah se 2027 ki lists mein kahin 24, kahin 38 aur kahin 44 din milte hain:",
    },
    {
      type: "ul",
      items: [
        "Kuch panchang solar maas (Surya ki rashi) dekhte hain, kuch chandra maas (Chaitra, Vaishakh, Magh, Phalgun aadi). Drik Panchang solar maas leta hai.",
        "Kuch lists lagna (us samay udit rashi) aur Rahu kaal check nahi karti, isliye unme raat ya poore din ki windows aa jaati hain — jabki mundan raat mein nahi kiya jaata.",
        "Kuch lists November–December mein bhi dates deti hain; Drik Panchang aur zyaadatar granth-aadharit panchang dakshinayan aur Chaturmas mein mundan nahi rakhte.",
        "Hamari list mein sirf woh 18 din hain jo Drik Panchang ki din-wise muhurat aur ek doosre panchang (jo wahi lagna-niyam lagata hai) — dono mein hain. Jo din sirf ek source mein the, woh humne chhod diye.",
      ],
    },

    { type: "h2", text: "August se December 2027 tak mundan kyun nahi?" },
    {
      type: "ul",
      items: [
        "Mundan ke liye Surya ka Makar, Kumbh, Mesh, Vrishabh ya Mithun rashi mein hona (uttarayan, Meen chhod kar) achha maana jaata hai. Mid-July ke baad Surya Karka mein jaata hai aur dakshinayan shuru hota hai, saath hi Chaturmas bhi.",
        "Isi niyam se 1–14 January (Surya Dhanu mein) aur lagbhag 15 March – 14 April (Surya Meen mein, kharmas) mein bhi mundan muhurat nahi hai.",
        "Drik Panchang mein 12 July 2027 ke baad poore saal koi mundan muhurat nahi hai. Agla mauka Makar Sankranti (January 2028) ke baad.",
      ],
    },

    { type: "h2", text: "Mundan ki umar aur kuch zaroori niyam" },
    {
      type: "ul",
      items: [
        "Umar: Drik Panchang ke anusaar ladke ka mundan aam taur par teesre, paanchve ya saatve saal mein, aur ladki ka sam (even) saal mein hota hai. Zyaadatar parivaar apni kul-parampara ya mandir ki riti maante hain — wahi sabse upar hai.",
        "† Jyeshth santaan: jab Surya Vrishabh rashi mein ho (15 May 12:24 PM se 15 June 7:00 PM, 2027), tab pehli santaan ka mundan nahi kiya jaata. Isliye pehle bachche ke liye 31 May, 2, 7 aur 14 June ki jagah doosri tarikh chunein.",
        "Agar maa paanch mahine se zyaada garbhvati ho, to 5 saal se chhote bachche ka mundan taalne ki parampara hai.",
        "Bachche ki Chandra rashi se Chandra bal aur tara bal bhi dekha jaata hai. Bachche ki [Moon sign](/moon-sign) nikaal kar purohit ko batayein, ya uski [free kundli](/kundli) bana lein.",
      ],
    },

    { type: "h2", text: "Practical tips: tarikh kaise chunein" },
    {
      type: "ul",
      items: [
        "Pehle tay karein ki mundan ghar par hoga ya kisi mandir/teerth par — mandir ki bheed aur safar ke hisaab se tarikh chunein.",
        "Chhote bachchon ke liye subah ki windows (jaise 12 May 5:47 AM se, 7 aur 14 June 5:23 AM se) aasaan rehti hain — garmi aur neend dono ke hisaab se.",
        "Doosre shehar mein tarikh aam taur par wahi rehti hai, par lagna badalne se samay kuch minute aage-peeche ho sakta hai. Final samay apne purohit ya sthaniya panchang se confirm karein.",
        "Saaf blade, hygiene aur baad mein halka antiseptic ya doctor ki salah — bachche ki tvacha naazuk hoti hai.",
        "Koi sawal ho to hamare [AI astrologer](/ai-astrologer) se Hindi ya Hinglish mein free pooch sakte hain.",
      ],
    },

    { type: "h2", text: "2027 ke aur shubh muhurat" },
    {
      type: "p",
      text: "Naye ghar ki planning hai to [Griha Pravesh Muhurat 2027](/blog/griha-pravesh-muhurat-2027) dekhein, aur parivaar mein shaadi hai to [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) aur free [kundli milan](/matching). 2027 ke grahan ki dates [Grahan 2027](/blog/grahan-2027) mein hain, aur saal kaisa rahega yeh [saal 2027 overview](/blog/saal-2027-kaisa-rahega) mein.",
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Yeh tarikhein New Delhi ke liye Drik Panchang ki din-wise mundan muhurat par aadharit hain aur ek doosre panchang se milaayi gayi hain. Alag sampradaay, kul-parampara ya South Indian panchang mein tarikhein alag ho sakti hain. Muhurat aastha ka vishay hai; bachche ki sehat aur aaraam sabse pehle. Final tarikh apne purohit ya sthaniya panchang se confirm karein. Hum koi pooja, ratna ya upay nahi bechte.",
    },
  ],
  faqs: [
    {
      q: "2027 mein mundan ke kitne shubh muhurat hain?",
      a: "New Delhi ke liye 18: January 20; February 1, 8, 11, 19, 25; March 10, 11; April 30; May 12, 31; June 2, 7, 14, 23, 24; July 5, 12. August se December tak koi nahi.",
    },
    {
      q: "February 2027 mein mundan muhurat kab hai?",
      a: "February mein 5 din hain: 1, 8, 11, 19 aur 25. Lambi windows 8 February (11:52 AM – 1:48 PM) aur 11 February (8:40–10:05 AM, 11:40 AM – 1:36 PM) ko hain.",
    },
    {
      q: "Kya November ya December 2027 mein mundan kar sakte hain?",
      a: "Drik Panchang ke anusaar nahi — 12 July ke baad Surya dakshinayan mein hai aur Chaturmas bhi, isliye 2027 mein agla mundan muhurat nahi hai. Kuch websites November–December ki dates deti hain, par woh alag (dheele) niyam lagati hain.",
    },
    {
      q: "Mundan kis umar mein karna chahiye?",
      a: "Paramparik roop se ladke ka teesre, paanchve ya saatve saal mein aur ladki ka sam saal mein. Lekin bahut se parivaar pehle saal mein hi ya kul-devta ke sthaan par apni riti se karte hain — parivaar ki parampara ko pehle rakhein.",
    },
    {
      q: "Pehle bachche ke mundan mein kya alag dhyan rakhein?",
      a: "Jyeshth santaan ka mundan Surya ke Vrishabh rashi mein rehte (15 May – 15 June 2027) nahi kiya jaata. Isliye pehle bachche ke liye 31 May aur 2, 7, 14 June chhod kar baaki tarikhein dekhein.",
    },
    {
      q: "Internet par har jagah alag mundan dates kyun hain?",
      a: "Koi panchang solar maas dekhta hai, koi chandra maas; kuch lagna aur Rahu kaal check karte hain, kuch nahi. Isliye 2027 ki lists 24 se 44 din tak dikhati hain. Hamari list sirf woh din rakhti hai jo Drik Panchang aur ek doosre panchang dono mein hain.",
    },
  ],
};

const rashiKaisePataKare: Post = {
  slug: "rashi-kaise-pata-kare",
  title: "Rashi Kaise Pata Kare? Date of Birth Se Guide",
  h1: "Rashi Kaise Pata Kare – Date of Birth Se Apni Asli (Chandra) Rashi Jaanne Ka Sahi Tareeka",
  description:
    "Apni rashi kaise pata kare? Date of birth, time aur jagah se Chandra rashi turant jaanein, bina time ke kya karein, aur naam wali rashi alag kyun aati hai.",
  keyword: "rashi kaise pata kare",
  published: "2026-11-22",
  updated: "2026-12-04",
  intro:
    "Aapki asli rashi woh hai jisme aapke janm ke samay Chandrama tha — isse Chandra rashi (Moon sign) kehte hain, aur Bharat mein rashifal, gun milan aur Sade Sati sab isi se dekhe jaate hain. Ise pakka jaanne ke liye teen cheezein chahiye: janm tithi (date of birth), janm ka samay aur janm sthan — ye daal kar hamare free [Moon sign calculator](/moon-sign) mein ek minute mein rashi aur nakshatra mil jaate hain. Neeche samjhaya hai ki sirf date se rashi kab sahi nikalti hai, time na pata ho to kya karein, aur naam ya akhbaar wali rashi aksar alag kyun aati hai.",
  body: [
    { type: "h2", text: "Short answer: apni rashi kaise pata karein" },
    {
      type: "ul",
      items: [
        "Janm tithi, janm ka samay aur janm sthan ek jagah likh lein (birth certificate ya hospital record se samay sabse bharosemand hai).",
        "Free [Moon sign calculator](/moon-sign) mein ye details daalein — aapko Chandra rashi, nakshatra aur pada milenge.",
        "Samay nahi pata? Usi tarikh ke saath ek baar 12:01 AM aur ek baar 11:59 PM daal kar dekhein. Dono baar ek hi rashi aaye, to wahi aapki rashi hai.",
        "Dono baar alag rashi aaye, to us din Chandrama ne rashi badli thi — tab 'subah ya shaam', 'school se pehle' jaisi family yaadon se samay ka andaza lagayein.",
      ],
    },

    { type: "h2", text: "Rashi teen tarah ki hoti hai — kaun si 'aapki' hai?" },
    {
      type: "table",
      head: ["Rashi", "Kya hai", "Kahan kaam aati hai"],
      rows: [
        [
          "Chandra rashi (Moon sign)",
          "Janm ke samay Chandrama jis rashi mein tha",
          "Rashifal, gun milan, Sade Sati, naamakshar — Bharat mein 'meri rashi' ka matlab yahi",
        ],
        [
          "Surya rashi (Sun sign)",
          "Janm ke samay Surya jis rashi mein tha",
          "Akhbaar aur Western horoscope zyaadatar isi ko 'sign' kehte hain",
        ],
        [
          "Lagna (Ascendant)",
          "Janm ke pal poorab mein udit hoti rashi",
          "Kundli ke 12 bhav isi se bante hain; iske liye exact samay zaroori",
        ],
      ],
    },
    {
      type: "p",
      text: "Isliye jab koi pandit ji ya matrimonial form 'rashi' poochhe, to Chandra rashi batayein. Lagna aur poori kundli dekhni ho to [janam kundli by date of birth](/kundli) banayein, aur use [kundli kaise padhein](/blog/ai-kundli-reader) guide se samjhein.",
    },

    { type: "h2", text: "Sirf date of birth se rashi kab sahi nikalti hai?" },
    {
      type: "p",
      text: "Chandrama ek rashi mein lagbhag sava do din rehta hai. Matlab kuch dinon mein Chandrama poore din ek hi rashi mein rehta hai — un dinon mein sirf date aur jagah se rashi pakki nikal aati hai. Lekin jis din Chandrama agli rashi mein jaata hai, us din subah aur shaam janme do logon ki rashi alag ho sakti hai. Aise din par bina samay ke rashi 'do mein se ek' hi bataayi ja sakti hai — isiliye hamara calculator bhi samay maangta hai.",
    },
    {
      type: "p",
      text: "Nakshatra aur bhi tez badalta hai (lagbhag roz), aur Lagna har kuch ghanton mein — isliye nakshatra aur lagna ke liye samay aur bhi zaroori hai.",
    },

    { type: "h2", text: "Date of birth se Surya rashi (Vedic) — quick table" },
    {
      type: "p",
      text: "Surya ek rashi mein lagbhag ek mahina rehta hai, isliye Surya rashi date se aasaani se nikal aati hai. Neeche Vedic (sidereal) Surya rashi ki lagbhag tarikhein hain, 2026–27 ke Drik Panchang sankranti dates par aadharit. Sankranti ki tarikh saal-dar-saal ek din aage-peeche ho sakti hai, isliye seema wali tarikh par janm ho to calculator se confirm karein. Dhyan rahe: yeh Surya rashi hai, aapki Chandra rashi nahi.",
    },
    {
      type: "table",
      head: ["Janm tithi (lagbhag)", "Vedic Surya rashi"],
      rows: [
        ["14/15 January – 12 February", "Makar (Capricorn)"],
        ["13 February – 14 March", "Kumbh (Aquarius)"],
        ["15 March – 13 April", "Meen (Pisces)"],
        ["14 April – 14 May", "Mesh (Aries)"],
        ["15 May – 14 June", "Vrishabh (Taurus)"],
        ["15 June – 15/16 July", "Mithun (Gemini)"],
        ["16/17 July – 16 August", "Kark (Cancer)"],
        ["17 August – 16 September", "Simha (Leo)"],
        ["17 September – 16/17 October", "Kanya (Virgo)"],
        ["17/18 October – 15/16 November", "Tula (Libra)"],
        ["16/17 November – 15 December", "Vrishchik (Scorpio)"],
        ["16 December – 13/14 January", "Dhanu (Sagittarius)"],
      ],
    },

    { type: "h2", text: "Akhbaar wali rashi alag kyun hoti hai?" },
    {
      type: "p",
      text: "Western astrology sayan (tropical) zodiac use karti hai aur Vedic jyotish niryan (sidereal). Dono ke beech abhi lagbhag 24° ka farak (ayanamsha) hai, isliye Western sun sign ki tarikhein Vedic Surya rashi se lagbhag 3–4 hafte pehle shuru hoti hain. Is wajah se aksar log Western hisaab se 'Leo' aur Vedic hisaab se Kark nikalte hain. Dono mein koi galat nahi — bas aadhar alag hai. Dono zodiac ki tarikhein side by side dekhni hon to [Moon sign calculator](/moon-sign) page par Vedic vs Western table di gayi hai. Indian rashifal aur gun milan ke liye Vedic Chandra rashi hi dekhi jaati hai.",
    },

    { type: "h2", text: "Naam se rashi kaise pata kare — kab sahi hai?" },
    {
      type: "p",
      text: "Naam ke pehle akshar se rashi (naamakshar) tabhi sahi hai jab naam janm nakshatra ke akshar se rakha gaya ho — jaise purane samay mein namkaran ke waqt hota tha. Aaj kal zyaadatar naam pasand se rakhe jaate hain, isliye naam wali rashi aur asli Chandra rashi aksar alag hoti hai. Rashi ya gun milan ke liye janm details wali rashi ko hi pehle rakhein. Naam se milan kitna sahi hai, yeh [naam se gun milan](/blog/naam-se-gun-milan) mein detail mein hai.",
    },

    { type: "h2", text: "Time nahi pata? Yeh tareeke kaam aate hain" },
    {
      type: "ul",
      items: [
        "Kaagaz dhoondhein: birth certificate, hospital discharge slip, vaccination card ya purani janmpatri.",
        "Family yaadein: 'subah ki aarti ke baad', 'dopahar ke khaane se pehle' jaisi baatein bhi ek-do ghante ka range de deti hain — Chandra rashi ke liye aksar itna kaafi hai.",
        "Range ke dono sire try karein: range ka pehla aur aakhri samay calculator mein daalein; dono par ek hi rashi aaye to kaam ho gaya.",
        "Jagah sahi daalein: janm ka shehar daalein, abhi jahan rehte hain woh nahi.",
        "Aadhi raat ke aaspaas janm ho to date dhyan se check karein — 12:30 AM ka janm calendar mein agli tarikh hai.",
      ],
    },

    { type: "h2", text: "Rashi pata chal gayi — ab kya?" },
    {
      type: "ul",
      items: [
        "Saal kaisa rahega: [Rashifal 2027](/blog/rashifal-2027) aur [saal 2027 overview](/blog/saal-2027-kaisa-rahega).",
        "Shani ka asar: [Sade Sati 2027](/blog/sade-sati-2027) mein dekhein aapki rashi par Sade Sati hai ya nahi.",
        "Shaadi ke liye: gun milan mein [bhakoot dosha](/blog/bhakoot-dosha) aur Nadi rashi-nakshatra se hi bante hain — [kundli milan free](/matching) karein, [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) se process dekhein, aur [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) padhein.",
        "Apni rashi ya kundli ke baare mein koi bhi sawal Hindi/Hinglish mein hamare [AI astrologer](/ai-astrologer) se free poochein.",
      ],
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Rashi ek astronomical position hai, isliye sahi janm details se yeh bilkul pakki nikalti hai; galat samay ya jagah se galat aa sakti hai. Surya rashi table lagbhag tarikhon par hai. Rashi se jude phal aastha aur parampara ka vishay hain — inhe zindagi ke bade faislon ka akela aadhar na banayein.",
    },
  ],
  faqs: [
    {
      q: "Date of birth se rashi kaise pata kare?",
      a: "Date of birth ke saath janm ka samay aur shehar Moon sign calculator mein daalein — Chandra rashi aur nakshatra turant mil jaayenge. Samay na ho to 12:01 AM aur 11:59 PM dono try karein; dono par ek hi rashi aaye to wahi aapki rashi hai.",
    },
    {
      q: "Bina birth time ke rashi kaise jaane?",
      a: "Agar aapke janm ke din Chandrama poore din ek hi rashi mein tha, to sirf date aur jagah se rashi pakki nikal aati hai. Agar us din Chandrama ne rashi badli, to rashi do mein se ek hogi — tab family yaadon ya documents se samay ka range nikaal kar dono sire check karein.",
    },
    {
      q: "Meri rashi kya hai — Chandra rashi ya Surya rashi?",
      a: "Bharat mein 'rashi' ka matlab aam taur par Chandra rashi hota hai — rashifal, gun milan aur Sade Sati isi se dekhe jaate hain. Akhbaar aur Western horoscope wala 'sign' zyaadatar Surya rashi (aur woh bhi tropical) hota hai.",
    },
    {
      q: "Naam se rashi aur janm rashi alag kyun hai?",
      a: "Naam wali rashi tabhi match karti hai jab naam janm nakshatra ke akshar se rakha gaya ho. Pasand se rakhe naam mein akshar ki rashi aur Chandrama ki asli rashi aksar alag hoti hai — janm details wali rashi ko pehle rakhein.",
    },
    {
      q: "Western sign Leo hai par Vedic rashi Kark kyun aati hai?",
      a: "Western astrology tropical zodiac use karti hai aur Vedic sidereal; dono mein abhi lagbhag 24° ka farak hai. Isliye Vedic Surya rashi aksar Western sign se ek rashi peeche aati hai. Aur Indian 'rashi' Chandrama se dekhi jaati hai, Surya se nahi.",
    },
    {
      q: "Kya rashi jaanne ke liye paise lagte hain?",
      a: "Nahi. Astrojanta ka Moon sign calculator aur free kundli bina paise ke rashi, nakshatra aur lagna dikhate hain.",
    },
  ],
};

const janmakshar: Post = {
  slug: "janmakshar-matching",
  title: "Janmakshar Matching Kya Hai? Rashi Akshar Chart",
  h1: "Janmakshar Matching – Gujarati Janmakshar Milan Kya Hai, Rashi Akshar Chart, aur Naam vs Janam Vivaran Se Milan",
  description:
    "Janmakshar matching kya hai? Gujarati janmakshar se 36 gun milan, rashi akshar chart (અ, લ, ઈ...), naam ke akshar se milan kitna sahi hai, aur free milan.",
  keyword: "janmakshar matching",
  published: "2026-11-23",
  updated: "2026-12-18",
  intro:
    "Yeh page Gujarati 'janmakshar' / rashi-akshar matching ko samjhata hai — kab rashi naam ke akshar se nikalti hai, aur kab asal janm kundli zaroori hai. Hindi naam-se-milan [naam se gun milan](/blog/naam-se-gun-milan) mein hai; DOB se poora 36 gun [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) mein. Gujarati parivaron mein 'janmakshar' (જન્માક્ષર) janm ke samay banne wali kundli ko kehte hain, aur 'janmakshar matching' ka matlab wahi hai jo Hindi mein kundli milan — ladke aur ladki ki Chandra rashi aur nakshatra se 36 gun ka Ashtakoot milan. Agar dono ki janam tarikh, samay aur jagah pata hai, to hamare free [kundli matching tool](/matching) mein ek minute mein poora 36 gun score mil jaata hai. Neeche samjhaya hai ki janmakshar par kya likha hota hai, Gujarati rashi akshar chart kya hai, aur sirf naam ke akshar se milan kitna sahi hai.",
  body: [
    { type: "h2", text: "Short answer: janmakshar matching kya hai?" },
    {
      type: "ul",
      items: [
        "Janmakshar = janm kundli (Gujarati shabd). Janmakshar matching = kundli milan / gun milan.",
        "Milan Ashtakoot paddhati se hota hai: 8 koot, kul 36 gun, sab dono ki Chandra rashi aur janm nakshatra se.",
        "Sabse sahi milan janam tarikh + samay + jagah se hota hai — free [kundli matching](/matching) par turant.",
        "Sirf naam ke pehle akshar se milan ek purani 'fallback' vidhi hai; yeh tabhi sahi hai jab naam sach mein janm nakshatra ke akshar se rakha gaya ho.",
      ],
    },

    { type: "h2", text: "Janmakshar par kya likha hota hai, aur milan mein kya kaam aata hai" },
    {
      type: "table",
      head: ["Janmakshar ki entry", "Matlab", "Milan mein use"],
      rows: [
        ["Rashi (જન્મ રાશિ)", "Janm ke samay Chandrama ki rashi", "Varna, Vashya, Graha Maitri, Bhakoot — 15 gun"],
        [
          "Nakshatra aur charan (pada)",
          "Chandrama ka nakshatra aur uska chautha hissa",
          "Tara, Yoni, Gana, Nadi — 21 gun",
        ],
        ["Naam akshar", "Us pada ka tay akshar, jisse naam rakha jaata hai", "Sirf tab, jab janm details na hon"],
        ["Lagna, grah, Mangal", "Poori kundli", "Manglik check aur 7th house — 36 gun ke alawa"],
        ["Dasha table", "Vimshottari dasha", "Shaadi ke baad ke samay ka vichar — 36 gun ke alawa"],
      ],
    },
    {
      type: "p",
      text: "Isliye do janmakshar haath mein hon to rashi aur nakshatra-charan wali line hi 36 gun ke liye kaafi hai. Lagna aur Mangal se [Manglik dosha](/blog/manglik-dosha-meaning) alag se dekha jaata hai, aur dasha ke liye [Vimshottari Mahadasha](/blog/vimshottari-mahadasha) padhein.",
    },

    { type: "h2", text: "Rashi, nakshatra aur akshar ka sahi connection" },
    {
      type: "p",
      text: "Zodiac mein 27 nakshatra hain aur har nakshatra ke 4 charan (pada) — kul 108 pada. Har rashi 30° ki hai aur har pada 3°20' ka, isliye har rashi mein theek 9 pada aate hain. Paramparik namkaran mein har pada ka ek akshar tay hai (avakahada chakra), aur bachche ka naam Chandrama ke janm pada wale akshar se rakha jaata hai. Neeche har rashi ke 9 pada hain — yahi woh standard bantwara hai jo har panchang aur kundli software use karta hai:",
    },
    {
      type: "table",
      head: ["Rashi", "Nakshatra pada (9)"],
      rows: [
        ["Mesh", "Ashwini (poora), Bharani (poora), Krittika 1"],
        ["Vrishabh", "Krittika 2–4, Rohini (poora), Mrigashira 1–2"],
        ["Mithun", "Mrigashira 3–4, Ardra (poora), Punarvasu 1–3"],
        ["Kark", "Punarvasu 4, Pushya (poora), Ashlesha (poora)"],
        ["Simha", "Magha (poora), Purva Phalguni (poora), Uttara Phalguni 1"],
        ["Kanya", "Uttara Phalguni 2–4, Hasta (poora), Chitra 1–2"],
        ["Tula", "Chitra 3–4, Swati (poora), Vishakha 1–3"],
        ["Vrishchik", "Vishakha 4, Anuradha (poora), Jyeshtha (poora)"],
        ["Dhanu", "Mula (poora), Purva Ashadha (poora), Uttara Ashadha 1"],
        ["Makar", "Uttara Ashadha 2–4, Shravana (poora), Dhanishta 1–2"],
        ["Kumbh", "Dhanishta 3–4, Shatabhisha (poora), Purva Bhadrapada 1–3"],
        ["Meen", "Purva Bhadrapada 4, Uttara Bhadrapada (poora), Revati (poora)"],
      ],
    },
    {
      type: "p",
      text: "Har pada ka Hindi akshar (jaise Ashwini ke Chu, Che, Cho, La) hamare [naam se gun milan](/blog/naam-se-gun-milan) guide ke chart mein diya gaya hai. Ek baat dhyan rakhein: jo nakshatra do rashiyon mein bante hain (jaise Krittika, Mrigashira, Punarvasu), unme pada badalne se rashi bhi badal jaati hai — isliye janmakshar par charan likha hona zaroori hai.",
    },

    { type: "h2", text: "Gujarati rashi akshar chart (janmakshar akshar)" },
    {
      type: "p",
      text: "Gujarat mein zyaadatar parivaar ek chhota, alag chart use karte hain jisme har rashi ke 2–4 akshar hote hain, bina pada ke. Yeh chart Gujarati calendars, biodata aur Rajkot Municipal Corporation ki naamavali tak mein ek jaisa milta hai:",
    },
    {
      type: "table",
      head: ["Rashi", "Gujarati akshar", "English mein"],
      rows: [
        ["Mesh (મેષ)", "અ, લ, ઇ/ઈ", "A, L, I/E"],
        ["Vrishabh (વૃષભ)", "બ, વ, ઉ", "B, V, U"],
        ["Mithun (મિથુન)", "ક, છ, ઘ", "K, Chh, Gh"],
        ["Kark (કર્ક)", "ડ, હ", "D (Dimple wala), H"],
        ["Simha (સિંહ)", "મ, ટ", "M, T (hard)"],
        ["Kanya (કન્યા)", "પ, ઠ, ણ", "P, Th (hard), N (retroflex)"],
        ["Tula (તુલા)", "ર, ત", "R, T (soft)"],
        ["Vrishchik (વૃશ્ચિક)", "ન, ય", "N, Y"],
        ["Dhanu (ધન)", "ભ, ધ, ફ, ઢ", "Bh, Dh, F/Ph, Dh (hard)"],
        ["Makar (મકર)", "ખ, જ", "Kh, J"],
        ["Kumbh (કુંભ)", "ગ, સ, શ, ષ", "G, S, Sh"],
        ["Meen (મીન)", "દ, ચ, ઝ, થ", "D (Darshan wala), Ch, Z/Jh, Th (soft)"],
      ],
    },
    {
      type: "ul",
      items: [
        "English mein D, T, Th aur N do-do Gujarati aksharon ke liye likhe jaate hain jo alag rashiyon mein hain (ડ Kark, દ Meen; ટ Simha, ત Tula). Isliye Gujarati lipi mein akshar dekhein.",
        "Yeh Gujarati chart aur Hindi 108-pada chart hamesha match nahi karte — jaise 'Ha' Hindi pada chart mein Mithun (Punarvasu) ka akshar hai, par Gujarati chart mein હ Kark mein hai. Dono ko mix na karein; apne parivaar ki parampara wala chart hi lein.",
        "Gujarati chart se sirf rashi milti hai, nakshatra nahi — jaise 'K' naam se pata chalta hai ki Chandrama Mithun mein tha, jo Mrigashira 3–4, Ardra aur Punarvasu 1–3 tak faila hai.",
      ],
    },

    { type: "h2", text: "Naam ke akshar se janmakshar milan kitna sahi hai?" },
    {
      type: "p",
      text: "36 gun mein se 15 gun (Varna 1, Vashya 2, Graha Maitri 5, Bhakoot 7) sirf dono ki rashi se nikalte hain, aur 21 gun (Tara 3, Yoni 4, Gana 6, Nadi 8) nakshatra se. Gujarati rashi akshar se sirf rashi milti hai, isliye naam se poora 36 gun score imaandaari se nahi ban sakta — Nadi (8) aur Gana (6) jaise bhaari koot andaaze par tik jaate hain. Hindi pada chart se nakshatra ka andaza lagta hai, par woh bhi tabhi sahi hai jab naam sach mein janm pada se rakha gaya ho. Aaj kal bahut se naam pasand, matlab ya dada-dadi ke naam par rakhe jaate hain; tab naam wali rashi aur asli janm rashi alag hoti hai.",
    },
    {
      type: "p",
      text: "Isliye naam se nikle Nadi ya Bhakoot dosha par rishta tod dene ka faisla na karein. Pehle dono ki asli rashi [Moon sign calculator](/moon-sign) se check karein — tareeka hamare [rashi kaise pata kare](/blog/rashi-kaise-pata-kare) guide mein hai.",
    },

    { type: "h2", text: "Janmakshar matching online kaise karein (free)" },
    {
      type: "ul",
      items: [
        "Dono ka janmakshar ho to usme likhi janam tarikh, samay aur sthaan dekh lein — biodata mein bhi aksar yahi hota hai.",
        "Astrojanta ke [kundli matching tool](/matching) mein dono ki details daalein. Aapko aath koot ka poora table, 36 mein se score, aur Nadi/Bhakoot dosha ki jaankari milti hai.",
        "Score ka matlab samajhne ke liye [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) padhein; Nadi aur Bhakoot ke parihar [Nadi dosha](/blog/nadi-dosha) aur [Bhakoot dosha](/blog/bhakoot-dosha) mein hain.",
        "Samay na pata ho to bhi tool rashi aur nakshatra ka andaza de deta hai, par jis din Chandrama nakshatra ya rashi badle us din result badal sakta hai — family records se samay dhoondhna best hai.",
        "Kisi bhi sawal ke liye hamare [AI astrologer](/ai-astrologer) se Hindi, Hinglish ya English mein free poochein.",
      ],
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Janmakshar matching ek paramparik paddhati hai; 36 gun score sirf Chandrama par aadharit hai aur kisi rishte ka akela faisla nahi hona chahiye. Alag panchang Yoni ya Gana table mein ek-do gun ka farak de sakte hain. Hum koi pooja, ratna ya upay nahi bechte — faisla dono parivaar milkar, samajh kar karein.",
    },
  ],
  faqs: [
    {
      q: "Janmakshar matching ka matlab kya hai?",
      a: "Gujarati mein janmakshar janm kundli ko kehte hain. Janmakshar matching yaani kundli milan: dono ki Chandra rashi aur nakshatra se 8 koot aur 36 gun ka Ashtakoot milan.",
    },
    {
      q: "Kya janmakshar matching aur gun milan same hain?",
      a: "Haan. Janmakshar matching, kundli milan, gun milan aur Ashtakoot milan — sab ek hi 36 gun wali paddhati ke alag naam hain. Fark sirf bhasha aur region ka hai.",
    },
    {
      q: "Mesh rashi ke janmakshar (akshar) kaun se hain?",
      a: "Gujarati rashi akshar chart mein Mesh ke akshar અ, લ, ઇ/ઈ (A, L, I/E) hain. Hindi 108-pada chart mein Mesh ke 9 akshar Chu, Che, Cho, La, Li, Lu, Le, Lo, A hain.",
    },
    {
      q: "Kya sirf naam se janmakshar milan ho sakta hai?",
      a: "Ho sakta hai, par yeh sirf andaza hai. Gujarati akshar chart se sirf rashi milti hai (15 gun), nakshatra nahi. Naam janm pada ke akshar se na rakha gaya ho to result galat bhi ho sakta hai. Janam tarikh, samay aur jagah se milan zyaada sahi hai.",
    },
    {
      q: "Janmakshar by date of birth kaise nikale?",
      a: "Janam tarikh, samay aur jagah se Chandra rashi aur nakshatra-charan nikalte hain — yahi janmakshar ki mukhya jaankari hai. Astrojanta ke free Moon sign calculator ya free kundli tool mein details daal kar turant dekh sakte hain.",
    },
    {
      q: "Janmakshar milan mein kitne gun milne chahiye?",
      a: "Paramparik roop se 36 mein se 18 ya usse zyaada gun theek maane jaate hain. Lekin sirf total na dekhein — Nadi aur Bhakoot dosha aur unke parihar, aur Manglik status bhi dekhe jaate hain.",
    },
  ],
};

const yoniKoota: Post = {
  slug: "yoni-koota",
  title: "Yoni Koota: 14 Yoni Table aur 4 Gun Score",
  h1: "Yoni Koota – 14 Yoni Table, 27 Nakshatra, 4 Gun Kaise Milte Hain, aur Yoni 0 Aaye To Kya",
  description:
    "Yoni koota kya hai kundli milan mein? 27 nakshatra ki 14 yoni table, 4 gun kaise milte hain, Yoni 0 (enemy yoni) ka matlab, aur free kundli milan tool.",
  keyword: "yoni koota",
  published: "2026-11-25",
  updated: "2026-12-18",
  intro:
    "Report mein 'Yoni: 0/4' ya 'enemy yoni' dikhe to ghar mein aksar yahi sawal uthta hai — kya rishta nahi banana chahiye? Yoni koota Ashtakoot gun milan ka chautha koot hai, 36 mein se 4 gun ka, aur yeh dono ki janm nakshatra ke pashu-chinh (animal symbol) se nikalta hai. Yeh kisi ke character ya private life ka certificate nahi hai. Is guide mein saari 27 nakshatra ki 14 yoni table, score kaise banta hai (4, 2 ya 0), saat enemy jodiyaan, aur Yoni 0 aane par asal mein kya dekhna chahiye — seedhe shabdon mein. Dono ki janam details [kundli matching](/matching) mein daal kar Yoni row khud dekh sakte ho — free, bina account.",
  body: [
    { type: "h2", text: "Short answer: Yoni koota kya hai?" },
    {
      type: "ul",
      items: [
        "Yoni koota Ashtakoot milan ka chautha koot hai, maximum 4 gun. Yeh dono ki janm nakshatra ke animal symbol (yoni) ko compare karta hai.",
        "Kul 14 yoni hain. 13 yoni par do-do nakshatra aate hain; sirf Nakula (mongoose) par ek hi nakshatra hai — Uttara Ashadha.",
        "Same yoni = 4 gun. Saat traditional enemy jodiyaan = 0 gun (isi ko Yoni dosha kehte hain). Baaki jodiyaan, Astrojanta aur kai common calculators mein, 2 gun.",
        "Yoni 0 akela rishta todne ka kaaran nahi hai. Pehle total score, [Nadi](/blog/nadi-dosha), [Bhakoot](/blog/bhakoot-dosha) aur [Gana](/blog/gana-dosha) dekhein — yeh teeno milkar 21 gun lete hain, Yoni sirf 4.",
        "Apna yoni aur score turant [kundli matching](/matching) par dekh sakte hain. Nakshatra na pata ho to pehle [Moon sign calculator](/moon-sign) use karein.",
      ],
    },

    { type: "h2", text: "Yoni koota kya hota hai?" },
    {
      type: "p",
      text: "North aur Central India ki shaadi matching mein Ashtakoota Guna Milan aath alag checks chalaata hai, aur har check sirf Moon sign aur birth star se nikalta hai — Lagna ya Surya isme nahi aate. Yoni chautha koot hai aur 4 gun ka hai. Yeh [Varna](/blog/varna-koota-meaning) (1), [Vashya](/blog/vashya-koota) (2) aur [Tara](/blog/tara-koota) (3) ke baad aata hai, aur [Gana](/blog/gana-dosha) (6), [Bhakoot](/blog/bhakoot-dosha) (7) aur [Nadi](/blog/nadi-dosha) (8) se halka hai.",
    },
    {
      type: "p",
      text: 'Yahan "yoni" ka matlab nakshatra ka pashu-chinh hai — ghora, gaja, sarpa, vyaghra jaise 14 symbols. Classical texts in symbols se swabhav, comfortable closeness aur physical compatibility ka andaza lagate hain. Yeh na to kisi ke character ka grade hai, na hi kisi ke private life par comment. Do logon ki janm nakshatra ki yoni milti hai, isliye same insaan alag partner ke saath 4 bhi le sakta hai aur 0 bhi.',
    },
    {
      type: "p",
      text: "Yoni poori nakshatra par lagti hai, isliye us nakshatra ke chaaron pada (charan) ki yoni ek hi hoti hai. Birth time ki chhoti si galti tabhi yoni badlegi jab Chandrama kisi doosri nakshatra mein chala jaaye. Apni janm nakshatra [Moon sign and Nakshatra finder](/moon-sign) ya free [Janam Kundli](/kundli) se milwa lein.",
    },

    { type: "h2", text: "14 yoni table: 27 nakshatra" },
    {
      type: "p",
      text: "Yeh wahi standard grouping hai jo North Indian panchang aur Astrojanta ka matching tool use karta hai. Anuradha aur Jyeshtha ki yoni kai tables mein Mriga (deer) likhi milti hai, kai mein Shashak (hare / rabbit) — dono naam ek hi yoni ke hain, aur dono ki enemy yoni Shwan (dog) hi hai.",
    },
    {
      type: "table",
      head: ["Yoni (Hindi / English)", "Nakshatras"],
      rows: [
        ["Ashwa / Horse", "Ashwini, Shatabhisha"],
        ["Gaja / Elephant", "Bharani, Revati"],
        ["Mesha / Sheep (ram)", "Krittika, Pushya"],
        ["Sarpa / Serpent", "Rohini, Mrigashira"],
        ["Shwan / Dog", "Ardra, Mula"],
        ["Marjar / Cat", "Punarvasu, Ashlesha"],
        ["Mooshak / Rat", "Magha, Purva Phalguni"],
        ["Gau / Cow", "Uttara Phalguni, Uttara Bhadrapada"],
        ["Mahish / Buffalo", "Hasta, Swati"],
        ["Vyaghra / Tiger", "Chitra, Vishakha"],
        ["Mriga (Shashak) / Deer (hare)", "Anuradha, Jyeshtha"],
        ["Vanara / Monkey", "Purva Ashadha, Shravana"],
        ["Nakula / Mongoose", "Uttara Ashadha only"],
        ["Simha / Lion", "Dhanishta, Purva Bhadrapada"],
      ],
    },
    {
      type: "p",
      text: "Agar har yoni par do nakshatra hote to 28 bante, lekin nakshatra 27 hi hain, kyunki Nakula (mongoose) par sirf Uttara Ashadha aata hai; baaki har yoni par do nakshatra hain. Isliye Uttara Ashadha ka partner same yoni tabhi milega jab dono ki nakshatra Uttara Ashadha ho.",
    },

    { type: "h2", text: "Yoni ke 4 gun kaise milte hain" },
    {
      type: "p",
      text: "Ashtakoota mein Yoni maximum 4 gun ki hai. Astrojanta ka calculator, aur kai widely used North Indian tables, teen seedhe bands use karte hain:",
    },
    {
      type: "ul",
      items: [
        "4 gun: dono ki yoni same ho — jaise dono Ashwa, ya dono Gau. Yeh sabse accha Yoni score hai.",
        "0 gun: dono ki yoni neeche di gayi saat enemy jodiyon mein se ek ho. Isi 0 ko Yoni dosha kehte hain.",
        "2 gun: baaki saari jodiyaan — same bhi nahi, traditional enemy bhi nahi.",
      ],
    },
    {
      type: "table",
      head: ["Boy's nakshatra (yoni)", "Girl's nakshatra (yoni)", "Yoni score"],
      rows: [
        ["Ashwini (Ashwa)", "Shatabhisha (Ashwa)", "4 – same yoni"],
        ["Rohini (Sarpa)", "Mrigashira (Sarpa)", "4 – same yoni"],
        ["Hasta (Mahish)", "Swati (Mahish)", "4 – same yoni"],
        ["Ashwini (Ashwa)", "Hasta (Mahish)", "0 – enemy yoni (horse × buffalo)"],
        ["Bharani (Gaja)", "Dhanishta (Simha)", "0 – enemy yoni (elephant × lion)"],
        ["Ashlesha (Marjar)", "Magha (Mooshak)", "0 – enemy yoni (cat × rat)"],
        ["Ashwini (Ashwa)", "Rohini (Sarpa)", "2 – neither same nor enemy"],
        ["Pushya (Mesha)", "Revati (Gaja)", "2 – neither same nor enemy"],
      ],
    },
    {
      type: "p",
      text: "Kai panchang aur software beech ki do aur categories bhi rakhte hain: friendly yoni ko 3 gun, unfriendly ko 1 gun. Kuch schools same animal ke male/female bhed se bhi score thoda badal dete hain. Astrojanta in beech ke farq ko 2 par hi rakhta hai, kyunki classical lists yahan ek jaisi nahi hain. Isliye do calculators par Yoni kabhi-kabhi 1–2 gun ka farq dikha sakti hai, jabki enemy jodiyaan aur same-yoni wala 4 almost har jagah same hote hain. Aath kootas ka poora nakaasha [kundli milan online free](/blog/kundli-milan-online-free) mein khola gaya hai.",
    },

    { type: "h2", text: "Enemy yoni (Yoni dosha): saat jodiyaan" },
    {
      type: "p",
      text: "Yeh saat viruddh (enemy) jodiyaan standard Ashtakoota tables mein almost universal hain. Inme se kisi ek jodi par score 0 / 4 ho jaata hai, aur wahi Yoni dosha hai:",
    },
    {
      type: "table",
      head: ["Yoni", "Enemy yoni", "Example nakshatra pairing"],
      rows: [
        ["Ashwa (Horse)", "Mahish (Buffalo)", "Ashwini or Shatabhisha with Hasta or Swati"],
        ["Gaja (Elephant)", "Simha (Lion)", "Bharani or Revati with Dhanishta or Purva Bhadrapada"],
        ["Mesha (Sheep)", "Vanara (Monkey)", "Krittika or Pushya with Purva Ashadha or Shravana"],
        ["Sarpa (Serpent)", "Nakula (Mongoose)", "Rohini or Mrigashira with Uttara Ashadha"],
        ["Shwan (Dog)", "Mriga / Shashak (Deer, hare)", "Ardra or Mula with Anuradha or Jyeshtha"],
        ["Marjar (Cat)", "Mooshak (Rat)", "Punarvasu or Ashlesha with Magha or Purva Phalguni"],
        ["Gau (Cow)", "Vyaghra (Tiger)", "Uttara Phalguni or Uttara Bhadrapada with Chitra or Vishakha"],
      ],
    },
    {
      type: "p",
      text: "Direction se farq nahi padta: horse with buffalo aur buffalo with horse, dono 0 hi dete hain. Yoni dosha pair par lagta hai, vyakti par nahi — isi nakshatra wala vyakti kisi aur partner ke saath 4 gun bhi le sakta hai.",
    },

    { type: "h2", text: "Yoni 0 aaye to kya? Kitna matter karta hai?" },
    {
      type: "p",
      text: "Yoni Ashtakoot ke halkay kootas mein se ek hai. 0 aane par total sirf 4 gun girta hai. [Nadi dosha](/blog/nadi-dosha) 8 gun kha jaati hai aur [Bhakoot dosha](/blog/bhakoot-dosha) 7 — milkar 15, yani Varna se lekar Graha Maitri tak ke paanch halka kootas ke barabar. Isliye Yoni 0, lekin saaf Nadi, Bhakoot aur accha [Gana](/blog/gana-dosha), aksar us match se behtar padhta hai jisme Yoni 4 ho aur Nadi 0.",
    },
    {
      type: "p",
      text: "Agar report mein Yoni 0/4 hai, to is ek row ki wajah se rishta mat tod dein. Pehle [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) padh kar total aur bhaari koot samajh lein. Parampara 18/36 ko floor maanti hai, par asal kahani rows ke shape mein hoti hai, sirf number mein nahi. [Manglik dosha](/blog/manglik-dosha-meaning) Ashtakoot ke 36 gun mein aata hi nahi; uska [alag check](/manglik) chalaana padta hai.",
    },
    {
      type: "p",
      text: "Yoni dosha ke liye koi mehnga puja, ratna ya paid ritual zaroori nahi. Agar parivaar kuch karna chahe to apne family priest ki simple shanti, ghar ki pooja, ya dil se kiya daan hi traditional options hain. Jo koi Yoni 0 dikha kar mehnga upay bechne lage, usse door rahein aur poora chart padhein.",
    },

    { type: "h2", text: "Yoni aur baaki saat koot" },
    {
      type: "p",
      text: "Yoni ke saath Tara, Gana aur Nadi — yeh chaar nakshatra se nikalte hain aur milakar 21 gun hain. Baaki Varna, Vashya, Graha Maitri aur Bhakoot Moon sign se aate hain — milakar 15 gun. Isliye birth time itni galat ho ki nakshatra badal jaaye, to Yoni ke saath Gana aur Nadi bhi ek saath badal sakte hain, jabki Bhakoot aur [Varna](/blog/varna-koota-meaning) waise ke waise reh sakte hain.",
    },
    {
      type: "p",
      text: "South India mein kai parivaar das-porutham (jataka / jathaka porutham) use karte hain; wahan bhi Yoni porutham hota hai, lekin scoring Ashtakoot ke 4 gun jaisi nahi hoti. Dono paddhatiyon ka maqsad ek hai — do log kitna comfortably saath reh sakte hain — aur dono ko poori kundli ke saath padhna behtar hai, ek number ke saath nahi.",
    },

    { type: "h2", text: "Yoni score free mein kaise nikaalein" },
    {
      type: "ul",
      items: [
        "Dono ki janam tithi, samay aur shehar ikattha kar lein. India mein birth certificate ka IST time use karein.",
        "[Kundli matching](/matching) tool mein woh details daal dein. Report mein Yoni ka score 4 mein se dikhega, saath mein baaki saat koot aur 36 ka total.",
        "Nakshatra confirm karne ke liye [Moon sign calculator](/moon-sign) ya [Janam Kundli](/kundli) kholen, phir upar wali 14 yoni table se symbol dekh lein.",
        "Total ka matlab [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein hai; Nadi aur Bhakoot ke parihar unki alag guides mein hain.",
        'Koi row samajh na aaye to [AI astrologer](/ai-astrologer) se Hindi, Hinglish ya English mein poochhein, jaise: "Hamara Yoni 0 hai, baaki gun kaise hain?" Ise explanation samjhein, faisla nahi.',
      ],
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Yoni koota ek paramparik Ashtakoot check hai; 4 gun ka score sirf janm nakshatra par aadharit hai aur kisi rishte ka akela faisla nahi hona chahiye. Alag panchang friendly/unfriendly bands mein 1–2 gun ka farq de sakte hain, lekin 14 yoni grouping aur saat enemy jodiyaan generally stable hain. Yahan koi pooja, ratna ya upay nahi becha jaata. Faisla dono parivaar milkar, poora chart dekhkar hi karein. Engine kaise ginta hai, woh [methodology page](/about-methodology) par khula likha hai.",
    },
  ],
  faqs: [
    {
      q: "Yoni koota kya hai kundli milan mein?",
      a: "Yoni koota Ashtakoot gun milan ka chautha koot hai. Yeh ladke aur ladki ki janm nakshatra ke 14 animal symbols (yoni) ko compare karta hai aur maximum 4 gun deta hai.",
    },
    {
      q: "Yoni koota kitne gun ki hoti hai?",
      a: "Yoni koota 4 gun ki hai, 36 ke total mein. Yeh Varna (1), Vashya (2) aur Tara (3) se bhaari hai, lekin Gana (6), Bhakoot (7) aur Nadi (8) se halki hai.",
    },
    {
      q: "Mere nakshatra ki yoni kaun si hai?",
      a: "Ashwini aur Shatabhisha Ashwa (horse) hain; Bharani aur Revati Gaja; Krittika aur Pushya Mesha; Rohini aur Mrigashira Sarpa; Ardra aur Mula Shwan; Punarvasu aur Ashlesha Marjar; Magha aur Purva Phalguni Mooshak; Uttara Phalguni aur Uttara Bhadrapada Gau; Hasta aur Swati Mahish; Chitra aur Vishakha Vyaghra; Anuradha aur Jyeshtha Mriga (Shashak); Purva Ashadha aur Shravana Vanara; Uttara Ashadha Nakula; Dhanishta aur Purva Bhadrapada Simha.",
    },
    {
      q: "Yoni 0 aaye to kya rishta nahi banana chahiye?",
      a: "Nahi, akela Yoni 0 rishta todne ka kaaran nahi hai. Isse total sirf 4 gun girta hai. Yoni ke baad Nadi, Bhakoot, Gana, poora 36-gun total, Manglik status aur dono ki alag kundli dekhein — wahi rows zyada wazan rakhti hain.",
    },
    {
      q: "Yoni dosha kya hota hai?",
      a: "Yoni dosha us jodi ko kehte hain jahan Yoni score 0 / 4 ho — yaani dono ki yoni saat traditional enemy pairs mein se ek ho, jaise Ashwa-Mahish ya Gaja-Simha. Yeh pair ka result hai, vyakti ka daag nahi.",
    },
    {
      q: "Same yoni best hai kya?",
      a: "Same yoni Yoni koota mein poore 4 gun deti hai, isliye is koot mein woh sabse accha score hai. Lekin shaadi ka faisla is ek row par nahi hona chahiye; baaki saat koot aur poori kundli bhi dekhi jaati hai.",
    },
    {
      q: "Do websites par Yoni score alag kyun aata hai?",
      a: "Kyunki kuch tables beech ki jodiyon ko 3 (friendly) ya 1 (unfriendly) deti hain, aur kuch same animal ke male/female bhed se score badalti hain. Astrojanta same yoni par 4, enemy par 0, aur baaki par 2 deta hai. 14 yoni list aur saat enemy jodiyaan zyaadatar jagah same rehti hain.",
    },
    {
      q: "Yoni dosha ka parihar kya hai?",
      a: "Koi paid puja, ratna ya special ritual zaroori nahi. Pehle bhaari koot aur 36-gun total padhein. Jo ghar chahein, woh simple shanti path, ghar ki pooja ya daan rakh sakte hain — yeh traditional options hain, zaroori nahi. Aakhri faisla dono gharon ka hi rehta hai.",
    },
  ],
};

const taraKoota: Post = {
  slug: "tara-koota",
  title: "Tara Koota: 9 Tara Table aur 3 Gun Score",
  h1: "Tara Koota – 9 Tara, Nakshatra Se Counting Method, 3 Gun Kaise Milte Hain, aur Score Kam Aaye To Kya",
  description:
    "Tara koota kya hai kundli milan mein? 9 tara, vadhu-var counting method, 3-1.5-0 gun kaise milte hain, kam score ka matlab, aur free kundli milan tool.",
  keyword: "tara koota",
  published: "2026-11-27",
  updated: "2026-12-18",
  intro:
    "Report mein 'Tara: 1.5/3' ya kam gun dikhe to ghar mein aksar yahi sawal uthta hai — kya yeh tara ashubh hai, rishta theek nahi rahega? Tara koota Ashtakoot gun milan ka teesra koot hai, 36 mein se 3 gun ka, aur yeh dono ki janm nakshatra ke beech ki ginti (Tara Bala) se nikalta hai. Yeh kisi ke swasthya ya kismat ka medical report nahi hai. Is guide mein 9 tara, vadhu se var aur var se vadhu tak counting method, 3, 1.5 aur 0 gun kaise bante hain, ek worked example, kam score ka matlab, aur jo baat parampara mein kam weight ki maani jaati hai — seedhe shabdon mein. Tara ka number nikalne ke liye [kundli matching](/matching) par dono ki details daal do; result mein Tara alag se dikhta hai.",
  body: [
    { type: "h2", text: "Short answer: Tara koota kya hai?" },
    {
      type: "ul",
      items: [
        "Tara koota Ashtakoot milan ka teesra koot hai, maximum 3 gun. Yeh dono ki janm nakshatra ke beech, dono dishaon mein, ginti karke nikalta hai — is ginti ko Tara Bala bhi kehte hain.",
        "Vadhu ki nakshatra se var tak inclusive count karein (starting nakshatra bhi shamil), us number ko 9 se bhaag dein, jo shesh bache wahi tara hai. Phir yahi ginti var se vadhu tak. Shesh 0 ho to use 9 maana jaata hai — Ati-Mitra.",
        "9 tara hain: Janma, Sampat, Vipat, Kshema, Pratyari, Sadhaka, Vadha, Mitra aur Ati-Mitra. Vipat (3), Pratyari (5) aur Vadha (7) ashubh maani jaati hain; baaki shubh.",
        "Dono disha shubh = 3 gun; sirf ek shubh = 1.5; dono ashubh = 0. Standard inclusive count par dono disha ek saath ashubh nahi padti, isliye 0 aam taur par report par nahi aata.",
        "Tara kam aana akela rishta todne ka kaaran nahi banta. Pehle total, [Nadi](/blog/nadi-dosha), [Bhakoot](/blog/bhakoot-dosha) aur [Graha Maitri](/blog/graha-maitri) dekhein — Nadi aur Bhakoot akele 15 gun lete hain, Tara sirf 3.",
        "Tara ki row [kundli matching](/matching) par turant dikh jaati hai. Nakshatra na pata ho to pehle [Moon sign calculator](/moon-sign) ya free [Janam Kundli](/kundli) use karein.",
      ],
    },

    { type: "h2", text: "Tara koota kya hota hai?" },
    {
      type: "p",
      text: "36-gun Ashtakoot milan aath kootas ko ek saath naapta hai. Yeh North aur Central India ki sabse common paddhati hai, aur har koot dono ki Chandra rashi ya janm nakshatra se hi banta hai. Poori paddhati ka walkthrough [kundli milan online free](/blog/kundli-milan-online-free) guide mein milta hai. Tara teesra koot hai aur 3 gun ka hai. Yeh [Varna](/blog/varna-koota-meaning) (1) aur [Vashya](/blog/vashya-koota) (2) ke baad aata hai, aur [Yoni](/blog/yoni-koota) (4), [Graha Maitri](/blog/graha-maitri) (5), [Gana](/blog/gana-dosha) (6), [Bhakoot](/blog/bhakoot-dosha) (7) aur [Nadi](/blog/nadi-dosha) (8) se halka hai.",
    },
    {
      type: "p",
      text: 'Yahan "tara" ka matlab janm nakshatra ke cycle ki nau tarah ki star-positions hain. Classical texts — jaise Muhurta Chintamani — is count se jodi ke health, wellbeing aur fortune ka andaza lagate hain. South Indian paddhati mein ise Dina koota ya Dina porutham bhi kehte hain, kyunki wahi 9-tara cycle din ke muhurat mein bhi use hoti hai. Yeh na to kisi ke actual swasthya ka test hai, na hi kismat ka guarantee. Do logon ki janm nakshatra ki relative ginti milti hai, isliye same insaan alag partner ke saath 3 bhi le sakta hai aur 1.5 bhi.',
    },
    {
      type: "p",
      text: "Tara poori nakshatra par lagti hai, Chandra rashi par nahi. Isliye do couples ki rashi same ho, phir bhi Tara score alag ho sakta hai. Birth time ki chhoti si galti tabhi score badlegi jab Chandrama kisi doosri nakshatra mein chala jaaye. Birth star clear nahi hai to [Moon sign and Nakshatra finder](/moon-sign) ya [Janam Kundli](/kundli) se confirm kar lein.",
    },

    { type: "h2", text: "27 nakshatra: counting ke liye number" },
    {
      type: "p",
      text: "Haath se ginti karne ke liye nakshatra ko Ashwini se Revati tak 1 se 27 number diye jaate hain. Yeh wahi standard order hai jo Vedic panchang aur Astrojanta ka matching tool use karta hai:",
    },
    {
      type: "table",
      head: ["#", "Nakshatra", "#", "Nakshatra", "#", "Nakshatra"],
      rows: [
        ["1", "Ashwini", "10", "Magha", "19", "Mula"],
        ["2", "Bharani", "11", "Purva Phalguni", "20", "Purva Ashadha"],
        ["3", "Krittika", "12", "Uttara Phalguni", "21", "Uttara Ashadha"],
        ["4", "Rohini", "13", "Hasta", "22", "Shravana"],
        ["5", "Mrigashira", "14", "Chitra", "23", "Dhanishta"],
        ["6", "Ardra", "15", "Swati", "24", "Shatabhisha"],
        ["7", "Punarvasu", "16", "Vishakha", "25", "Purva Bhadrapada"],
        ["8", "Pushya", "17", "Anuradha", "26", "Uttara Bhadrapada"],
        ["9", "Ashlesha", "18", "Jyeshtha", "27", "Revati"],
      ],
    },

    { type: "h2", text: "Counting method: vadhu se var, aur wapas" },
    {
      type: "p",
      text: "Classical rule inclusive count hai — starting nakshatra ko 1 se shuru karke destination tak, dono ends ko shamil karke, ginti karte hain. Revati ke baad ginti wapas Ashwini se chalti hai. Steps yeh hain:",
    },
    {
      type: "ul",
      items: [
        "Vadhu ki janm nakshatra se var ki janm nakshatra tak inclusive count karein. Formula: ((var ka number − vadhu ka number + 27) mod 27) + 1. Same nakshatra ho to count 1 hota hai.",
        "Is count ko 9 se bhaag dein aur shesh (remainder) rakhein. Shesh 0 ho — yaani 9, 18 ya 27 par poora bhaag — to use 9 maana jaata hai.",
        "Wahi shesh neeche di gayi 9 tara table mein naam aur shubh/ashubh batata hai.",
        "Ab ulti disha: var ki nakshatra se vadhu tak wahi inclusive count, 9 se bhaag, shesh, aur uski tara.",
      ],
    },
    {
      type: "p",
      text: "Sabse common galti exclusive count hai — starting nakshatra ko 0 maan lena, usko chhod kar aage ginna. Isse har tara ek step khisak jaati hai aur report par galat naam aa sakta hai. Astrojanta inclusive count use karta hai, jo Muhurta Chintamani wali standard Ashtakoot rule hai.",
    },

    { type: "h2", text: "9 tara table: kaun si shubh, kaun si ashubh" },
    {
      type: "p",
      text: "Shesh 3, 5 ya 7 — Vipat, Pratyari aur Vadha — ashubh maani jaati hain. Baaki shesh, jaise 1, 2, 4, 6, 8 aur 0 (9), shubh hain. Naam alag-alag books mein thode vary karte hain; kaam ek hi tara ka rehta hai.",
    },
    {
      type: "table",
      head: ["Shesh (remainder)", "Tara", "Traditional reading", "Shubh / Ashubh"],
      rows: [
        ["1", "Janma (जन्म)", "Birth star itself", "Shubh"],
        ["2", "Sampat (संपत्)", "Wealth, gain", "Shubh"],
        ["3", "Vipat (विपत्)", "Obstacles, difficulty", "Ashubh"],
        ["4", "Kshema (क्षेम)", "Wellbeing, safety", "Shubh"],
        ["5", "Pratyari (प्रत्यरि)", "Opposition; also called Pratyak", "Ashubh"],
        ["6", "Sadhaka (साधक)", "Achievement; also written Sadhana", "Shubh"],
        ["7", "Vadha (वध)", "Harm; also called Naidhana", "Ashubh"],
        ["8", "Mitra (मित्र)", "Friend", "Shubh"],
        ["0 ya 9", "Ati-Mitra (अतिमित्र)", "Great friend; also called Parama Mitra", "Shubh"],
      ],
    },
    {
      type: "p",
      text: "Ek dhyaan ki baat: daily muhurat (Tara Bala) mein kuch paddhatiyan Janma tara ko mixed treat karti hain — kuch kaamon ke liye theek, kuch ke liye avoid. Kundli milan ki Tara koota mein remainder 1 (Janma) shubh hai aur gun milte hain. Dono uses same 9 naam share karti hain, lekin scoring alag hai.",
    },

    { type: "h2", text: "3, 1.5 aur 0 gun kaise milte hain" },
    {
      type: "p",
      text: "Har disha 1.5 gun ki hai. Shubh tara par 1.5 milte hain, ashubh (Vipat, Pratyari, Vadha) par 0. Dono dishaon ka jod Tara koota ka score hai:",
    },
    {
      type: "table",
      head: ["Dono dishaon ka result", "Tara score"],
      rows: [
        ["Dono tara shubh", "3 / 3"],
        ["Ek shubh, ek ashubh", "1.5 / 3"],
        ["Dono ashubh", "0 / 3"],
      ],
    },
    {
      type: "p",
      text: "Textbooks 0 ko possible score ki tarah list karti hain, lekin standard inclusive count mein ek arithmetical baat hai: dono dishaon ki ginti hamesha 29 hoti hai (27 nakshatra + dono ends do baar gine jaate hain). Isliye jab ek disha Vipat, Pratyari ya Vadha par padti hai, doosri disha hamesha kisi shubh tara par padti hai. Same janm nakshatra par dono dishaon ka count 1 hota hai — Janma, shubh — aur score 3. Astrojanta bhi yahi rule use karta hai, isliye sahi count par report mein Tara 0 almost nahi dikhta; jo kam score dikhta hai woh aam taur par 1.5 hota hai.",
    },

    { type: "h2", text: "Worked example: Ashwini aur Rohini" },
    {
      type: "p",
      text: "Maan lijiye vadhu ki janm nakshatra Ashwini hai (number 1) aur var ki Rohini (number 4).",
    },
    {
      type: "ul",
      items: [
        "Vadhu se var: Ashwini, Bharani, Krittika, Rohini — inclusive count 4. 4 ko 9 se bhaag dein, shesh 4. Yeh chauthi tara hai, Kshema, jo shubh hai — 1.5 gun.",
        "Var se vadhu: Rohini se ginti karke Revati hote hue wapas Ashwini tak — count 25. 25 ÷ 9 = 2, shesh 7. Yeh saatvi tara hai, Vadha, jo ashubh hai — 0 gun.",
        "Tara score: 1.5 + 0 = 1.5 / 3. Report par aksar 'One direction is strained' jaisa note dikhega.",
      ],
    },
    {
      type: "p",
      text: "Poore 3 gun ka chhota example: vadhu Ashwini, var Bharani. Vadhu se var ka count 2 (Sampat, shubh). Var se vadhu ka count 26; 26 ÷ 9 shesh 8 (Mitra, shubh). Dono disha shubh, isliye 3 / 3. Aur agar dono ki nakshatra ek hi ho, to dono taraf count 1 — Janma — aur score phir 3 / 3.",
    },

    { type: "h2", text: "Kam score ka matlab, aur kab yeh kam important maana jaata hai" },
    {
      type: "p",
      text: "Tara Ashtakoot ke halkay kootas mein se ek hai. 1.5 aane par total sirf 1.5 gun girta hai; theoretical 0 par bhi sirf 3. [Nadi dosha](/blog/nadi-dosha) 8 aur [Bhakoot dosha](/blog/bhakoot-dosha) 7 gun le jaate hain. Dono milkar 15 — jo Varna, Vashya, Tara, [Yoni](/blog/yoni-koota) aur [Graha Maitri](/blog/graha-maitri) ke milakar ke barabar hai. Isliye Tara 1.5, lekin saaf Nadi, Bhakoot aur accha [Gana](/blog/gana-dosha), aksar us match se behtar padhta hai jisme Tara 3 ho aur Nadi 0.",
    },
    {
      type: "p",
      text: "Vipat, Pratyari ya Vadha ke naam kaafi tez hain, lekin yeh relational categories hain — obstacles, opposition, harm ke traditional labels. Yeh medical prediction nahi hain, aur in naam ko bimari ya durghatna ka vachan maan lena is koot ke scope se bahar hai. 1.5 is koot mein ek normal, acceptable result maana jaata hai: ek disha ashubh hai, doosri shubh hai, aur poore 1.5 gun mil jaate hain.",
    },
    {
      type: "p",
      text: "Tara ko Nadi ya Bhakoot ki tarah ek lambi classical cancellation list nahi milti. Standard Ashtakoot tables 1.5 ya 0 ko score mein hi rakhte hain; koi widely accepted rule in points ko wapas 3 nahi kar deta. Kuch modern ya popular sources acchi [Graha Maitri](/blog/graha-maitri), saaf Nadi-Bhakoot, ya friendly rashi-lords ko compensating factor kehte hain, lekin yeh printed number ka rewrite nahi hai. Astrojanta raw Tara score hi dikhata hai.",
    },
    {
      type: "p",
      text: "Koi paid puja, ratna ya special ritual is score ko 3 nahi bana deta. Pehle Nadi-Bhakoot jaisi bhaari rows aur 36-gun total dekh lein. Kuch parivaar shanti path, ghar ki pooja ya daan rakhte hain; yeh unki marzi hai, koi paid package nahi. Faisla aakhir mein dono parivaar milkar lete hain.",
    },
    {
      type: "p",
      text: "Tara, Yoni, Gana aur Nadi — chaaron birth star se chalte hain aur milakar 21 gun lete hain. Varna, Vashya, Graha Maitri aur Bhakoot Moon sign se chalte hain aur milakar 15 gun hain. Isliye birth time itni galat ho ki nakshatra badal jaaye, to Tara ke saath Yoni, Gana aur Nadi bhi ek saath badal sakte hain. Time birth certificate se, Indian births ke liye IST mein, aur actual birth city se daalein — ghar ke shehar se nahi.",
    },
  ],
  faqs: [
    {
      q: "Tara koota kya hota hai?",
      a: "Tara koota Ashtakoot gun milan ka teesra koot hai. Yeh dono ki janm nakshatra ke beech, dono dishaon mein, inclusive count karke 9 tara mein se ek naam nikalta hai, aur usse maximum 3 gun milte hain. Ise Dina koota ya Tara Bala bhi kehte hain.",
    },
    {
      q: "Tara koota mein kitne gun hote hain?",
      a: "Maximum 3 gun, 36 ke total mein. Yeh Varna (1) aur Vashya (2) se bhaari hai, lekin Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7) aur Nadi (8) se halki hai.",
    },
    {
      q: "9 tara kaun si hain, aur kaun si ashubh maani jaati hain?",
      a: "Janma, Sampat, Vipat, Kshema, Pratyari, Sadhaka, Vadha, Mitra aur Ati-Mitra. Shesh 3 (Vipat), 5 (Pratyari) aur 7 (Vadha) ashubh hain; 1, 2, 4, 6, 8 aur 0/9 shubh hain. Kundli milan mein Janma (shesh 1) shubh hai.",
    },
    {
      q: "Tara ki ginti kaise karte hain?",
      a: "Vadhu ki janm nakshatra se var tak inclusive count karein — starting nakshatra ko 1 se shuru karke, dono ends shamil. Us number ko 9 se bhaag dein; shesh tara batata hai. Shesh 0 ho to 9 (Ati-Mitra) maanein. Phir yahi ginti var se vadhu tak karein. Starting nakshatra ko chhodna (exclusive count) common galti hai.",
    },
    {
      q: "Same nakshatra ho to Tara score kya hota hai?",
      a: "Dono dishaon ka count 1 hota hai, jo Janma tara hai, aur Janma milan mein shubh maani jaati hai. Score 3 / 3 hota hai.",
    },
    {
      q: "Tara 1.5 ya 0 aaye to kya rishta nahi banana chahiye?",
      a: "Nahi, akela kam Tara score rishta todne ka kaaran nahi hai. 1.5 is koot mein common aur generally acceptable result hai, aur isse total sirf 1.5 gun girta hai. Tara chhod kar Nadi, Bhakoot, Gana, kul score, Manglik status aur dono ki alag charts pehle padhein.",
    },
    {
      q: "Tara koota mein 0 kab aata hai?",
      a: "Tables 0 tab list karti hain jab dono dishaon ki tara ashubh ho. Standard inclusive count par dono dishaon ki ginti 29 hoti hai, isliye dono ek saath Vipat, Pratyari ya Vadha par nahi padti. Sahi count par 0 almost nahi aata; kam score aam taur par 1.5 hota hai.",
    },
    {
      q: "Tara koota rashi par depend karti hai kya?",
      a: "Nahi, sirf dono janm nakshatra par. Chandra rashi is koot mein use nahi hoti. Isliye same rashi wali do jodiyon ka Tara score alag ho sakta hai.",
    },
    {
      q: "Tara Bala aur Tara koota ek hi cheez hain kya?",
      a: "Wahi 9 tara dono jagah use hoti hain. Kundli milan mein aap partner ki nakshatra tak count karte hain aur 3 gun nikalte hain. Muhurat mein aap apni janm nakshatra se us din ki nakshatra tak count karte hain, jo alag use hai. Milan mein Janma tara shubh hai; din ke muhurat mein kuch paddhatiyan use mixed treat karti hain.",
    },
    {
      q: "Tara koota ka parihar kya hai?",
      a: "Koi paid puja, ratna ya special ritual is score ko 3 nahi bana deta. Tara ke liye Nadi ya Bhakoot jaisi widely accepted classical cancellation list nahi hai; printed score raw hi rehta hai. Pehle Nadi-Bhakoot jaisi bhaari rows aur total dekh lein. Kuch ghar shanti path, ghar ki pooja ya daan rakhna pasand karte hain; yeh unki marzi hai.",
    },
  ],
};

const grahaMaitri: Post = {
  slug: "graha-maitri",
  title: "Graha Maitri: Rashi Lord Table aur 5 Gun",
  h1: "Graha Maitri – Rashi Lord Ki Friendship Table, 0 Se 5 Gun Kaise Milte Hain, aur Score Kam Aaye To Kya",
  description:
    "Graha Maitri kya hai? Rashi lord ki friend, neutral, enemy table, 5 gun kaise milte hain, kam score ka matlab aur parihar, plus free kundli milan tool.",
  keyword: "graha maitri",
  published: "2026-11-26",
  updated: "2026-12-18",
  intro:
    "Report mein 'Graha Maitri: 1/5' ya kam gun dikhe to ghar mein aksar yahi sawal uthta hai — kya soch-samajh mein yeh rishta nahi chalega? Graha Maitri Ashtakoot gun milan ka paanchva koot hai, 36 mein se 5 gun ka, aur yeh dono ki Chandra rashi ke swami (sign lords) ki natural friendship se nikalta hai. Yeh kisi ke character ka grade nahi hai. Is guide mein 12 rashi ke lords, saat grahon ki friend–neutral–enemy table, 0 se 5 gun kaise bante hain, examples, kam score ka matlab, aur jo parihar parampara mein bataye jaate hain — seedhe shabdon mein. Lords ki friendship ka score [kundli matching](/matching) tool mein turant nikalta hai — dono ki birth details daalna kaafi hai.",
  body: [
    { type: "h2", text: "Short answer: Graha Maitri kya hai?" },
    {
      type: "ul",
      items: [
        "Graha Maitri Ashtakoot milan ka paanchva koot hai, maximum 5 gun. Yeh dono ki Chandra rashi ke swami (rashi lords) ki naisargika (natural) friendship ko compare karta hai.",
        "Pehle 12 rashi ke lords dekhein, phir saat grahon ki friend, neutral aur enemy table. Isi se 0 se 5 gun bante hain — nakshatra is koot mein use nahi hoti.",
        "Standard Ashtakoot bands: same lord ya mutual friends = 5; ek mitra aur doosra neutral = 4; dono neutral = 3; mitra–shatru ya sama–shatru = 1; dono shatru = 0.",
        "Astrojanta ka calculator in bands ko 5, 4 aur 1 mein simplify karta hai. Farq neeche imaandaari se likha hai, taaki do websites ka score alag dikhe to ghabrahat na ho.",
        "Ek halka koot kam aane se rishta nahi tut-ta. Pehle total, [Nadi](/blog/nadi-dosha), [Bhakoot](/blog/bhakoot-dosha) aur [Yoni koota](/blog/yoni-koota) dekhein — Nadi aur Bhakoot akele 15 gun lete hain, Graha Maitri 5.",
        "Graha Maitri ka number [kundli matching](/matching) par ek click mein milta hai. Moon sign clear nahi hai to [Moon sign calculator](/moon-sign) se nikaal lein.",
      ],
    },

    { type: "h2", text: "Graha Maitri kya hota hai?" },
    {
      type: "p",
      text: "Jab North aur Central India mein rishta milta hai, to pehla formal step aksar Ashtakoota hota hai: aath kootas, kul 36 gun, aur har koot sirf Moon sign aur nakshatra se. Baaki saat kootas ka short map [kundli milan online free](/blog/kundli-milan-online-free) mein hai. Graha Maitri paanchva koot hai aur 5 gun ka hai. Yeh [Yoni](/blog/yoni-koota) (4) ke baad aata hai, aur [Gana](/blog/gana-dosha) (6), [Bhakoot](/blog/bhakoot-dosha) (7) aur [Nadi](/blog/nadi-dosha) (8) se halka hai.",
    },
    {
      type: "p",
      text: 'Yahan "maitri" ka matlab rashi ke swami grahon ki natural friendship hai — mitra, sama (neutral) ya shatru. Classical texts isse mansik taalmel, soch-samajh aur daily decisions mein comfortably saath reh paane ka andaza lagate hain. Yeh na to IQ ka test hai, na hi kisi ke character ka certificate. Do logon ki Chandra rashi ke lords milte hain, isliye same insaan alag partner ke saath 5 bhi le sakta hai aur 0 ya 1 bhi.',
    },
    {
      type: "p",
      text: "Graha Maitri poori Chandra rashi par lagti hai, nakshatra par nahi. Birth time ki chhoti si galti tabhi score badlegi jab Chandrama kisi doosri rashi mein chala jaaye — yeh rashi sandhi (sign change) ke aas-paas hota hai, kyunki Chandrama lagbhag dhai din mein rashi badalta hai. Moon sign confirm karne ke liye [Moon sign and Nakshatra finder](/moon-sign) ya free [Janam Kundli](/kundli) kaafi hai.",
    },

    { type: "h2", text: "12 rashi aur unke swami (lords)" },
    {
      type: "p",
      text: "Yeh wahi standard rashi-lord list hai jo Vedic jyotish aur Astrojanta ka matching tool use karta hai. Graha Maitri ke liye sirf Moon sign ka lord chahiye, Lagna ya Surya rashi ka nahi.",
    },
    {
      type: "table",
      head: ["Rashi", "Lord (swami)"],
      rows: [
        ["Mesh (Aries)", "Mangal (Mars)"],
        ["Vrishabh (Taurus)", "Shukra (Venus)"],
        ["Mithun (Gemini)", "Budh (Mercury)"],
        ["Kark (Cancer)", "Chandra (Moon)"],
        ["Simha (Leo)", "Surya (Sun)"],
        ["Kanya (Virgo)", "Budh (Mercury)"],
        ["Tula (Libra)", "Shukra (Venus)"],
        ["Vrishchik (Scorpio)", "Mangal (Mars)"],
        ["Dhanu (Sagittarius)", "Guru (Jupiter)"],
        ["Makar (Capricorn)", "Shani (Saturn)"],
        ["Kumbh (Aquarius)", "Shani (Saturn)"],
        ["Meen (Pisces)", "Guru (Jupiter)"],
      ],
    },
    {
      type: "p",
      text: "Paanch jodiyaan same lord share karti hain, aur in par Graha Maitri hamesha 5 hoti hai: Mesh–Vrishchik (dono Mangal), Vrishabh–Tula (dono Shukra), Mithun–Kanya (dono Budh), Dhanu–Meen (dono Guru), aur Makar–Kumbh (dono Shani). Kark aur Simha ka lord unique hai, isliye unka same-lord partner nahi hota.",
    },

    { type: "h2", text: "Friend, neutral, enemy table" },
    {
      type: "p",
      text: "Ashtakoota mein yeh naisargika maitri (permanent / natural friendship) use hoti hai, jo graha ke swabhav se banati hai. Yeh tatkalika maitri nahi hai — woh janm kundli mein graha kahan baithe hain us par depend karti hai, aur standard 36-gun score mein nahi jaati. North Indian matching mein yahi table almost universal hai:",
    },
    {
      type: "table",
      head: ["Graha", "Friends (mitra)", "Neutrals (sama)", "Enemies (shatru)"],
      rows: [
        ["Surya (Sun)", "Chandra, Mangal, Guru", "Budh", "Shukra, Shani"],
        ["Chandra (Moon)", "Surya, Budh", "Mangal, Guru, Shukra, Shani", "Koi nahi"],
        ["Mangal (Mars)", "Surya, Chandra, Guru", "Shukra, Shani", "Budh"],
        ["Budh (Mercury)", "Surya, Shukra", "Mangal, Guru, Shani", "Chandra"],
        ["Guru (Jupiter)", "Surya, Chandra, Mangal", "Shani", "Budh, Shukra"],
        ["Shukra (Venus)", "Budh, Shani", "Mangal, Guru", "Surya, Chandra"],
        ["Shani (Saturn)", "Budh, Shukra", "Guru", "Surya, Chandra, Mangal"],
      ],
    },
    {
      type: "p",
      text: "Dhyan rahe: friendship hamesha dono taraf se same nahi hoti. Sabse clear example Chandra aur Budh hain — Chandra Budh ko mitra maanta hai, lekin Budh Chandra ko shatru. Isi one-way relation ki wajah se Kark ka Mithun ya Kanya ke saath classical score aksar 1 hota hai, 5 nahi.",
    },

    { type: "h2", text: "0 se 5 gun kaise milte hain" },
    {
      type: "p",
      text: "Ashtakoota mein Graha Maitri maximum 5 gun ki hai. Standard North Indian table dono lords ki nazar ek doosre par milakar yeh bands deti hai:",
    },
    {
      type: "ul",
      items: [
        "5 gun: dono ka lord same ho, ya dono ek doosre ko mitra maante hon (mutual friends).",
        "4 gun: ek lord doosre ko mitra maane, aur doosra use neutral maane (friend–neutral).",
        "3 gun: dono ek doosre ko neutral maante hon (mutual neutrals).",
        "1 gun: ek mitra aur doosra shatru (friend–enemy), ya ek neutral aur doosra shatru (neutral–enemy).",
        "0 gun: dono ek doosre ko shatru maante hon (mutual enemies).",
      ],
    },
    {
      type: "table",
      head: ["Boy's rashi (lord)", "Girl's rashi (lord)", "Relation", "Classical score"],
      rows: [
        ["Vrishabh (Shukra)", "Tula (Shukra)", "Same lord", "5"],
        ["Simha (Surya)", "Kark (Chandra)", "Mutual friends", "5"],
        ["Mesh (Mangal)", "Dhanu (Guru)", "Mutual friends", "5"],
        ["Simha (Surya)", "Mithun (Budh)", "Friend–neutral", "4"],
        ["Kark (Chandra)", "Mesh (Mangal)", "Friend–neutral", "4"],
        ["Mesh (Mangal)", "Vrishabh (Shukra)", "Mutual neutrals", "3"],
        ["Dhanu (Guru)", "Makar (Shani)", "Mutual neutrals", "3"],
        ["Kark (Chandra)", "Mithun (Budh)", "Friend–enemy (Chandra–Budh)", "1"],
        ["Kark (Chandra)", "Tula (Shukra)", "Neutral–enemy", "1"],
        ["Simha (Surya)", "Tula (Shukra)", "Mutual enemies", "0"],
        ["Simha (Surya)", "Makar (Shani)", "Mutual enemies", "0"],
      ],
    },
    {
      type: "p",
      text: "Direction se farq nahi padta: Simha–Tula aur Tula–Simha, dono classical table mein 0 hi dete hain. Mutual enemies ki sirf do graha-jodiyan hain — Surya–Shukra aur Surya–Shani — isliye 0 relatively uncommon hai. Mutual neutrals bhi sirf do jodiyon par aate hain: Mangal–Shukra (jaise Mesh–Vrishabh) aur Guru–Shani (jaise Dhanu–Makar).",
    },

    { type: "h2", text: "Astrojanta ka tool Graha Maitri ke liye kya karta hai (honestly)" },
    {
      type: "p",
      text: "Families in numbers par faisla karti hain, isliye seedha bataate hain ki hamara [kundli matching](/matching) tool kya karta hai. Yeh upar wali classic 5-band table ko teen bands mein rakhta hai:",
    },
    {
      type: "ul",
      items: [
        "5/5: same rashi lord, ya dono lords ek doosre ke natural friends.",
        "4/5: friendship ek taraf ho — chahe doosri taraf neutral ho ya enemy.",
        "1/5: baaki saari jodiyaan, jisme mutual neutrals, neutral–enemy aur mutual enemies sab aa jaate hain.",
        "Tool kabhi 3 ya 0 nahi dikhata, aur score mein points wapas nahi jodta.",
      ],
    },
    {
      type: "p",
      text: "Is simplification ka asar teen jagah dikhta hai. Mutual neutrals (Mangal–Shukra, Guru–Shani) classical table mein 3 hote hain, tool mein 1. Mutual enemies (Surya–Shukra, Surya–Shani) classical mein 0, tool mein 1. Aur sirf ek friend–enemy jodi — Chandra–Budh, yaani Kark ka Mithun ya Kanya ke saath — classical mein aksar 1, tool mein 4, kyunki Chandra Budh ko mitra maanta hai. Baaki friend–neutral aur mutual-friend cases dono systems mein same rehte hain. Kai doosre calculators beech ke bands alag rakhte hain, ya friend–enemy ko 0 ya 1 dete hain; isliye do websites par 1–3 gun ka farq ho sakta hai, jabki rashi-lord list aur friend table almost same hoti hai.",
    },

    { type: "h2", text: "Score kam aaye to kya? Kitna matter karta hai?" },
    {
      type: "p",
      text: "Graha Maitri beech ke kootas mein se ek hai. Poore 5 gun chhutne par total 5 girta hai — [Yoni](/blog/yoni-koota) se ek gun zyaada, lekin [Nadi dosha](/blog/nadi-dosha) (8) aur [Bhakoot dosha](/blog/bhakoot-dosha) (7) se kaafi kam. Dono bhaari koot milkar 15 gun lete hain, jo Varna, [Vashya](/blog/vashya-koota), Tara, Yoni aur Graha Maitri ke kul barabar hain. Isliye Graha Maitri 1, lekin saaf Nadi, Bhakoot aur accha [Gana](/blog/gana-dosha), aksar us match se behtar padhta hai jisme Graha Maitri 5 ho aur Nadi 0.",
    },
    {
      type: "p",
      text: "Agar report mein Graha Maitri 1/5 hai, to is ek row ki wajah se rishta mat tod dein. Total aur bhaari koot pehle dekhein — [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein bands likhe hain. Classical floor 18/36 hai, lekin kaunsi row zero hai, woh total se zyada maayne rakhta hai. Manglik 36 gun ke bahar chalta hai — [Manglik dosha](/blog/manglik-dosha-meaning) padhein aur [Manglik tool](/manglik) par alag se check karein.",
    },
    {
      type: "p",
      text: "Ek aur practical baat: kam Graha Maitri sirf 5 gun hi nahi kati. [Bhakoot](/blog/bhakoot-dosha) aur [Gana](/blog/gana-dosha) ke mukhya classical parihar isi baat par tikte hain ki dono rashi-lords same hon ya natural friends. Jab Graha Maitri 5/5 ho, woh hint milta hai ki yeh exceptions apply ho sakti hain. Jab score 1 ho, woh exceptions aam taur par available nahi rehti. Isliye is koot ko do baar padhein — khud ke 5 gun ke liye, aur doosre doshon ke parihar ke liye.",
    },

    { type: "h2", text: "Graha Maitri ka parihar: cancellation conditions" },
    {
      type: "p",
      text: "Graha Maitri ko Nadi, Bhakoot ya Gana ki tarah ek named dosha ki tarah rare formal cancellation list nahi milti. Standard Ashtakoot tables 0 ya 1 ko score mein hi rakhte hain; koi widely accepted rule in points ko wapas 5 nahi kar deta. Jo cheezein parampara mein batayi jaati hain, woh aam taur par compensating factors hain, printed number ka rewrite nahi.",
    },
    {
      type: "ul",
      items: [
        "Panchadha / compound friendship. Kuch schools naisargika maitri ke saath tatkalika maitri (dono janm kundliyon mein rashi-lords ki position) bhi jodte hain. Agar compound friendship natural se behtar ho, to kai astrologers is koot ko kam tense padhte hain. Iske liye poori kundli chahiye, sirf Moon sign nahi. Astrojanta yeh apply nahi karta; score hamesha natural friendship par raw rehta hai.",
        "Lagna (ascendant) lords ki friendship. Agar dono ke Lagna-swami mitra hon ya same hon, to mansik taalmel ka doosra sahara maana jaata hai — yeh 36-gun total nahi badalta.",
        "Saatve bhaav aur uske lord ki durdasha. Kuch readings 7th house ke bal ko bhi dekh kar kam Graha Maitri ko context deti hain. Yeh bhi alag, poori-kundli wali baat hai.",
        "Koi mehnga puja, ratna ya paid ritual is koot ko cancel nahi karta. Agar parivaar kuch karna chahe to apne family priest ki simple shanti, un dono grahon se judi pooja, ya dil se kiya daan hi traditional options hain. Jo koi kam score dikha kar mehnga upay bechne lage, usse door rahein aur poora chart padhein.",
      ],
    },
    {
      type: "p",
      text: "Ulta parihar zyaada clear hai, aur yahi families ke liye zyaada useful hai: jab Graha Maitri 5/5 ho — same lord ya mutual natural friends — to [Bhakoot dosha](/blog/bhakoot-dosha) aur [Gana dosha](/blog/gana-dosha) ke mukhya classical exceptions often apply hote hain, khaskar jab [Nadi](/blog/nadi-dosha) saaf ho. Tool un exceptions ko automatically apply nahi karta; raw score hi dikhata hai, aur reading astrologer ya parivaar par chhodta hai, kyunki schools inhe alag lagate hain. Detail unki alag guides mein hai.",
    },

    { type: "h2", text: "Graha Maitri free matching mein kaise dekhein" },
    {
      type: "ul",
      items: [
        "Dono ke birth date, time aur place haath mein rakhein. Birth certificate ka IST time hi daalein, khaaskar jab Moon sign sandhi ke paas ho.",
        "Phir [kundli matching](/matching) khol kar dono forms bhar dein. Report mein Graha Maitri ka score 5 mein se dikhega, saath mein baaki saat koot aur 36 ka total.",
        "Rashi confirm karne ke liye [Moon sign calculator](/moon-sign) ya [Janam Kundli](/kundli) kholen, phir upar wali rashi-lord aur friendship table se relation dekh lein.",
        "Total ka matlab [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein hai; Nadi, Bhakoot aur Yoni ke rules unki alag guides mein hain. Baaki kootas ka overview [kundli milan online free](/blog/kundli-milan-online-free) se milta hai.",
        'Koi row samajh na aaye to [AI astrologer](/ai-astrologer) se Hindi, Hinglish ya English mein poochhein, jaise: "Hamara Graha Maitri 1 hai, Bhakoot ka parihar lagega kya?" Ise explanation samjhein, faisla nahi.',
      ],
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Graha Maitri ek paramparik Ashtakoot check hai; 5 gun ka score sirf dono ki Chandra rashi ke lords ki natural friendship par aadharit hai aur kisi rishte ka akela faisla nahi hona chahiye. Alag panchang beech ke bands mein 1–3 gun ka farq de sakte hain, lekin 12 rashi-lords aur naisargika friend–neutral–enemy table generally stable hain. Astrojanta koi pooja, ratna ya upay nahi bechta. Aakhri baat dono parivaar ki hai, poori kundli dekhne ke baad. Numbers kaise nikalte hain, yeh [methodology](/about-methodology) mein step-by-step hai.",
    },
  ],
  faqs: [
    {
      q: "Graha Maitri kya hai kundli milan mein?",
      a: "Graha Maitri Ashtakoot gun milan ka paanchva koot hai. Yeh ladke aur ladki ki Chandra rashi ke swami grahon (rashi lords) ki natural friendship ko compare karta hai aur maximum 5 gun deta hai.",
    },
    {
      q: "Graha Maitri kitne gun ki hoti hai?",
      a: "Graha Maitri 5 gun ki hai, 36 ke total mein. Yeh Yoni (4) se ek gun bhaari hai, lekin Gana (6), Bhakoot (7) aur Nadi (8) se halki hai.",
    },
    {
      q: "Mere rashi ka lord kaun hai?",
      a: "Mesh aur Vrishchik ka lord Mangal hai; Vrishabh aur Tula ka Shukra; Mithun aur Kanya ka Budh; Kark ka Chandra; Simha ka Surya; Dhanu aur Meen ka Guru; Makar aur Kumbh ka Shani. Graha Maitri isi lord se nikalti hai, Lagna ya Surya rashi se nahi.",
    },
    {
      q: "Graha Maitri 1 ya 0 aaye to kya rishta nahi banana chahiye?",
      a: "Nahi, akela kam Graha Maitri rishta todne ka kaaran nahi hai. Isse total zyaada se zyaada 5 gun girta hai. Is ek row se pehle Nadi, Bhakoot, Gana, 36-gun total, Manglik status aur dono ki alag kundli khol kar dekhein.",
    },
    {
      q: "Same rashi lord ya mutual friends best hain kya?",
      a: "Haan, is koot mein dono cases poore 5 gun dete hain, jo sabse accha Graha Maitri score hai. Isi condition par Bhakoot aur Gana ke mukhya classical parihar bhi aksar tikte hain. Phir bhi ek Graha Maitri number se shaadi ka faisla nahi hota.",
    },
    {
      q: "Do websites par Graha Maitri score alag kyun aata hai?",
      a: "Kyunki kuch tables poori 5-band scoring use karti hain (5, 4, 3, 1, 0), aur kuch beech ke cases ko alag points deti hain. Astrojanta same lord ya mutual friends par 5, ek-taraf ki friendship par 4, aur baaki par 1 deta hai — isliye mutual neutrals 3 ki jagah 1, mutual enemies 0 ki jagah 1, aur Chandra–Budh (friend–enemy) 1 ki jagah 4 aa sakta hai. Rashi-lord list aur friend table zyaadatar jagah same rehti hain.",
    },
    {
      q: "Graha Maitri ka parihar kya hai?",
      a: "Koi paid puja, ratna ya special ritual is score ko 5 nahi bana deta. Kuch schools compound (naisargika plus tatkalika) friendship ya Lagna-lord maitri ko compensating factor maante hain, lekin 36-gun total raw hi rehta hai. Pehle bhaari koot aur kul score samajh lein. Parivaar chahe to shanti path, ghar ki pooja ya daan kar sakta hai — yeh unki parampara hai, is site ki sale nahi.",
    },
    {
      q: "Graha Maitri Bhakoot ya Gana dosha cancel karti hai kya?",
      a: "Jab Graha Maitri 5/5 ho — yaani rashi-lords same hon ya mutual natural friends — to Bhakoot aur Gana ke mukhya classical exceptions often apply ho sakte hain, khaskar saaf Nadi ke saath. Yeh automatic cancellation nahi hai; Astrojanta raw score hi dikhata hai, aur schools in exceptions ko alag lagate hain. Detail Bhakoot aur Gana guides mein hai.",
    },
  ],
};

const kundliSeShaadiKiUmar: Post = {
  slug: "kundli-se-shaadi-ki-umar",
  title: "Kundli Se Shaadi Ki Umar: Window Kaise Nikale",
  h1: "Kundli Se Shaadi Ki Umar – Ek Number Nahi, Timing Window: Worked Example Ke Saath Nikalna Seekhein",
  description:
    "Shaadi ki umar ek number nahi, ek window hoti hai. 7th house, Shukra-Guru, Navamsa aur dasha se apni window nikalne ka worksheet aur poora example.",
  keyword: "kundli se shaadi ki umar",
  published: "2026-11-28",
  updated: "2026-12-10",
  intro:
    'Ghar mein sawaal ek number ke roop mein aata hai — "kundli se batao, shaadi kitni umar mein hogi?" Jyotish us roop mein jawab deta hi nahi. Jo nikalta hai woh ek window hoti hai: saal ya do saal ka ek daur jisme chart ke shaadi wale hisse active hote hain. Is guide ka kaam yahi hai — apni kundli se woh window khud nikalna. Neeche ek worksheet hai jisme paanch cheezein ek jagah likhni hoti hain, phir unhe milakar window banane ka tarika, aur aakhir mein ek poora worked example jisme ek sample chart se do window nikaali gayi hain. Apni chart dekhne ke liye free [janam kundli by date of birth](/kundli) banayein, phir [AI astrologer](/ai-astrologer) se Hindi ya Hinglish mein poochhein.',
  body: [
    { type: "h2", text: "Seedha jawab: kundli se shaadi ki umar kaise dekhein?" },
    {
      type: "ul",
      items: [
        "Kundli ek exact shaadi-wali umar nahi likhti. Woh vivah yog (chart mein potential) aur vivah kaal (dasha aur gochar ki windows) dikhati hai — yani saal-do-saal ka ek daur, ek birthday nahi.",
        "Window nikaalne ka tarika seedha hai: paanch cheezein ek kaagaz par likhein (neeche worksheet hai), phir unme se jitni ek hi daur par point karein, woh daur hi aapki window hai.",
        "Pehle Lagna se 7th house (Kalatra bhava) aur 7th lord dekhein — ghar mein kaun se grah hain, 7th lord kahan baitha hai, kitna strong hai. Chandra Lagna se bhi yahi check useful hai.",
        "Shukra (Venus) shaadi aur relationship ka general karaka hai, khas taur par purush kundli mein. Guru (Jupiter) parampara mein stree kundli ke pati/husband ka karaka maana jaata hai.",
        "Navamsa (D9) shaadi ke liye zaroori chart hai. D1 ke saath D9 ka 7th house, Shukra aur Guru milakar padhe jaate hain.",
        "Timing aksar un dasha-antardasha mein sochi jaati hai jahan 7th lord, Shukra, Guru, ya 7th ghar se jude grah active hon — jab gochar, khaas kar Guru, bhi support kare.",
        'Sahi janm samay zaroori hai. Time galat ho to Lagna, Navamsa aur dasha balance badal sakte hain, isliye "calculator ne 26 saal bata diya" wala jawab bharosemand nahi hota.',
        "Apni chart free [Janam Kundli](/kundli) par banayein: Lagna, 7th house, Navamsa aur Vimshottari dasha wahan milte hain. Phir [AI astrologer](/ai-astrologer) se specific sawaal poochhein.",
      ],
    },

    { type: "h2", text: "Kundli se shaadi ki umar ka asal matlab kya hai?" },
    {
      type: "p",
      text: "Indian families often want one number: 24, 27, 30. Classical Jyotish woh ek number nahi bechta. Pehle chart mein dekha jaata hai ki vivah ka yog kitna saaf hai — 7th house, uske lord, karaka grahas, aur Navamsa. Uske baad dasha batati hai ki woh yog kab ripe ho sakta hai, aur gochar ek trigger ki tarah kaam karta hai. Teen layers milkar ek window banate hain, ek birthday nahi.",
    },
    {
      type: "p",
      text: 'Isliye do alag cheezein mix nahi karni chahiye. [Kundli milan](/blog/kundli-milan-online-free) yeh dekhta hai ki do logon ki Chandra rashi-nakshatra kitni compatible hain — 36 gun, Nadi, Bhakoot, Manglik. Yeh article timing ke baare mein hai: ek vyakti ki apni kundli mein shaadi ka yog kab active ho sakta hai. Milan "kiske saath", yeh guide "kis daur mein" — dono kaam alag hain, aur dono useful hain.',
    },

    { type: "h2", text: "Kya check karein: ek simple table" },
    {
      type: "table",
      head: ["Check", "Kahan dekhein", "Kya note karein"],
      rows: [
        [
          "7th house aur 7th lord",
          "D1, Lagna se; Chandra Lagna se bhi",
          "7th mein kaun se grah, 7th lord ka ghar, sign aur strength",
        ],
        [
          "Shukra aur Guru",
          "D1 aur D9",
          'Dignity, 7th par drishti, combustion ya affliction — kamzor hone ka matlab "shaadi nahi" nahi hota',
        ],
        [
          "Navamsa (D9)",
          "Free kundli ki Navamsa chart",
          "D9 ka 7th house, wahan ke lord, aur Shukra-Guru ki dasha ke liye unki D9 condition",
        ],
        [
          "Vimshottari dasha",
          "Kundli ki dasha timeline",
          "7th lord, Shukra, Guru, 7th-sthit grah, ya D9 ke 7th lord ki mahadasha/antardasha",
        ],
        [
          "Gochar (transits)",
          "Chal rahe Guru, Shani, Rahu-Ketu",
          "Guru ka 7th, 7th lord ya Shukra par jaana/aspect; Shani delay ya seriousness; Rahu-Ketu 1/7 axis par sudden twists",
        ],
      ],
    },
    {
      type: "p",
      text: 'Yeh table ek reading order hai, prediction nahi. Ek strong box baaki ko cancel nahi karta, aur ek tight 7th house shaadi ko "band" nahi kar deta. Poori picture milakar padhein.',
    },

    { type: "h2", text: "Step 1: 7th house aur 7th lord" },
    {
      type: "p",
      text: "Saatvaan bhav Kalatra bhava hai — shaadi, jeevan saathi aur partnership ka mukhya ghar. Lagna se 7th dekhna sabse pehla step hai, kyunki Lagna poori chart ka lens hai. North Indian paddhati mein Chandra Lagna se 7th bhi routinely check hota hai; kabhi-kabhi dono pictures thodi alag dikhti hain, aur dono ko note karna useful hai.",
    },
    {
      type: "p",
      text: "Yahan teen baatein likh lein: 7th house mein kaun se grah baithe hain, 7th lord kis rashi aur kis bhav mein hai, aur woh lord strong hai ya peedhit (for example, neech, combust, ya 6th/8th/12th jaisi dusthana placement). 7th lord ka 6th, 8th ya 12th mein hona aksar delay, extra mehnat, ya rishton mein lessons se joda jaata hai — iska automatic matlab yeh nahi ki shaadi hogi hi nahi. Waise hi, 7th mein Shani ya Ketu dekh kar ghar mein darr failana classical reading nahi hai; yeh grah style aur timing badal sakte hain, event ko mita nahi dete.",
    },
    {
      type: "p",
      text: 'Agar Mangal 7th mein mila to ghar mein Manglik ki baat uthegi. Us check ka poora hisaab — kaunse ghar, Lagna se ya Chandra se, parihar ke rules, aur "28 saal ke baad khatam" wala belief — [Manglik dosha](/blog/manglik-dosha-meaning) mein hai, aur usi ko yahan dohraane ka koi faayda nahi. Is guide ke liye sirf itna yaad rakhein: Manglik ek status hai, timing formula nahi. Woh na window kholta hai, na band karta hai; window dasha aur gochar se banti hai.',
    },

    { type: "h2", text: "Step 2: Shukra aur Guru, the marriage karakas" },
    {
      type: "p",
      text: 'Ghar aur lord ke saath karaka grahas padhe jaate hain. Shukra love, comfort, spouse aur marriage ka general significator hai; bahut se Parashari readers use purush kundli ke kalatra karaka ke roop mein lete hain. Guru expansion, blessings aur dharma ka karaka hai, aur parampara mein stree kundli ke pati ka significator maana jaata hai. Dono ke liye dono grahas relevant ho sakte hain — ek ko ignore karke sirf "Venus weak hai" se faisla nahi hota.',
    },
    {
      type: "p",
      text: 'Shukra ya Guru 7th ko aspect karein, 7th lord ke saath juden, ya khud acchi dignity mein hon, to vivah yog generally saaf padta hai. Woh same grah neech, combust, ya bahut peedhit hon to timing late ho sakti hai, ya rishta zyada kaam maangta hai. Phir bhi yeh ek factor hai. Karaka ki tightness ko 7th lord, Navamsa aur dasha ke bina "shaadi nahi hogi" nahi bolna chahiye.',
    },

    { type: "h2", text: "Step 3: Navamsa (D9) kyun chhodte nahi" },
    {
      type: "p",
      text: "Navamsa har rashi ko nau hisso mein baantti hai, aur shaadi-spouse ke liye yeh sabse zyada use hone wali divisional chart hai. D1 bataati hai kya yog hai; D9 aksar yeh dikhati hai ki woh yog kitna solid hai. D9 ka 7th house aur uska lord, aur Shukra-Guru ki Navamsa condition, isliye D1 ke 7th ke saath parallel padhi jaati hai.",
    },
    {
      type: "p",
      text: "Ek practical warning: Navamsa birth time par bahut sensitive hai. Lagna roughly do ghante mein badalta hai, lekin Navamsa lagna usse kaafi jaldi shift ho sakta hai. Agar janm samay hospital record se 20–30 minute off ho, D1 ka 7th same reh sakta hai aur D9 badal sakta hai. Time confirm na ho to D9 par koi sakht conclusion nahi nikaalein. Astrojanta ki free [Janam Kundli](/kundli) D1 ke saath Navamsa bhi dikhati hai, isliye pehle time check karein, phir dono charts saath padhein.",
    },

    { type: "h2", text: "Step 4: Dasha se timing window kaise nikalte hain" },
    {
      type: "p",
      text: 'Vivah yog "hai" aur vivah "ab ho sakta hai" mein fark dasha se padha jaata hai. Aapki mahadasha-antardasha ki tarikhein [free kundli](/kundli) ki timeline par seedhi dikh jaati hain, aur agar aap khud ginna chahte hain — dasha balance, antardasha ki length, poora timeline — to woh poora hisaab [Vimshottari mahadasha kaise nikalein](/blog/vimshottari-mahadasha) mein hai. Yahan sirf yeh samajhna hai ki kaunsi dasha shaadi ke liye maayne rakhti hai. Sirf yeh dekhna kaafi nahi ki "Guru ki 16-saal ki mahadasha chal rahi hai, isliye is saal shaadi pakki hai" — 16 saal mein se kaunsa hissa, yeh antardasha batati hai.',
    },
    {
      type: "p",
      text: "Jo periods sabse zyada check kiye jaate hain:",
    },
    {
      type: "ul",
      items: [
        "7th lord ki mahadasha ya antardasha",
        "Shukra ya Guru ki dasha, jab yeh chart mein shaadi se jude hon",
        "7th house mein baithe, ya 7th par drishti karte grahas ki dasha",
        "Navamsa ke 7th lord ki dasha, jab D1 se bhi support ho",
        "Kabhi-kabhi 2nd lord (family, addition to the house) ya 11th lord (gains, fulfilment) ki dasha, as a supporting period, not as the only proof",
      ],
    },
    {
      type: "p",
      text: 'Shukra ki mahadasha 20 saal ki hoti hai, Guru ki 16 saal ki. Itne lambe daur mein shaadi har mahine nahi hoti; antardasha, 7th house ki condition aur gochar decide karte hain ki kaun sa hissa zyada relevant hai. Apni current mahadasha-antardasha [kundli](/kundli) ki timeline par dekhein, ya [AI astrologer](/ai-astrologer) se poochhein: "Meri chal rahi dasha shaadi ke yog se kaise judti hai?" — yeh "meri shaadi kab pakki hai?" se zyada useful sawaal hai.',
    },

    { type: "h2", text: "Step 5: Gochar — Guru, Shani aur Rahu-Ketu" },
    {
      type: "p",
      text: "Gochar transits hain: abhi grah aasman mein kahan chal rahe hain, aapke Lagna ya Chandra se. Natal yog aur dasha ke bina sirf gochar se umar nahi nikalte. Lekin jab dasha already shaadi ke grahas ki taraf ho, transits window ko tight kar sakte hain.",
    },
    {
      type: "ul",
      items: [
        "Guru ka 7th house, 7th lord, ya Shukra par transit ya aspect aksar supportive window maana jaata hai, kyunki Guru expansion aur blessings ka karaka hai.",
        'Shani 7th ya Shukra par delay, seriousness, ya late-but-stable commitment la sakta hai. Yeh automatically "mana" nahi hai; kai charts mein Shani ke daur ke baad hi shaadi settle hoti hai.',
        "Rahu-Ketu jab 1/7 axis par hon, to rishta achanak, unusual, ya foreign/out-of-circle connection ke roop mein aa sakta hai. Iske saath bhi dasha aur 7th lord padhna zaroori hai — nodes akeli guarantee nahi hain.",
      ],
    },

    { type: "h2", text: "Worksheet: paanch line likhein, window nikal aayegi" },
    {
      type: "p",
      text: "Ab paanchon steps ko ek kaagaz par le aate hain. Yeh woh tarika hai jisse ek number maangne ke bajaye aap khud ek daur nikaal paate hain. Apni kundli khol kar neeche ki har line bhariye — paanch minute ka kaam hai:",
    },
    {
      type: "table",
      head: ["Line", "Kya likhna hai", "Aapka jawab"],
      rows: [
        ["A", "7th lord kaunsa grah hai, aur woh kis bhav mein baitha hai", "jaise: Shukra, 12th bhav"],
        [
          "B",
          "7th house mein kaun se grah baithe hain (ya koi nahi), aur us par kiski drishti hai",
          "jaise: Rahu; Guru ki drishti",
        ],
        ["C", "Shukra aur Guru ki dignity — swa-rashi, uchch, neech, ast?", "jaise: Shukra swa-rashi, Guru theek"],
        ["D", "D9 ka 7th lord kaunsa grah hai", "jaise: Mangal"],
        [
          "E",
          "Agle 10 saal mein kaunsi mahadasha-antardasha chal rahi hain (dasha timeline se)",
          "jaise: Guru mahadasha, usme Shukra ki antardasha 2029–2032",
        ],
      ],
    },
    {
      type: "p",
      text: "Ab milaan ka ek hi niyam hai. Line E ki jo bhi antardasha A, B, C ya D mein likhe hue kisi grah se match kare, woh daur ek candidate window hai. Jitne zyada match, utni strong window. Ek bhi match na mile to us daur mein shaadi ka dabaav kam rehta hai — iska matlab 'nahi hogi' nahi, matlab 'yeh woh daur nahi hai'.",
    },
    {
      type: "p",
      text: "Do chhoti baatein jo is milaan ko behtar banati hain. Pehli: mahadasha aur antardasha dono ka match sabse mazboot signal maana jaata hai (jaise Shukra mahadasha mein Guru ki antardasha, jab dono shaadi se jude hon). Doosri: window par aakhri mohar gochar lagata hai — us daur mein Guru ka 7th house, 7th lord ya Shukra par se guzarna window ko tight kar deta hai.",
    },

    { type: "h2", text: "Ek poora example: do window kaise nikalti hain" },
    {
      type: "p",
      text: "Neeche padhai ke liye banaya gaya ek sample chart hai, kisi asli vyakti ka nahi. Lagna Vrishchik hai, to ghar is kram mein chalte hain: 1 Vrishchik, 2 Dhanu, 3 Makar, 4 Kumbh, 5 Meen, 6 Mesh, 7 Vrishabh, 8 Mithun, 9 Kark, 10 Simha, 11 Kanya, 12 Tula.",
    },
    {
      type: "table",
      head: ["Worksheet line", "Is chart mein"],
      rows: [
        [
          "A — 7th lord aur uska bhav",
          "7th house Vrishabh hai, to 7th lord Shukra. Shukra apni rashi Tula mein, 12th bhav mein.",
        ],
        [
          "B — 7th mein grah aur drishti",
          "Rahu 7th mein (Vrishabh). Guru 8th (Mithun) se apni 5th drishti se 12th ko dekh raha hai, 7th ko nahi.",
        ],
        [
          "C — Shukra aur Guru ki dignity",
          "Shukra swa-rashi mein (achhi dignity) par 12th bhav mein. Guru Mithun mein, 8th bhav mein — neech nahi, par ghar bhaari.",
        ],
        [
          "D — D9 ka 7th lord",
          "Is example ke liye maan lijiye D9 ka 7th lord Shukra hi hai, aur D9 mein woh theek haalat mein hai.",
        ],
        [
          "E — aane wale daur",
          "Dasha timeline (wahi jo [mahadasha guide](/blog/vimshottari-mahadasha) ke example mein bani thi, janm 12 March 1996): Rahu 2006–2024, Guru 2024–2040. Guru ke andar Guru–Guru 2024 se July 2026, Guru–Shani July 2026 se February 2029, Guru–Budh 2029 se May 2031, Guru–Ketu 2031 se April 2032, Guru–Shukra April 2032 se December 2034.",
        ],
      ],
    },
    { type: "h3", text: "Milaan: kaunsa daur point kar raha hai" },
    {
      type: "ul",
      items: [
        "Guru–Shukra (April 2032 se December 2034, umar 36 se 38) — antardasha ka lord Shukra hai, jo line A (7th lord) aur line D (D9 ka 7th lord) dono par aa raha hai, aur line C mein uski dignity bhi achhi hai. Teen match. Yeh is chart ki sabse mazboot window hai.",
        "Guru–Shani (July 2026 se February 2029, umar 30 se 33) — Shani kisi line par nahi hai, aur mahadasha lord Guru 8th mein hai. Koi seedha match nahi, to yeh window kamzor hai. Aam taur par is tarah ke daur mein baat chalti hai par tay hone mein der lagti hai.",
        "Rahu–Shukra (December 2017 se December 2020, umar 21 se 24) — Rahu line B par hai (7th house mein baitha hai) aur antardasha ka lord Shukra line A aur D par. Do match, isliye yeh pehli sambhav window thi, umar ke hisaab se jaldi.",
      ],
    },
    {
      type: "p",
      text: "To is sample chart ka jawab 'shaadi 27 saal mein hogi' nahi hai. Jawab yeh hai: do mazboot window hain — ek ikkis se chaubees ki umar mein (Rahu–Shukra) aur ek chhattees se athattees ki umar mein (Guru–Shukra) — aur beech ka Guru–Shani wala daur kamzor hai. Dono mazboot window mein Shukra common hai, kyunki is chart mein shaadi ka poora bojh Shukra par hai. Shukra 12th mein hone se rishta door, videsh, ya apne daayre se bahar se judne ka theme bhi aata hai, aur 7th mein Rahu usi baat ko dohra raha hai.",
    },
    {
      type: "p",
      text: "Gochar is window ko tight karta hai, lock nahi. Agar Guru–Shukra ke daur mein Guru ka gochar 7th house (Vrishabh) ya Shukra ke upar se guzar raha ho, to usi daur ke andar ek chhota, zyada sambhav hissa nikal aata hai. Yahi woh jagah hai jahan ek anubhavi jyotishi mahine tak le jaate hain — aur yahi woh jagah hai jahan guarantee dena band ho jaata hai.",
    },
    { type: "h3", text: "Is example se teen seekh" },
    {
      type: "ul",
      items: [
        "Ek chart mein ek se zyada window ho sakti hai. Pehli window chook jaana 'yog khatam' nahi hota.",
        "Ek hi grah baar-baar aaye (yahan Shukra) to wahi chart ka asli marriage significator hai, chahe kitaab kuch bhi general rule de.",
        "Bhaari dikhne wale placements — 7th mein Rahu, Shukra 12th mein — window ko rang dete hain (kaisa rishta, kahan se), use mitate nahi.",
      ],
    },

    { type: "h2", text: "Delay alag hai, denial alag hai" },
    {
      type: "p",
      text: 'Late shaadi ke common indicators — 7th ya Shukra par Shani, 7th mein Ketu, 7th lord ka dusthana mein hona, ya shaadi-karakas ki dasha life mein baad mein aana — aksar timing ko peeche dhakelte hain. Unhe "is janam shaadi nahi hogi" nahi padha jaana chahiye, khaskar ek yog dekh kar. Careful astrologers ek alone yoga se aisa claim rarely karte hain, kyunki Navamsa, dasha sequence, aur doosre supporting houses picture badal dete hain.',
    },
    {
      type: "p",
      text: "Asli zindagi bhi chart ke bahar chalti hai: padhai, career, family circumstances, aur yeh ki rishta kab actually aata hai. Kundli possibility aur daur dikhati hai. Woh kisi ko shaadi karne ya na karne ka order nahi deti. Isliye kisi bhi acchi baat ko sirf is liye na thukrein ke kisi app ne ek saal ka number de diya.",
    },

    { type: "h2", text: "Birth time, online calculators, aur jo claims avoid karni chahiye" },
    {
      type: "p",
      text: 'Date of birth se planets ki rashi aksar theek aa jaati hai, lekin Lagna, houses aur Navamsa janm samay aur jagah par depend karte hain. Dasha balance bhi Moon ke exact degree se chalta hai. Time na pata ho to Chandra-based reading ek starting point ho sakti hai, lekin "shaadi ki umar" usse nikalna weak hota hai. Time dhoondhne ke tips ke liye [rashi kaise pata kare](/blog/rashi-kaise-pata-kare) dekh sakte hain, aur chart banana ho to [free AI kundli guide](/blog/free-ai-kundli-online) use karein.',
    },
    {
      type: "ul",
      items: [
        'Jo tool sirf date of birth maang kar "aapki shaadi 26 saal mein hogi" likh de, usme dasha, 7th lord aur Navamsa ka kaam almost missing hota hai. Use result nahi maanein.',
        "Jo insaan exact mahina guarantee kare aur uske liye mehngi puja ya ratna beche, usse door rahein. Timing windows suggest kiye jaate hain, lock nahi kiye jaate.",
        "Dasha ke naam se rishta reject karna, ya medical/career faisla rokna, Jyotish ka sahi use nahi hai. Chart ek reflective lens hai, replacement nahi.",
      ],
    },

    { type: "h2", text: "Astrojanta par step-by-step kaise check karein" },
    {
      type: "ul",
      items: [
        "Sahi date, time aur place ke saath free [Janam Kundli](/kundli) banayein. Lagna, 12 bhav, Shukra-Guru, Navamsa aur current Vimshottari dasha note karein.",
        "Upar wali worksheet ki paanch line (A se E) bhar lein. Chart padhne ka order — bhav, uska swami, karaka, phir dasha — [kundli kaise padhein](/blog/ai-kundli-reader) mein ek worked example ke saath hai, aur dasha ki tarikhein khud ginni hon to [mahadasha kaise nikalein](/blog/vimshottari-mahadasha) mein.",
        'Free account se [AI astrologer](/ai-astrologer) ko specific sawaal dein, jaise: "Lagna se 7th lord kahan hai, aur meri chal rahi dasha usse kaise judti hai?" ya "Navamsa mein Shukra kaisa hai?" Pakki tarikh mat maangiye; explanation maangiye.',
        "Agar koi rishta chal raha hai, timing ke saath [kundli matching](/matching) bhi karein. Gun milan compatibility hai; yeh article aapki khud ki window ki baat karti hai.",
        "Jab koi daur supportive lage, tab date shortlist ke liye [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) dekh sakte hain, ya mahine-dar-mahine [February 2027](/blog/february-2027-shaadi-muhurat) aur [March 2027](/blog/march-2027-shaadi-muhurat) ki tarikhein — pehle yog aur milan, phir muhurat.",
      ],
    },

    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "Kundli se shaadi ki umar ek number nahi deti, ek window deti hai — aur woh window aap khud nikaal sakte hain. Paanch line likhiye (7th lord aur uska bhav, 7th ke grah aur drishti, Shukra-Guru ki dignity, D9 ka 7th lord, aur aane wale dasha-antardasha), phir dekhiye kaunsa daur un line mein likhe grahon se match karta hai. Jitne zyada match, utni mazboot window; gochar use tight karta hai, lock nahi. Sahi janm samay se free [kundli](/kundli) banayein, dasha ka hisaab [mahadasha guide](/blog/vimshottari-mahadasha) se karein, aur [AI astrologer](/ai-astrologer) se chart-based sawaal poochhein. Rishta ho to milan alag se check karein, aur kisi bhi number ke bharose faisla na karein.",
    },
  ],
  faqs: [
    {
      q: "Kundli se shaadi ki umar kaise pata chalti hai?",
      a: "7th house aur 7th lord, Shukra aur Guru, Navamsa, chal rahi Vimshottari dasha, aur gochar ko saath padhkar. Inse ek ya zyada timing windows nikalte hain, ek fixed umar nahi. Free kundli par yeh sab dikhta hai; AI astrologer se aap unhein plain language mein poochh sakte hain.",
    },
    {
      q: "Timing window nikaalne ka asaan tarika kya hai?",
      a: "Paanch cheezein ek jagah likhein: (A) 7th lord kaunsa grah hai aur kis bhav mein, (B) 7th house mein kaun se grah hain aur kiski drishti hai, (C) Shukra aur Guru ki dignity, (D) Navamsa ka 7th lord, aur (E) agle das saal ki mahadasha-antardasha. Ab jo bhi antardasha A, B, C ya D mein likhe grah se match kare, woh ek candidate window hai. Jitne zyada match, utni mazboot window.",
    },
    {
      q: "Ek kundli mein ek se zyada shaadi ki window ho sakti hai?",
      a: "Haan, aur aam taur par hoti hai. Ek hi grah — maan lijiye Shukra — agar 7th lord bhi ho aur Navamsa ka 7th lord bhi, to uski har mahadasha aur antardasha ek candidate daur ban jaati hai. Pehli window chook jaana 'yog khatam' nahi hota; agli window usi grah ke agle daur mein aati hai.",
    },
    {
      q: "Agar kisi daur mein ek bhi match na mile to kya matlab hai?",
      a: "Uska matlab sirf itna hai ki woh daur shaadi ke liye khaas nahi hai — 'shaadi nahi hogi' nahi. Aise daur mein aksar baat chalti hai par tay hone mein der lagti hai. Agla daur dekhein jisme 7th lord, Shukra, Guru ya D9 ka 7th lord antardasha mein aata ho.",
    },
    {
      q: "Kya kundli exact shaadi ki umar bata sakti hai?",
      a: "Nahi, aur jo tool exact saal-mahina guarantee kare us par bharosa na karein. Jyotish potential aur daur dikhata hai. Antardasha, gochar, birth-time accuracy aur zindagi ke haalaat window ko aage-peeche kar dete hain.",
    },
    {
      q: "Vivah yog kya hota hai?",
      a: "Vivah yog chart mein shaadi ke potential ko kehte hain — saaf 7th house, supportive 7th lord, aur acchi karaka/Navamsa condition. Yog ke baad bhi event tab socha jaata hai jab uske grahas ki dasha chale aur gochar bhi madad kare.",
    },
    {
      q: "Kaunsi dasha mein shaadi hoti hai?",
      a: "Koi ek dasha sabke liye fixed nahi hai. Common candidates 7th lord, Shukra, Guru, 7th ke grahas, aur kabhi D9 ke 7th lord ki mahadasha ya antardasha hote hain. Shukra 20 saal aur Guru 16 saal chalte hain, isliye antardasha aur transits ke bina sirf mahadasha ka naam kaafi nahi.",
    },
    {
      q: "7th house mein Shani ho to shaadi late hoti hai kya?",
      a: "Shani 7th ya Shukra par aksar delay, seriousness ya late-but-stable commitment se juda maana jaata hai, lekin yeh automatic inkaar nahi hai. Baaki chart, Navamsa aur dasha dekhna zaroori hai. Kai logon ki shaadi Shani ke influence ke daur mein ya uske baad settle hoti hai.",
    },
    {
      q: "Birth time na ho to shaadi ki umar nikal sakte hain?",
      a: "Bahut weakly. Bina time ke Lagna, houses aur Navamsa unreliable ho jaate hain, aur dasha balance bhi Moon ke exact degree par depend karta hai. Chandra rashi se general reading ho sakti hai, lekin usse precise umar nahi nikaaliye. Pehle janm samay confirm karein.",
    },
    {
      q: "Manglik ho to shaadi kab hogi?",
      a: 'Manglik hona ek alag check hai, timing formula nahi. Mars ke 1, 2, 4, 7, 8 ya 12 mein hone se dosha padhta hai, uske parihar rules alag hain, aur "28 saal ke baad khatam" wala belief automatic nahi hai. Detail Manglik dosha guide mein hai; umar ke liye phir bhi 7th lord, dasha aur Navamsa dekhein.',
    },
    {
      q: "Navamsa (D9) shaadi ke liye kyun zaroori hai?",
      a: "Navamsa traditionally marriage aur spouse ki chart hai, aur D1 ke yog ki andaruni strength bhi yahin se judge ki jaati hai. D1 aur D9 ko saath padhein. Yaad rahe, D9 birth time par sensitive hai, isliye galat time par D9 ke conclusions kamzor ho jaate hain.",
    },
    {
      q: "Online marriage age calculator sahi hota hai kya?",
      a: "Jo calculator sirf date of birth se ek number de, woh usually 7th lord, Navamsa aur dasha ko seriously use nahi karta. Use entertainment maan kar chhod dein. Better tareeka yeh hai ki poori kundli banayein aur upar wale steps se khud padhein, ya AI astrologer se chart-based explanation lein.",
    },
    {
      q: "Pehle kundli milan karein ya shaadi ki umar dekhein?",
      a: "Dono alag kaam hain. Milan do charts ki compatibility dekhta hai; yeh guide aapki apni kundli ki timing window ki baat karti hai. Rishta ho to pehle milan aur dono ke 7th-house readings, phir muhurat. Sirf umar ka number rishte ka faisla nahi hona chahiye.",
    },
  ],
};

const vashyaKoota: Post = {
  slug: "vashya-koota",
  title: "Vashya Koota: 5 Type Table aur 2 Gun Score",
  h1: "Vashya Koota – 5 Rashi Types, 0 Se 2 Gun Kaise Milte Hain, aur Score Kam Aaye To Kya",
  description:
    "Vashya koota kya hai? 5 rashi types ki table, 2 gun kaise milte hain, 0 aaye to shaadi ke liye matlab, aur free kundli milan tool.",
  keyword: "vashya koota",
  published: "2026-11-29",
  updated: "2026-12-18",
  intro:
    "Report mein Vashya 0/2 ya 1 gun dikhe to ghar mein aksar yahi sawaal uthta hai — kya ek doosre par asar nahi padega, ya attraction kam hai? Vashya Ashtakoot gun milan ka doosra koot hai, 36 mein se sirf 2 gun ka, aur yeh dono ki Chandra rashi ke type se nikalta hai: Chatushpad, Manav, Jalchar, Vanchar ya Keet. Yeh kisi ke character ka grade nahi hai, aur yahan vashya ka matlab domination nahi, mutual attraction aur naturally kaun kitna adjust karta hai. Is guide mein 12 rashi ki type table, 0 se 2 gun kaise bante hain, examples, kam score ka matlab, aur jo baatein parampara mein batayi jaati hain — seedhe shabdon mein. Apni Vashya row dekhni ho to [kundli matching](/matching) khol kar dono ki details daal dein; calculation free hai.",
  body: [
    { type: "h2", text: "Short answer: Vashya koota kya hai?" },
    {
      type: "ul",
      items: [
        "Vashya Ashtakoot milan ka doosra koot hai, maximum 2 gun. Yeh dono ki Chandra rashi ke Vashya type ko compare karta hai — nakshatra is koot mein use nahi hoti.",
        "Barah rashi paanch types mein baanti jaati hain: Chatushpad (four-legged), Manav (human), Jalchar (water), Vanchar (wild, sirf Simha) aur Keet (insect, sirf Vrishchik).",
        "Same type = 2 gun. Kuch alag-type jodiyaan 1 deti hain, baaki 0. Astrojanta ka [kundli matching](/matching) tool isi table ko use karta hai; rules neeche hain.",
        "Classical texts Dhanu aur Makar ko aadhi-aadhi rashi mein baantte hain. Tool inhe poori rashi maanta hai, isliye kuch jodiyaan doosri sites par 1 gun alag ho sakti hain — farq imaandaari se likha hai.",
        "Vashya 0 akela rishta todne ka kaaran nahi hai. Yeh sirf 2 gun ka koot hai. Pehle total, [Nadi](/blog/nadi-dosha) aur [Bhakoot](/blog/bhakoot-dosha) dekhein — woh akele 15 gun lete hain.",
        "Vashya ka score [kundli matching](/matching) par seedha padha ja sakta hai. Chandra rashi yaad nahi to pehle [Moon sign calculator](/moon-sign) chala lein.",
      ],
    },

    { type: "h2", text: "Vashya koota kya hota hai?" },
    {
      type: "p",
      text: "Ashtakoota Guna Milan North aur Central India ki 36-gun matching paddhati hai. Usme aath alag kootas hain, aur har ek sirf dono ki Chandra rashi aur janm nakshatra se nikalta hai — birth time Lagna ke liye chahiye, is koot ke liye nahi. Poori Ashtakoot series ka overview [kundli milan online free](/blog/kundli-milan-online-free) se shuru hota hai. Vashya doosra koot hai aur 2 gun ka hai. Yeh [Varna](/blog/varna-koota-meaning) (1) ke baad aata hai, aur [Tara](/blog/tara-koota) (3), [Yoni](/blog/yoni-koota) (4), [Graha Maitri](/blog/graha-maitri) (5), [Gana](/blog/gana-dosha) (6), [Bhakoot](/blog/bhakoot-dosha) (7) aur [Nadi](/blog/nadi-dosha) (8) se halka hai.",
    },
    {
      type: "p",
      text: "Sanskrit mein vashya ka ek matlab hai amenable ya influence ke daayre mein. Classical reading isse mutual attraction aur yeh andaza lagati hai ki rishta mein naturally kaun zyada adjust karta hai, kaun lead karta hai. Yeh kisi partner ko control karne ka licence nahi hai, aur na hi character certificate. Do logon ki Chandra rashi ke types milte hain, isliye same insaan alag partner ke saath 2 bhi le sakta hai aur 0 bhi.",
    },
    {
      type: "p",
      text: "Vashya poori Chandra rashi par lagti hai, nakshatra par nahi. Birth time ki chhoti si galti tabhi score badlegi jab Chandrama kisi doosri rashi mein chala jaaye — yeh rashi sandhi ke aas-paas hota hai, kyunki Chandrama lagbhag dhai din mein rashi badalta hai. Apni Chandra rashi [Moon sign and Nakshatra finder](/moon-sign) ya [Janam Kundli](/kundli) se milwa lein.",
    },

    { type: "h2", text: "12 rashi ke 5 Vashya types" },
    {
      type: "p",
      text: "Yeh wahi whole-sign grouping hai jo Astrojanta ka matching tool use karta hai. Type Moon sign se nikalta hai, Lagna ya Surya rashi se nahi.",
    },
    {
      type: "table",
      head: ["Vashya type", "Rashis (Moon signs)", "Traditional nature"],
      rows: [
        [
          "Chatushpad (quadruped)",
          "Mesh (Aries), Vrishabh (Taurus), Makar (Capricorn)",
          "Four-legged; grounded, action-oriented",
        ],
        [
          "Manav (human)",
          "Mithun (Gemini), Kanya (Virgo), Tula (Libra), Dhanu (Sagittarius), Kumbh (Aquarius)",
          "Human; communication, ideas, social adjustment",
        ],
        ["Jalchar (water / aquatic)", "Kark (Cancer), Meen (Pisces)", "Watery; emotional, adaptable"],
        ["Vanchar (wild / forest)", "Simha (Leo) only", "Wild; independent, self-directed"],
        ["Keet (insect)", "Vrishchik (Scorpio) only", "Keeta; intense, private, self-contained"],
      ],
    },
    {
      type: "p",
      text: "Yaad rahe, yahan Vedic (sidereal, Lahiri) Moon sign chahiye, Western sun sign nahi. Confirm karne ke liye [Moon sign calculator](/moon-sign) ya [Janam Kundli](/kundli) kaafi hai.",
    },

    { type: "h2", text: "Classical texts Dhanu aur Makar ko kyun baantte hain?" },
    {
      type: "p",
      text: "Kai panchang aur older Ashtakoot tables Dhanu aur Makar ko aadhi rashi (15°) par alag type dete hain, kyunki in rashiyon ke pehle aur doosre half alag symbols se jude maane jaate hain:",
    },
    {
      type: "ul",
      items: [
        "Dhanu 0°–15° (pehla half): Manav; 15°–30° (doosra half): Chatushpad.",
        "Makar 0°–15°: Chatushpad; 15°–30°: Jalchar.",
        "Kuch schools Kumbh ke doosre half ko bhi Jalchar padhte hain; yeh kam common hai.",
      ],
    },
    {
      type: "p",
      text: "Astrojanta inhe poori rashi maanta hai: poora Dhanu Manav, poora Makar Chatushpad, poora Kumbh Manav. Isliye agar Moon Dhanu ke doosre half ya Makar ke doosre half mein ho, to kisi doosre calculator ka Vashya type — aur kabhi-kabhi 1 ya 2 gun — alag ho sakta hai. Yeh bug nahi, classification ka farq hai. Families ko isi liye raw score ke saath type bhi dekhna chahiye, sirf do websites ka number nahi.",
    },

    { type: "h2", text: "0 se 2 gun kaise milte hain" },
    {
      type: "p",
      text: "Ashtakoota mein Vashya maximum 2 gun ki hai. Astrojanta ka tool yeh simple rules use karta hai (groom ki type pehle, bride ki baad mein):",
    },
    {
      type: "ul",
      items: [
        "2 gun: dono ka Vashya type same ho — jaise dono Manav, dono Chatushpad, dono Jalchar, dono Simha (Vanchar) ya dono Vrishchik (Keet).",
        "1 gun: Manav aur Chatushpad ki jodi, kisi bhi direction mein.",
        "1 gun: Vanchar (Simha) groom aur Chatushpad bride.",
        "1 gun: Jalchar groom aur Manav bride, ya Jalchar groom aur Keet (Vrishchik) bride.",
        "0 gun: baaki saari alag-type jodiyaan.",
      ],
    },
    {
      type: "p",
      text: "Neeche wahi table hai jo tool score nikalne ke liye use karta hai. Row groom (ladke) ki type hai, column bride (ladki) ki:",
    },
    {
      type: "table",
      head: ["Groom type \\ Bride type", "Chatushpad", "Manav", "Jalchar", "Vanchar", "Keet"],
      rows: [
        ["Chatushpad", "2", "1", "0", "0", "0"],
        ["Manav", "1", "2", "0", "0", "0"],
        ["Jalchar", "0", "1", "2", "0", "1"],
        ["Vanchar", "1", "0", "0", "2", "0"],
        ["Keet", "0", "0", "0", "0", "2"],
      ],
    },
    {
      type: "p",
      text: "Do asymmetries dhyan se dekhein. Simha groom aur Mesh/Vrishabh/Makar bride par 1 milta hai, lekin ulta — Chatushpad groom aur Simha bride — 0 hai. Waise hi, Kark ya Meen groom ke saath Manav ya Vrishchik bride par 1 milta hai, lekin ulti direction 0 deti hai. Yeh is table ka likha hua rule hai, kisi ke value ka judgement nahi. Same-type cases hamesha 2 hi rehte hain, direction se farq nahi padta.",
    },
    {
      type: "table",
      head: ["Groom's Moon sign (type)", "Bride's Moon sign (type)", "Vashya score"],
      rows: [
        ["Mesh (Chatushpad)", "Vrishabh (Chatushpad)", "2 – same type"],
        ["Mithun (Manav)", "Dhanu (Manav)", "2 – same type"],
        ["Kanya (Manav)", "Vrishabh (Chatushpad)", "1 – Manav–Chatushpad"],
        ["Mesh (Chatushpad)", "Tula (Manav)", "1 – Chatushpad–Manav"],
        ["Simha (Vanchar)", "Makar (Chatushpad)", "1 – Vanchar groom, Chatushpad bride"],
        ["Makar (Chatushpad)", "Simha (Vanchar)", "0 – reverse of the row above"],
        ["Kark (Jalchar)", "Tula (Manav)", "1 – Jalchar groom, Manav bride"],
        ["Tula (Manav)", "Kark (Jalchar)", "0 – reverse of the row above"],
        ["Meen (Jalchar)", "Vrishchik (Keet)", "1 – Jalchar groom, Keet bride"],
        ["Simha (Vanchar)", "Kanya (Manav)", "0 – different types, no exception"],
        ["Vrishchik (Keet)", "Vrishchik (Keet)", "2 – same type"],
      ],
    },

    { type: "h2", text: "Doosri sites ka score kab alag ho sakta hai" },
    {
      type: "p",
      text: "Families in numbers par faisla karti hain, isliye seedha bataate hain. Vashya sirf 2 gun ka koot hai, phir bhi do calculators kabhi 0, 1 ya 2 mein disagree kar sakte hain. Aam kaaran yeh hain:",
    },
    {
      type: "ul",
      items: [
        "Half-sign split: Dhanu ke doosre half ya Makar ke doosre half par classical type alag ho sakta hai, jaise upar likha hai.",
        "Poori matrix: kuch panchang Manav–Jalchar, Chatushpad–Jalchar ya Keet ki kuch jodiyon ko 1 ya half-gun dete hain. Astrojanta integers use karta hai (0, 1 ya 2) aur sirf un exceptions ko 1 deta hai jo upar wali table mein hain.",
        'Kuch paddhatiyan type-vs-type ki jagah har rashi ki alag "vashya rashi" list use karti hain (kaun si rashi kis par natural influence rakhti hai). Woh list is article ki table se overlap karti hai, lekin har jodi par identical nahi hoti.',
      ],
    },
    {
      type: "p",
      text: "Isliye 1 gun ka farq dekh kar ghabraane ki zaroorat nahi, khaskar jab Moon Dhanu ya Makar ke beech mein ho. Pehle dono ki rashi confirm karein, phir is page ki table se tool ka score mila lein. Poore 36 gun aur bhaari koot phir bhi zyada matter karte hain.",
    },

    { type: "h2", text: "Vashya 0 aaye to kya? Kitna matter karta hai?" },
    {
      type: "p",
      text: "Vashya Ashtakoot ke halkay kootas mein se hai. 0 aane par total sirf 2 gun girta hai. [Nadi dosha](/blog/nadi-dosha) 8 gun aur [Bhakoot dosha](/blog/bhakoot-dosha) 7 gun khaate hain. Yeh 15 gun [Varna](/blog/varna-koota-meaning) + Vashya + [Tara](/blog/tara-koota) + [Yoni](/blog/yoni-koota) + [Graha Maitri](/blog/graha-maitri) ke milakar ke barabar baithe hain. Isliye Vashya 0, lekin saaf Nadi, Bhakoot aur accha [Gana](/blog/gana-dosha), aksar us match se behtar padhta hai jisme Vashya 2 ho aur Nadi 0.",
    },
    {
      type: "p",
      text: 'Is koot ka koi widely used named "Vashya dosha" nahi hai jaise Nadi ya Bhakoot ka hota hai, aur na hi koi standard rule 0 ko cancel karke 2 bana deta hai. Report mein 0/2 dikhe to is ek row ki wajah se rishta mat tod dein. Pehle total aur bhaari koot [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) ke hisaab se padhein. 18/36 floor paramparik hai, par kaunsi row zero hai uska wazan total se zyada hota hai. Manglik Ashtakoot ka hissa nahi hai. [Manglik dosha](/blog/manglik-dosha-meaning) alag topic hai, aur check [Manglik tool](/manglik) par alag se hota hai.',
    },
    {
      type: "p",
      text: "Koi mehnga puja, ratna ya paid ritual is 2-gun row ko cancel nahi karta. Agar parivaar kuch karna chahe to apne family priest ki simple shanti, ya dil se kiya daan hi traditional options hain. Jo koi kam Vashya dikha kar mehnga upay bechne lage, usse door rahein aur poora chart padhein. Timing alag sawaal hai — 7th house, dasha aur Navamsa [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein hain.",
    },

    { type: "h2", text: "South Indian Vasya porutham alag hai kya?" },
    {
      type: "p",
      text: "Tamil Nadu, Kerala, Karnataka aur Andhra Pradesh mein horoscope matching aksar Dasha Porutham se hoti hai — das milaan, jinmein Vasya (ya Vashya) ek porutham hai. Idea milta-julta hai: mutual amenability. Lekin rules Ashtakoot Vashya se identical nahi hote; porutham aksar nakshatra ya rashi-adhipati ke saath alag list use karta hai, aur wahan Rajju jaise checks ko khas weight milta hai. Ashtakoot ka 2-gun Vashya score South Indian report ka Vasya tick nahi hai. Dono systems ko ek doosre ke number se na milaayein; apne parivaar ki paddhati ke hisaab se padhein.",
    },

    { type: "h2", text: "Vashya type free matching mein kaise dekhein" },
    {
      type: "ul",
      items: [
        "Dono ki birth details — date, time, place — pehle ikatthi kar lein. India mein birth certificate ka IST time use karein — khaaskar jab Chandrama rashi ke kinare ke kareeb ho.",
        "Uske baad [kundli matching](/matching) mein details enter karein. Report mein Vashya ka score 2 mein se dikhega, saath mein baaki saat koot aur 36 ka total.",
        "Rashi confirm karne ke liye [Moon sign calculator](/moon-sign) ya [Janam Kundli](/kundli) kholen, phir upar wali type table se jodi mila lein.",
        "Total ka matlab [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein hai; Varna, Tara, Yoni, Graha Maitri, Nadi aur Bhakoot ke rules unki alag guides mein hain. Poora gun milan [kundli milan online free](/blog/kundli-milan-online-free) se samajhna shuru karein.",
        'Koi row samajh na aaye to [AI astrologer](/ai-astrologer) se Hindi, Hinglish ya English mein poochhein, jaise: "Hamara Vashya 0/2 hai, kya isse dikkat hogi?" Ise explanation samjhein, faisla nahi.',
      ],
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Vashya ek paramparik Ashtakoot check hai; 2 gun ka score sirf dono ki Chandra rashi ke types par aadharit hai aur kisi rishte ka akela faisla nahi hona chahiye. Alag panchang half-sign splits ya thodi alag matrix ki wajah se is koot par 1–2 gun ka farq de sakte hain. Is site par koi pooja, ratna ya upay nahi bechte. Faisla dono ghar milkar, charts dekhkar lein. Matching engine ka logic [methodology page](/about-methodology) par documented hai.",
    },
  ],
  faqs: [
    {
      q: "Vashya koota kya hai kundli milan mein?",
      a: "Vashya koota Ashtakoot gun milan ka doosra koot hai. Yeh ladke aur ladki ki Chandra rashi ke Vashya type (Chatushpad, Manav, Jalchar, Vanchar ya Keet) ko compare karta hai aur maximum 2 gun deta hai. Ise mutual attraction aur natural influence ka andaza maana jaata hai.",
    },
    {
      q: "Vashya koota kitne gun ki hoti hai?",
      a: "Vashya koota 2 gun ki hai, 36 ke total mein. Yeh Varna (1) se ek gun bhaari hai, lekin Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7) aur Nadi (8) se halki hai.",
    },
    {
      q: "Kaun si rashi kaun se Vashya type ki hai?",
      a: "Chatushpad: Mesh, Vrishabh, Makar. Manav: Mithun, Kanya, Tula, Dhanu, Kumbh. Jalchar: Kark aur Meen. Vanchar: sirf Simha. Keet: sirf Vrishchik. Astrojanta poori rashi ka type leta hai; kuch classical tables Dhanu aur Makar ko aadhe degree par baantti hain.",
    },
    {
      q: "Vashya 0 aaye to kya rishta nahi banana chahiye?",
      a: "Nahi, akela Vashya 0 rishta todne ka kaaran nahi hai. Isse total zyaada se zyaada 2 gun girta hai, aur iska koi serious named dosha nahi maana jaata. Vashya se pehle Nadi, Bhakoot, Gana, poora score, Manglik status aur dono ki alag charts padh lena zyada kaam ka hai.",
    },
    {
      q: "Same Vashya type best hai kya?",
      a: "Is koot mein same type poore 2 gun deta hai, jo sabse accha Vashya score hai. Phir bhi shaadi ka faisla sirf Vashya ki ek row par mat rakhein. 1 gun bhi is halkay koot mein acceptable padhta hai jab bhaari koot saaf hon.",
    },
    {
      q: "Dhanu ya Makar par do sites ka Vashya score kyun alag hota hai?",
      a: "Kai classical tables Dhanu ke pehle half ko Manav aur doosre ko Chatushpad maanti hain, aur Makar ke pehle half ko Chatushpad aur doosre ko Jalchar. Astrojanta poora Dhanu Manav aur poora Makar Chatushpad rakhta hai. Isliye un halves par type — aur kabhi score — 1 gun tak alag ho sakta hai.",
    },
    {
      q: "Vashya rashi se nikalta hai ya nakshatra se?",
      a: "Vashya Chandra rashi (Moon sign) se nikalta hai, janm nakshatra se nahi. Varna, Graha Maitri aur Bhakoot bhi rashi se chalte hain. Tara, Yoni, Gana aur Nadi nakshatra se nikalte hain.",
    },
    {
      q: "South Indian Vasya porutham aur Ashtakoot Vashya same hain kya?",
      a: "Nahi, bilkul same nahi. Dasha Porutham mein Vasya ek alag check hai, often nakshatra-based rules ke saath. Ashtakoot ka 2-gun Vashya score us tick ka direct translation nahi hai. Apne parivaar ki paddhati ke hisaab se padhein.",
    },
  ],
};

const gunMilanByDateOfBirth: Post = {
  slug: "gun-milan-by-date-of-birth",
  title: "Gun Milan by Date of Birth: Time aur Place",
  h1: "Gun Milan by Date of Birth – Janam Tithi, Time aur Place Se 36 Gun Milan Kaise Karein, aur Samay Na Pata Ho To Kya",
  description:
    "Gun milan by date of birth kaise karein? Time aur place kyun zaroori, samay na pata ho to kya, 8 koot/36 gun, score ka matlab, Nadi-Bhakoot. Free tool.",
  keyword: "gun milan by date of birth",
  published: "2026-11-30",
  updated: "2026-12-18",
  intro:
    "Yeh page ek practical checklist hai: date of birth, time aur place se gun milan kaise karein — details kaise ikatthi karein, time na pata ho to kya, aur [matching](/matching) tool mein kya daalein. Har koot ka matlab yahan nahi dohraya gaya; woh [kundli milan kaise karein](/blog/kundli-milan-online-free) mein hai. Naam se milan [naam se gun milan](/blog/naam-se-gun-milan) mein hai, aur Gujarati janmakshar [janmakshar matching](/blog/janmakshar-matching) mein.",
  body: [
    { type: "h2", text: "Short answer: date of birth se gun milan kaise hota hai?" },
    {
      type: "ul",
      items: [
        "Ashtakoot gun milan dono ki Chandra rashi (Moon sign) aur janm nakshatra se nikalta hai. Date of birth woh din fix karti hai; time us din Chandrama ki exact position refine karta hai; place se sahi time zone milti hai.",
        "Zyaadatar dinon mein sirf tarikh aur jagah se rashi-nakshatra pakke nikal aate hain, kyunki Chandrama ek nakshatra mein lagbhag ek din aur ek rashi mein lagbhag dhai din rehta hai. Jis din Chandrama rashi ya nakshatra badle, us din time zaroori ho jaata hai.",
        "Samay na pata ho to time guess karke 12:00 mat likhein. Astrojanta ke [kundli matching](/matching) tool mein 'time unknown' tick karein — tool us din dopahar 12 baje se Chandrama leta hai, aur Lagna skip karta hai.",
        "36 gun 8 koot se bante hain. Total ke saath Nadi (8) aur Bhakoot (7) alag se padhein — yeh dono milkar 15 gun lete hain. Manglik 36 gun ka hissa nahi hai, aur uske liye janam samay chahiye.",
        "Search mein 'janam tithi se gun milan' aksar calendar date ke liye hi use hota hai. Panchang wali tithi (pratipada, dwitiya) alag cheez hai — gun milan tithi se nahi, Chandrama ki rashi-nakshatra se hota hai.",
      ],
    },

    { type: "h2", text: "Date of birth se gun milan aur naam se milan mein farak" },
    {
      type: "p",
      text: "North aur Central India mein shaadi se pehle jo 36-gun milan hota hai, uska aadhar Chandrama hai — dimaag, swabhaav aur ghar ke mood ka karaka. Isliye sahi sawaal yeh nahi ki 'tarikh lucky hai ya nahi', balki yeh ki us pal Chandrama kaun si rashi aur kaun se nakshatra mein tha. Poori paddhati — 8 koot, dosha aur score bands — [kundli milan online free](/blog/kundli-milan-online-free) guide mein hai. Yeh article us process ke inputs par hai: date, time aur place kaise use karein.",
    },
    {
      type: "p",
      text: "[Naam se gun milan](/blog/naam-se-gun-milan) naam ke pehle akshar se nakshatra maan leta hai. Woh tabhi theek baithta hai jab naam janm nakshatra ke akshar se rakha gaya ho; aaj kal zyaadatar naam pasand se rakhe jaate hain, isliye naam rashi aur janma rashi alag ho sakti hai. [Janmakshar matching](/blog/janmakshar-matching) bhi asal mein yahi kundli milan hai — Gujarati mein janmakshar janm patri ko kehte hain; wahan bhi sabse sahi raasta janam tarikh, samay aur sthaan hi hai. Jab dono ki date of birth pata ho, naam wale andaze ki zaroorat nahi padti.",
    },

    { type: "h2", text: "Kaun si teen details chahiye, aur har ek ka kya kaam hai" },
    {
      type: "p",
      text: "Gun milan ke liye dono logon ki yeh teen baatein collect karein. Hospital record ya birth certificate sabse bharosemand hote hain; yaad se andaza lagana last option hai.",
    },
    {
      type: "table",
      head: ["Detail", "Gun milan mein kya karta hai", "Galat hone par kya bigad sakta hai"],
      rows: [
        [
          "Date of birth",
          "Us din aasman mein Chandrama kahan tha, yeh set karti hai",
          "Galat din se rashi ya nakshatra poori tarah badal sakti hai, aur 36 gun ka score be-matlab ho jaata hai",
        ],
        [
          "Time of birth",
          "Us din Chandrama ki exact degree refine karta hai, khaas kar jab rashi ya nakshatra badalne wala ho",
          "Boundary ke kareeb kuch ghanton ka farak Tara, Yoni, Gana, Nadi, ya kabhi rashi wale koot badal sakta hai",
        ],
        [
          "Place of birth",
          "Local time ko sahi time zone mein badalta hai (Bharat mein IST). Lagna aur Manglik ke liye latitude-longitude bhi chahiye",
          "Galat shehar ya IST mein convert karke daala hua videshi time Moon ko kuch degree sarka sakta hai",
        ],
      ],
    },
    {
      type: "p",
      text: "Ek saaf baat: 36 gun khud Lagna par nahi chalte. Varna, Vashya, Graha Maitri aur Bhakoot Chandra rashi se nikalte hain; Tara, Yoni, Gana aur Nadi nakshatra se. Isliye matching ke liye Moon ki position sabse important hai. Place ka sabse bada kaam yeh hai ki janam ka local time sahi UTC mein convert ho — coordinates Lagna ke liye zyaada maayne rakhte hain, jo [Manglik check](/manglik) aur poori [kundli](/kundli) mein aate hain, 36-gun total mein nahi.",
    },
    {
      type: "p",
      text: "Bharat mein janam samay IST (UTC+5:30) mein likha jaata hai, aur Indian shehar ke saath Astrojanta use IST maanta hai. NRI ya videsh mein hue janm ke liye wahi local time aur wahi shehar daalein, IST mein convert karke nahi. 1940s aur 1960s ke kuch janm par Bharat mein war-time clock adjustments bhi rahe hain — tool historical time zone use karta hai; methodology [kundli kaise banti hai](/about-methodology) page par hai. Aadhi raat ke aaspaas ke janm mein date dhyan se check karein: 12:30 AM calendar ki agli tarikh hoti hai.",
    },

    { type: "h2", text: "Time aur place Moon nakshatra ke liye kyun zaroori hain" },
    {
      type: "p",
      text: "Chandrama tez chalta hai — sidereal gati se lagbhag 13 degree pratidin. Ek nakshatra 13°20′ ka hota hai, isliye Chandrama ek nakshatra mein lagbhag ek din rehta hai. Ek rashi 30° ki hai, isliye ek rashi mein lagbhag dhai din. Har nakshatra ke chaar pada (charan) hote hain, 3°20′ ke, aur ek pada cross hone mein lagbhag chhe ghante lagte hain.",
    },
    {
      type: "ul",
      items: [
        "Tarikh sahi ho aur us din Chandrama ne rashi ya nakshatra na badli ho, to time ke bina bhi 36 gun aksar stable rehte hain.",
        "Jis din Chandrama nakshatra badle, us din galat samay se Nadi, Gana, Yoni ya Tara badal sakte hain — Nadi akela 8 gun ka koot hai.",
        "Jis din rashi badle, Varna, Vashya, Graha Maitri aur Bhakoot bhi badal sakte hain. Bhakoot 7 gun ka hai.",
        "Pada (charan) kuch parihar rules mein kaam aata hai, jaise same nakshatra lekin alag pada. Woh lagbhag 6 ghante mein badal sakta hai.",
      ],
    },
    {
      type: "p",
      text: "Ek simple example: maan lijiye janm ke din Chandrama dopahar 4 baje nakshatra badalta hai. Agar asal janm 5 baje ka hai, lekin aapne 'time unknown' ya andaza 12 baje ka use kiya, to report pichle nakshatra par chal sakti hai. Us ek farak se Nadi same ya alag ho sakti hai, aur poora mood of the report badal jaata hai. Isliye time 'optional' tab hai jab aap jaante hon ki us din boundary nahi kati; andhere mein optional nahi.",
    },
    {
      type: "p",
      text: "Apni Chandra rashi aur nakshatra pehle alag se check karna ho to [Moon sign calculator](/moon-sign) use karein. Date of birth se rashi kab pakki nikalti hai, yeh [rashi kaise pata kare](/blog/rashi-kaise-pata-kare) mein hai. Astrojanta Vedic (sidereal) zodiac aur Lahiri (Chitrapaksha) ayanamsa use karta hai — yahi Bharatiya panchang ka common standard hai.",
    },

    { type: "h2", text: "Janam samay nahi pata to kya karein" },
    {
      type: "p",
      text: "Yeh sabse common atkaav hai, aur yahan imaandaari zaroori hai. Gun milan Moon par based hai, isliye time na hone ka matlab yeh nahi ki milan ho hi nahi sakta. Matlab yeh hai ki aapko pata hona chahiye ki result kab pakka hai aur kab provisional.",
    },
    {
      type: "ul",
      items: [
        "Pehle documents dhoondhein: birth certificate, hospital discharge, vaccination card, purani janam patri, ya school file. Family se poochein ki subah thi, dopahar ya raat — kabhi ek window hi kaafi ho jaati hai.",
        "Sahi time na mile to tool mein 'time unknown' tick karein. Astrojanta us din dopahar 12:00 se planet positions leta hai aur Lagna ya houses nahi dikhata. 12:00 ko 'known time' likhna galat hai, kyunki phir report Lagna-based cheezein bhi pakki dikha sakti hai.",
        "Boundary check karein: usi date aur jagah par [Moon sign calculator](/moon-sign) mein 12:01 AM aur 11:59 PM dono try karein. Rashi aur nakshatra dono sire par same hon, to us din ke 36 gun generally stable maane ja sakte hain.",
        "Agar rashi ya nakshatra din ke do sire par alag aaye, to result confirm nahi. Family yaadon se time ka range narrow karein, phir us range ke dono sire par milan compare karein. Difference Nadi ya Bhakoot mein ho to faisla time milne tak rokna better hai.",
        "Sirf naam wala milan tab aakhri vikalp hai jab janam tarikh hi na ho. Tarikh pata ho to [naam se gun milan](/blog/naam-se-gun-milan) ki zaroorat nahi.",
      ],
    },
    {
      type: "p",
      text: "Ek aur seema yaad rakhein: Manglik dosha Lagna (aur kai paddhati mein Chandra Lagna) se Mangal ke bhaav par dekha jaata hai. Time unknown ho to Lagna-based Manglik confirm nahi hota. 36 gun dekh lena alag baat hai, Manglik clear kar dena alag — dono ko ek na samjhein. Jaankari [Manglik dosha guide](/blog/manglik-dosha-meaning) mein hai.",
    },

    { type: "h2", text: "8 koot aur 36 gun kaise score hote hain" },
    {
      type: "p",
      text: "Ashtakoot matlab aath pehlu. Har koot ki ek fixed maximum value hai, aur aathon milkar 36 bante hain. Har koot sirf dono ki Chandra rashi ya janm nakshatra se nikalta hai — Surya, Lagna ya Mangal is total mein nahi aate.",
    },
    {
      type: "table",
      head: ["Koot", "Max gun", "Kis par based", "Kya dekhta hai"],
      rows: [
        ["Varna", "1", "Rashi", "Spiritual / ego temperament"],
        ["Vashya", "2", "Rashi", "Mutual attraction aur naturally kaun adjust karta hai"],
        ["Tara", "3", "Nakshatra", "Wellbeing, ek nakshatra se doosre tak counting"],
        ["Yoni", "4", "Nakshatra", "Physical aur intimate compatibility"],
        ["Graha Maitri", "5", "Rashi ke swami", "Mental wavelength, rashi-lord ki dosti"],
        ["Gana", "6", "Nakshatra", "Swabhaav: Dev, Manushya ya Rakshasa"],
        ["Bhakoot", "7", "Rashi", "Family welfare aur finances, do Moon signs ki doori"],
        ["Nadi", "8", "Nakshatra", "Constitution aur progeny, Adi / Madhya / Antya"],
        ["Total", "36", "—", "Ashtakoot gun milan score"],
      ],
    },
    {
      type: "p",
      text: "Nadi aur Bhakoot milkar 15 gun hain — baaki paanch chhote koot (Varna, [Vashya](/blog/vashya-koota), [Tara](/blog/tara-koota), [Yoni](/blog/yoni-koota), [Graha Maitri](/blog/graha-maitri)) ke kul barabar. Isliye sirf total dekhna kaafi nahi. Har koot ki tables aur scoring [Varna](/blog/varna-koota-meaning), [Gana](/blog/gana-dosha), [Bhakoot](/blog/bhakoot-dosha) aur [Nadi](/blog/nadi-dosha) guides mein hai; poora overview [kundli milan guide](/blog/kundli-milan-online-free) mein hai.",
    },

    { type: "example", example: "gunMilan", heading: "Do asli matches: Astrojanta matching ka output" },
    { type: "h2", text: "Score ka matlab: 18, 25, aur rows jo total chhupa dete hain" },
    {
      type: "p",
      text: "North India ki sabse common convention yeh hai:",
    },
    {
      type: "ul",
      items: [
        "18 se kam: paramparik roop se recommended nahi. Zyaadatar parivaar parihar dhoondhte hain ya doosra rishta dekhte hain.",
        "18 se 24: average ya acceptable. Nadi aur Bhakoot saaf hon aur dono ki alag kundli theek hon to aksar workable maana jaata hai.",
        "25 se 32: very good — is range par zyaadatar parivaar comfortable hote hain.",
        "33 se 36: paper par excellent, aur rare. Phir bhi 7th house, Navamsa aur Manglik alag se dekhe jaate hain.",
      ],
    },
    {
      type: "p",
      text: "Yeh bands ek widely shared convention hain, koi ek shlok jo exact cut-off likh de aisa nahi. 28 gun par Nadi 0 kabhi us 20-gun match se zyada chinta khadi kar deta hai jisme Nadi aur Bhakoot poore hon. Score bands, kam gun par kya karein, aur total akela kyun kaafi nahi — yeh sab [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein detail mein hai. Score ek guide hai, guarantee nahi.",
    },

    { type: "h2", text: "Nadi aur Bhakoot dosha: short, clear note" },
    {
      type: "p",
      text: "Nadi dosha tab banta hai jab dono ki nadi same ho — Adi, Madhya ya Antya — aur Nadi koota 0/8 de. Parampara ise sehat aur santaan se jodti hai, isliye ghar mein iski charcha tez hoti hai. Bhakoot dosha tab banta hai jab dono ki Chandra rashi ek doosre se 2/12, 5/9 ya 6/8 par hon, aur Bhakoot 0/7 de. Ise aksar ghar, doori ya financial strain se joda jaata hai.",
    },
    {
      type: "p",
      text: "Dono cases mein classical texts parihar (exceptions) dete hain — jaise Nadi mein same rashi lekin alag nakshatra, ya same nakshatra lekin alag rashi/pada; Bhakoot mein same rashi-lord ya mitra graha. Online 0 dekhkar rishta turant todna zaroori nahi. Pehle table, phir parihar, phir dono ki poori kundli. Poori nakshatra table aur cancellation [Nadi dosha guide](/blog/nadi-dosha) mein hai, rashi-pair table [Bhakoot dosha guide](/blog/bhakoot-dosha) mein. Yeh notes traditional readings hain, kisi ke future ki guarantee nahi.",
    },

    { type: "h2", text: "Astrojanta par date of birth se gun milan kaise karein" },
    {
      type: "ul",
      items: [
        "Dono ki date of birth, janam sthan (shehar, state/country) aur, agar pata ho, janam samay collect karein. Naam sirf pehchaan ke liye hai — score naam se nahi nikalta.",
        "[Kundli matching](/matching) tool kholen. Ladka aur ladki dono ki details daalein. Samay na ho to 'time unknown' tick karein.",
        "Result mein dono ki Chandra rashi aur nakshatra, 8 koot ke ank, 36 mein se total, aur Nadi ya Bhakoot dosha flags dikhte hain.",
        "Alag se dono ka [Manglik check](/manglik) karein. Time unknown ho to is check ko provisional samjhein, kyunki Lagna pakka nahi hota.",
        "Har vyakti ki 7th house, Shukra aur dasha dekhni ho to [free kundli](/kundli) banayein. Sawal Hindi, Hinglish ya English mein [AI astrologer](/ai-astrologer) se poochhe ja sakte hain — jaise Nadi parihar apply ho raha hai ya nahi. Jawab chart par based hota hai, guaranteed prediction nahi.",
      ],
    },

    { type: "h2", text: "Aam galtiyan jo score bigaad deti hain" },
    {
      type: "ul",
      items: [
        "Date pata hone par bhi naam se milan kar lena. Naam rashi galat ho to Nadi aur Bhakoot dono andaze par tik jaate hain.",
        "Unknown time ko 12:00 likh dena, jaise woh hospital ka time ho. 'Time unknown' use karein.",
        "AM/PM ya aadhi raat ki date ulta daal dena.",
        "Videsh ke janm ko IST mein convert karke Indian city ke saath daal dena. Local time aur actual birth city daalein.",
        "Sirf total dekhkar faisla kar lena, aur Nadi, Bhakoot, Manglik ya dono ki alag kundli skip kar dena.",
      ],
    },
    {
      type: "p",
      text: "Gun milan ek paramparik filter hai, do logon ke character, baat-cheet ya values ka certificate nahi. Kai khush gharane average score ke saath bante hain, aur high score harmony ki guarantee nahi deta. Result ko ek input ki tarah padhein, aakhri faisle ki tarah nahi. Jab aap taiyar hon, dono ki date, jagah aur jitna time pata ho, [free kundli matching](/matching) par daal dein.",
    },
    {
      type: "p",
      text: "Milan ho gaya aur shaadi January 2027 mein rakhni hai? [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein 15 se 31 January ki 8 shubh tarikh time aur nakshatra ke saath hain.",
    },
    {
      type: "p",
      text: "Mahine-wise tarikhein ek jagah chahiye? [vivah muhurat 2027](/blog/vivah-muhurat-2027) mein sabhi mahino ki shubh tarikhein hain.",
    },
  ],
  faqs: [
    {
      q: "Kya sirf date of birth se gun milan ho sakta hai?",
      a: "Haan, zyaadatar dinon mein sirf date aur place se Chandra rashi aur nakshatra sahi nikal aate hain, aur unhi se 36 gun bante hain. Jis din Chandrama rashi ya nakshatra badle, us din time ke bina result provisional rehta hai.",
    },
    {
      q: "Gun milan by date of birth ke liye janam samay zaroori hai kya?",
      a: "Hamesha nahi. Time tab zaroori ho jaata hai jab janm ke din Chandrama rashi, nakshatra ya pada ke border par ho. Lagna, houses aur Lagna-based Manglik ke liye time hamesha chahiye, 36 gun ke liye har din nahi.",
    },
    {
      q: "Janam tithi se gun milan aur date of birth se kundli milan same hain kya?",
      a: "Search mein log dono phrases calendar date ke liye use karte hain, aur process same hai: date, place aur possible ho to time se Moon nikalna, phir Ashtakoot 36 gun. Panchang wali janma tithi (lunar day) is calculation ka input nahi hai.",
    },
    {
      q: "Birth time nahi pata to kya karein?",
      a: "Pehle record dhoondhein. Na mile to matching tool mein 'time unknown' tick karein — Astrojanta dopahar 12 baje se Moon leta hai. Us din 12:01 AM aur 11:59 PM par rashi-nakshatra same hon to 36 gun generally reliable hain; alag hon to time narrow karein. 12:00 ko known time mat likhein.",
    },
    {
      q: "Date of birth se milan aur naam se milan mein kya farak hai?",
      a: "Date, time aur place se Chandrama ki asli sthiti calculate hoti hai. Naam se milan pehle akshar se nakshatra maan leta hai, jo tabhi sahi hai jab naam janm akshar se rakha ho. Tarikh pata ho to date wala milan hi karein.",
    },
    {
      q: "Date of birth se gun milan mein kitne gun milne chahiye?",
      a: "Paramparik convention ke mutabik kam se kam 18/36, 18–24 average, 25–32 very good, 33–36 excellent. Sirf total nahi, Nadi, Bhakoot aur Manglik bhi dekhein. Score ek guide hai, shaadi ki guarantee nahi.",
    },
    {
      q: "Place of birth kyun maayne rakhta hai?",
      a: "Moon ke liye sabse zaroori baat time zone ki hai — galat zone se local time galat UTC mein jaata hai aur degree sarak sakti hai. Latitude-longitude Lagna aur Manglik ke liye zyaada matter karte hain. Videsh ke janm par wahi shehar aur local time daalein.",
    },
    {
      q: "Time unknown ho to kya Manglik bhi sahi aayega?",
      a: "Lagna-based Manglik confirm nahi hota, kyunki Lagna har do ghante lagbhag badalta hai. Time unknown par 36-gun Moon matching alag hai, Manglik alag — dono ko ek packet mat samjhein.",
    },
  ],
};

const january2027ShaadiMuhurat: Post = {
  slug: "january-2027-shaadi-muhurat",
  title: "January 2027 Shaadi Muhurat: 8 Shubh Tarikh",
  h1: "January 2027 Shaadi Muhurat – 8 Shubh Tarikh, Time aur Nakshatra",
  description:
    "January 2027 mein shaadi ki 8 shubh tarikh (15–31 Jan): har din ka muhurat time, nakshatra, tithi. 1–14 Jan kyun band, 24 Jan ka sach, date kaise chunein.",
  keyword: "january 2027 shaadi muhurat",
  published: "2026-12-01",
  updated: "2026-12-22",
  intro:
    "Rishta pakka ho gaya hai aur ghar mein sawaal hai: January 2027 mein shaadi ki shubh tarikh kaunsi hai? Seedha jawab — January mein shaadi ka season 15 tarikh ko khulta hai, aur 15 se 31 January ke beech 8 tarikh aisi hain jin par do alag panchang, Drik Panchang (New Delhi) aur GaneshaSpeaks, dono sehmat hain. Is guide mein har tarikh ka muhurat time, nakshatra aur tithi ek table mein hai, saath mein yeh bhi ki 1 se 14 January band kyun hai, beech ki tarikh kyun chhooti, 24 January sirf ek panchang par kyun hai, aur 8 mein se apne parivaar ke liye sahi date kaise chunein. Poore saal ki list hamare [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) page par hai.",
  body: [
    {
      type: "h2",
      text: "Seedha jawab: January 2027 mein kitni tarikh milti hain?",
    },
    {
      type: "p",
      text: "Aath — 15, 18, 19, 20, 26, 27, 30 aur 31 January. Yeh woh din hain jo Drik Panchang (New Delhi) aur GaneshaSpeaks, dono ki list mein aate hain. Mahine ka pehla pakhwaada poora khaali jaata hai, kyunki Kharmas 14 January tak chalta hai. Ek nauvi date, 24 January, sirf Drik par milti hai, isliye woh main table se bahar rakhi gayi hai. Clock time har haal mein apne purohit se milwa lein. Mahine ke gochar aur 12 rashi ka padhaav [January 2027 rashifal](/blog/january-2027-rashifal) mein alag se hai.",
    },
    {
      type: "h2",
      text: "Saal ki pehli aath tarikh: poori table (New Delhi, IST)",
    },
    {
      type: "p",
      text: "Har row ek panchang din hai. Window, nakshatra aur tithi Drik Panchang ke New Delhi aankde hain, 1 December 2026 ko live page se dobara milaaye gaye. Saath wala column GaneshaSpeaks ka time rakhta hai — isliye nahi ki aap do mein se chunein, balki isliye ki aap khud dekh lein dono kitne paas hain. Tarikh aur nakshatra par dono poori tarah sehmat hain; sirf ghadi ke kuch minute idhar-udhar hain.",
    },
    {
      type: "table",
      head: ["Tarikh", "Din", "Muhurat (Drik, New Delhi)", "Nakshatra", "Tithi", "GaneshaSpeaks time"],
      rows: [
        ["15 Jan", "Friday", "07:15 AM to 02:13 PM", "Revati", "Saptami", "07:25 AM to 02:10 PM"],
        ["18 Jan", "Monday", "09:05 PM to 09:12 PM", "Rohini, Krittika", "Ekadashi", "09:07 PM to 09:09 PM"],
        [
          "19 Jan",
          "Tuesday",
          "07:49 AM to 07:14 AM (20 Jan)",
          "Rohini, Mrigashira",
          "Dwadashi, Trayodashi",
          "07:51 AM to 07:20 AM (20 Jan)",
        ],
        ["20 Jan", "Wednesday", "07:14 AM to 04:17 PM", "Mrigashira", "Trayodashi", "07:25 AM to 04:14 PM"],
        [
          "26 Jan",
          "Tuesday",
          "08:18 PM to 07:12 AM (27 Jan)",
          "Uttara Phalguni, Hasta",
          "Panchami, Shashthi",
          "08:20 PM to 07:18 AM (27 Jan)",
        ],
        ["27 Jan", "Wednesday", "07:12 AM to 11:56 PM", "Hasta", "Shashthi", "07:23 AM to 11:53 PM"],
        ["30 Jan", "Saturday", "03:55 AM to 07:10 AM (31 Jan)", "Anuradha", "Navami", "03:57 AM to 07:17 AM (31 Jan)"],
        ["31 Jan", "Sunday", "07:10 AM to 07:34 PM", "Anuradha", "Dashami", "07:22 AM to 07:31 PM"],
      ],
    },
    {
      type: "p",
      text: "Bracket mein likhi tarikh ko aise padhein: panchang ka din ek sooryoday se agle sooryoday tak ginnaa jaata hai, ghadi ki aadhi raat se nahi. 30 January ka muhurat isi wajah se ghadi par 31 January ki subah 03:55 AM se 07:10 AM tak baithta hai, jabki panchang use 30 January ki hi listing maanta hai. Nyota chhapwaane se pehle ghar mein yeh baat ek baar zubaani saaf kar lein, warna aadha parivaar ek raat pehle sajkar baith jaata hai.",
    },
    {
      type: "h2",
      text: "Aath windows: kis din kaunsa programme baithta hai",
    },
    {
      type: "p",
      text: "Tarikh chun lena aadha kaam hai. Asli sawaal yeh hai ki us din muhurat kitne ghante khula rehta hai aur din ke kis hisse mein padta hai, kyunki kanyadaan aur pheron ke liye purohit ko ek lamba, bina toote block chahiye hota hai. Neeche har din ki lambai Drik ke New Delhi time se ginni gayi hai:",
    },
    {
      type: "ul",
      items: [
        "15 January (Friday) — lagbhag 7 ghante, subah 07:15 se dopahar 02:13 tak. Din ki shaadi ke liye theek. Drik isi din Makar Sankranti ka parv aur punya kaal (07:15 AM se 05:46 PM) bhi dikhata hai, isliye kai gharon mein subah daan-snaan ki rasmein bhi hongi; dono ka time pehle se baant lein.",
        "18 January (Monday) — sirf 7 minute, raat 09:05 se 09:12 tak. Itne chhote samay mein poori vidhi nahi ho sakti. Agar yahi date chahiye to pandit se poochhein ki kaunsa hissa is window mein rakha jaayega.",
        "19 January (Tuesday) — lagbhag 23 ghante, subah 07:49 se agle din subah 07:14 tak. January ki sabse lambi window; din ki shaadi ho ya raat ke phere, dono fit ho jaate hain.",
        "20 January (Wednesday) — lagbhag 9 ghante, subah 07:14 se shaam 04:17 tak. Din ki shaadi ke liye.",
        "26 January (Tuesday) — lagbhag 11 ghante, raat 08:18 se agli subah 07:12 tak. North Indian raat wali shaadi ke liye fit. Yeh Republic Day ki rashtriya chhutti bhi hai, to mehmaanon ke liye aasaan ho sakta hai, par hall aur caterer ki demand bhi zyada ho sakti hai.",
        "27 January (Wednesday) — lagbhag 16 ghante 44 minute, subah 07:12 se raat 11:56 tak. Din aur shaam dono ke liye lambi window.",
        "30 January (Saturday) — lagbhag 3 ghante 15 minute, Sunday 31 January ki subah 03:55 se 07:10 tak. Saturday raat ki baraat aur bhor ke phere wali shaadi ke liye; window chhoti hai, isliye rasmon ka time pehle tay karein.",
        "31 January (Sunday) — lagbhag 12 ghante 24 minute, subah 07:10 se shaam 07:34 tak. Weekend par din ki shaadi chahiye to yeh sabse seedha option hai.",
      ],
    },
    {
      type: "p",
      text: "Weekend chahiye to practically do raaste hain: Saturday 30 January ki raat (phere 31 ki bhor mein) ya Sunday 31 January ka din. 15 January Friday hai, jo lambe weekend ki planning ke liye kaam aa sakta hai. Baaki dates weekday par hain.",
    },
    {
      type: "h2",
      text: "1 se 14 January 2027 tak shaadi kyun nahi?",
    },
    {
      type: "p",
      text: "Saal ki shuruaat mein Surya Dhanu rashi mein hota hai, aur Surya ke Dhanu mein rehne ka samay Kharmas kehlata hai. North Indian panchang is samay vivah muhurat nahi dete. Drik Panchang 1 se 13 January ko 'Prohibited Solar month' maanta hai, aur 14 January ko aanshik roop se usi mein ginta hai.",
    },
    {
      type: "p",
      text: "Drik ke mutabik Makar Sankranti ka moment 14 January 2027 ko raat 09:14 PM hai, jab Surya Makar rashi mein jaata hai. Sankranti raat mein hone ki wajah se parv aur punya kaal agle din, Friday 15 January ko maana gaya hai — us din ka punya kaal aur city-wise time [Makar Sankranti 2027](/blog/makar-sankranti-2027) mein hai. Isi subah 07:15 AM se saal ka pehla vivah muhurat bhi khulta hai. Iska matlab: January mein jo bhi shaadi plan karni hai, woh 15 tarikh ya uske baad hi hogi.",
    },
    {
      type: "p",
      text: "Kharmas ko kuch log 'Malmas' bhi keh dete hain, par Adhik Maas alag cheez hai. 2027 mein Adhik Maas nahi hai, isliye January ki list par uska koi asar nahi.",
    },
    {
      type: "h2",
      text: "15 se 31 January ke beech baaki tarikh kyun chhooti?",
    },
    {
      type: "p",
      text: "Kharmas khatam hone ke baad bhi har din muhurat nahi hota. Drik Panchang har rejected din ke saath wajah bhi likhta hai. January 2027 ke liye wajah yeh hain:",
    },
    {
      type: "table",
      head: ["Tarikh", "Drik Panchang ki wajah"],
      rows: [
        ["16, 17 Jan", "Shubh nakshatra uplabdh nahi"],
        ["21, 22, 23 Jan", "Shubh nakshatra uplabdh nahi"],
        ["25 Jan", "Shubh nakshatra hai, par ashubh yoga use dushit kar raha hai"],
        ["28 Jan", "Shubh nakshatra hai, par ashubh yoga use dushit kar raha hai"],
        ["29 Jan", "Din ke zyaadatar hisse par ashubh yoga"],
      ],
    },
    {
      type: "p",
      text: "Vivah muhurat ke liye nakshatra, tithi, yoga aur saur maas sab ek saath theek hone chahiye. Ek bhi check fail ho to woh din list se bahar ho jaata hai. Isliye kabhi-kabhi lagataar teen-chaar din khaali dikhte hain, jaise 21 se 23 January.",
    },
    {
      type: "h2",
      text: "24 January 2027: sirf Drik Panchang par",
    },
    {
      type: "p",
      text: "Drik Panchang 24 January (Sunday) ko bhi muhurat deta hai: 10:20 AM se 09:29 PM, Magha nakshatra, Tritiya tithi. Par GaneshaSpeaks ki January list mein yeh date nahi hai. Jo dates dono panchang mein nahi hain, unhein hum main table se bahar rakhte hain. Yahi niyam hamare poore saal wale [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) page par bhi hai, jahan 94 dates sirf woh hain jin par dono sehmat hain.",
    },
    {
      type: "p",
      text: "Iska matlab yeh nahi ki 24 January galat hai. Bas almanac aapas mein alag hain. Sunday hone ki wajah se yeh date kai parivaaron ko pasand aayegi. Agar aap ise chunna chahte hain, to apne family pandit se seedha poochhein ki woh kaunsa panchang follow karte hain aur unke hisaab se yeh din chalta hai ya nahi.",
    },
    {
      type: "h2",
      text: "Do panchang, thoda alag time: kaunsa maanein?",
    },
    {
      type: "p",
      text: "Dono list mein January ki 8 tarikh, nakshatra aur tithi bilkul same hain. Farak sirf clock time mein hai, aam taur par kuch minute ka. Drik Panchang apna time New Delhi ke liye deta hai; GaneshaSpeaks apne page par city nahi likhta, aur unke sooryoday ke anumaan thode alag ho sakte hain.",
    },
    {
      type: "ul",
      items: [
        "Ek hi panchang chunein aur usi par tike rahein. Ek list se tarikh aur doosri se time mila dena galat window bana sakta hai.",
        "Is page ki main table Drik ke New Delhi time par hai, jaisa hamare saal wale page par hai.",
        "Jahan window chhoti hai (18 aur 30 January), wahan kuch minute ka farak bhi maayne rakhta hai. Wahan pandit ka time hi final maanein.",
      ],
    },
    {
      type: "h2",
      text: "Aath tarikh ko shortlist tak kaise laayein",
    },
    {
      type: "p",
      text: "Panchang ek aam list hai — woh sirf itna kehta hai ki aakash kis din anukool maana gaya hai. Aapke rishte ke baare mein usme kuch nahi hota. Isliye ghar ka kaam teen parton mein chalta hai: pehle dono kundliyon ka milan, phir rasmon ke hisaab se window, aur sabse aakhir mein purohit ka faisla.",
    },
    {
      type: "ul",
      items: [
        "Milan se shuru karein. Dono ki janam tarikh, samay aur jagah [free kundli matching](/matching) mein daalkar aath kooton ka breakdown dekh lein — total se zyada kaam ki baat usi mein hoti hai. Poora tarika [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) mein hai, aur har koot ka matlab [kundli milan kaise karein](/blog/kundli-milan-online-free) mein.",
        "Manglik ko alag khaane mein rakhein. Woh aath kooton ka hissa hai hi nahi, isliye uska [apna check](/manglik) dono ke liye alag se karna hota hai.",
        "Programme ke hisaab se window chunein. Dopahar ki shaadi chahiye to 15, 20, 27 ya 31 January; raat ya bhor ke phere hon to 26 ya 30 January; aur agar poora din khula chahiye to 19 January.",
        "18 January ko sirf tab haath lagayein jab purohit pehle hi bata chuke hon ki saat minute ke andar kya hoga.",
        "Delhi se bahar hain to apne shehar ke liye time alag nikalwayein — yahan ke aankde sirf New Delhi ke hain.",
        "Do-teen tarikh chunkar purohit ke paas jaayein. Lagna shuddhi ke baad hi ek din final hota hai, aur advance uske baad diya jaata hai, pehle nahi.",
      ],
    },
    {
      type: "h2",
      text: "Season khulte hi mehmaanon ka kohra wala sawaal",
    },
    {
      type: "p",
      text: "January ki list ki ek aisi dikkat hai jo baaki mahinon mein nahi aati, aur uska panchang se koi lena-dena nahi: North India mein mahine ka yeh hissa sabse ghane kohre ka hota hai. Trains ghanton late hoti hain aur subah ki flights divert ho jaati hain. Jin dates ki window bhor mein hai — 30 January ki 03:55 AM wali, aur 26 January ki raat waali jo subah 07:12 par khatam hoti hai — unme mehmaanon ko ek poora din pehle bula lena zyada surakshit rehta hai. Yeh salaah jyotish ki nahi, safar ki hai, par shaadi usi par tikti hai.",
    },
    {
      type: "p",
      text: "Isi tarah 26 January Republic Day ki rashtriya chhutti hai. Mehmaanon ke liye chhutti lena aasaan ho jaata hai, par usi hafte banquet hall, band aur caterer ki demand bhi badh jaati hai, aur kai shehron mein parade ke raaste band rehte hain. Agar baraat ka route us ilaake se guzarta hai to local traffic advisory ek baar dekh lena samajhdari hai.",
    },
    {
      type: "h2",
      text: "Tarikh se pehle kundli: kram ulta mat kijiye",
    },
    {
      type: "p",
      text: "Sabse aam galti yeh hoti hai ki hall ka advance pehle chala jaata hai aur kundliyan baad mein kholi jaati hain. Phir agar Nadi ya Bhakoot zero par nikle, ya Manglik ka sawaal khada ho jaaye, to dabaav do taraf se aata hai — booking ka bhi aur rishte ka bhi. Milan mein mushkil se paanch minute lagte hain, to woh pehle kar lena hi theek hai. [Kundli matching](/matching) ka result kam aaye to use faisla mat samjhiye: [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein bands aur parihar dono khol kar rakhe gaye hain.",
    },
    {
      type: "p",
      text: "Aur agar ghar mein sawaal abhi tarikh ka hai hi nahi — balki yeh ki shaadi ka daur shuru bhi hua ya nahi — to uska jawab panchang mein nahi, apni kundli mein hai. 7th bhav, Shukra aur chal rahi dasha ko saath padhne ki worksheet [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein di gayi hai.",
    },
    {
      type: "h2",
      text: "New Delhi se bahar yeh time kitna badal jaata hai",
    },
    {
      type: "ul",
      items: [
        "Yahan ka har aankda New Delhi ke sooryoday par tika hai. Sooryoday poorab se paschim badalta hai, isliye Kolkata mein window jaldi khulegi aur Ahmedabad ya Mumbai mein thodi der se.",
        "Din kaunsa hai, yeh aam taur par poore North India mein ek hi rehta hai — badalta sirf ghadi ka time hai, aur wahi apne shehar ke liye nikalwana chahiye.",
        "Tamil, Bengali, Marathi aur Mithila panchang apni alag ginti rakhte hain. Unki January list in aath dates se mel nahi khaayegi, aur yeh koi galti nahi hai.",
        "Shaadi India ke bahar ho rahi hai to IST ka time waise ka waisa mat uthaaiye — purohit se wahan ke local time zone par dobara nikalwayein.",
        "Panchang ki websites apne page chupchaap revise bhi karti hain. Advance dene se theek pehle source ek baar aur khol lena bura sauda nahi hai.",
      ],
    },
    {
      type: "h2",
      text: "January ke baad: February 2027",
    },
    {
      type: "p",
      text: "Agar January ki koi tarikh parivaar ke liye fit nahi baith rahi, to February 2027 zyaada khula mahina hai, jisme Drik aur GaneshaSpeaks dono par 13 tarikh hain, Vasant Panchami (11 February) samet. Mahine-dar-mahine poori list, aur March mein season kab band hota hai, yeh [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) mein dekhein.",
    },
    {
      type: "p",
      text: "Agla mahina: har February tarikh ka muhurat time, nakshatra, tithi aur window ki lambai [February 2027 shaadi muhurat](/blog/february-2027-shaadi-muhurat) mein hai. Uske baad season tezi se band hota hai — [March 2027 shaadi muhurat](/blog/march-2027-shaadi-muhurat) mein sirf 7 tarikh hain aur aakhri 14 March hai, kyunki 15 March se Meena Kharmas lag jaata hai.",
    },
    {
      type: "h2",
      text: "Samet kar ek jagah",
    },
    {
      type: "p",
      text: "Saal ki shuruaat shaadi ke lihaaz se aadhi khaali hai: Kharmas 14 January tak chalta hai, aur season Makar Sankranti ke agle hi din, 15 January ki subah, khulta hai. Uske baad aath tarikh milti hain — 15, 18, 19, 20, 26, 27, 30 aur 31 January — jin par Drik Panchang aur GaneshaSpeaks dono ek jaisi baat kehte hain. Sabse khuli window 19 January ki hai aur sabse tang 18 January ki, sirf saat minute. 24 January ko sirf Drik muhurat deta hai, isliye woh date purohit ki haan ke baad hi uthaaiye. Kram wahi rakhein: [kundli milan](/matching) pehle, do-teen tarikh ki shortlist baad mein, aur hall ka advance sabse aakhir mein.",
    },
  ],
  faqs: [
    {
      q: "January 2027 mein shaadi ki kitni shubh tarikh hain?",
      a: "8 tarikh, jin par Drik Panchang (New Delhi) aur GaneshaSpeaks dono sehmat hain: 15, 18, 19, 20, 26, 27, 30 aur 31 January. 24 January sirf Drik par hai, isliye use alag rakha gaya hai.",
    },
    {
      q: "January 2027 ka pehla vivah muhurat kab hai?",
      a: "Friday 15 January 2027, subah 07:15 AM se dopahar 02:13 PM tak (Drik, New Delhi), Revati nakshatra, Saptami tithi. Makar Sankranti ka moment 14 January raat 09:14 PM hai, isliye season agli subah khulta hai.",
    },
    {
      q: "1 se 14 January 2027 tak shaadi kyun nahi ho sakti?",
      a: "Is samay Surya Dhanu rashi mein hai, jise Kharmas kehte hain. Drik Panchang 1 se 13 January ko prohibited solar month maanta hai aur 14 January ko aanshik roop se. North Indian panchang is samay vivah muhurat nahi dete.",
    },
    {
      q: "24 January 2027 ko shaadi ho sakti hai?",
      a: "Drik Panchang 24 January ko 10:20 AM se 09:29 PM tak muhurat deta hai (Magha nakshatra), par GaneshaSpeaks ki list mein yeh date nahi hai. Dono panchang sehmat nahi hain, isliye apne family pandit se seedha confirm karein.",
    },
    {
      q: "January 2027 mein weekend par shaadi ki tarikh kaunsi hai?",
      a: "Sunday 31 January ka din (07:10 AM se 07:34 PM), aur Saturday 30 January ki raat, jiska muhurat 31 January ki bhor 03:55 AM se 07:10 AM tak hai. 24 January bhi Sunday hai, par woh sirf Drik par hai.",
    },
    {
      q: "Kya January ki yeh window mere shehar mein bhi wahi rahegi?",
      a: "Din wahi rahega, ghadi ka time nahi. Yahan ke sab aankde New Delhi ke sooryoday par tike hain, aur sooryoday poorab se paschim badalta rehta hai — Kolkata mein window jaldi khulegi, Ahmedabad mein thodi der se. Apne shehar ke liye exact time purohit se nikalwa lein.",
    },
    {
      q: "Kya tarikh pakki karne se pehle kundli milan kar lena chahiye?",
      a: "Haan, aur iski wajah practical hai: agar Nadi, Bhakoot ya Manglik ka sawaal baad mein khula to hall ka advance ja chuka hota hai. [Free kundli matching](/matching) mein paanch minute lagte hain, isliye use shortlist banane se pehle nipta lena hi behtar hai.",
    },
  ],
};

const february2027ShaadiMuhurat: Post = {
  slug: "february-2027-shaadi-muhurat",
  title: "February 2027 Shaadi Muhurat: 13 Shubh Tarikh",
  h1: "February 2027 Shaadi Muhurat – 13 Shubh Tarikh, Time aur Nakshatra",
  description:
    "February 2027 mein shaadi ki 13 shubh tarikh: har din ka muhurat time, nakshatra aur tithi. Vasant Panchami, weekend dates aur sahi date chunne ka tarika.",
  keyword: "february 2027 shaadi muhurat",
  published: "2026-12-08",
  updated: "2026-12-18",
  intro:
    "February 2027 mein shaadi ki 13 shubh tarikh hain: 2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27 aur 28 February. Poora mahina khula hai — February mein Kharmas nahi hai, isliye pehle hafte se aakhri din tak dates faili hui hain. Neeche har tarikh ka muhurat time (New Delhi, IST), nakshatra aur tithi ek table mein hai, saath mein kaunsi window kitni lambi hai, weekend par kya options hain, Vasant Panchami (11 February) ka sach, aur 13 mein se apne parivaar ke liye sahi date kaise chunein. Pichhle mahine ki list [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein hai aur poore saal ki [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) par.",
  body: [
    {
      type: "h2",
      text: "February 2027 ki 13 tarikh, ek nazar mein",
    },
    {
      type: "p",
      text: "Terah din: 2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27 aur 28 February. Yeh poora mahina khula hua hai — na Kharmas, na Chaturmas, na koi aur band daur. Windows ki lambai mein zameen-aasmaan ka farak hai: 25 February lagbhag 21 ghante khula rehta hai, jabki 14 February par sirf do ghante milte hain. Apne shehar ka clock time purohit se milwaana zaroori hai.",
    },
    {
      type: "h2",
      text: "Terah tarikh, unka time aur nakshatra (New Delhi, IST)",
    },
    {
      type: "p",
      text: "Table ki har line ek panchang din dikhaati hai. Window, nakshatra aur tithi Drik Panchang ke New Delhi aankde hain, 8 December 2026 ko live page se dobara milaaye gaye. Bagal wala column GaneshaSpeaks ka time rakhta hai taaki aap do swatantra list ka farak khud naap sakein. Tarikh, nakshatra aur tithi — teenon par dono ek hi baat kehte hain; farak sirf ghadi ke kuch minute ka hai.",
    },
    {
      type: "table",
      head: ["Tarikh", "Din", "Muhurat (Drik, New Delhi)", "Nakshatra", "Tithi", "GaneshaSpeaks time"],
      rows: [
        ["2 Feb", "Tuesday", "05:47 PM to 07:08 AM (3 Feb)", "Mula", "Dwadashi", "05:49 PM to 07:16 AM (3 Feb)"],
        ["3 Feb", "Wednesday", "07:08 AM to 12:26 PM", "Mula", "Dwadashi", "07:21 AM to 12:23 PM"],
        [
          "9 Feb",
          "Tuesday",
          "03:40 AM to 07:04 AM (10 Feb)",
          "Uttara Bhadrapada",
          "Chaturthi",
          "03:42 AM to 07:12 AM (10 Feb)",
        ],
        [
          "10 Feb",
          "Wednesday",
          "07:04 AM to 02:45 PM; 03:04 AM to 07:03 AM (11 Feb)",
          "Uttara Bhadrapada / Uttara Bhadrapada, Revati",
          "Chaturthi / Panchami",
          "07:17 AM to 02:42 PM; 03:06 AM to 07:12 AM (11 Feb)",
        ],
        ["11 Feb", "Thursday", "07:03 AM to 11:30 PM", "Revati", "Panchami", "07:17 AM to 11:27 PM"],
        ["14 Feb", "Sunday", "04:46 AM to 07:00 AM (15 Feb)", "Rohini", "Navami", "04:48 AM to 07:09 AM (15 Feb)"],
        ["15 Feb", "Monday", "07:00 AM to 12:33 PM", "Rohini", "Navami", "07:14 AM to 12:30 PM"],
        ["21 Feb", "Sunday", "11:27 AM to 01:50 PM", "Magha", "Pratipada", "11:29 AM to 01:47 PM"],
        [
          "22 Feb",
          "Monday",
          "11:54 AM to 06:53 AM (23 Feb)",
          "Uttara Phalguni",
          "Dwitiya, Tritiya",
          "11:56 AM to 07:03 AM (23 Feb)",
        ],
        [
          "25 Feb",
          "Thursday",
          "09:32 AM to 06:50 AM (26 Feb)",
          "Swati",
          "Panchami, Shashthi",
          "09:34 AM to 07:01 AM (26 Feb)",
        ],
        ["26 Feb", "Friday", "06:50 AM to 10:13 AM", "Swati", "Shashthi", "07:06 AM to 10:10 AM"],
        ["27 Feb", "Saturday", "10:08 PM to 06:48 AM (28 Feb)", "Anuradha", "Ashtami", "10:10 PM to 06:59 AM (28 Feb)"],
        ["28 Feb", "Sunday", "06:48 AM to 01:47 PM", "Anuradha", "Ashtami", "07:04 AM to 01:44 PM"],
      ],
    },
    {
      type: "p",
      text: "Bracket wali tarikh is wajah se aati hai ki panchang apna din sooryoday se naapta hai, aadhi raat se nahi. 14 February ka muhurat isi niyam se ghadi par 15 February ki bhor 04:46 AM se 07:00 AM tak baithta hai, jabki panchang use 14 February ke khaate mein likhta hai. February mein aisi teen jagah hain: 9 aur 14 February ki poori window, aur 10 February ki doosri window. In teenon par nyote ki tarikh aur mehmaanon ko di gayi tarikh ek hi honi chahiye, warna aadhi baraat ek raat pehle pahunch jaati hai.",
    },
    {
      type: "h2",
      text: "Do ghante se 21 ghante tak: har window ki lambai",
    },
    {
      type: "p",
      text: "February ki list mein sabse bada farak lambai ka hai, tarikh ka nahi. Ek taraf 25 February hai jisme ikkees ghante khule padte hain, doosri taraf 14 February jisme do ghante bhi mushkil se milte hain — aur poori vidhi dono mein ek jaisi nahi ho sakti. Har din ka hisaab Drik ke New Delhi aankdon se nikaala gaya hai:",
    },
    {
      type: "ul",
      items: [
        "2 February (Tuesday) — lagbhag 13 ghante 21 minute, shaam 05:47 se agli subah 07:08 tak. North Indian raat wali shaadi ke liye aaraam se fit, Mula nakshatra mein.",
        "3 February (Wednesday) — lagbhag 5 ghante 18 minute, subah 07:08 se dopahar 12:26 tak. Sirf din ki shaadi ke liye; shaam ki baraat is window mein nahi aayegi.",
        "9 February (Tuesday) — lagbhag 3 ghante 24 minute, par woh 10 February ki bhor 03:40 se 07:04 tak hai. Bhor ke pheron wali shaadi ke liye, aur mehmaanon ko yeh pehle se batana zaroori hai.",
        "10 February (Wednesday) — do alag window: subah 07:04 se dopahar 02:45 tak (lagbhag 7 ghante 41 minute) aur phir 11 February ki bhor 03:04 se 07:03 tak (lagbhag 4 ghante). Pandit se poochhein ki kaunsi window aapki rasmon ke liye theek hai.",
        "11 February (Thursday) — lagbhag 16 ghante 27 minute, subah 07:03 se raat 11:30 tak. Vasant Panchami ka din aur February ki doosri sabse lambi window; din ya shaam, dono fit ho jaate hain.",
        "14 February (Sunday) — February ki sabse chhoti window, lagbhag 2 ghante 14 minute, 15 February ki bhor 04:46 se 07:00 tak. Itne kam samay mein poori vidhi mushkil hai, isliye yeh date tabhi lein jab pandit ne plan pehle se bata diya ho.",
        "15 February (Monday) — lagbhag 5 ghante 33 minute, subah 07:00 se dopahar 12:33 tak. Din ki shaadi ke liye seedha option, Rohini nakshatra mein.",
        "21 February (Sunday) — lagbhag 2 ghante 23 minute, subah 11:27 se dopahar 01:50 tak. Window chhoti hai par Sunday ke din dopahar mein hai, jo mehmaanon ke liye sabse aasaan slot hai.",
        "22 February (Monday) — lagbhag 18 ghante 59 minute, dopahar 11:54 se agli subah 06:53 tak. Mahine ki doosri sabse lambi window; din ki shaadi ho ya raat ke phere, dono aa jaate hain.",
        "25 February (Thursday) — February ki sabse lambi window, lagbhag 21 ghante 18 minute, subah 09:32 se 26 February ki subah 06:50 tak. Jin gharon mein rasmein lambi chalti hain, unke liye sabse aaraam wali date.",
        "26 February (Friday) — lagbhag 3 ghante 23 minute, subah 06:50 se 10:13 tak. Subah-subah ki shaadi ke liye.",
        "27 February (Saturday) — lagbhag 8 ghante 40 minute, raat 10:08 se 28 February ki subah 06:48 tak. Saturday raat ki baraat aur bhor ke phere — North India ka sabse aam pattern.",
        "28 February (Sunday) — lagbhag 6 ghante 59 minute, subah 06:48 se dopahar 01:47 tak. Weekend par din ki shaadi chahiye to yeh mahine ka aakhri option hai.",
      ],
    },
    {
      type: "p",
      text: "Weekend dekhne wale parivaaron ke liye chaar options hain: Sunday 21 February ka dopahar, Saturday 27 February ki raat (phere 28 ki bhor mein), Sunday 28 February ka din, aur Sunday 14 February, jiska muhurat asal mein Monday 15 February ki bhor hai. 27 aur 28 February back-to-back hain, Anuradha nakshatra mein, isliye jin gharon mein do taraf ki rasmein do dinon mein baantni hoti hain, unke liye yeh jodi kaam ki hai. Ek baat practical: 14 February Valentine's Day bhi hai, to banquet hall aur photographer ki demand us weekend par zyada rehti hai.",
    },
    {
      type: "h2",
      text: "February 2027 mein koi band daur nahi hai",
    },
    {
      type: "p",
      text: "January ki list 15 tarikh se shuru hoti hai, kyunki 1 se 14 January tak Surya Dhanu rashi mein rehta hai aur woh Kharmas hota hai. February mein aisi koi rukavat nahi hai. Makar Sankranti 14 January ko ho chuki hoti hai, aur Surya 13 February ko Makar se Kumbh rashi mein jaata hai (Drik ke mutabik Kumbha Sankranti ka moment Saturday 13 February 2027, subah 10:13 AM). Makar aur Kumbh dono shubh saur maas hain, isliye solar month ki wajah se February mein ek bhi din block nahi hota.",
    },
    {
      type: "p",
      text: "Isi tarah Chaturmas (July se November) aur Guru ya Shukra ke asta ka koi asar is mahine par nahi hai — woh daur saal ke doosre hisson mein padte hain. Drik Panchang jin dinon ko reject karta hai, un sab ke saath wajah bhi likhta hai, aur February 2027 mein har wajah nakshatra, yoga ya karana ki hai, kisi band season ki nahi. 2027 mein Adhik Maas bhi nahi hai, isliye uska bhi koi asar nahi.",
    },
    {
      type: "h2",
      text: "Khula mahina, phir bhi pandrah din khaali: wajah kya hai",
    },
    {
      type: "p",
      text: "Koi band daur na hone ka matlab yeh nahi ki calendar ka har din haazir hai. Ek vivah muhurat tabhi banta hai jab nakshatra, tithi, yoga aur karana — chaaron ek saath theek baithein; inme se ek bhi atke to din kat jaata hai. Drik Panchang har kate hue din ke saamne wajah bhi likh deta hai, aur February 2027 ke liye woh wajah yeh hain:",
    },
    {
      type: "table",
      head: ["Tarikh", "Drik Panchang ki wajah"],
      rows: [
        ["1 Feb", "Shubh nakshatra hai, par uska samay shaadi ke liye bahut chhota"],
        ["4 Feb", "Ashubh karana shubh nakshatra aur yoga ke mel ko dushit kar raha hai"],
        ["5 Feb", "Din ke zyaadatar hisse par ashubh karana"],
        ["6, 7, 8 Feb", "Shubh nakshatra uplabdh nahi"],
        ["12, 13 Feb", "Shubh nakshatra uplabdh nahi"],
        ["16 Feb", "Din ke zyaadatar hisse par ashubh yoga"],
        ["17, 18, 19 Feb", "Shubh nakshatra uplabdh nahi"],
        ["20 Feb", "Shubh nakshatra hai, par ashubh yoga use dushit kar raha hai"],
        ["23 Feb", "Din ke zyaadatar hisse par ashubh yoga"],
        ["24 Feb", "Shubh nakshatra hai, par ashubh yoga use dushit kar raha hai"],
      ],
    },
    {
      type: "p",
      text: "Isliye February ki 13 dates chhote-chhote jhundon mein aati hain — 2–3, 9–11, 14–15, 21–22 aur 25–28 — aur unke beech teen-chaar din khaali dikhte hain. Jhund wali dates ka ek faayda hai: agar aapke ghar mein mehndi, haldi aur phere alag dinon mein hote hain, to lagataar do muhurat din milna planning bahut aasaan kar deta hai.",
    },
    {
      type: "h2",
      text: "11 February: Vasant Panchami ka din",
    },
    {
      type: "p",
      text: "Vasant Panchami 2027 Thursday 11 February ko hai (Drik Panchang, New Delhi). Kai North Indian parivaar ise abujh muhurat maante hain — aisa din jiske liye alag muhurat nikalwana zaroori nahi samjha jaata. 2027 mein yeh sawaal aasaan ho jaata hai, kyunki panchang usi din ek regular vivah muhurat bhi de raha hai: subah 07:03 se raat 11:30 tak, Revati nakshatra aur Panchami tithi mein. Yani jo log abujh muhurat maante hain aur jo nahi maante, dono ke liye yeh date chalti hai.",
    },
    {
      type: "p",
      text: "Isi wajah se kai parivaaron mein yeh date sabse pehle book ho jaati hai. Agar aapko 11 February chahiye, to hall, pandit, caterer aur band — sab jaldi tay kar lein, kyunki is din Saraswati Puja ke programme bhi chalte hain aur shehar mein bheed rehti hai.",
    },
    {
      type: "h2",
      text: "Teen almanac, ek table: cross-check kaise hua",
    },
    {
      type: "p",
      text: "Wedding-date pages aam taur par ek panchang uthaate hain aur usi ko aakhri sach bana dete hain. Yahan teen alag list saath rakhi gayi, aur table mein sirf woh dates aayi hain jin par pehli do ek-doosre ki baat dohraati hain:",
    },
    {
      type: "ul",
      items: [
        "Drik Panchang (drikpanchang.com) ka 2027 marriage dates page, New Delhi ke liye — yeh hamara primary source hai. Yeh February 2027 mein 13 shubh din deta hai aur har rejected din ki wajah bhi likhta hai. 8 December 2026 ko dobara padha gaya.",
        "GaneshaSpeaks (ganeshaspeaks.com) ka Marriage Muhurat 2027 page — cross-check. Wahan bhi wahi 13 tarikh hain, wahi nakshatra aur wahi tithi; clock time rounding aur sooryoday ke anumaan ki wajah se kuch minute aage-peeche hai. 8 December 2026 ko padha gaya.",
        "ProKerala (prokerala.com) ka Marriage Muhurat 2027 page — teesri list, aur yahan farak saaf hai. ProKerala February ke liye sirf paanch window deta hai, lagna-based tarike se, aur unki dates hain 2, 10–11, 15–16, 22 aur 24–25 February. Yani 2, 10, 11, 15, 22 aur 25 February — chhah tarikh — teeno sources par hain.",
        "Jahan sources alag hain, woh humne chhupaaya nahi: ProKerala 24 February ko window deta hai, jise Drik ashubh yoga ki wajah se reject karta hai, aur ProKerala ki list mein 3, 9, 14, 21, 26, 27 aur 28 February nahi hain. Isliye 24 February hamari table mein nahi hai, aur agar woh date aapke parivaar ke liye maayne rakhti hai to seedha apne purohit se poochhein.",
      ],
    },
    {
      type: "p",
      text: "Do chhoti baatein saaf kar dein. Pehli: Drik ke page par 2–3 aur 26–28 February ke tithi field adhoore render hue the, isliye un dinon ki tithi GaneshaSpeaks se li gayi hai; nakshatra dono par same hai. Doosri: yeh ek North Indian, Purnimant list hai aur sirf panchang shuddhi karti hai — lagna shuddhi nahi. Tamil, Bengali, Marathi aur Mithila panchang apne niyam lagaate hain aur unki February list alag ho sakti hai. Panchang publisher apne page update bhi karte hain, isliye booking se pehle source dobara dekh lena samajhdari hai.",
    },
    {
      type: "h2",
      text: "6 aur 21 February ke grahan ka kya matlab hai?",
    },
    {
      type: "p",
      text: "February 2027 mein do grahan padte hain, aur dono hi is list ko nahi badalte. 6 February ka Surya Grahan valayakar (annular) hai aur India mein bilkul nahi dikhega, isliye uska sutak India mein nahi maana jaata — aur 6 February Drik ki list mein kisi bhi haalat mein nahi hai. 21 February ki subah ek penumbral (upchhaya) Chandra Grahan hai, jo aankh se farak dikhne layak nahi hai; paramparik roop se aise grahan ko grahan nahi maana jaata aur sutak nahi lagta. 21 February ka vivah muhurat usse kaafi baad, subah 11:27 par shuru hota hai.",
    },
    {
      type: "p",
      text: "Phir bhi kuch parivaar grahan ke aas-paas ki tarikhein chhod dete hain. Agar aapke ghar mein aisa riwaaj hai, to 6 February ke aas-paas ki dates (3 aur 9 February) aur 21 February ke baare mein apne pandit se pehle hi baat kar lein. Panchang in dates ko block nahi karta, par riwaaj ghar-ghar mein alag hota hai. Dono grahan ki poori detail, visibility aur sutak ke niyam [Grahan 2027](/blog/grahan-2027) mein hain.",
    },
    {
      type: "h2",
      text: "Terah khuli dates mein se apni waali kaise nikaalein",
    },
    {
      type: "p",
      text: "February ki dikkat kami ki nahi, chunaav ki hai. Jab terah din haazir hon to parivaar aksar is baat par atak jaata hai ki 'sabse shubh' kaunsa hai — jabki panchang ki nazar mein yeh saare din barabar hain. Faisla asal mein teen cheezon se nikalta hai: dono kundliyon ka milan, rasmon ko kitne ghante chahiye, aur mehmaan kis din aa sakte hain.",
    },
    {
      type: "ul",
      items: [
        "Milan se shuruaat karein. Dono ki janam detail [free kundli matching](/matching) mein daalkar aath kooton ka breakdown nikaalein; poora tarika [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) mein hai.",
        "Manglik ki ginti alag chalti hai — woh aath kooton mein aata hi nahi, isliye dono ke liye [Manglik check](/manglik) alag se karna padta hai.",
        "Programme ke hisaab se chhantein. Dopahar ki shaadi: 3, 10, 11, 15, 21, 26 ya 28 February. Raat ya bhor ke phere: 2, 9, 14 ya 27 February. Poora din khula chahiye to 22 aur 25 February.",
        "14 aur 21 February ki tang windows tabhi uthaayein jab purohit ne pehle hi bata diya ho ki un do ghanton mein kaunsi rasm hogi.",
        "Mehmaanon ka calendar jodein. 11 aur 25 February par window sabse khuli hai par dono Thursday hain; weekend sirf 21, 27 aur 28 February par milta hai.",
        "Delhi ke bahar hain to apne shehar ka time alag nikalwayein — yahan ke aankde sirf New Delhi ke hain.",
        "Do-teen tarikh purohit ke saamne rakhein. Lagna shuddhi ke baad hi ek din tay hota hai, aur advance uske baad jaata hai.",
      ],
    },
    {
      type: "h2",
      text: "Khula mahina, bhari hui bookings: February ka asli dabaav",
    },
    {
      type: "p",
      text: "February ki ek baat jo table mein nahi dikhti: jab panchang terah din de deta hai, to mushkil muhurat ki nahi rehti, intezaam ki ho jaati hai. 11 February ko Vasant Panchami hai, 14 February ko Valentine's Day, aur dono ke aas-paas banquet hall, photographer aur band ek hi hafte mein sabse pehle bhar jaate hain. Phir 27 aur 28 February ka weekend jod bhi tezi se uthta hai. Yani February mein tarikh milna aasaan hai, par pasand ki jagah milna nahi.",
    },
    {
      type: "p",
      text: "Isliye is mahine ke liye salaah thodi alag hai: ek date par atakne ke bajaye do date ek saath shortlist karein, aur dono ke liye hall ki availability ek hi call mein poochh lein. Jhund wali dates isi kaam aati hain — 2-3, 9-11, 14-15, 21-22 aur 25-28 February mein lagataar din milte hain, isliye agar pehli pasand ka hall nahi mila to agla din chhodna nahi padta.",
    },
    {
      type: "h2",
      text: "Hall ka advance dene se pehle kundli khol lein",
    },
    {
      type: "p",
      text: "Jo galti sabse mehengi padti hai woh kram ki hoti hai: advance pehle, kundli baad mein. Agar baad mein Nadi ya Bhakoot zero par nikle, ya Manglik ka sawaal uth jaaye, to do taraf se dabaav aata hai — paisa ja chuka hota hai aur rishte par baat alag mod le leti hai. [Kundli matching](/matching) mein paanch minute lagte hain, to woh pehle nipta lena hi theek hai, aur kam score ko faisla mat samjhiye: bands aur parihar [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein khol kar rakhe gaye hain.",
    },
    {
      type: "p",
      text: "Dono ki [free kundli](/kundli) bhi bana kar saath rakh lein — purohit ke saamne baat tezi se aage badhti hai. Jo sawaal reh jaayein, jaise Manglik ka parihar ban raha hai ya nahi, woh Hindi, Hinglish ya English mein [AI astrologer](/ai-astrologer) se poochh sakte hain; jawab chart ke aadhaar par aata hai, bhavishyavani ki guarantee nahi hoti. Aur jin gharon mein rishta abhi tay hi nahi hua, unke liye pehla kaam date dhoondhna nahi balki apni timing window samajhna hai — uski worksheet [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein hai.",
    },
    {
      type: "h2",
      text: "Chhah galtiyan jo February mein sabse zyada hoti hain",
    },
    {
      type: "ul",
      items: [
        "Tarikh ek almanac se aur time doosre se uthaa lena. Isse ek aisi window ban jaati hai jo kisi bhi list mein nahi thi — is page ki table poori ki poori Drik ke New Delhi time par hai.",
        "9 aur 14 February, aur 10 February ki doosri window, ko agle calendar din ke naam par chhapwa dena. Panchang ka din sooryoday se shuru hota hai, ghadi ki aadhi raat se nahi.",
        "Do ghante ki window mein poori vidhi thoons dena — 14 February par lagbhag do ghante hain aur 21 February par do ghante teis minute.",
        "Vasant Panchami ya 14 February ke aas-paas hall poochhne mein der kar dena; us hafte jagah sabse pehle bikti hai.",
        "Sirf total gun dekh lena aur Nadi, Bhakoot ya Manglik ko ginti mein hi na lena.",
        "Purohit ki haan se pehle caterer aur band ko advance thama dena, jabki lagna shuddhi ke baad tarikh khisak sakti hai.",
      ],
    },
    {
      type: "h2",
      text: "Tang windows par shehar ka farak sabse zyada chubhta hai",
    },
    {
      type: "p",
      text: "February ki list mein teen dates aisi hain — 14, 21 aur 26 February — jinki window do-teen ghante se zyada nahi hai. Jab itna hi samay ho, to New Delhi aur apne shehar ke sooryoday ka paanch-dus minute ka farak bhi poore programme ko hila deta hai. Baaki mahinon mein yeh baat salaah bhar hoti hai; is mahine in teen dates par yeh zaroorat ban jaati hai.",
    },
    {
      type: "ul",
      items: [
        "Yahan ka har time New Delhi ke sooryoday se juda hai, aur sooryoday desh mein poorab se paschim khisakta rehta hai.",
        "Din khud nahi badalta — North India mein tarikh wahi rehti hai. Badalti sirf ghadi hai, aur usi ko apne shehar ke liye nikalwaana hota hai.",
        "In teen tang dates par purohit ka nikaala hua time hi aakhri maaniye, is page ka nahi.",
        "Shaadi India ke bahar ho to IST ka aankda uthana sabse badi galti hai; wahan ke time zone par muhurat naye sire se banta hai.",
        "Panchang poore shehar ke liye ek hi hai, par kundli har jodi ki apni. Woh milaan alag se hi hoga.",
      ],
    },
    {
      type: "h2",
      text: "February ke baad: March 2027",
    },
    {
      type: "p",
      text: "Agar February ki koi tarikh fit nahi baith rahi, to March 2027 mein 7 tarikh hain, par season mahine ke beech mein band ho jaata hai: Meena Sankranti 15 March ko hai aur uske baad Kharmas mid-April tak chalta hai. March ki aakhri date 14 March hai. Uske baad season 18 April se dobara khulta hai, aur May (18 dates) saal ka sabse khula mahina hai. Mahine-dar-mahine poori list [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) mein hai.",
    },
    {
      type: "p",
      text: "Agla mahina: saaton March tarikh ka muhurat time, nakshatra, tithi aur window ki lambai, aur Kharmas 15 March se kyun lagta hai — sab [March 2027 shaadi muhurat](/blog/march-2027-shaadi-muhurat) mein hai.",
    },
    {
      type: "h2",
      text: "Samet kar ek jagah",
    },
    {
      type: "p",
      text: "February 2027 is saal ka sabse khula mahina hai: terah tarikh — 2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27 aur 28 February — jin par Drik Panchang aur GaneshaSpeaks ek jaisi baat kehte hain, aur in mein se chhah ProKerala ki chhoti list mein bhi aati hain. Koi Kharmas nahi, koi band daur nahi. Windows ki lambai mein hi asli chunaav hai: 25 February sabse khula, 14 February sabse tang. Aur chunki tarikh ki kami nahi hai, is mahine ki asli race hall aur purohit ki hai — khaas kar 11 February ke aas-paas. Kram wahi rehta hai: [kundli milan](/matching) pehle, do-teen tarikh ki shortlist baad mein, aur advance purohit ki haan ke baad.",
    },
    {
      type: "p",
      text: "Is mahine apni rashi ka haal padhein: [February 2027 Rashifal](/blog/february-2027-rashifal)",
    },
  ],
  faqs: [
    {
      q: "February 2027 mein shaadi ki kitni shubh tarikh hain?",
      a: "13 tarikh, jin par Drik Panchang (New Delhi) aur GaneshaSpeaks dono sehmat hain: 2, 3, 9, 10, 11, 14, 15, 21, 22, 25, 26, 27 aur 28 February. ProKerala ki chhoti list in mein se chhah — 2, 10, 11, 15, 22 aur 25 February — ko bhi deti hai.",
    },
    {
      q: "February 2027 ka pehla vivah muhurat kab hai?",
      a: "Tuesday 2 February 2027, shaam 05:47 PM se 3 February ki subah 07:08 AM tak (Drik, New Delhi), Mula nakshatra, Dwadashi tithi. GaneshaSpeaks isi din 05:49 PM se 07:16 AM deta hai.",
    },
    {
      q: "February 2027 mein Kharmas ya koi band daur hai kya?",
      a: "Nahi. Kharmas January mein 14 tarikh tak chalta hai aur agla Kharmas 15 March se shuru hota hai. Surya 13 February ko Makar se Kumbh mein jaata hai, aur dono saur maas shubh hain, isliye February ka poora mahina khula hai.",
    },
    {
      q: "February 2027 mein weekend par shaadi ki tarikh kaunsi hai?",
      a: "Sunday 21 February (11:27 AM se 01:50 PM) aur Sunday 28 February (06:48 AM se 01:47 PM) din ke liye, Saturday 27 February ki raat (10:08 PM se 28 February ki subah 06:48 AM) raat ke pheron ke liye, aur Sunday 14 February, jiska muhurat asal mein 15 February ki bhor 04:46 AM se 07:00 AM tak hai.",
    },
    {
      q: "Vasant Panchami 11 February 2027 par shaadi ho sakti hai?",
      a: "Haan. Drik Panchang us din 07:03 AM se 11:30 PM tak muhurat deta hai (Revati nakshatra, Panchami tithi) aur GaneshaSpeaks 07:17 AM se 11:27 PM. Kai parivaar Vasant Panchami ko abujh muhurat bhi maante hain, isliye is date par hall aur pandit jaldi book ho jaate hain.",
    },
    {
      q: "Kya February ki yeh windows mere shehar mein bhi wahi rahengi?",
      a: "Tarikh wahi rahegi, ghadi ka time nahi. Yahan ke aankde New Delhi ke sooryoday par tike hain, aur sooryoday shehar-dar-shehar khisakta hai. 14, 21 aur 26 February par window itni tang hai ki yeh farak saaf dikhta hai — in dates par apne shehar ka time aur lagna shuddhi dono purohit se karwa lein.",
    },
    {
      q: "Terah dates mil rahi hain, to kundli milan kis kaam ka?",
      a: "Panchang sirf din ke baare mein bolta hai, do logon ke baare mein nahi — terah dates mil jaane se rishte ka sawaal hal nahi hota. Isliye [free kundli matching](/matching) se aath kooton ka breakdown pehle nikaal lein, [Manglik](/manglik) alag se dekh lein, aur phir hi dates shortlist karein.",
    },
  ],
};

const kharmas2026: Post = {
  slug: "kharmas-2026",
  title: "Kharmas 2026: Kab Se Kab Tak, Kya Na Karein",
  h1: "Kharmas 2026 (Dhanu Kharmas) – 16 December Se 14 January Tak, Kya Na Karein aur Kya Karein",
  description:
    "Kharmas 2026 kab se kab tak: 16 December 2026, 10:29 AM se 14 January 2027, 9:14 PM tak. Kya na karein, kya karein, aur shaadi kab se shuru hogi.",
  keyword: "kharmas 2026",
  published: "2026-12-09",
  updated: "2026-12-09",
  intro:
    "Kharmas 2026 (Dhanu Kharmas) Wednesday 16 December 2026 ko subah 10:29 AM se shuru hota hai aur Thursday 14 January 2027 ki raat 09:14 PM par khatam hota hai — yani Surya ke Dhanu rashi mein aane se lekar Makar rashi mein jaane tak (Drik Panchang, New Delhi, IST). Makar Sankranti ka snan-daan agle din Friday 15 January 2027 ko hota hai, aur shaadi ka season bhi usi din se khulta hai — us din ka punya kaal aur city-wise time [Makar Sankranti 2027](/blog/makar-sankranti-2027) mein hai. Neeche start aur end ka exact time ek table mein hai, phir seedhe jawab: Kharmas hai kya, is mahine mein kya na karein, kya zaroor karein, shaadi aur griha pravesh kab se shuru honge, aur 2027 ka doosra Kharmas kab padta hai. Aage ki shaadi ki tarikhein [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) aur [February 2027 shaadi muhurat](/blog/february-2027-shaadi-muhurat) mein hain.",
  body: [
    {
      type: "h2",
      text: "Short answer: Kharmas 2026 kab se kab tak hai?",
    },
    {
      type: "p",
      text: "Kharmas 2026 ka samay hai 16 December 2026, subah 10:29 AM se 14 January 2027, raat 09:14 PM tak — lagbhag 29 din 10 ghante. Shuruaat Dhanu Sankranti ke moment par hoti hai (Surya Vrishchik se Dhanu mein jaata hai) aur ant us moment par jab Surya Makar mein pravesh karta hai. Yeh dono time New Delhi, IST ke hain. Sankranti ka moment poore India mein ek hi hota hai — city ke hisaab se punya kaal badalta hai, moment nahi.",
    },
    {
      type: "table",
      head: ["Kya", "Tarikh", "Samay (New Delhi, IST)"],
      rows: [
        ["Kharmas shuru — Dhanu Sankranti, Surya Dhanu mein", "Wednesday, 16 December 2026", "10:29 AM"],
        ["Dhanu Sankranti punya kaal", "Wednesday, 16 December 2026", "10:29 AM – 04:00 PM"],
        ["Dhanu Sankranti maha punya kaal", "Wednesday, 16 December 2026", "10:29 AM – 12:13 PM"],
        ["Kharmas khatam — Surya Makar mein", "Thursday, 14 January 2027", "09:14 PM"],
        ["Makar Sankranti ka snan-daan (punya kaal)", "Friday, 15 January 2027", "07:15 AM – 05:46 PM"],
        ["Makar Sankranti maha punya kaal", "Friday, 15 January 2027", "07:15 AM – 09:00 AM"],
        ["Shaadi ka pehla muhurat (Drik)", "Friday, 15 January 2027", "07:15 AM – 02:13 PM"],
      ],
    },
    {
      type: "p",
      text: "Agar aap sirf yahi dhoondh rahe the, to kaam ho gaya. Par ek baat note kar lein: panchang ka din sooryoday se agle sooryoday tak chalta hai, aur Surya Makar mein sooryast ke baad ja raha hai. Isliye kuch list 14 January likhti hain aur kuch 15 January — dono galat nahi hain, bas alag sawaal ka jawab de rahi hain. Yeh farak neeche alag section mein saaf kiya gaya hai.",
    },

    { type: "h2", text: "Kharmas kya hai? Surya, Guru ki rashi Dhanu mein" },
    {
      type: "p",
      text: "Hindu panchang mein do tarah ke mahine chalte hain: chandra maas (tithi par) aur saur maas (Surya kis rashi mein hai, uspar). Saur maas tab badalta hai jab Surya ek rashi se doosri mein jaata hai — isi badlaav ko Sankranti kehte hain, aur saal mein 12 Sankranti hoti hain. Jab Surya Dhanu ya Meen rashi mein hota hai, us saur maas ko North India mein Kharmas kehte hain. Dhanu aur Meen dono Brihaspati (Guru) ki rashiyan hain, aur Guru hi vivah aur shubh sanskaron ka mukhya karaka maana jaata hai.",
    },
    {
      type: "p",
      text: "Paramparik soch yeh hai ki jab Surya apne hi guru ki rashi mein mehmaan ban kar baithta hai, to yeh mahina bahar ke naye aarambh se zyada bhakti, adhyayan, daan aur aatm-chintan ke liye theek hai. Isliye muhurta ke granth aur panchang is daur mein vivah jaise sanskaron ka muhurat nahi dete — na isliye ki koi 'shraap' hai, balki isliye ki jin grah-sthitiyon par vivah muhurat banta hai, woh is mahine mein nahi banti.",
    },
    {
      type: "p",
      text: "Isi mahine ko South India mein bilkul ulte naam se jaana jaata hai: Karnataka aur Andhra-Telangana mein yeh Dhanurmasa hai aur Tamil Nadu mein Margazhi — Vishnu mandiron mein bhor ki puja, Tiruppavai aur Thiruvempavai ka sabse bada mahina. Yani ek hi saur maas uttar mein 'rukne' ka samay hai aur dakshin mein 'jhukne' ka. Ek lok-katha bhi mashhoor hai ki Surya ke rath ke ghode thak gaye the aur unki jagah khar (gadhe) jot diye gaye, isliye rath dheema pad gaya aur mahina 'Kharmas' kehlaya. Yeh katha bhaav samjhaane ke liye hai, ganit ke liye nahi — ganit sirf itna hai ki Surya Dhanu mein hai.",
    },

    { type: "h2", text: "Kharmas 2026 mein kya na karein" },
    {
      type: "p",
      text: "Zyaadatar North Indian parivaar in kaamon ko Makar Sankranti ke baad ke liye taal dete hain. Yeh woh kaam hain jinke liye panchang se alag se muhurat nikalwaya jaata hai:",
    },
    {
      type: "ul",
      items: [
        "Vivah — phere, baraat aur vivah se judi badi rasmein. Panchang is poore daur mein vivah muhurat deta hi nahi, isliye 15 December 2026 ke baad January tak koi list nahi milegi.",
        "Sagai, tilak aur roka jaise woh programme jinke liye ghar walon ne muhurat nikalwaana hai. Jo parivaar inhe sirf milne-julne ki rasm maante hain, woh aksar kar lete hain — yeh ghar ka faisla hai.",
        "Griha pravesh aur naye ghar ka bhoomi pujan ya neev rakhna.",
        "Mundan (pehla baal utarna) aur janeu/upanayan sanskar.",
        "Naya business, dukaan ya office ka vidhivat udghatan aur uski puja.",
        "Nayi badi kharidari ki formal puja — jaise naye vaahan ya naye ghar ki grihashanti — jab parivaar use ek sanskar ki tarah karta ho.",
      ],
    },
    {
      type: "p",
      text: "Aur yeh saaf samajh lein ki Kharmas zindagi nahi rokta. Rozana ka kaam, naukri join karna, exam aur interview, ilaaj aur operation, safar, padhai, kharidari aur ghar ke zaroori faisle — in par koi rok nahi hai. Antim sanskar, shraddh aur tarpan jab bhi aayein, tab hote hain; inke liye muhurat dekha hi nahi jaata. Agar koi kaam ruk nahi sakta, to kai parivaar use saadgi se, bina bade aayojan ke kar lete hain aur bada programme Sankranti ke baad rakhte hain. Riwaaj ghar-ghar aur ilaake ke hisaab se badalta hai, isliye apne purohit aur ghar ke bade logon se ek baar poochh lena sabse theek rehta hai.",
    },

    { type: "h2", text: "Kharmas mein kya karein — yeh mahina puja aur daan ka hai" },
    {
      type: "p",
      text: "Kharmas ko sirf 'kya nahi hoga' ki list samajhna aadha sach hai. Parampara mein yeh mahina upasana ke liye sabse achha maana gaya hai, aur Dhanurmasa ki poori vyavastha isi soch par tiki hai:",
    },
    {
      type: "ul",
      items: [
        "Surya ko arghya — subah snan ke baad tambe ke lote mein jal, thoda roli aur akshat daal kar Surya ko arghya dena aur 'Om Suryaya Namah' ka jaap. Kharmas mein yeh sabse aam aur sabse saral upay hai.",
        "Surya aur Vishnu ki upasana — Aditya Hridaya Stotra, Surya Chalisa, Vishnu Sahasranama ya Gita ka path. Dhanurmasa mein Vishnu mandiron ki bhor wali puja isi mahine ki pehchaan hai.",
        "Daan — til, gud, kambal, khichdi ka saamaan, ann aur garam kapde. Thand ke is mahine mein daan ka matlab bhi practical hai, sirf punya ka nahi.",
        "Vrat aur niyam — Ekadashi, Purnima aur Sankranti ke din ka vrat, aur poore mahine saatvik bhojan aur sanyam ka niyam.",
        "Teerth snan aur Sankranti snan — 16 December ko Dhanu Sankranti ke punya kaal mein (10:29 AM se 4:00 PM) aur 15 January ko Makar Sankranti ki subah (07:15 AM se 9:00 AM maha punya kaal) snan-daan ka sabse zyada mahatva maana jaata hai.",
        "Padhai aur plan banana — jo kaam muhurat maangta hai woh ruk gaya hai, par soch-vichaar, hisaab-kitaab aur agle saal ki planning ke liye yeh khula mahina hai.",
      ],
    },
    {
      type: "p",
      text: "Yeh mahina apni kundli samajhne ke liye bhi achha hai. Aap [free kundli](/kundli) bana kar dekh sakte hain ki aapki kundli mein Surya aur Guru kis bhaav mein baithe hain, aur agle saal ka mood [Rashifal 2027](/blog/rashifal-2027) mein rashi ke hisaab se padh sakte hain. Jin logon ke paas is mahine fursat hai, unke liye do kaam ki guides hain: [kundli kaise padhein](/blog/ai-kundli-reader), jisme ek sample chart ko shuru se aakhir tak padha gaya hai, aur [mahadasha kaise nikalein](/blog/vimshottari-mahadasha), jisme apni dasha ki tarikhein khud ginna sikhaya gaya hai. Upay karne se pehle apni chart dekhna hamesha behtar hai, kyunki ek hi upay sab ke liye ek jaisa kaam nahi karta.",
    },

    { type: "h2", text: "Shaadi aur griha pravesh kab se shuru?" },
    {
      type: "p",
      text: "Vivah ka season Makar Sankranti ke baad khulta hai. Drik Panchang ke mutabik 2027 ki pehli shaadi ki tarikh Friday 15 January 2027 hai, jiska muhurat subah 07:15 AM se dopahar 02:13 PM tak hai (Revati nakshatra, Saptami tithi). Uske baad January mein kul 8 tarikh hain — 15, 18, 19, 20, 26, 27, 30 aur 31 January — jin par Drik Panchang (New Delhi) aur GaneshaSpeaks dono sehmat hain. Har din ka time, nakshatra aur tithi [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein table ke saath hai.",
    },
    {
      type: "p",
      text: "Agar January jaldi lag raha hai, to February 2027 poora khula mahina hai: 13 tarikh, pehle hafte se aakhri din tak, aur 11 February ko Vasant Panchami bhi usi list mein hai. Poori detail [February 2027 shaadi muhurat](/blog/february-2027-shaadi-muhurat) mein hai, aur poore saal ki mahine-dar-mahine list [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) par.",
    },
    {
      type: "p",
      text: "Griha pravesh ka hisaab thoda alag hai. Drik Panchang griha pravesh ke liye mukhya roop se chandra maas, nakshatra, tithi aur vaar dekhta hai, isliye uski list mein 1 January 2027 ki ek tarikh Kharmas ke andar bhi aa jaati hai. Jo parivaar Kharmas ka niyam maante hain, woh use chhod kar February ki tarikhon ka intezaar karte hain — poori list [Griha Pravesh Muhurat 2027](/blog/griha-pravesh-muhurat-2027) mein hai. Mundan ke liye bhi Surya ka Makar ya uske aage ki shubh rashiyon mein hona dekha jaata hai, isliye uski list bhi Makar Sankranti ke baad hi shuru hoti hai; detail [Mundan Muhurat 2027](/blog/mundan-muhurat-2027) mein hai.",
    },
    {
      type: "p",
      text: "Ek practical salaah: Kharmas ke yeh chaar hafte date final karne ke liye sabse achha samay hote hain. Hall, pandit aur caterer ki baat is daur mein aaraam se ho jaati hai, aur season khulte hi achhi tarikhein jaldi book ho jaati hain. Date shortlist karne se pehle dono kundli [free kundli matching](/matching) par mila lein, taaki baad mein Nadi, Bhakoot ya Manglik ki baat uthne par booking par dabaav na aaye. Aur jin gharon mein abhi rishta dhoondha ja raha hai, unke liye yeh daur apni kundli samajhne ka hai — [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein 7th house aur dasha se timing window nikalne ka tarika hai.",
    },

    { type: "h2", text: "14 ya 15 January — Kharmas kab khatam hoga?" },
    {
      type: "p",
      text: "Yeh sabse zyada poochha jaane wala sawaal hai, aur jawab seedha hai. Surya Dhanu se Makar mein 14 January 2027 ko raat 09:14 PM par jaata hai — khagolik roop se Kharmas wahi khatam ho jaata hai. Par yeh moment sooryast ke baad padta hai, aur panchang ka niyam hai ki Makar Sankranti ka punya kaal raat mein nahi, agli subah sooryoday se liya jaata hai. Isliye Makar Sankranti ka snan-daan Friday 15 January 2027 ko hoga, jiska punya kaal New Delhi ke liye 07:15 AM se 05:46 PM aur maha punya kaal 07:15 AM se 09:00 AM hai. Delhi ke alawa Mumbai, Kolkata, Chennai aur Bengaluru ka time, aur us din ki poori rasm, [Makar Sankranti 2027](/blog/makar-sankranti-2027) guide mein hai.",
    },
    {
      type: "p",
      text: "Isi wajah se kuch jagah 'Kharmas 14 January tak' likha milta hai aur kuch jagah '15 January se shubh kaam'. Pehla khagolik ant bata raha hai, doosra woh pehla poora din jo Kharmas se bahar hai. Kisi rasm ki planning kar rahe hain to 15 January 2027 se aage dekhna hi surakshit tarika hai — aur panchang ki vivah list bhi theek wahi kehti hai, kyunki uski pehli tarikh 15 January hai. Drik Panchang 1 se 13 January ko poora 'prohibited solar month' maanta hai aur 14 January ko aanshik roop se usi mein ginta hai.",
    },
    {
      type: "p",
      text: "Shuruaat mein aisa koi confusion nahi hai. 16 December ko Dhanu Sankranti subah 10:29 AM par hai, yani sooryoday ke kaafi baad aur sooryast se pehle, isliye Kharmas usi din shuru maana jaata hai. December ki aakhri shaadi ki tarikh 14 December hai, aur 16 December se season band ho jaata hai.",
    },

    { type: "h2", text: "2027 ka doosra Kharmas: Meena Kharmas (15 March – 14 April)" },
    {
      type: "p",
      text: "Kharmas saal mein do baar aata hai, kyunki Guru ki do rashiyan hain. 2026-27 wala Dhanu Kharmas khatam hone ke baad agla daur Meena Kharmas hai: Surya 15 March 2027, Monday ko subah 07:04 AM par Meen rashi mein jaata hai (Meena Sankranti) aur 14 April 2027, Wednesday ko dopahar 03:33 PM par Mesh rashi mein nikalta hai (Mesha Sankranti) — dono Drik Panchang ke New Delhi figures hain. ProKerala, jo Ujjain ke liye aur thode alag ayanamsa se ginti karta hai, yahi moment 06:55 AM aur 03:23 PM batata hai; tarikh dono par same hai.",
    },
    {
      type: "p",
      text: "Practical matlab yeh hai ki March 2027 mein shaadi ka season mahine ke beech mein band ho jaata hai — aakhri tarikh 14 March hai — aur phir 18 April se dobara khulta hai. Holi isi Meena Kharmas ke andar padti hai, jo tyohaar manane se nahi rokta, sirf muhurat wale sanskaron se rokta hai. Mahine-dar-mahine poori list [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) mein hai.",
    },

    { type: "h2", text: "Kharmas, Malmas aur Adhik Maas: naam ka confusion" },
    {
      type: "p",
      text: "Kai log Kharmas ko 'Malmas' bhi keh dete hain, aur yahan se galatfehmi shuru hoti hai. Kharmas ek saur maas hai — Surya ka Dhanu ya Meen mein rehna. Adhik Maas (jise bhi kai jagah Malmas kehte hain) ek extra chandra maas hai, jo har teen saal mein lagbhag ek baar aata hai aur chandra-saur calendar ko milaane ke liye joda jaata hai. 2027 mein Adhik Maas nahi hai, isliye agar koi 2027 ki list mein Adhik Maas dikha raha hai, to woh purani jaankari copy kar raha hai.",
    },
    {
      type: "p",
      text: "Teesra naam Chaturmas hai, jo in dono se alag hai: Devshayani Ekadashi se Dev Uthani Ekadashi tak ka daur, jo 2027 mein 14 July se 10 November tak hai. Chaturmas mein bhi vivah nahi hote, par uski wajah alag hai. Teeno naam alag cheezein hain, aur teeno ka asar alag mahinon par padta hai.",
    },

    { type: "h2", text: "Kharmas ko lekar 4 aam galatfehmiyan" },
    {
      type: "ul",
      items: [
        "'Kharmas ashubh mahina hai.' Parampara mein yeh mahina muhurat wale sanskaron ke liye band hai, bhakti ke liye nahi — Dhanurmasa aur Margazhi isi mahine ke sabse bade upasana parv hain.",
        "'Is mahine koi bhi naya kaam nahi karna chahiye.' Naukri join karna, exam dena, ilaaj karwana, safar aur padhai sab chalti hai. Rok sirf un sanskaron par hai jinke liye muhurat nikalwaya jaata hai.",
        "'Kharmas poore India mein ek jaisa maana jaata hai.' Nahi. North India mein yeh rukne ka mahina hai, dakshin mein Dhanurmasa bhakti ka sabse khaas mahina hai, aur kai parivaar sirf vivah par rok maante hain, baaki par nahi.",
        "'Kharmas ka matlab hai mera kaam bigad jaayega.' Muhurat ek paramparik filter hai, guarantee ya shaap nahi. Jo kaam ruk nahi sakta, use saadgi se karna aur bada aayojan baad mein rakhna — yeh hi aam riwaaj hai.",
      ],
    },

    { type: "h2", text: "Yeh dates kahan se aayi: sources aur cross-check" },
    {
      type: "p",
      text: "Kharmas ki tarikh ek hi cheez par tiki hai — Sankranti ka moment — isliye humne woh moment ek jagah se uthaane ke bajaye chaar published panchang milaaye. Sab 9 December 2026 ko padhe gaye:",
    },
    {
      type: "ul",
      items: [
        "Drik Panchang (drikpanchang.com), Dhanu Sankranti 2026 page, New Delhi — Sankranti moment 10:29 AM, 16 December 2026; punya kaal 10:29 AM se 04:00 PM; maha punya kaal 10:29 AM se 12:13 PM. Yeh hamara primary source hai.",
        "Drik Panchang, Makar Sankranti 2027 page, New Delhi — Sankranti moment 09:14 PM, 14 January 2027; parv 15 January 2027 (Friday); punya kaal 07:15 AM se 05:46 PM; maha punya kaal 07:15 AM se 09:00 AM.",
        "ProKerala (prokerala.com) — Dhanu Sankranti 16 December 2026 ka moment 10:21 AM aur Makar Sankranti ka moment 09:06 PM, 14 January 2027, parv 15 January. Inke figures Ujjain ke liye hain aur ayanamsa bhi thoda alag hai.",
        "AstroSage (panchang.astrosage.com) — Sankranti calendar mein Dhanu Sankranti Wednesday 16 December 2026, aur Makar Sankranti Friday 15 January 2027, Sankranti moment 08:59 PM (20:59) on 14 January, punya kaal 07:15 AM se 12:30 PM (New Delhi).",
        "GaneshaSpeaks (ganeshaspeaks.com) — Makar Sankranti Friday 15 January 2027, Sankranti moment 09:14 PM 14 January, punya kaal 07:15 AM se 05:46 PM, maha punya kaal 07:15 AM se 09:00 AM.",
      ],
    },
    {
      type: "p",
      text: "Jahan sources alag hain, woh chhupaaya nahi gaya hai. Shuruaat par Drik 10:29 AM deta hai aur ProKerala 10:21 AM — lagbhag 8 minute ka farak. Ant par Drik aur GaneshaSpeaks 09:14 PM dete hain, ProKerala 09:06 PM aur AstroSage 08:59 PM — lagbhag 15 minute ka farak. Wajah technical hai: nirayana (sidereal) rashi ki seema ayanamsa par tay hoti hai, aur har panchang ka ayanamsa aur city thodi alag hoti hai. Tarikh par chaaron sehmat hain — 16 December 2026 aur 14 January 2027 — aur 15 January ko parv manane par bhi. Is page ki main table Drik ke New Delhi figures par hai, aur ek panchang chun kar usi par tike rehna sabse surakshit tarika hai.",
    },
    {
      type: "p",
      text: "Meena Kharmas ke liye bhi do source milaaye gaye: Drik Panchang Meena Sankranti 15 March 2027 ka moment 07:04 AM aur Mesha Sankranti 14 April 2027 ka moment 03:33 PM deta hai (New Delhi), jabki ProKerala wahi do moment 06:55 AM aur 03:23 PM batata hai (Ujjain). Dono tarikh par sehmat hain.",
    },

    { type: "h2", text: "City aur samay ka dhyaan rakhein" },
    {
      type: "ul",
      items: [
        "Sankranti ka moment ek khagolik ghatna hai, isliye uska clock time poore India mein ek hi rehta hai — 16 December ko 10:29 AM aur 14 January ko 09:14 PM (Drik, IST).",
        "Punya kaal sooryoday aur sooryast se juda hota hai, isliye woh har shehar mein alag hota hai. Makar Sankranti ki subah Kolkata mein punya kaal Delhi se pehle khulta hai aur Mumbai ya Ahmedabad mein baad mein.",
        "Is page ke sab time New Delhi, IST ke hain. Apne shehar ka exact punya kaal apne panchang ya purohit se dekh lein.",
        "Videsh mein rehte hain to local time zone ke hisaab se din badal sakta hai; wahan ka panchang dekhein, IST ka time seedha mat utha lein.",
        "Ek panchang ka time aur doosre ki tarikh mila dena sabse aam galti hai. Ek source chunein aur usi par rahein.",
      ],
    },

    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "Kharmas 2026 — 16 December 2026, 10:29 AM se 14 January 2027, 09:14 PM tak — ek mahine ka woh daur hai jisme Surya Guru ki rashi Dhanu mein rehta hai. Is daur mein vivah, griha pravesh, mundan aur naye business ka vidhivat shubharambh taal diya jaata hai, jabki puja, path, Surya arghya, daan aur vrat ka mahatva aur badh jaata hai. Shaadi ka season Makar Sankranti ke baad, 15 January 2027 se khulta hai. Agar aapke ghar mein 2027 ki shaadi ki baat chal rahi hai, to yeh mahina taiyaari ka hai: dono ki [kundli milan](/matching) kar lein, apni [free kundli](/kundli) banayein, aur [January](/blog/january-2027-shaadi-muhurat) ya [February 2027](/blog/february-2027-shaadi-muhurat) ki list se 2-3 tarikh shortlist karke apne pandit se lagna shuddhi aur apne shehar ka time confirm karwa lein.",
    },
  ],
  faqs: [
    {
      q: "Kharmas 2026 kab se kab tak hai?",
      a: "16 December 2026 (Wednesday) ko subah 10:29 AM se 14 January 2027 (Thursday) ki raat 09:14 PM tak, Drik Panchang ke New Delhi time ke hisaab se. Shuruaat Dhanu Sankranti par hoti hai aur ant tab hota hai jab Surya Makar rashi mein jaata hai. Lambai lagbhag 29 din 10 ghante hai.",
    },
    {
      q: "Kharmas 14 January ko khatam hota hai ya 15 January ko?",
      a: "Surya 14 January 2027 ko raat 09:14 PM par Makar mein jaata hai, isliye khagolik roop se Kharmas usi raat khatam ho jaata hai. Yeh moment sooryast ke baad hai, isliye Makar Sankranti ka snan-daan agle din, Friday 15 January 2027 ko hota hai (punya kaal 07:15 AM se 05:46 PM). Kisi rasm ki planning ke liye 15 January se aage dekhna surakshit hai.",
    },
    {
      q: "Kharmas mein shaadi kyun nahi hoti, aur pehli tarikh kaun si hai?",
      a: "Is daur mein Surya Guru ki rashi Dhanu mein hota hai aur North Indian panchang is saur maas mein vivah muhurat nahi dete. Drik Panchang ke mutabik 2027 ki pehli shaadi ki tarikh Friday 15 January 2027 hai, muhurat 07:15 AM se 02:13 PM. Poori list [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein hai.",
    },
    {
      q: "Kharmas mein griha pravesh, mundan ya naya business shuru kar sakte hain?",
      a: "Parampara mein yeh teeno Makar Sankranti ke baad ke liye taale jaate hain, kyunki inke liye alag se muhurat nikalwaya jaata hai. Rok sirf aise sanskaron par hai — naukri join karna, exam, ilaaj, safar aur rozana ki kharidari sab chalti hai. Drik Panchang ki griha pravesh list mein 1 January 2027 ki ek tarikh Kharmas ke andar aa jaati hai; jo parivaar Kharmas maante hain woh February ka intezaar karte hain. Detail [Griha Pravesh Muhurat 2027](/blog/griha-pravesh-muhurat-2027) mein hai.",
    },
    {
      q: "Kharmas mein kya karna chahiye?",
      a: "Surya ko jal se arghya dena, 'Om Suryaya Namah' ka jaap, Aditya Hridaya Stotra ya Vishnu Sahasranama ka path, Gita padhna, til-gud-kambal aur ann ka daan, Ekadashi aur Purnima ka vrat, aur Sankranti ke punya kaal mein snan-daan. Dakshin Bharat mein yahi mahina Dhanurmasa ya Margazhi hai, jo Vishnu upasana ka sabse khaas mahina maana jaata hai.",
    },
    {
      q: "2027 mein agla Kharmas kab hai?",
      a: "Meena Kharmas, 15 March 2027 (subah 07:04 AM, Meena Sankranti) se 14 April 2027 (dopahar 03:33 PM, Mesha Sankranti) tak — Drik Panchang, New Delhi. ProKerala yahi do moment 06:55 AM aur 03:23 PM deta hai. March ki aakhri shaadi ki tarikh 14 March hai aur season 18 April se dobara khulta hai; poori list [March 2027 shaadi muhurat](/blog/march-2027-shaadi-muhurat) mein hai.",
    },
  ],
};

const march2027ShaadiMuhurat: Post = {
  slug: "march-2027-shaadi-muhurat",
  title: "March 2027 Shaadi Muhurat: 7 Shubh Tarikh",
  h1: "March 2027 Shaadi Muhurat – 7 Shubh Tarikh, Time aur Nakshatra (Season 14 March Ko Band)",
  description:
    "March 2027 mein shaadi ki sirf 7 shubh tarikh, 1 se 14 March tak: har din ka muhurat time, nakshatra aur tithi. 15 March se Kharmas kyun lag jaata hai.",
  keyword: "march 2027 shaadi muhurat",
  published: "2026-12-10",
  updated: "2026-12-18",
  intro:
    "March 2027 mein shaadi ki 7 shubh tarikh hain: 1, 2, 3, 4, 9, 10 aur 14 March. Saari tarikhein mahine ke pehle aadhe hisse mein hain, kyunki 15 March ko Meena Sankranti ke saath Kharmas shuru ho jaata hai aur season 14 April tak band rehta hai. Yani 14 March (Sunday) is season ki aakhri shaadi ki tarikh hai — uske baad agla muhurat 18 April ko aata hai. Neeche har tarikh ka muhurat time (New Delhi, IST), nakshatra aur tithi ek table mein hai, saath mein kaunsi window kitni lambi hai, Maha Shivaratri aur Holi ka asar, aur 7 mein se apne parivaar ke liye sahi date kaise chunein. Pichhle mahine ki list [February 2027 shaadi muhurat](/blog/february-2027-shaadi-muhurat) mein hai aur poore saal ki [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) par.",
  body: [
    {
      type: "h2",
      text: "March ki list chhoti kyun hai — jawab pehle",
    },
    {
      type: "p",
      text: "Saat tarikh, aur saari pehle chaudah dinon mein: 1, 2, 3, 4, 9, 10 aur 14 March. Wajah seedhi hai — 15 March ko Meena Sankranti ke saath Kharmas lag jaata hai aur season 14 April tak band ho jaata hai. Is baar Drik Panchang aur GaneshaSpeaks ke beech ek bhi date ka jhagda nahi hai, jo February ke mukable saaf tasveer deta hai. Lambai mein 10 March sabse khula din hai (lagbhag 22 ghante 36 minute) aur 3 March sabse tang (lagbhag 5 ghante 38 minute). Clock time purohit se milwaana zaroori hai.",
    },
    {
      type: "h2",
      text: "Season band hone se pehle ki saat tarikh (New Delhi, IST)",
    },
    {
      type: "p",
      text: "Table ki har line ek panchang din hai. Window, nakshatra aur tithi Drik Panchang ke New Delhi aankde hain, 10 December 2026 ko live page se dobara milaaye gaye. Bagal wala column GaneshaSpeaks ka time rakhta hai, taaki do swatantra list ka farak aapko khud dikh jaaye. Tarikh, nakshatra aur tithi — teenon par dono ek hi baat kehte hain, aur jo thoda-bahut farak ghadi par dikhta hai woh sooryoday ke alag anumaan se aata hai.",
    },
    {
      type: "table",
      head: ["Tarikh", "Din", "Muhurat (Drik, New Delhi)", "Nakshatra", "Tithi", "GaneshaSpeaks time"],
      rows: [
        ["1 Mar", "Monday", "11:12 PM to 06:46 AM (2 Mar)", "Mula", "Navami, Dashami", "11:14 PM to 06:58 AM (2 Mar)"],
        ["2 Mar", "Tuesday", "06:46 AM to 03:24 PM", "Mula", "Dashami", "07:03 AM to 03:21 PM"],
        [
          "3 Mar",
          "Wednesday",
          "01:06 AM to 06:44 AM (4 Mar)",
          "Uttara Ashadha",
          "Ekadashi",
          "01:08 AM to 06:56 AM (4 Mar)",
        ],
        [
          "4 Mar",
          "Thursday",
          "06:44 AM to 01:35 AM (5 Mar)",
          "Uttara Ashadha",
          "Dwadashi",
          "07:01 AM to 01:32 AM (5 Mar)",
        ],
        [
          "9 Mar",
          "Tuesday",
          "09:58 AM to 06:37 AM (10 Mar)",
          "Uttara Bhadrapada",
          "Pratipada, Dwitiya",
          "10:00 AM to 06:51 AM (10 Mar)",
        ],
        [
          "10 Mar",
          "Wednesday",
          "06:37 AM to 05:13 AM (11 Mar)",
          "Uttara Bhadrapada, Revati",
          "Dwitiya, Tritiya",
          "06:56 AM to 05:10 AM (11 Mar)",
        ],
        ["14 Mar", "Sunday", "05:10 PM to 06:31 AM (15 Mar)", "Rohini", "Saptami", "05:12 PM to 06:46 AM (15 Mar)"],
      ],
    },
    {
      type: "p",
      text: "Bracket wali tarikh is niyam se aati hai ki panchang apna din sooryoday se naapta hai, ghadi ki aadhi raat se nahi. Isi wajah se 3 March ka muhurat ghadi par 4 March ki bhor 01:06 AM se 06:44 AM tak baithta hai, jabki panchang use 3 March ki listing hi maanta hai — aur yahi baat 1 March ki raat waali window par bhi lagti hai. Nyote par aur mehmaanon ko di gayi jaankari mein ghadi ki tarikh honi chahiye, panchang ki nahi.",
    },
    {
      type: "h2",
      text: "Saat windows: kaunsi rasm kis din baith sakti hai",
    },
    {
      type: "p",
      text: "Jab mahine mein sirf saat din hon to har window ka character jaanna aur zaroori ho jaata hai, kyunki doosri koshish ke liye agla mahina hai hi nahi. Dekhne ki cheez yeh hai ki muhurat kitne ghante chalta hai aur din ke kis hisse mein padta hai — kanyadaan aur pheron ke liye purohit ko ek lamba, bina kate hue block chahiye hota hai. Saaton dinon ka hisaab Drik ke New Delhi aankdon par naapa gaya hai:",
    },
    {
      type: "ul",
      items: [
        "1 March (Monday) — lagbhag 7 ghante 34 minute, raat 11:12 se 2 March ki subah 06:46 tak. Mula nakshatra mein, raat ke pheron wali shaadi ke liye. Baraat shaam ko hogi par muhurat raat 11 baje ke baad khulta hai, isliye programme ka time pehle se baant lein.",
        "2 March (Tuesday) — lagbhag 8 ghante 38 minute, subah 06:46 se dopahar 03:24 tak. Din ki shaadi ke liye seedha option; shaam ki baraat is window mein nahi aayegi.",
        "3 March (Wednesday) — March ki sabse chhoti window, lagbhag 5 ghante 38 minute, par woh 4 March ki bhor 01:06 se 06:44 tak hai. Bhor ke pheron ke liye theek hai, bashart ki mehmaanon ko yeh baat pehle hi bata di jaaye.",
        "4 March (Thursday) — lagbhag 18 ghante 51 minute, subah 06:44 se 5 March ki raat 01:35 tak. Mahine ki doosri sabse lambi window; din ki shaadi ho ya raat ke phere, dono aaraam se fit ho jaate hain. Isi din Vijaya Ekadashi bhi hai.",
        "9 March (Tuesday) — lagbhag 20 ghante 39 minute, subah 09:58 se 10 March ki subah 06:37 tak. Uttara Bhadrapada nakshatra mein, poore din aur raat ke liye khuli window.",
        "10 March (Wednesday) — March ki sabse lambi window, lagbhag 22 ghante 36 minute, subah 06:37 se 11 March ki bhor 05:13 tak. Jin gharon mein rasmein lambi chalti hain, unke liye mahine ki sabse aaraam wali date.",
        "14 March (Sunday) — lagbhag 13 ghante 21 minute, shaam 05:10 se 15 March ki subah 06:31 tak. Rohini nakshatra mein, aur season ki aakhri tarikh. Shaam ki baraat aur raat ke pheron ka classic pattern isi din fit baithta hai.",
      ],
    },
    {
      type: "p",
      text: "Ek baat March ki list ki saaf pehchaan hai: saat mein se sirf ek tarikh weekend par hai — Sunday 14 March — aur wahi season ki aakhri tarikh bhi hai. Baaki chhah dates Monday se Thursday tak padti hain. Isliye jin parivaaron mein door se mehmaan aane hain, unke liye 14 March sabse aasaan din hai, aur usi wajah se us din hall, pandit aur caterer sabse pehle book ho jaate hain. Agar 14 March nahi mil raha, to doosra aaraam wala jod 9 aur 10 March ka hai: lagataar do lambi window, jisme mehndi-haldi aur phere do dinon mein baante ja sakte hain.",
    },
    {
      type: "h2",
      text: "15 March se shaadi kyun band? Meena Sankranti aur Kharmas",
    },
    {
      type: "p",
      text: "March 2027 ki list 14 tarikh par rukne ki wajah ek hi hai: Surya ka rashi badalna. Drik Panchang ke mutabik Meena Sankranti Monday 15 March 2027 ko subah 07:04 AM par hai, jab Surya Kumbh se Meen rashi mein jaata hai. Meen Brihaspati (Guru) ki rashi hai, aur jab Surya Guru ki rashi mein hota hai to us saur maas ko North India mein Kharmas kehte hain. Is daur mein panchang vivah muhurat dete hi nahi.",
    },
    {
      type: "p",
      text: "Isi wajah se Drik 16 se 31 March tak har din par 'Prohibited Solar month' likhta hai, aur 15 March par 'Day partially overlaps with Prohibited Solar month' — kyunki us din sooryoday (06:31 AM) ke sirf 33 minute baad Sankranti ka moment aa jaata hai. Meena Sankranti ka punya kaal New Delhi ke liye 07:04 AM se 01:27 PM hai aur maha punya kaal 07:04 AM se 09:04 AM. Yeh Kharmas 14 April 2027 ko dopahar 03:33 PM par khatam hota hai, jab Surya Mesh rashi mein jaata hai, aur season 18 April se dobara khulta hai.",
    },
    {
      type: "p",
      text: "Dhyaan dein ki 14 March ki muhurat window 15 March ki subah 06:31 baje — yani theek sooryoday par — khatam hoti hai, Sankranti ke moment se 33 minute pehle. Yeh sanyog nahi hai: panchang us window ko wahin kaat deta hai jahan shubh saur maas khatam ho raha hai. Saal ka doosra Kharmas kya hota hai, kya karein aur kya na karein, yeh [Kharmas 2026](/blog/kharmas-2026) guide mein detail se samjhaya gaya hai — wahi niyam Meena Kharmas par bhi lagte hain.",
    },
    {
      type: "h2",
      text: "5 se 13 March tak ka khaali hissa",
    },
    {
      type: "p",
      text: "Kharmas lagne se pehle bhi har din haazir nahi hota. Ek vivah muhurat tabhi banta hai jab nakshatra, tithi, yoga aur karana chaaron ek saath theek baithein, aur ek bhi atke to din kat jaata hai. Drik har kate hue din ke saamne wajah likhta hai — aur March ki khaasiyat yeh hai ki yahan lagbhag har wajah ek hi hai, shubh nakshatra ka na milna:",
    },
    {
      type: "table",
      head: ["Tarikh", "Drik Panchang ki wajah"],
      rows: [
        ["5, 6, 7, 8 Mar", "Shubh nakshatra uplabdh nahi"],
        ["11, 12, 13 Mar", "Shubh nakshatra uplabdh nahi"],
        ["15 Mar", "Din ka ek hissa prohibited saur maas (Meena Kharmas) mein chala jaata hai"],
        ["16 se 31 Mar", "Prohibited solar month — poora Meena Kharmas"],
      ],
    },
    {
      type: "p",
      text: "Dhyaan dene wali baat yeh hai ki January aur February mein kai din 'ashubh yoga' ya 'ashubh karana' ki wajah se kate the. March mein aisa ek bhi din nahi hai — Drik har chhoote hue din par ek hi line likhta hai: shubh nakshatra uplabdh nahi. 5 se 8 March tak Chandrama Shravana, Dhanishtha, Shatabhisha aur Purva Bhadrapada se guzarta hai, aur 11 se 13 March tak Ashwini, Bharani aur Krittika se. 11 March ki subah Revati 11:19 AM tak rehti zaroor hai, par us nakshatra ka muhurat 10 March wale panchang din ke saath hi bhor 05:13 par khatam ho jaata hai. Isliye March ki saat dates do saaf jhundon mein aati hain: 1 se 4 March, phir 9 aur 10 March, aur aakhir mein akeli 14 March.",
    },
    {
      type: "h2",
      text: "March 2027 ke tyohaar: Maha Shivaratri, Holi aur Holashtak",
    },
    {
      type: "p",
      text: "March mein teen cheezein aisi hain jinke baare mein parivaar aksar poochhte hain, aur teeno ka is list par alag-alag asar hai.",
    },
    {
      type: "ul",
      items: [
        "Maha Shivaratri — Saturday 6 March 2027 (Phalguna, Krishna Chaturdashi). Yeh mahine ka sabse bada vrat hai, par vivah muhurat ki list mein 6 March nahi hai, kyunki us din shubh nakshatra uplabdh nahi hai. Kai parivaar isi din sagai ya pooja rakhte hain; shaadi ke liye yeh din panchang nahi deta.",
        "Somavati Amavasya — Monday 8 March 2027. Amavasya par vivah nahi hota, isliye yeh date bhi list mein nahi hai. Pitra-tarpan aur snan-daan ke liye yeh din khaas maana jaata hai.",
        "Holika Dahan aur Holi — Chhoti Holi aur Holika Dahan Sunday 21 March 2027 ko hain, aur Holi Monday 22 March ko. Dono Kharmas ke andar padte hain, isliye vivah ka sawaal hi nahi uthta. Tyohaar manane par Kharmas ki koi rok nahi hai — rok sirf un sanskaron par hai jinke liye muhurat nikalwaya jaata hai.",
        "Holashtak — Holi se pehle ke aath din. Parampara mein yeh Phalguna Shukla Ashtami se Purnima tak maana jaata hai, aur 2027 mein Ashtami tithi 15 March ko subah 10:50 AM se shuru hoti hai. Yani Holashtak aur Meena Kharmas lagbhag ek hi din se shuru ho rahe hain, aur 14 March ki muhurat window (jo 15 March ki subah 06:31 par khatam hoti hai) dono se pehle poori ho jaati hai.",
      ],
    },
    {
      type: "p",
      text: "Holashtak ki shuruaat ko lekar panchang aapas mein thode alag hain — kuch list use 14 March se hi gin leti hain. Agar aapke ghar mein Holashtak ka niyam sakhti se maana jaata hai, to 14 March ki date apne purohit se ek baar confirm kar lein. Drik Panchang us din muhurat de raha hai, aur GaneshaSpeaks bhi.",
    },
    {
      type: "p",
      text: "Ek rahat ki baat: March 2027 mein koi grahan nahi hai. 2027 ke paanch grahan February, July aur August mein padte hain, isliye sutak ka sawaal is mahine ki kisi bhi tarikh par nahi uthta. Poori list [Grahan 2027](/blog/grahan-2027) mein hai.",
    },
    {
      type: "h2",
      text: "Saat dates kahan se aayi: teen list ka milaan",
    },
    {
      type: "p",
      text: "Ek almanac uthakar use aakhri sach maan lena aasaan hai, par yahan teen list saath khol kar padhi gayi, aur table mein sirf woh dates rakhi gayi hain jin par pehli do ek-doosre ki baat dohraati hain:",
    },
    {
      type: "ul",
      items: [
        "Drik Panchang (drikpanchang.com) ka '2027 Hindu Marriage Dates with Muhurat' page, New Delhi ke liye — yeh hamara primary source hai. Yeh March 2027 mein saaf likhta hai ki '7 Shubh days available for marriage in March', aur har rejected din ki wajah bhi deta hai. 10 December 2026 ko dobara padha gaya.",
        "GaneshaSpeaks (ganeshaspeaks.com) ka Marriage Muhurat 2027 page is list ka doosra khambha hai. Wahan bhi wahi saat tarikh, wahi nakshatra aur wahi tithi milti hai; ghadi par jo kuch minute ka farak hai woh rounding aur sooryoday ke alag anumaan se aata hai. Gaur karne layak baat: unki list mein bhi 15 March se 17 April tak ek bhi date nahi hai. 10 December 2026 ko padha gaya.",
        "ProKerala (prokerala.com) ka Marriage Muhurat 2027 page, New Delhi par set karke — teesri list. ProKerala lagna-based tarike se kam aur chhoti windows deta hai: March ke liye sirf chaar — 2 March 02:07 AM se 06:49 AM, 4 March 01:05 AM se 5 March 01:35 AM, 10 March 06:40 AM se 11 March 11:19 AM, aur 14 March 12:32 PM se 15 March 06:55 AM.",
        "Meena Sankranti ka moment do jagah se milaaya gaya: Drik Panchang ka Meena Sankranti 2027 page 15 March, 07:04 AM deta hai (punya kaal 07:04 AM se 01:27 PM, New Delhi), aur ProKerala wahi moment 06:55 AM batata hai. Tarikh par dono sehmat hain.",
      ],
    },
    {
      type: "p",
      text: "Do baaton par dhyaan dein. Pehli: Drik aur GaneshaSpeaks ke beech March mein koi vivaad nahi hai — February mein 24 February jaisi ek date thi jo sirf ek list par thi aur isliye hamari table se bahar rakhi gayi thi, par March mein aisi koi date nahi hai. Saaton tarikh dono par hain, isliye is mahine ki table se koi date hataayi nahi gayi. Doosri: ProKerala apni windows clock date ke hisaab se likhta hai, panchang din ke hisaab se nahi. Uski pehli window (2 March ki bhor) asal mein Drik ki 1 March wali listing ke andar aati hai, aur doosri window Drik ki 3 aur 4 March wali dono windows ko ek saath cover kar leti hai. Panchang-din mein badlein to ProKerala ki chaar windows 1, 3, 4, 10 aur 14 March par baithti hain; 2 aur 9 March uski list mein nahi hain, aur 10 March wali window woh Drik se lagbhag chhah ghante aage tak le jaata hai.",
    },
    {
      type: "p",
      text: "Aakhir mein ek convention note, kyunki isse list badal jaati hai: yeh ek North Indian, Purnimant list hai aur sirf panchang shuddhi karti hai — lagna shuddhi nahi. Tamil, Bengali, Marathi aur Mithila panchang apne niyam lagaate hain aur unki March list alag ho sakti hai. Aur yeh almanac apne page chupchaap revise bhi karte hain, isliye advance dene se theek pehle source ek baar aur khol lena bura sauda nahi hai.",
    },
    {
      type: "h2",
      text: "Deadline wale mahine mein faisla kaise lein",
    },
    {
      type: "p",
      text: "March baaki mahinon se is maamle mein alag hai ki yahan 'agle mahine dekh lenge' wala option hai hi nahi — 14 March ke baad seedha 18 April aata hai. Isliye kram wahi rehta hai jo hamesha hota hai, par har kadam jaldi uthana padta hai: milan, phir window, phir purohit ka faisla.",
    },
    {
      type: "ul",
      items: [
        "Milan sabse pehle. Dono ki janam detail [free kundli matching](/matching) mein daalkar aath kooton ka breakdown nikaal lein; poora tarika [gun milan by date of birth](/blog/gun-milan-by-date-of-birth) mein hai.",
        "Manglik ko alag ginti mein rakhein — woh aath kooton ka hissa hai hi nahi, isliye dono ke liye [Manglik check](/manglik) alag se hota hai.",
        "Rasmon ke hisaab se chhantein. Dopahar ki shaadi ke liye 2 March; raat aur bhor ke pheron ke liye 1, 3 ya 14 March; poora din khula chahiye to 4, 9 aur 10 March.",
        "3 March ki window saat mein sabse tang hai — lagbhag paanch ghante aadhe, aur woh bhi bhor mein. Use tabhi uthaaiye jab purohit ne pehle hi bata diya ho ki us daur mein kaunsi rasm hogi.",
        "Door se aane walon ka safar bhi jod lein. Saat mein se sirf 14 March weekend par hai; baaki chhah Monday se Thursday mein padti hain, isliye door se aane walon ko chhutti ki khabar pehle karni hogi.",
        "Shehar New Delhi nahi hai to time alag nikalwana padega; yahan ki poori table sirf raajdhani ke sooryoday par bani hai.",
        "Do ya teen tarikh ek saath purohit ke saamne rakhein. Ek din tabhi pakka hota hai jab lagna shuddhi ho jaaye, aur paisa uske baad hi chalta hai.",
      ],
    },
    {
      type: "h2",
      text: "Jaldbaazi mein kundli skip mat kijiye",
    },
    {
      type: "p",
      text: "Jaldbaazi mein sabse aam galti yeh hoti hai ki hall ka advance pehle chala jaata hai aur kundliyan baad mein kholi jaati hain. March mein yeh galti aur mehengi padti hai, kyunki agar Nadi ya Bhakoot zero par nikla ya Manglik ka sawaal utha, to peeche hatne ke liye sirf kuch din bachte hain. [Kundli matching](/matching) mein paanch minute lagte hain — woh pehle nipta lena hi theek hai, aur kam score ko faisla mat samjhiye: bands aur parihar [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein khol kar rakhe gaye hain.",
    },
    {
      type: "p",
      text: "Agar rishta abhi tay hi nahi hua aur ghar mein sawaal yeh hai ki shaadi ka daur kab aayega, to woh panchang ka sawaal hai hi nahi. Apni kundli mein 7th bhav, Shukra-Guru, Navamsa aur chal rahi dasha ko saath padhne ki worksheet [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar) mein step by step di gayi hai. Yeh page tab kaam aata hai jab tarikh chunni ho; woh guide tab, jab yeh samajhna ho ki tarikh dhoondhne ka samay aaya bhi hai ya nahi.",
    },
    {
      type: "h2",
      text: "Chhah galtiyan jo season band hote waqt hoti hain",
    },
    {
      type: "ul",
      items: [
        "Do alag almanac mila dena — ek se tarikh, doosre se ghadi. Yahan ki poori table sirf Drik ke New Delhi time par khadi hai.",
        "1 aur 3 March ki bhor waali windows ko agle calendar din ke naam par chhapwa dena, jabki panchang ka din sooryoday se ginnaa jaata hai.",
        "Yeh maan lena ki 'mahine ke aakhir mein bhi koi na koi din nikal hi aayega'. 15 March se Kharmas 14 April tak chalta hai, aur uske baad bhi agli tarikh 18 April hai.",
        "3 March ki sabse tang window mein poori vidhi thoons dena.",
        "Kharmas ke chaar hafte 'khaali waqt' samajh kar baith jaana, jabki hall aur purohit ki baat-cheet ke liye yahi sabse khula daur hota hai.",
        "Purohit se baat hone se pehle hi hall aur band ko paisa de dena, jabki lagna shuddhi ke baad din badal sakta hai.",
      ],
    },
    {
      type: "h2",
      text: "Deadline aur shehar: 14 March ka time kahan tak chalta hai",
    },
    {
      type: "p",
      text: "March mein shehar ka sawaal ek alag mod le leta hai, kyunki season ki aakhri window — 14 March waali — theek New Delhi ke sooryoday par, 15 March subah 06:31 baje khatam hoti hai. Yani uska ant koi chuni hui ghadi nahi, balki ek khagolik ghatna hai. Jahan sooryoday pehle hota hai, wahan woh window ghadi par bhi pehle band ho jaayegi.",
    },
    {
      type: "ul",
      items: [
        "Sab kuch raajdhani ke sooryoday se bandha hua hai, aur woh poorab ke shehron mein jaldi hota hai, paschim mein der se.",
        "North India mein tarikh apni jagah par rehti hai; dobara nikalwana sirf ghadi ka aankda padta hai.",
        "Meena Sankranti ka moment, 15 March subah 07:04, poore desh ke liye ek hi hai; woh aakash ki ghatna hai, ghadi ki nahi. Uska punya kaal sooryoday se bandha hai, isliye woh shehar ke saath khisakta hai.",
        "Desh ke bahar shaadi ho to IST ke number waise ke waise mat le jaaiye — muhurat wahan ke time zone par naye sire se banta hai.",
        "Panchang ek shehar ke sab gharon ke liye ek hi rehta hai; kundli nahi. Us milaan ke liye alag baithna hi padta hai.",
      ],
    },
    {
      type: "h2",
      text: "March ke baad: April aur May 2027",
    },
    {
      type: "p",
      text: "Meena Kharmas 14 April 2027 ko dopahar 03:33 PM par khatam hota hai, par us din aur uske agle teen din par panchang ko shubh nakshatra, yoga ya karana nahi milta. Isliye season ki agli tarikh Sunday 18 April hai, jiska Drik muhurat subah 06:05 se raat 09:58 tak hai (Uttara Phalguni nakshatra). April mein kul 9 tarikh hain, sab 18 se 28 April ke beech — har ek ka time, nakshatra, tithi aur window ki lambai [April 2027 shaadi muhurat](/blog/april-2027-shaadi-muhurat) mein hai. Uske baad May 2027 saal ka sabse khula mahina hai jisme 18 tarikh hain. Saal ke baaki mahinon ki ginti ek jagah [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) par rakhi hai.",
    },
    {
      type: "p",
      text: "Practical salaah: Kharmas ke yeh chaar hafte (15 March se 14 April) date final karne ke liye sabse achha samay hote hain. Hall, pandit aur caterer ki baat is daur mein aaraam se ho jaati hai, aur season khulte hi achhi tarikhein jaldi book ho jaati hain.",
    },
    {
      type: "h2",
      text: "Samet kar ek jagah",
    },
    {
      type: "p",
      text: "March 2027 season ka aakhri mahina hai, aur uski poori list pehle chaudah dinon mein simat jaati hai: 1, 2, 3, 4, 9, 10 aur 14 March, jin par Drik Panchang aur GaneshaSpeaks ke beech koi mat-bhed nahi hai. 15 March ki subah 07:04 par Meena Sankranti ke saath Kharmas lagta hai aur 14 April tak chalta hai. Lambai mein 10 March sabse khula din hai aur 3 March sabse tang. Sunday 14 March do wajah se khaas hai — woh mahine ki ikloti weekend date bhi hai aur season ki aakhri tarikh bhi, isliye us par demand sabse zyada rehti hai. Kram wahi rakhein: [kundli milan](/matching) pehle, do-teen tarikh ki shortlist baad mein, aur advance purohit ki haan ke baad.",
    },
  ],
  faqs: [
    {
      q: "March 2027 mein shaadi ki kitni shubh tarikh hain?",
      a: "7 tarikh, jin par Drik Panchang (New Delhi) aur GaneshaSpeaks dono sehmat hain: 1, 2, 3, 4, 9, 10 aur 14 March. March mein koi aisi tarikh nahi hai jo sirf ek panchang par ho, isliye dono list bilkul ek jaisi hain.",
    },
    {
      q: "March 2027 mein shaadi ki aakhri tarikh kaunsi hai?",
      a: "Sunday 14 March 2027, jiska muhurat shaam 05:10 PM se 15 March ki subah 06:31 AM tak hai (Drik, New Delhi), Rohini nakshatra aur Saptami tithi mein. Uske baad Meena Kharmas lag jaata hai aur agla vivah muhurat 18 April 2027 ko aata hai — April ki saari 9 tarikhein [April 2027 shaadi muhurat](/blog/april-2027-shaadi-muhurat) mein hain.",
    },
    {
      q: "15 March 2027 ke baad shaadi kyun nahi ho sakti?",
      a: "15 March ko subah 07:04 AM par Meena Sankranti hoti hai aur Surya Guru ki rashi Meen mein chala jaata hai. Is saur maas ko Kharmas kehte hain aur North Indian panchang is daur mein vivah muhurat nahi dete. Kharmas 14 April 2027 ko dopahar 03:33 PM par khatam hota hai.",
    },
    {
      q: "March 2027 mein weekend par shaadi ki tarikh kaunsi hai?",
      a: "Sirf ek — Sunday 14 March, jiska muhurat 05:10 PM se 15 March ki subah 06:31 AM tak hai. Baaki chhah tarikhein Monday se Thursday ke beech padti hain, isliye door se aane wale mehmaanon ke liye 14 March sabse aasaan din hai aur us par demand bhi sabse zyada rehti hai.",
    },
    {
      q: "March 2027 ki sabse lambi aur sabse chhoti muhurat window kaunsi hai?",
      a: "Sabse lambi 10 March ki hai — lagbhag 22 ghante 36 minute, subah 06:37 se 11 March ki bhor 05:13 tak. Sabse chhoti 3 March ki hai — lagbhag 5 ghante 38 minute, aur woh bhi 4 March ki bhor 01:06 se 06:44 tak.",
    },
    {
      q: "Maha Shivaratri ya Holi par shaadi ho sakti hai?",
      a: "Nahi. Maha Shivaratri 6 March 2027 ko hai aur us din Drik Panchang ko shubh nakshatra nahi milta. Holika Dahan 21 March aur Holi 22 March ko hain, jo Meena Kharmas ke andar aate hain. Tyohaar manane par koi rok nahi hai; rok sirf vivah jaise sanskaron par hai.",
    },
    {
      q: "Holashtak ka 14 March ki date par kya asar hai?",
      a: "Holashtak Phalguna Shukla Ashtami se Purnima tak maana jaata hai, aur 2027 mein Ashtami 15 March ko subah 10:50 AM se shuru hoti hai. 14 March ki muhurat window 15 March ki subah 06:31 par hi khatam ho jaati hai. Kuch panchang Holashtak 14 March se hi gin lete hain, isliye jin gharon mein yeh niyam sakhti se maana jaata hai, woh apne purohit se confirm kar lein.",
    },
    {
      q: "Kya March ki yeh windows mere shehar mein bhi wahi rahengi?",
      a: "Tarikh nahi badlegi, ghadi ka time badlega. Is page ka har time New Delhi ke sooryoday se juda hai, aur sooryoday har shehar mein alag hota hai. 1 aur 3 March ki bhor waali windows par yeh farak sabse zyada maayne rakhta hai — un dates par apne shehar ka time aur lagna shuddhi dono purohit se karwa lein.",
    },
    {
      q: "Season band hone wala hai, to kya kundli milan skip kiya ja sakta hai?",
      a: "Nahi, aur March mein to bilkul nahi. Agar Nadi, Bhakoot ya Manglik ka sawaal 14 March ke kareeb khula to peeche hatne ke liye din hi nahi bachenge, aur agli tarikh 18 April hogi. [Free kundli matching](/matching) mein paanch minute lagte hain — use shortlist banane se pehle hi nipta lena chahiye.",
    },
  ],
};

const makarSankranti2027: Post = {
  slug: "makar-sankranti-2027",
  title: "Makar Sankranti 2027: 14 ya 15 Jan? Punya Kaal",
  h1: "Makar Sankranti 2027 – Friday 15 January, Punya Kaal aur Maha Punya Kaal (City-wise Time)",
  description:
    "Makar Sankranti 2027 Friday 15 January ko hai — Surya 14 January raat 09:14 PM par Makar mein jaata hai. Delhi punya kaal 07:15 AM se 05:46 PM, city-wise time.",
  keyword: "makar sankranti 2027",
  published: "2026-12-13",
  updated: "2026-12-22",
  intro:
    "Makar Sankranti 2027 India mein Friday, 15 January 2027 ko manai jaayegi. Wajah seedhi hai: Surya sidereal Makar rashi mein Thursday, 14 January 2027 ko raat 09:14 PM IST par pravesh karta hai — yani sooryast ke baad — aur panchang ka niyam hai ki aise mein snan, Surya arghya aur daan ka punya kaal agli subah liya jaata hai. New Delhi ke liye 15 January ka punya kaal 07:15 AM se 05:46 PM tak hai (10 ghante 31 minute) aur maha punya kaal 07:15 AM se 09:00 AM tak (1 ghanta 45 minute). Neeche paanch shehar ka time ek table mein hai, punya kaal aur maha punya kaal ka saaf matlab, ghar par karne wali saral rasmein, aur yeh ki Makar Sankranti ke saath [Kharmas 2026](/blog/kharmas-2026) khatam hone par January 2027 mein shubh kaam kab se shuru ho jaate hain.",
  body: [
    {
      type: "h2",
      text: "Short answer: Makar Sankranti 2027 kab hai — 14 ya 15 January?",
    },
    {
      type: "p",
      text: "Panchang ke hisaab se parv Friday, 15 January 2027 ko hai. Sankranti ka moment 14 January ko raat 09:14 PM hai, par us waqt din dhal chuka hota hai, isliye snan-daan wala punya kaal 15 January ki subah sooryoday se shuru hota hai. Kuch civil aur restricted-holiday calendar 14 January likhte hain, aur woh bhi galat nahi — woh Sankranti ke din ko gin rahe hain, parv ke din ko nahi. Agar aap snan, arghya ya daan ka time dhoondh rahe hain, to aapka din 15 January hai.",
    },
    {
      type: "table",
      head: ["Kya", "Tarikh", "Samay (New Delhi, IST)"],
      rows: [
        ["Surya ka Makar rashi mein pravesh (Sankranti moment)", "Thursday, 14 January 2027", "09:14 PM"],
        ["Makar Sankranti parv — snan, arghya, daan", "Friday, 15 January 2027", "poora din"],
        ["Punya kaal (10 ghante 31 minute)", "Friday, 15 January 2027", "07:15 AM – 05:46 PM"],
        ["Maha punya kaal (1 ghanta 45 minute)", "Friday, 15 January 2027", "07:15 AM – 09:00 AM"],
        ["Kharmas khatam, shubh kaam shuru", "Thursday, 14 January 2027", "09:14 PM se"],
      ],
    },
    {
      type: "p",
      text: "Sankranti ka moment ek khagolik ghatna hai, isliye uska clock time poore India mein ek hi rehta hai — 09:14 PM. Punya kaal sooryoday aur sooryast se juda hota hai, isliye woh har shehar mein alag hota hai. Agle section mein paanch bade shehron ka time diya gaya hai.",
    },

    { type: "h2", text: "Sankranti 14 January ko, phir parv 15 January ko kyun?" },
    {
      type: "p",
      text: "Hindu panchang ka din aadhi raat se nahi, sooryoday se agle sooryoday tak chalta hai. Makar Sankranti ka mukhya karm — snan, Surya ko arghya aur daan — din ke ujale mein, Surya ke saamne kiya jaata hai. Jab Surya ka rashi parivartan sooryast ke baad hota hai, jaise is baar raat 09:14 PM par, to us raat punya kaal nahi banta; panchang use agli subah sooryoday se shuru karta hai. Isi niyam se parv 15 January 2027, Friday ko aa jaata hai.",
    },
    {
      type: "p",
      text: "Isi wajah se aapko do tarah ki list dikhengi. Panchang (Drik Panchang jaisi) 15 January par parv aur punya kaal dikhaate hain. Doosri taraf kai sarkari aur corporate calendar Makar Sankranti ko 14 January par chhaap dete hain, kyunki aam saalon mein Sankranti 14 ko hi padti hai aur restricted-holiday list pehle se tay ho jaati hai. Ghar mein agar koi 14 January keh raha hai aur koi 15, to dono apni jagah theek hain — bas sawaal alag hai. Rasm ka din 15 January hai.",
    },
    {
      type: "p",
      text: "Ek aur baat jo aksar confusion banati hai: Lohri. Lohri Makar Sankranti se ek raat pehle jalti hai, isliye 2027 mein Lohri Thursday, 14 January ko hai aur Makar Sankranti agle din, 15 January ko. Punjab aur Haryana ke gharon mein yeh kram waise hi chalega jaise hamesha chalta hai.",
    },

    { type: "h2", text: "City-wise punya kaal aur maha punya kaal (Friday, 15 January 2027)" },
    {
      type: "p",
      text: "Neeche paanch bade shehron ka time hai, Drik Panchang ke Makar Sankranti 2027 page se, IST mein. Dhyaan dein ki punya kaal sooryoday se shuru hota hai, isliye poorab ke shehar (Kolkata) sabse pehle shuru karte hain aur paschim ke shehar (Mumbai) sabse baad mein khatam karte hain:",
    },
    {
      type: "table",
      head: ["Shehar", "Punya kaal (IST)", "Maha punya kaal (IST)"],
      rows: [
        ["New Delhi", "07:15 AM – 05:46 PM", "07:15 AM – 09:00 AM"],
        ["Mumbai", "07:15 AM – 06:21 PM", "07:15 AM – 09:06 AM"],
        ["Kolkata", "06:19 AM – 05:13 PM", "06:19 AM – 08:08 AM"],
        ["Chennai", "06:35 AM – 06:02 PM", "06:35 AM – 08:30 AM"],
        ["Bengaluru", "06:46 AM – 06:12 PM", "06:46 AM – 08:40 AM"],
      ],
    },
    {
      type: "p",
      text: "Jo shehar is list mein nahi hai, uska time nazdeeki shehar se andaza lagaya ja sakta hai, par exact time apne panchang ya purohit se dekh lena behtar hai. Patna aur Ranchi ka time Kolkata ke paas rehta hai; Jaipur, Lucknow aur Chandigarh Delhi ke paas; Pune aur Ahmedabad Mumbai ke paas; Hyderabad Bengaluru aur Chennai ke beech. Lambai har shehar mein lagbhag same rehti hai — punya kaal saadhe das se saadhe gyarah ghante ka, aur maha punya kaal paune do se lagbhag do ghante ka.",
    },

    { type: "h2", text: "Punya kaal aur maha punya kaal ka matlab kya hai?" },
    {
      type: "p",
      text: "Punya kaal woh window hai jisme Sankranti ka snan, Surya arghya aur daan karna paramparik roop se sabse achha maana jaata hai. Jab Sankranti raat mein padti hai, to punya kaal agle din sooryoday se shuru hota hai aur aam taur par dopahar baad tak chalta hai — 15 January 2027 ko Delhi mein 07:15 AM se 05:46 PM tak.",
    },
    {
      type: "p",
      text: "Maha punya kaal usi window ka pehla aur sabse khaas hissa hai — Delhi mein 07:15 AM se 09:00 AM, yani sooryoday ke baad ke pehle paune do ghante. Jo log ek hi time chun kar snan aur daan karna chahte hain, woh aam taur par yahi hissa chunte hain. Dono window ki lambai aur shuruaat shehar ke sooryoday par tikti hai, isliye Kolkata mein yeh subah 06:19 se hi khul jaati hai.",
    },
    {
      type: "p",
      text: "Ek baat saaf samajh lein: yeh window ek paramparik salaah hai, koi deadline nahi. Agar aap maha punya kaal mein snan nahi kar paaye, to punya kaal poore din khula hai; aur agar woh bhi nahi ho paaya, to parampara mein shraddha se kiya gaya daan hi mukhya maana jaata hai. Panchang samay batata hai, dar nahi.",
    },

    { type: "h2", text: "Ghar par Makar Sankranti kaise manayein (saral tarika)" },
    {
      type: "p",
      text: "Is parv ki poori rasm ghar par, bina kisi kharch ke ho jaati hai. Jo cheezein lagbhag har parivaar karta hai:",
    },
    {
      type: "ul",
      items: [
        "Snan — maha punya kaal mein subah nahaana. Nadi ya ghat jaana zaroori nahi hai; ghar ke paani mein thodi til ya Ganga jal milaa kar snan karna hi aam riwaaj hai.",
        "Surya arghya — tambe ke lote mein jal, thoda roli aur akshat daal kar Surya ko arghya dena aur 'Om Suryaya Namah' ka jaap. Yeh poore parv ka sabse saral aur sabse aam karm hai.",
        "Til-gud ka daan aur bhog — til aur gud ke laddu ya tilgul baantna, aur ghar mein til-gud ki mithai banana. Thand ke mausam mein yeh rasm practical bhi hai.",
        "Khichdi — UP aur Bihar mein isi parv ka naam 'Khichdi' hai: urad dal aur chawal ki khichdi banti hai, aur chawal, dal, til, gud ya kambal ka daan kiya jaata hai.",
        "Daan — ann, til, gud, kambal aur garam kapde. Kisi zaroortmand ko diya gaya ek kambal is din ki sabse sachhi rasm hai.",
        "Patang aur mel-milaap — Gujarat aur Rajasthan mein Uttarayan par patang udai jaati hai, aur baaki jagah parivaar milte hain aur mithai baantte hain.",
      ],
    },
    {
      type: "p",
      text: "Is din ka mahatva samajhne ke liye koi mehenga anushthan, ratna ya vishesh puja zaroori nahi hai. Agar aap apni kundli mein Surya ki sthiti dekhna chahte hain — kis bhaav aur kis rashi mein hai — to [free kundli](/kundli) bana kar chart khud dekh sakte hain; parv ke din Surya ki upasana ka bhaav isi se zyada saaf hota hai.",
    },

    { type: "h2", text: "15 January 2027 ka panchang: tithi aur nakshatra" },
    {
      type: "p",
      text: "Friday, 15 January 2027 ko New Delhi ke liye panchang ka mukhya vivaran: Pausha maas ki Shukla Saptami dopahar 02:14 PM tak rehti hai, uske baad Shukla Ashtami lag jaati hai. Sooryoday ke samay Revati nakshatra chal raha hota hai, jo shubh karya ke liye anukool maana jaata hai. Isi wajah se usi subah saal ka pehla vivah muhurat bhi khulta hai — 07:15 AM se 02:13 PM tak, Revati nakshatra aur Saptami tithi mein.",
    },
    {
      type: "p",
      text: "Yani 15 January 2027 ek hi din mein do cheezein hain: Makar Sankranti ka snan-daan, aur Kharmas ke baad ka pehla shubh muhurat. Jin gharon mein usi din koi rasm hai, woh subah ka time pehle se baant lein — snan aur arghya maha punya kaal (07:15 AM se 09:00 AM) mein, aur baaki programme uske baad.",
    },

    { type: "h2", text: "Lohri, Pongal, Uttarayan, Maghi: 2027 mein kaunsa din" },
    {
      type: "p",
      text: "Ek hi saur ghatna ko India ke alag hisson mein alag naam aur alag din milte hain. 2027 ke liye:",
    },
    {
      type: "table",
      head: ["Parv", "Tarikh", "Kahan"],
      rows: [
        ["Lohri", "Thursday, 14 January 2027", "Punjab, Haryana, Himachal, Delhi"],
        ["Makar Sankranti / Khichdi", "Friday, 15 January 2027", "UP, Bihar, MP, Maharashtra, Karnataka, Bengal"],
        ["Pongal (Thai Pongal)", "Friday, 15 January 2027", "Tamil Nadu"],
        ["Uttarayan", "Friday, 15 January 2027", "Gujarat, Rajasthan"],
        ["Maghi", "Friday, 15 January 2027", "Punjab, Haryana"],
      ],
    },
    {
      type: "p",
      text: "Lohri ek raat pehle hai kyunki woh Sankranti ki poorva sandhya ki aag hai; Maghi usi Sankranti ki subah ka Punjabi naam hai, isliye woh 15 January par aata hai. Pongal, Uttarayan aur Khichdi — teeno isi Makar Sankranti ke sthaniya naam hain. Assam ka Magh Bihu aur uski Uruka raat bhi isi kram se chalti hai.",
    },

    { type: "h2", text: "Makar Sankranti ka matlab: Uttarayan aur solstice ka farak" },
    {
      type: "p",
      text: "Makar Sankranti ka matlab hai Surya ka Makar rashi mein sankraman — rashi badalna. Parampara mein isi din se Surya ki uttari yatra, Uttarayan, maani jaati hai, aur din dheere-dheere lamba hone lagta hai. Isliye is parv ko 'andhere se ujaale ki taraf' ka parv kaha jaata hai.",
    },
    {
      type: "p",
      text: "Khagol ki bhasha mein ek farak saaf rakhna chahiye: din lamba hona asal mein 21 ya 22 December ke winter solstice se shuru ho jaata hai. Makar Sankranti us solstice se lagbhag teen hafte baad aati hai kyunki Jyotish nirayana (sidereal) rashi chakra use karta hai, jisme rashi ki seema taaron ke saapeksh tay hoti hai aur ayanamsa ke kaaran woh samay ke saath khisakti hai. Yani parv ka bhaav Uttarayan ka hai aur ganit Surya ke sidereal Makar mein aane ka — dono ko ek hi cheez samajh lena hi aam galatfehmi hai.",
    },

    { type: "h2", text: "Kharmas khatam: January 2027 mein shubh kaam kab se" },
    {
      type: "p",
      text: "Dhanu Kharmas 16 December 2026 ko subah 10:29 AM se chal raha hai aur Surya ke Makar mein jaane ke saath, 14 January 2027 ki raat 09:14 PM par, khatam ho jaata hai. Poora vivaran — kya na karein, kya karein aur saal ka doosra Kharmas kab hai — [Kharmas 2026](/blog/kharmas-2026) guide mein hai.",
    },
    {
      type: "p",
      text: "Practical matlab yeh hai ki vivah, griha pravesh, mundan aur naye kaam ka vidhivat shubharambh — jo Kharmas mein taal diye jaate hain — ab khul jaate hain. Panchang ki pehli shaadi ki tarikh wahi 15 January 2027 hai, jiska muhurat 07:15 AM se 02:13 PM tak hai. January ki baaki saat tarikhein (18, 19, 20, 26, 27, 30 aur 31 January) apne time, nakshatra aur tithi ke saath [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein hain, aur poore saal ki mahine-dar-mahine list [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) par.",
    },
    {
      type: "p",
      text: "Naye ghar mein jaane ki soch rahe hain to griha pravesh ka hisaab thoda alag chalta hai — uske liye chandra maas, nakshatra, tithi aur vaar dekhe jaate hain, aur 2027 ki poori list [Griha Pravesh Muhurat 2027](/blog/griha-pravesh-muhurat-2027) mein hai. Shaadi ki baat chal rahi hai to date shortlist karne se pehle dono ki [kundli milan](/matching) kar lena sabse samajhdari ka kram hai, kyunki hall aur pandit ki booking ke baad baat badalna mushkil ho jaata hai. Sankranti ke aas-paas mahine ka gochar aur 12 rashi ka padhaav [January 2027 rashifal](/blog/january-2027-rashifal) mein hai.",
    },

    { type: "h2", text: "Yeh timings kahan se aayi: source aur cross-check" },
    {
      type: "p",
      text: "Makar Sankranti ki poori date ek hi cheez par tikti hai — Surya ke Makar mein pravesh ka moment — isliye woh ek jagah se uthaane ke bajaye chaar published panchang milaaye gaye:",
    },
    {
      type: "ul",
      items: [
        "Drik Panchang (drikpanchang.com), Makar Sankranti 2027 page — parv Friday 15 January 2027, Sankranti moment 09:14 PM 14 January, New Delhi punya kaal 07:15 AM – 05:46 PM aur maha punya kaal 07:15 AM – 09:00 AM. Is page ki saari city-wise timings isi source se hain aur 13 December 2026 ko dobara padhi gayi. Yeh hamara primary source hai.",
        "GaneshaSpeaks (ganeshaspeaks.com) — wahi figures: parv 15 January 2027, moment 09:14 PM 14 January, punya kaal 07:15 AM – 05:46 PM, maha punya kaal 07:15 AM – 09:00 AM.",
        "ProKerala (prokerala.com) — parv 15 January 2027, par Sankranti moment 09:06 PM. Inke figures Ujjain ke liye aur thode alag ayanamsa se bante hain.",
        "AstroSage (panchang.astrosage.com) — parv Friday 15 January 2027, Sankranti moment 08:59 PM 14 January, punya kaal 07:15 AM – 12:30 PM (New Delhi). Yeh punya kaal ka ant Drik se alag deta hai.",
        "Aakhri teen list 9 December 2026 ko padhi gayi thi, jab [Kharmas 2026](/blog/kharmas-2026) page ke liye yahi Sankranti moment cross-check kiya gaya tha.",
      ],
    },
    {
      type: "p",
      text: "Jahan source alag hain, woh chhupaaya nahi gaya hai. Sankranti ke moment par lagbhag 15 minute ka farak hai (09:14 PM se 08:59 PM tak), aur punya kaal ke ant par AstroSage Drik se kaafi chhoti window deta hai. Wajah technical hai: nirayana rashi ki seema ayanamsa par tay hoti hai, aur punya kaal ki ganana ka tarika bhi har panchang ka thoda alag hai. Chaaron is baat par sehmat hain ki Sankranti 14 January ko sooryast ke baad hai aur parv 15 January 2027 ko hai. Is page ki saari timings Drik ke figures par hain — ek panchang chun kar usi par tike rehna sabse surakshit tarika hai.",
    },

    { type: "h2", text: "Makar Sankranti ko lekar 4 aam galatfehmiyan" },
    {
      type: "ul",
      items: [
        "'Makar Sankranti hamesha 14 January ko hoti hai.' Tarikh Surya ke Makar mein pravesh par tay hoti hai, calendar par nahi. Jab woh moment sooryast ke baad padta hai, jaise 2027 mein, to parv agle din chala jaata hai — isliye 2027 mein 15 January.",
        "'Punya kaal nikal gaya to snan ka koi faayda nahi.' Punya kaal ek paramparik salaah hai. Us window mein snan aur daan ka vishesh mahatva maana gaya hai, par window ke baad kiya gaya daan bekaar nahi hota.",
        "'Nadi ya ghat jaana zaroori hai.' Nahi. Teerth snan ka apna mahatva hai, par ghar par paani mein til daal kar snan, Surya arghya aur daan — yahi aam ghar ki poori rasm hai.",
        "'Sankranti par Uttarayan se hi din bada hona shuru hota hai.' Din bada hona 21-22 December ke solstice se shuru hota hai. Parv sidereal rashi parivartan par aata hai, isliye solstice se lagbhag teen hafte baad padta hai.",
      ],
    },

    { type: "h2", text: "City aur time zone ka dhyaan rakhein" },
    {
      type: "ul",
      items: [
        "Sankranti ka moment (14 January, 09:14 PM) poore India mein ek hi rehta hai, kyunki woh ek khagolik ghatna hai.",
        "Punya kaal aur maha punya kaal sooryoday-sooryast se bante hain, isliye woh shehar ke hisaab se badalte hain — upar wali table dekhein.",
        "Is page ke sab time IST mein hain. Jo shehar table mein nahi hai, uska exact time apne panchang ya purohit se confirm kar lein.",
        "Videsh mein rehte hain to local time zone ke hisaab se din badal sakta hai; wahan ka panchang dekhein, IST ka time seedha mat utha lein.",
        "Ek panchang ka time aur doosre ki tarikh mila dena sabse aam galti hai. Ek source chunein aur usi par rahein.",
      ],
    },

    { type: "h2", text: "Bottom line" },
    {
      type: "p",
      text: "Makar Sankranti 2027 Friday, 15 January 2027 ko hai, kyunki Surya Makar rashi mein Thursday 14 January ki raat 09:14 PM par — sooryast ke baad — pravesh karta hai. New Delhi mein punya kaal 07:15 AM se 05:46 PM aur maha punya kaal 07:15 AM se 09:00 AM hai; doosre shehron ka time upar ki table mein hai. Lohri ek raat pehle, 14 January ko hai, aur Pongal, Uttarayan aur Maghi 15 January ko. Rasm saral hai — subah snan, Surya ko jal se arghya, til-gud aur khichdi ka daan — aur isi din Kharmas ke baad saal ka pehla shubh muhurat bhi khulta hai. Agar ghar mein 2027 ki shaadi ya griha pravesh ki baat chal rahi hai, to [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) se tarikh dekhein aur apni [free kundli](/kundli) bana kar apne pandit se aage ki baat karein.",
    },
  ],
  faqs: [
    {
      q: "Makar Sankranti 2027 kab hai — 14 ya 15 January?",
      a: "Panchang ke hisaab se Friday, 15 January 2027. Surya Makar rashi mein 14 January 2027 ko raat 09:14 PM par jaata hai, jo sooryast ke baad hai, isliye snan-daan ka punya kaal agli subah 15 January se liya jaata hai. Kuch civil aur restricted-holiday calendar 14 January likhte hain, kyunki woh Sankranti ke din ko gin rahe hain; rasm ka din 15 January hai.",
    },
    {
      q: "Makar Sankranti 2027 ka punya kaal time kya hai?",
      a: "New Delhi ke liye punya kaal Friday 15 January 2027 ko 07:15 AM se 05:46 PM tak hai — lagbhag 10 ghante 31 minute (Drik Panchang). Mumbai mein 07:15 AM se 06:21 PM, Kolkata mein 06:19 AM se 05:13 PM, Chennai mein 06:35 AM se 06:02 PM aur Bengaluru mein 06:46 AM se 06:12 PM.",
    },
    {
      q: "Maha punya kaal kya hota hai aur 2027 mein kab hai?",
      a: "Maha punya kaal punya kaal ka pehla aur sabse khaas hissa hai, jo sooryoday se shuru hota hai. New Delhi mein 15 January 2027 ko yeh 07:15 AM se 09:00 AM tak hai (1 ghanta 45 minute). Mumbai 07:15–09:06 AM, Kolkata 06:19–08:08 AM, Chennai 06:35–08:30 AM aur Bengaluru 06:46–08:40 AM.",
    },
    {
      q: "Lohri aur Pongal 2027 mein kab hain?",
      a: "Lohri Thursday, 14 January 2027 ko hai, kyunki woh Makar Sankranti se ek raat pehle jalti hai. Pongal, Uttarayan aur Maghi teeno Friday, 15 January 2027 ko hain — yani Makar Sankranti wale din.",
    },
    {
      q: "Kharmas kab khatam hoga 2027 mein?",
      a: "Dhanu Kharmas 14 January 2027 ko raat 09:14 PM par khatam hota hai, jab Surya Makar rashi mein jaata hai. Pehla poora shubh din 15 January 2027 hai, aur usi subah saal ka pehla vivah muhurat bhi khulta hai (07:15 AM se 02:13 PM). Detail [Kharmas 2026](/blog/kharmas-2026) mein hai.",
    },
    {
      q: "Agar nadi ya ghat nahi ja sakte to kya karein?",
      a: "Kuch zaroori nahi chhootta. Ghar par maha punya kaal mein paani mein thodi til ya Ganga jal milaa kar snan karein, tambe ke lote se Surya ko arghya dein, aur til-gud, khichdi ka saamaan, ann ya kambal kisi zaroortmand ko de dein. Teerth snan ka apna mahatva hai, par woh anivarya nahi hai.",
    },
    {
      q: "15 January 2027 ko shaadi ya griha pravesh ho sakta hai?",
      a: "Haan. Kharmas 14 January ki raat khatam ho jaata hai, isliye 15 January se shubh karya khulte hain. Drik Panchang ke mutabik saal ka pehla vivah muhurat 15 January 2027 ko 07:15 AM se 02:13 PM tak hai. Poori list [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) aur [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) mein hai; griha pravesh ki tarikhein [Griha Pravesh Muhurat 2027](/blog/griha-pravesh-muhurat-2027) mein.",
    },
    {
      q: "Kya yeh time mere shehar ke liye bhi same hai?",
      a: "Sankranti ka moment (14 January, 09:14 PM) poore India mein same hai, par punya kaal aur maha punya kaal sooryoday-sooryast se bante hain, isliye woh shehar ke hisaab se badalte hain. Upar paanch shehron ki table hai; baaki shehar ka exact time apne panchang ya purohit se confirm kar lein.",
    },
  ],
};

const february2027Rashifal: Post = {
  slug: "february-2027-rashifal",
  title: "February 2027 Rashifal: Mesh se Meen, 12 Rashi",
  h1: "February 2027 Rashifal – Mesh se Meen Tak 12 Rashiyon Ka Masik Rashifal",
  description:
    "February 2027 rashifal, Mesh se Meen: 9 Feb se Budh vakri, 13 Feb Surya Kumbh mein. Har rashi ka career, paisa, rishte, sehat aur saral upay.",
  keyword: "february 2027 rashifal",
  published: "2026-12-30",
  updated: "2026-12-30",
  shortAnswer: {
    heading: "Seedha jawab: February 2027 kaisa rahega?",
    text: "February 2027 rashifal ka sabse saaf gochar Budh vakri hai: 9 February, 11:05 PM IST se Budh Kumbh mein vakri hota hai, aur 3 March, 6:01 PM IST par margi. 24 February, 4:33 AM par vakri Budh wapas Makar aata hai. 13 February, 10:12 AM par Surya Kumbh mein jaata hai — Kumbha Sankranti. Uchch Guru Kark mein vakri, Mangal Simha mein vakri. Messages, documents aur travel do baar padhein; naya kaam rukta nahi. Apni Chandra rashi chunein — yeh rashifal Chandra rashi (Vedic moon sign) se hai, sun sign se nahi. Tarikh Drik Panchang (New Delhi, IST) se hain.",
  },
  intro: "Yeh February 2027 ka masik rashifal hai — Mesh se Meen tak har Chandra rashi ke liye career, paisa, rishte, sehat aur ek saral upay. Mahine ke teen tez gochar yahan khole gaye hain: 9 February se Budh vakri, 13 February ko Surya Kumbh mein, aur 24 February ko Budh ka Makar lautna plus Shukra ka Makar pravesh. Slow grah mahine bhar apni jagah rehte hain. Pichhle mahine ka padhaav [January 2027 rashifal](/blog/january-2027-rashifal) mein hai, yearbook [Rashifal 2027](/blog/rashifal-2027) mein, aur saal ka overview [saal 2027 kaisa rahega](/blog/saal-2027-kaisa-rahega) mein. Pehle gochar, phir apni rashi. Vedic (sidereal, Lahiri), IST, New Delhi.",
  body: [
    {
      type: "h2",
      text: "February 2027 ke grah gochar",
    },
    {
      type: "p",
      text: "Neeche timings Drik Panchang (New Delhi, IST) se hain — round nahi kiye gaye. Slow grah masik mood banate hain; Budh, Surya aur Shukra is mahine ghar badalte hain, isliye table mein hain aur har rashi section mein bhi.",
    },
    {
      type: "table",
      head: ["Gochar", "Tarikh aur samay (IST, New Delhi)", "Rashi / note"],
      rows: [
        ["Mahine ki shuruaat", "Mon 1 Feb 2027", "Surya Makar, Budh Kumbh, Shukra Dhanu, Mangal Simha (vakri), Guru Kark (vakri, uchch), Shani Meen, Rahu Makar, Ketu Kark"],
        ["Budh vakri", "Tue 9 Feb, 11:05 PM", "Budh Kumbh mein vakri; margi 3 Mar, 6:01 PM"],
        ["Budh asta (combust)", "Fri 12 Feb, 7:03 PM to Sat 27 Feb, 5:52 AM", "Budh Surya ke paas, dikhta nahi"],
        ["Surya Kumbh mein", "Sat 13 Feb, 10:12 AM", "Makar se Kumbh (Kumbha Sankranti)"],
        ["Budh Makar mein (vakri)", "Wed 24 Feb, 4:33 AM", "Vakri Budh Kumbh se wapas Makar"],
        ["Shukra Makar mein", "Wed 24 Feb, 3:19 PM", "Dhanu se Makar"],
        ["Mangal: koi sign change nahi", "Poora February", "Simha mein vakri (vakri 10 Jan, 6:28 PM se 1 Apr, 7:36 PM tak); Kark mein 9 Mar, 11:53 PM"],
        ["Guru: koi sign change nahi", "Poora February", "Kark mein vakri aur uchch"],
        ["Shani: koi sign change nahi", "Poora February", "Meen mein, margi"],
        ["Rahu / Ketu: koi sign change nahi", "Poora 2027", "Rahu Makar, Ketu Kark"],
        ["Shukra vakri", "2027 mein nahi", "Drik: Venus has no retrograde motion in 2027"],
      ],
    },
    {
      type: "h3",
      text: "9 February: Budh vakri Kumbh mein",
    },
    {
      type: "p",
      text: "9 February 2027, 11:05 PM IST par Budh Kumbh mein vakri hota hai. Email, contract, ticket aur meeting notes do baar padhein. Naya kaam rukta nahi — haste haan aur bina backup ke file bhejna taal dein. Budh 3 March 2027, 6:01 PM IST par margi hota hai. 12 February, 7:03 PM se 27 February, 5:52 AM tak Budh asta hai — Surya ke paas, dikhta nahi; likhit note zyada kaam aata hai. Har rashi ke liye Budh vakri us ghar se padha jaata hai jahan Budh February mein baithta hai.",
    },
    {
      type: "h3",
      text: "13 February: Surya Kumbh mein, Kumbha Sankranti",
    },
    {
      type: "p",
      text: "13 February 2027, 10:12 AM IST par Surya Makar se Kumbh mein jaata hai. Isi din Kumbha Sankranti aur Ratha Saptami hain. Har Chandra rashi ke liye Surya ka ghar ek bhaav aage badhta hai: 1–12 February Makar Surya, 13–28 February Kumbh Surya. Sankranti snan-daan ka parv hai; office aur ghar ke kaam usual tareeke se chal sakte hain.",
    },
    {
      type: "h3",
      text: "24 February: Budh wapas Makar, Shukra Makar mein",
    },
    {
      type: "p",
      text: "24 February 2027, 4:33 AM IST par vakri Budh Kumbh se wapas Makar aata hai, aur 3:19 PM par Shukra Dhanu se Makar mein jaata hai. Shukra 2027 mein vakri nahi hota. Is din ke baad Budh aur Shukra dono ke ghar shift hote hain. Document sign karna ho to pehle draft, phir final — Budh abhi vakri hai. Mangal Simha mein vakri, Guru Kark mein vakri-uchch, Shani Meen mein margi, Rahu Makar aur Ketu Kark — yeh slow picture mahine bhar wahi rehti hai.",
    },
    {
      type: "p",
      text: "February 2027 mein Sade Sati (Shani Meen mein): Kumbh aakhri charan, Meen beech ka charan, Mesh pehla charan. Simha par Ashtama Shani, Dhanu par Kantak Shani. Phase-wise detail [Sade Sati 2027](/blog/sade-sati-2027) mein hai.",
    },
    {
      type: "h2",
      text: "Pehle apni sahi rashi jaanein",
    },
    {
      type: "p",
      text: "Yeh rashifal Chandra rashi se padha jaata hai — janam ke samay Chandrama jis rashi mein tha. Western sun sign aur naam-rashi aksar alag hoti hai. Chandra rashi, sun sign aur Lagna ka farak [Vedic moon sign – Chandra rashi](/blog/vedic-moon-sign-chandra-rashi) mein hai.",
    },
    {
      type: "p",
      text: "Apni Chandra rashi aur nakshatra free [Chandra rashi calculator](/moon-sign) se ek minute mein dekh lein. DOB se step-by-step tarika [rashi kaise pata kare](/blog/rashi-kaise-pata-kare) mein hai. Poori chart chahiye to [free Kundli](/kundli) banayein.",
    },
    {
      type: "h2",
      text: "Mesh se Meen: 12 rashi ka February 2027 rashifal",
    },
    {
      type: "p",
      text: "Har section slow grahon ke ghar (Chandra rashi se) par tikta hai. Surya 13 February, Budh 24 February, Shukra 24 February ko shift hote hain. Budh vakri us rashi ke Budh-ghar se padha gaya hai: baatcheet, paperwork, travel aur devices. Yeh weather hai, destiny nahi — dasha timing badal sakti hai.",
    },
    {
      type: "p",
      text: "Seedha jump: [Mesh](#mesh-rashifal-february-2027) · [Vrishabh](#vrishabh-rashifal-february-2027) · [Mithun](#mithun-rashifal-february-2027) · [Kark](#kark-rashifal-february-2027) · [Simha](#simha-rashifal-february-2027) · [Kanya](#kanya-rashifal-february-2027) · [Tula](#tula-rashifal-february-2027) · [Vrishchik](#vrishchik-rashifal-february-2027) · [Dhanu](#dhanu-rashifal-february-2027) · [Makar](#makar-rashifal-february-2027) · [Kumbh](#kumbh-rashifal-february-2027) · [Meen](#meen-rashifal-february-2027)",
    },
    {
      type: "h3",
      text: "Mesh rashifal February 2027 (Aries horoscope February 2027)",
      id: "mesh-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 12th (Sade Sati pehla charan), Mangal 5th vakri, Guru 4th vakri uchch, Rahu 10th, Ketu 4th. Surya 13 February tak 10th, phir 11th; Budh 11th vakri, 24 February se 10th; Shukra 9th, phir 10th. Budh vakri network messages aur career paperwork se juda hai. Kharche, ghar-maa aur 10th ka kaam saath chalte hain.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Rahu 10th public kaam. Budh vakri mein offer letter do baar padhein; Mangal vakri 5th mein result der se aa sakta hai.",
        "Paisa: Shani 12th kharche (travel, parent care) dikhata hai. Bada loan February mein na kholein; chhote bills pehle clear karein.",
        "Rishte / parivaar: Guru 4th ghar aur maa ko narmi deta hai. Bachchon ya romance (5th) mein sun kar jawab dein; jaldi faisla mat thopen.",
        "Sehat: neend aur thakaan pehle charan mein common hain. Raat ka screen kam, subah ki halki walk zyada kaam aati hai.",
        "Saral upay: hafte mein ek chupchaap madad, aur 9 February ke baad har important message send se pehle ek baar out-loud padhein.",
      ],
    },
    {
      type: "p",
      text: "[Mesh ka poora rashifal 2027](/blog/rashifal-2027#mesh-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Vrishabh rashifal February 2027 (Taurus horoscope February 2027)",
      id: "vrishabh-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 11th (labh), Mangal 4th vakri, Guru 3rd vakri uchch, Rahu 9th, Ketu 3rd. Surya 13 February tak 9th, phir 10th; Budh 10th vakri, 24 February se 9th; Shukra 8th, phir 9th. Budh vakri career mail aur travel papers se juda hai. Income, ghar-vehicle aur himmat is mahine saath hain.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 11th seniors aur gains. Proposal document karein. Budh vakri 10th mein reporting double-check.",
        "Paisa: 11th se income ke yog classical support dete hain; ghar-vehicle kharche (Mangal 4th vakri) pehle budget mein. Nayi EMI bina buffer ke mat jodein.",
        "Rishte / parivaar: Guru 3rd courage deta hai. Ghar ki baat (4th) mein tone naram rakhein; repair ka faisla ek raat soch kar lein.",
        "Sehat: chest, sleep aur overeating se bachein. Thand mein garam pani aur fixed meal time kaafi hai.",
        "Saral upay: weekly money list, aur 9 February ke baad office attachment ek extra baar khol kar check karein.",
      ],
    },
    {
      type: "p",
      text: "[Vrishabh ka poora rashifal 2027](/blog/rashifal-2027#vrishabh-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Mithun rashifal February 2027 (Gemini horoscope February 2027)",
      id: "mithun-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 10th, Mangal 3rd vakri, Guru 2nd vakri uchch, Rahu 8th, Ketu 2nd. Surya 13 February tak 8th, phir 9th; Budh 9th vakri, 24 February se 8th; Shukra 7th, phir 8th. Budh vakri travel aur shared paperwork se juda hai. Kaam ka bojh, family speech aur 8th ka shared money saath padhein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 10th deadline pehle set karein. Mangal vakri 3rd emails double-check. Surya 13 February ke baad 9th training.",
        "Paisa: Guru 2nd savings ko sahara deta hai. Rahu 8th speculative schemes se door. Budh 24 February ke baad tax papers dheere padhein.",
        "Rishte / parivaar: Ketu 2nd bolchaal rukhi — naram shabd. Shukra 7th partner se baat; jaldi nateeja nahi.",
        "Sehat: driving aur sudden strain se savdhaani. Chhote symptoms ignore mat karein; neend ka time fix rakhein.",
        "Saral upay: important message out-loud padhein, weekly savings chalu rakhein, travel ticket 9 February ke baad do baar match karein.",
      ],
    },
    {
      type: "p",
      text: "[Mithun ka poora rashifal 2027](/blog/rashifal-2027#mithun-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Kark rashifal February 2027 (Cancer horoscope February 2027)",
      id: "kark-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 9th, Mangal 2nd vakri, Guru Lagna par vakri uchch, Rahu 7th, Ketu 1st. Surya 13 February tak 7th, phir 8th; Budh 8th vakri, 24 February se 7th; Shukra 6th, phir 7th. Budh vakri shared documents aur partnership talks se juda hai. Uchch Guru Lagna, Ketu Lagna, 7th partnership.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Uchch Guru Lagna mentoring roles ko sahara deta hai. Budh vakri mein CV do baar padhein. Surya 13 February ke baad 8th research.",
        "Paisa: Mangal vakri 2nd mein shopping impulse se bachein. Shukra 24 February ke baad 7th — partner ke saath budget baith kar likhein.",
        "Rishte / parivaar: Rahu 7th facts aur milan maangta hai. Jaldbazi wali haan avoid karein.",
        "Sehat: sleep time fix, thodi quiet morning. Mangal 2nd vakri — khaan-paan mein jaldi mat karein.",
        "Saral upay: partner ya client se likhit expectation, aur 9 February ke baad joint form submit se pehle ek din rakh lein.",
      ],
    },
    {
      type: "p",
      text: "[Kark ka poora rashifal 2027](/blog/rashifal-2027#kark-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Simha rashifal February 2027 (Leo horoscope February 2027)",
      id: "simha-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 8th (Ashtama), Mangal Lagna vakri, Guru 12th vakri uchch, Rahu 6th, Ketu 12th. Surya 13 February tak 6th, phir 7th; Budh 7th vakri, 24 February se 6th; Shukra 5th, phir 6th. Budh vakri partner mail aur daily work se juda hai. Ashtama dheeraj, Lagna gussa, 12th kharche.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Rahu 6th consistent effort. Mangal vakri Lagna par feedback personal mat lein. Budh vakri mein contract do baar padhein.",
        "Paisa: Shani 8th insurance, tax aur emergency fund check. Guru 12th travel kharch plan karke rakhein; subscription leaks ki ek list bana lein.",
        "Rishte / parivaar: Shukra 5th romance/bachche, 24 February ke baad 6th daily care. Partner se tone naram; alone time chahiye to pehle bata dein.",
        "Sehat: sleep, chronic issues aur driving par nazar. Recovery day rakhein; gussa walk se nikaalein.",
        "Saral upay: emergency folder (documents plus small fund), Tuesday short walk, aur 9 February ke baad client mail next-morning reply.",
      ],
    },
    {
      type: "p",
      text: "[Simha ka poora rashifal 2027](/blog/rashifal-2027#singh-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Kanya rashifal February 2027 (Virgo horoscope February 2027)",
      id: "kanya-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 7th, Mangal 12th vakri, Guru 11th vakri uchch, Rahu 5th, Ketu 11th. Surya 13 February tak 5th, phir 6th; Budh 6th vakri, 24 February se 5th; Shukra 4th, phir 5th. Budh vakri daily work aur padhai messages se juda hai. Guru 11th gains, Shani partnership, 12th kharche.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Guru 11th helpful people dikhata hai — networking plan likhein. Shani 7th contracts padhein. Budh vakri mein roster aur student mail double-check.",
        "Paisa: Ketu 11th income irregular — buffer rakhein. Rahu 5th speculative bets se door. 12th hidden kharche list karein.",
        "Rishte / parivaar: partner se baat dheeraj se. Romance/children (5th) mein clarity, drama nahi. Hidden resentment nikal kar shaant baat karein.",
        "Sehat: sleep, digestion aur overthinking. Raat ko kaam band karne ka fixed time; screen fatigue kam karein.",
        "Saral upay: partnership email next-day reply, aur mahine ka ek measurable goal likh kar saamne rakhein.",
      ],
    },
    {
      type: "p",
      text: "[Kanya ka poora rashifal 2027](/blog/rashifal-2027#kanya-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Tula rashifal February 2027 (Libra horoscope February 2027)",
      id: "tula-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 6th, Mangal 11th vakri, Guru 10th vakri uchch, Rahu 4th, Ketu 10th. Surya 13 February tak 4th, phir 5th; Budh 5th vakri, 24 February se 4th; Shukra 3rd, phir 4th. Budh vakri padhai aur ghar paperwork se juda hai. Guru 10th career, 6th competition, 4th ghar.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Guru 10th visibility; portfolio update. Shani 6th backlog clear karein. Budh vakri mein papers do baar padhein.",
        "Paisa: Mangal vakri 11th friend-circle spending control. Rahu 4th property haste deal avoid — Mangal vakri ka daur abhi chal raha hai.",
        "Rishte / parivaar: ghar aur mother (4th) sensitive — listening pehle. Shukra 24 February ke baad 4th ghar ki comfort baat.",
        "Sehat: routine, gut health aur desk posture. Daily short stretch; overtime ke baad rest guilt-free lein.",
        "Saral upay: bill repayment mini-plan, ghar ka ek corner declutter, aur 9 February ke baad property paper bina doosri nazar ke sign na karein.",
      ],
    },
    {
      type: "p",
      text: "[Tula ka poora rashifal 2027](/blog/rashifal-2027#tula-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Vrishchik rashifal February 2027 (Scorpio horoscope February 2027)",
      id: "vrishchik-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 5th, Mangal 10th vakri, Guru 9th vakri uchch, Rahu 3rd, Ketu 9th. Surya 13 February tak 3rd, phir 4th; Budh 4th vakri, 24 February se 3rd; Shukra 2nd, phir 3rd. Budh vakri ghar messages aur short travel se juda hai. Guru 9th bhagya, Mangal 10th career, 5th bachche-romance.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Mangal vakri 10th tone soft; document karein. Guru 9th mentors. Budh vakri mein team chat double-check.",
        "Paisa: Rahu 3rd side hustle possible, par contracts padhein. Shukra 2nd family spending; 24 February ke baad short trip ka kharch pehle likhein.",
        "Rishte / parivaar: Shani 5th consistency maangta hai, grand gestures se zyada. Ketu 9th par guru/pita se ek call kaafi hai.",
        "Sehat: hydration aur sleep non-negotiable. Kaam ka pressure body par mat lein.",
        "Saral upay: ek mentor call schedule karein, aur 9 February ke baad har career email extra baar padh kar bhejein.",
      ],
    },
    {
      type: "p",
      text: "[Vrishchik ka poora rashifal 2027](/blog/rashifal-2027#vrishchik-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Dhanu rashifal February 2027 (Sagittarius horoscope February 2027)",
      id: "dhanu-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 4th (Kantak), Mangal 9th vakri, Guru 8th vakri uchch, Rahu 2nd, Ketu 8th. Surya 13 February tak 2nd, phir 3rd; Budh 3rd vakri, 24 February se 2nd; Shukra Lagna, phir 2nd. Budh vakri travel aur family speech se juda hai. Ghar-mann, 8th shared money, 2nd bol-chaal.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Guru 8th paperwork pehle. Mangal vakri 9th travel double-check. Surya 13 February ke baad 3rd communication.",
        "Paisa: Rahu 2nd naye sources dikhata hai, par budget likhein. Ketu 8th insurance papers review. Budh 24 February ke baad family money talks likhit rakhein.",
        "Rishte / parivaar: Shani 4th ghar aur mother par dheeraj. Bol-chaal (2nd) mein naram shabd; Shukra 24 February ke baad 2nd family speech.",
        "Sehat: chest, stress eating aur sleep. Ghar ka routine stabilize karna hi upay hai.",
        "Saral upay: ek pending ghar repair khatam karein, weekly family meal bina phones, travel booking 9 February ke baad do logon se confirm.",
      ],
    },
    {
      type: "p",
      text: "[Dhanu ka poora rashifal 2027](/blog/rashifal-2027#dhanu-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Makar rashifal February 2027 (Capricorn horoscope February 2027)",
      id: "makar-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 3rd, Mangal 8th vakri, Guru 7th vakri uchch, Rahu Lagna, Ketu 7th. Surya 13 February tak Lagna, phir 2nd; Budh 2nd vakri, 24 February se Lagna; Shukra 12th, phir Lagna. Budh vakri family speech aur personal messages se juda hai. Guru 7th partnership, 3rd mehnat, Rahu Lagna.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 3rd baar-baar koshish. Rahu Lagna realistic milestones, hype nahi. Budh vakri 2nd, phir Lagna: CV aur salary mail do baar padhein.",
        "Paisa: Mangal vakri 8th joint money aur sudden expense — contingency fund rakhein. Guru 7th partner talks, par papers dheere.",
        "Rishte / parivaar: Ketu 7th present rehna. Guru 7th shaadi ki baat ko narmi — support, guarantee nahi. Date [February 2027 shaadi muhurat](/blog/february-2027-shaadi-muhurat) se.",
        "Sehat: screen fatigue; night cutoff time. Mangal 8th vakri sudden strain ignore mat karein.",
        "Saral upay: daily short walk plus ek honest check-in bina phone ke. Partnership draft 9 February ke baad ek raat rakh kar padhein.",
      ],
    },
    {
      type: "p",
      text: "[Makar ka poora rashifal 2027](/blog/rashifal-2027#makar-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Kumbh rashifal February 2027 (Aquarius horoscope February 2027)",
      id: "kumbh-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani 2nd (Sade Sati aakhri), Mangal 7th vakri, Guru 6th vakri uchch, Rahu 12th, Ketu 6th. Surya 13 February tak 12th, phir Lagna; Budh Lagna vakri, 24 February se 12th; Shukra 11th, phir 12th. Budh vakri personal messages aur travel papers se juda hai. 2nd savings, 7th Mangal, 12th kharche.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Guru 6th process cleanup. Surya 13 February ke baad Lagna visibility. Budh vakri Lagna, phir 12th: bio, password aur travel mail double-check.",
        "Paisa: Shani 2nd family budget discipline. Rahu 12th subscription leaks check. Shukra 24 February ke baad 12th quiet spending list.",
        "Rishte / parivaar: Mangal vakri 7th arguments — cool-off rule. Family speech naram; Surya Lagna ke baad tone aur dheemi rakhein.",
        "Sehat: sleep, eyes aur overwork. Sade Sati ke aakhri charan mein rest guilt-free lein.",
        "Saral upay: written monthly budget, Saturday small service, aur garam partner message draft mein rakh kar subah bhejein.",
      ],
    },
    {
      type: "p",
      text: "[Kumbh ka poora rashifal 2027](/blog/rashifal-2027#kumbh-rashifal-2027)",
    },
    {
      type: "h3",
      text: "Meen rashifal February 2027 (Pisces horoscope February 2027)",
      id: "meen-rashifal-february-2027",
    },
    {
      type: "p",
      text: "Shani Lagna (Sade Sati beech), Mangal 6th vakri, Guru 5th vakri uchch, Rahu 11th, Ketu 5th. Surya 13 February tak 11th, phir 12th; Budh 12th vakri, 24 February se 11th; Shukra 10th, phir 11th. Budh vakri travel papers aur network messages se juda hai. Shani zimmedari, Guru 5th padhai, 11th gains.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani Lagna consistency. Rahu 11th contacts follow up. Budh vakri mein application form do baar padhein.",
        "Paisa: gains possible, par lifestyle inflate mat karein. Emergency fund pehle. Shukra 24 February ke baad 11th outing budget.",
        "Rishte / parivaar: Ketu 5th clarity maangta hai. Guru 5th warmth, realistic expectations ke saath. Ghar walon se help maangna theek hai.",
        "Sehat: fatigue aur joints — slow start. Mangal 6th vakri chores mein strain avoid; rest plan karein.",
        "Saral upay: fixed sleep plus 20-minute creative slot. 9 February ke baad group announcement draft mein rakh kar bhejein.",
      ],
    },
    {
      type: "p",
      text: "[Meen ka poora rashifal 2027](/blog/rashifal-2027#meen-rashifal-2027)",
    },
    {
      type: "h2",
      text: "February 2027 ke vrat aur tyohaar",
    },
    {
      type: "p",
      text: "Short list, Drik Panchang (New Delhi). Yeh calendar note hai — kisi rashi ke liye must nahi.",
    },
    {
      type: "table",
      head: ["Tarikh", "Parv / vrat"],
      rows: [
        ["2 Feb 2027 (Tue)", "Shattila Ekadashi (Magha Krishna) — ends 11:10 AM 2 Feb"],
        ["6 Feb 2027 (Sat)", "Mauni Amavasya / Magha Amavasya — tithi 5 Feb 7:05 PM to 6 Feb 9:25 PM; Surya Grahan (annular) — not visible New Delhi; sutak not applicable"],
        ["7 Feb 2027 (Sun)", "Magha Navratri begins (Gupt Navratri)"],
        ["11 Feb 2027 (Thu)", "Vasant Panchami / Saraswati Puja — puja muhurat 7:03 AM to 12:36 PM"],
        ["13 Feb 2027 (Sat)", "Kumbha Sankranti, Ratha Saptami — Sun enters Kumbha 10:12 AM"],
        ["17 Feb 2027 (Wed)", "Jaya Ekadashi (Magha Shukla) — begins 8:19 PM 16 Feb, ends 5:31 PM 17 Feb"],
        ["20 Feb 2027 (Sat)", "Magha Purnima — tithi 20 Feb 7:59 AM to 21 Feb 4:52 AM"],
        ["21 Feb 2027 (Sun)", "Chandra Grahan (penumbral) — 2:43 AM to 6:42 AM; not visible to the naked eye; sutak N/A"],
        ["24 Feb 2027 (Wed)", "Dwijapriya Sankashti Chaturthi"],
      ],
    },
    {
      type: "p",
      text: "6 February ka Surya Grahan annular hai aur New Delhi se nahi dikhta, isliye sutak lagu nahi hota. 21 February ka Chandra Grahan penumbral hai: 2:43 AM se 6:42 AM IST, nangi aankh se farak nahi dikhta, sutak nahi. Detail [Grahan 2027](/blog/grahan-2027) mein hai. Vrat aastha ka vishay hai; rashifal kisi vrat ko zaroori nahi banata.",
    },
    {
      type: "h2",
      text: "February 2027 mein shaadi?",
    },
    {
      type: "p",
      text: "February 2027 mein shaadi ki 13 shubh tarikh hain. Poori list [February 2027 shaadi muhurat](/blog/february-2027-shaadi-muhurat) mein hai — yahan muhurat time nahi dohraya gaya. 11 February Vasant Panchami bhi hai. 6 February ka annular Surya Grahan New Delhi se nahi dikhta; 21 February ka Chandra Grahan penumbral hai, nangi aankh se nahi dikhta, sutak nahi. Visibility aur sutak [Grahan 2027](/blog/grahan-2027) mein hain. Date se pehle kundli milan useful rehti hai.",
    },
    {
      type: "h2",
      text: "February ke baad: March 2027 aur poora saal",
    },
    {
      type: "p",
      text: "Budh 3 March 2027, 6:01 PM IST par margi hota hai. Mangal 9 March 2027, 11:53 PM IST par Kark mein jaata hai. Maha Shivratri 6 March 2027 ko aati hai — February vrat list se bahar. Varshik padhaav [Rashifal 2027](/blog/rashifal-2027), saal ka overview [saal 2027 kaisa rahega](/blog/saal-2027-kaisa-rahega), pichhla mahina [January 2027 rashifal](/blog/january-2027-rashifal).",
    },
    {
      type: "h2",
      text: "Apna personal February kaise dekhein",
    },
    {
      type: "p",
      text: "Masik Chandra-rashi rashifal shuruaat hai. Aapka personal February Lagna aur chal rahi Vimshottari dasha se tay hota hai. Astrojanta par [free Kundli](/kundli) banayein — usmein dikhega ki February ke gochar aapke kis bhaav se guzar rahe hain. Dasha ka hisaab [mahadasha kaise nikalein](/blog/vimshottari-mahadasha) mein hai. Phir [AI astrologer](/ai-astrologer) se Hindi ya English mein poochein: “February mein job change theek hai?” ya “Budh vakri mein contract sign karoon?”.",
    },
  ],
  faqs: [
    {
      q: "February 2027 mein Budh vakri kab se kab tak hai?",
      a: "9 February 2027, 11:05 PM IST se 3 March 2027, 6:01 PM IST tak (Drik Panchang, New Delhi). Budh pehle Kumbh mein vakri hota hai, phir 24 February, 4:33 AM IST par wapas Makar aata hai. Is daur mein messages, documents aur travel plans do baar check karein; naya kaam rukta nahi, bas haste signature se bachein.",
    },
    {
      q: "February 2027 mein Surya kab Kumbh mein jayega?",
      a: "13 February 2027, 10:12 AM IST par (Drik Panchang, New Delhi). Isi din Kumbha Sankranti padti hai. Surya Makar se Kumbh mein jaata hai; har Chandra rashi ke liye Surya ka ghar ek bhaav aage badhta hai.",
    },
    {
      q: "February 2027 rashifal kis rashi ke liye achha rahega?",
      a: "Classical gochar se February mein Vrishabh (Shani 11th), Kanya (Guru 11th), Tula (Guru 10th) aur Makar (Guru 7th) ko zyada sahara dikhta hai. Yeh support hai, guarantee nahi. Aapki dasha is list ko badal sakti hai — isliye yeh weather hai, pakka phal nahi.",
    },
    {
      q: "February 2027 rashifal Chandra rashi se dekhna chahiye ya sun sign se?",
      a: "Chandra rashi se. Vedic masik rashifal janam ke Moon sign se padha jaata hai, Western sun sign se nahi. Apni rashi [Chandra rashi calculator](/moon-sign) se confirm kar lein.",
    },
    {
      q: "February 2027 mein Sade Sati kin rashiyon par hai?",
      a: "Shani Meen mein hai, isliye Kumbh (aakhri charan), Meen (beech ka charan) aur Mesh (pehla charan) par Sade Sati hai. Simha par Ashtama Shani aur Dhanu par Kantak Shani bhi chal raha hai. Detail [Sade Sati 2027](/blog/sade-sati-2027) mein hai.",
    },
    {
      q: "February 2027 mein shaadi ki shubh tarikh kaunsi hain?",
      a: "February 2027 mein 13 shubh tarikh hain. Poori list, time aur nakshatra [February 2027 shaadi muhurat](/blog/february-2027-shaadi-muhurat) mein hain — is rashifal page par muhurat table copy nahi ki gayi. Clock time apne shehar aur purohit se milwa lein.",
    },
  ],
};

const january2027Rashifal: Post = {
  slug: "january-2027-rashifal",
  title: "January 2027 Rashifal: Mesh se Meen, 12 Rashi",
  h1: "January 2027 Rashifal – Mesh se Meen Tak 12 Rashiyon Ka Masik Rashifal",
  description:
    "January 2027 rashifal, Mesh se Meen: 25 Jan Guru Kark mein uchch, 10 Jan se Mangal vakri. Har rashi ka career, paisa, rishte, sehat aur saral upay.",
  keyword: "january 2027 rashifal",
  published: "2026-12-22",
  updated: "2026-12-22",
  shortAnswer: {
    heading: "Seedha jawab: January 2027 kaisa rahega?",
    text: "January 2027 rashifal ka sabse bada gochar 25 January ka hai: vakri Guru Simha se wapas Kark mein aata hai, jahan woh uchch maana jaata hai. 10 January se Mangal Simha mein vakri hota hai, isliye property, gaadi aur court ke faislon mein jaldbazi se bachein. 14 January raat Surya Makar mein jaata hai. Apni Chandra rashi chunein aur padhein. Yeh masik rashifal Chandra rashi (Vedic moon sign) se padha jaata hai — sun sign se nahi.",
  },
  intro:
    "Yeh January 2027 ka masik rashifal hai — Mesh se Meen tak har Chandra rashi ke liye career, paisa, rishte, sehat aur ek saral upay. Mahine ke do slow gochar yahan khol kar rakhe gaye hain: 10 January se Mangal vakri, aur 25 January (raat 12:52 AM) se Guru Kark mein uchch. Poora varshik yearbook [Rashifal 2027](/blog/rashifal-2027) mein hai, aur saal ke life-area overview [saal 2027 kaisa rahega](/blog/saal-2027-kaisa-rahega) mein. Pehle gochar, phir apni rashi. Vedic (sidereal, Lahiri), IST, New Delhi.",
  body: [
    { type: "h2", text: "January 2027 ke grah gochar" },
    {
      type: "p",
      text: "Neeche timings Drik Panchang (New Delhi, IST) se hain — round nahi kiye gaye. Slow grah (Guru, Shani, Rahu–Ketu, Mangal) masik mood banate hain; Budh aur Shukra tez chalte hain, isliye unhein table mein dikhaya gaya hai par rashi sections slow grahon par tikte hain.",
    },
    {
      type: "table",
      head: ["Gochar", "Tarikh aur samay (IST, New Delhi)", "Rashi / note"],
      rows: [
        [
          "Mahine ki shuruaat",
          "1 Jan 2027",
          "Surya Dhanu, Budha Dhanu, Shukra Tula, Mangal Simha, Guru Simha (vakri 13 Dec 2026 se), Shani Meena, Rahu Makar, Ketu Kark",
        ],
        ["Shukra Vrishchika mein", "Fri 1 Jan, 11:27 PM", "Shukra Tula se Vrishchika"],
        ["Budha Makara mein", "Sun 10 Jan, 12:39 AM", "Budha Dhanu se Makar"],
        ["Mangal vakri (Simha)", "Sun 10 Jan, 6:28 PM", "Vakri 1 Apr 2027, 7:36 PM tak"],
        ["Surya Makara mein", "Thu 14 Jan, 9:14 PM", "Makar Sankranti parv Fri 15 Jan"],
        ["Guru Karka mein (vakri, uchch)", "Mon 25 Jan, 12:52 AM", "Uchch 26 Jun 2027 tak"],
        ["Budha Kumbha mein", "Thu 28 Jan, 3:36 AM", "Budha Makar se Kumbh"],
        ["Shukra Dhanu mein", "Fri 29 Jan, 6:45 PM", "Shukra Vrishchika se Dhanu"],
      ],
    },
    {
      type: "h3",
      text: "25 January: Guru vakri hokar Kark mein, uchch",
    },
    {
      type: "p",
      text: "25 January 2027, raat 12:52 AM IST par Guru (vakri) Simha se wapas Kark mein aata hai. Kark mein Guru uchch maana jaata hai — yeh January ka sabse bada gochar hai, aur 26 June 2027 tak chalta hai. Padhai, santaan, shaadi ki baat aur naye shubh shuruaaton ke liye classical support yahin se shuru hota hai. Pehle 24 din Guru Simha mein vakri tha; 25 January ke baad har rashi ke liye Guru ka ghar ek number peeche shift hota hai (neeche har H3 mein dono phases likhe hain).",
    },
    {
      type: "h3",
      text: "10 January: Mangal vakri Simha mein (1 April tak)",
    },
    {
      type: "p",
      text: "10 January 2027, 6:28 PM IST se Mangal Simha mein vakri hota hai aur 1 April 2027, 7:36 PM IST tak vakri rehta hai. Classical salaah seedhi hai: property, gaadi, court aur jaldi gusse wale faisle mein ek baar ruk kar sochein. Kaam rukta nahi — bas haste signature se bachein.",
    },
    {
      type: "h3",
      text: "14–15 January: Surya Makar mein, Makar Sankranti, Kharmas khatam",
    },
    {
      type: "p",
      text: "14 January 2027, 9:14 PM IST par Surya Makar mein jaata hai — isi moment par Dhanu [Kharmas 2026](/blog/kharmas-2026) khatam hota hai. Sankranti raat mein hone ki wajah se snan-daan ka parv agle din, Friday 15 January, manaaya jaata hai. Punya kaal, city-wise time aur rasm ka detail [Makar Sankranti 2027](/blog/makar-sankranti-2027) mein hai. Isi subah se vivah muhurat ka season bhi khulta hai.",
    },
    {
      type: "p",
      text: "January 2027 mein Sade Sati (Shani Meena mein): Kumbh aakhri charan, Meen beech ka charan, Mesh pehla charan. Simha par Ashtama Shani, Dhanu par Kantak Shani. Phase-wise detail [Sade Sati 2027](/blog/sade-sati-2027) mein hai.",
    },

    { type: "h2", text: "Pehle apni sahi rashi jaanein" },
    {
      type: "p",
      text: "Yeh rashifal Chandra rashi se padha jaata hai — janam ke samay Chandrama jis rashi mein tha. Western sun sign (magazine wala star sign) aur naam ke pehle akshar wali rashi aksar alag hoti hai. Galat rashi padhne se poora mahina ulta lagta hai.",
    },
    {
      type: "p",
      text: "Apni Chandra rashi aur nakshatra free [Chandra rashi calculator](/moon-sign) se ek minute mein dekh lein. DOB se step-by-step tarika [rashi kaise pata kare](/blog/rashi-kaise-pata-kare) mein hai. Poori chart chahiye to [free Kundli](/kundli) banayein.",
    },

    { type: "h2", text: "Mesh se Meen: 12 rashi ka January 2027 rashifal" },
    {
      type: "p",
      text: "Har section slow grahon ke ghar (Chandra rashi se) par tikta hai. Guru ke liye do figures hain: 1–24 January (Simha) / 25–31 January (Kark). Shani, Mangal, Rahu aur Ketu January bhar same ghar mein rehte hain. Yeh weather hai, destiny nahi — aapki dasha timing badal sakti hai.",
    },
    {
      type: "p",
      text: "Seedha jump: [Mesh](#mesh-rashifal-january-2027) · [Vrishabh](#vrishabh-rashifal-january-2027) · [Mithun](#mithun-rashifal-january-2027) · [Kark](#kark-rashifal-january-2027) · [Simha](#simha-rashifal-january-2027) · [Kanya](#kanya-rashifal-january-2027) · [Tula](#tula-rashifal-january-2027) · [Vrishchik](#vrishchik-rashifal-january-2027) · [Dhanu](#dhanu-rashifal-january-2027) · [Makar](#makar-rashifal-january-2027) · [Kumbh](#kumbh-rashifal-january-2027) · [Meen](#meen-rashifal-january-2027)",
    },

    {
      type: "h3",
      text: "Mesh rashifal January 2027 (Aries horoscope January 2027)",
      id: "mesh-rashifal-january-2027",
    },
    {
      type: "p",
      text: "January mein Mesh Chandra rashi par Shani 12th bhaav mein hai (Sade Sati ka pehla charan), Mangal 5th mein vakri, Rahu 10th aur Ketu 4th mein. Guru 1–24 January 5th mein, 25 January se 4th mein shift hota hai.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Rahu 10th mein ambition aur public-facing kaam laata hai — presentation, sales, tech launch. Mangal vakri 5th mein creativity aur interview ke results mein deri ho sakti hai; follow-up polite rakhein, pressure nahi.",
        "Paisa: Shani 12th mein kharche (travel, hospital, parent care) dikhata hai. Bada loan ya speculative trade January mein na kholein; chhote bills pehle clear karein.",
        "Rishte / parivaar: 25 January ke baad Guru 4th mein ghar aur maa se judi baaton ko narmi deta hai. Bachchon ya romance (5th) mein pehle 24 din thodi bechaini normal hai — sun kar jawab dein.",
        "Sehat: neend aur stress pehle charan mein common hain. Raat ka screen kam, subah ki halki walk zyada kaam aati hai.",
        "Saral upay: hafte mein ek baar kisi zaroorat-mand ki chupchaap madad, aur property/gaadi ke papers do baar padhein.",
      ],
    },
    {
      type: "p",
      text: "[Mesh ka poora rashifal 2027](/blog/rashifal-2027#mesh-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Vrishabh rashifal January 2027 (Taurus horoscope January 2027)",
      id: "vrishabh-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 11th bhaav mein (labh ke liye classical support), Mangal 4th mein vakri, Rahu 9th, Ketu 3rd. Guru 1–24 January 4th mein, 25 January se 3rd mein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 11th mein network, seniors aur long-term gains ka mahina hai. Jo proposal January mein aaye, usko document karke aage badhayein — haste haan mat karein (Mangal vakri).",
        "Paisa: 11th se income ke yog achhe; ghar, vehicle ya mother se jude kharche (Mangal 4th vakri) pehle budget mein rakhein. EMI naya mat jodein bina buffer ke.",
        "Rishte / parivaar: Guru pehle ghar (4th) par, phir courage aur short travel (3rd) par shift hota hai. Family meeting 25 January ke baad zyada constructive lag sakti hai.",
        "Sehat: chest, sleep routine aur overeating se bachein. Thand mein garam pani aur fixed meal time kaafi hai.",
        "Saral upay: ek written weekly money list, aur gurus/elders se ek clear baat — Rahu 9th mein shortcut se door.",
      ],
    },
    {
      type: "p",
      text: "[Vrishabh ka poora rashifal 2027](/blog/rashifal-2027#vrishabh-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Mithun rashifal January 2027 (Gemini horoscope January 2027)",
      id: "mithun-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 10th mein (kaam ka bojh aur izzat), Mangal 3rd mein vakri, Rahu 8th, Ketu 2nd. Guru 1–24 January 3rd mein, 25 January se 2nd (dhan/family speech) mein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 10th mein responsibility badhati hai — deadline pehle se set karein. Mangal vakri 3rd mein emails aur sibling/team talks mein double-check; send se pehle ek minute rukna kaafi hai.",
        "Paisa: 25 January ke baad Guru 2nd mein savings aur family budget ko sahara deta hai. Rahu 8th mein speculative schemes, crypto-jaisi jaldi daulat aur chhupe deals se door rahein.",
        "Rishte / parivaar: Ketu 2nd mein bolchaal rukhi lag sakti hai — naram shabd, clear agenda. Family money talks 25 January ke baad behtar window mein aati hain.",
        "Sehat: driving, tools aur sudden strain se savdhaani (Rahu 8th). Chhote symptoms ignore mat karein.",
        "Saral upay: har important message ko ek baar out-loud padhein, aur weekly savings auto-transfer chalu rakhein.",
      ],
    },
    {
      type: "p",
      text: "[Mithun ka poora rashifal 2027](/blog/rashifal-2027#mithun-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Kark rashifal January 2027 (Cancer horoscope January 2027)",
      id: "kark-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 9th mein, Mangal 2nd mein vakri, Rahu 7th, Ketu 1st (aapki rashi par). Guru 1–24 January 2nd mein, 25 January se seedha 1st par — uchch Guru Moon sign par, mahine ki headline.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: 25 January ke baad advice, teaching, mentoring aur public trust wale roles strong hote hain. Pehle 24 din family-finance focus (Guru 2nd); uske baad personal brand clear karein.",
        "Paisa: Guru 2nd phir Lagna — savings aur self-worth dono improve ho sakte hain. Mangal vakri 2nd mein shopping impulse se bachein; bada purchase list pe likhein.",
        "Rishte / parivaar: Rahu 7th mein rishta ya partnership careful check maangta hai — facts, milan, timeline. Jaldbazi wali haan January mein avoid karein.",
        "Sehat: Ketu Lagna par restlessness de sakta hai. Sleep time fix, thodi meditation ya quiet morning — kaafi.",
        "Saral upay: partner/client se likhit clear expectation, aur 25 January ke baad ek naya learning habit (15 minute roz).",
      ],
    },
    {
      type: "p",
      text: "[Kark ka poora rashifal 2027](/blog/rashifal-2027#kark-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Simha rashifal January 2027 (Leo horoscope January 2027)",
      id: "simha-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 8th mein (Ashtama Shani), Mangal 1st mein vakri (aapki rashi par), Rahu 6th, Ketu 12th. Guru 1–24 January 1st mein, 25 January se 12th mein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Rahu 6th mein competition, exams aur daily grind mein edge milta hai — consistent effort. Mangal vakri Lagna par ego clashes avoid karein; feedback ko personal mat banaayein.",
        "Paisa: Shani 8th mein insurance, tax, shared money aur emergency fund check karne ka mahina hai. 25 January ke baad Guru 12th mein travel/spiritual expense plan karke rakhein.",
        "Rishte / parivaar: pehle 24 din Guru Lagna par confidence deta hai; baad mein space aur alone time zaroori lag sakta hai — partner ko pehle bata dein.",
        "Sehat: Ashtama daur mein sleep, chronic issues aur driving par nazar. Overtraining mat karein; recovery day rakhein.",
        "Saral upay: ek emergency folder (documents + small fund), aur Tuesday ko short walk bina phone ke.",
      ],
    },
    {
      type: "p",
      text: "[Simha ka poora rashifal 2027](/blog/rashifal-2027#singh-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Kanya rashifal January 2027 (Virgo horoscope January 2027)",
      id: "kanya-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 7th mein, Mangal 12th mein vakri, Rahu 5th, Ketu 11th. Guru 1–24 January 12th mein, 25 January se 11th (labh) mein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 7th mein clients, partnerships aur marriage-of-work serious bante hain — contracts padhein. 25 January ke baad Guru 11th mein gains aur helpful people visible hote hain; networking plan likhein.",
        "Paisa: Ketu 11th mein income irregular feel ho sakti hai — buffer rakhein. Rahu 5th mein stock tips aur speculative bets se door; SIP jaisa boring route better.",
        "Rishte / parivaar: partner se baat dheeraj se. Romance/children themes (5th) mein clarity chahiye, drama nahi. Mangal 12th vakri — hidden resentment nikal kar shaant baat karein.",
        "Sehat: sleep schedule, digestion aur overthinking. Raat ko kaam band karne ka fixed time set karein.",
        "Saral upay: har partnership email ko next-day reply (Mangal vakri), aur 25 January ke baad ek measurable monthly goal.",
      ],
    },
    {
      type: "p",
      text: "[Kanya ka poora rashifal 2027](/blog/rashifal-2027#kanya-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Tula rashifal January 2027 (Libra horoscope January 2027)",
      id: "tula-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 6th mein (classical strong house), Mangal 11th mein vakri, Rahu 4th, Ketu 10th. Guru 1–24 January 11th mein, 25 January se 10th mein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 6th mein mehnat ka seedha phal — backlog clear karein, health/work systems set karein. 25 January ke baad Guru 10th mein visibility badhti hai; portfolio update useful hai.",
        "Paisa: Guru pehle 11th (gains), phir 10th (career income). Mangal vakri 11th mein friend-circle spending control karein. Rahu 4th mein property haste deal avoid.",
        "Rishte / parivaar: ghar aur mother themes (4th) sensitive ho sakte hain — listening pehle, advice baad mein. Ketu 10th mein office politics se n detachment rakhein.",
        "Sehat: routine, gut health aur desk posture. Daily short stretch January mein consistent rakhein.",
        "Saral upay: ek debt/bill repayment mini-plan, aur weekend par ghar ka ek corner declutter.",
      ],
    },
    {
      type: "p",
      text: "[Tula ka poora rashifal 2027](/blog/rashifal-2027#tula-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Vrishchik rashifal January 2027 (Scorpio horoscope January 2027)",
      id: "vrishchik-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 5th mein, Mangal 10th mein vakri, Rahu 3rd, Ketu 9th. Guru 1–24 January 10th mein, 25 January se 9th (bhagya/teachers) mein — January Vrishchik ke liye supportive mahina hai.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Guru pehle 10th, phir 9th — skill, mentors aur long-term direction clear karne ka time. Mangal vakri 10th mein boss/authority se tone soft rakhein; results ke liye document everything.",
        "Paisa: Rahu 3rd mein side hustle aur communication income possible hai, par contracts padhein. Speculative shortcuts mat chuniye.",
        "Rishte / parivaar: Shani 5th mein romance aur children themes seriousness maangte hain — consistency > grand gestures. Family blessings (9th) 25 January ke baad zyada feel ho sakte hain.",
        "Sehat: energy high par overexertion se bachein. Hydration aur sleep non-negotiable rakhein.",
        "Saral upay: ek skill course ya mentor call schedule karein, aur har week ek courage task (short trip, hard email) complete karein.",
      ],
    },
    {
      type: "p",
      text: "[Vrishchik ka poora rashifal 2027](/blog/rashifal-2027#vrishchik-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Dhanu rashifal January 2027 (Sagittarius horoscope January 2027)",
      id: "dhanu-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 4th mein (Kantak Shani), Mangal 9th mein vakri, Rahu 2nd, Ketu 8th. Guru 1–24 January 9th mein, 25 January se 8th mein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: pehle 24 din Guru 9th mein learning aur long plans ke liye achha. 25 January ke baad research, taxes, shared resources (8th) pe focus — paperwork pehle, expansion baad mein.",
        "Paisa: Rahu 2nd mein income ke naye sources dikhte hain, par loose spending bhi. Budget likhein. Ketu 8th mein insurance/loan papers review useful hai.",
        "Rishte / parivaar: Shani 4th mein ghar, mother aur peace at home pe dheeraj. Travel/dharma (Mangal 9th vakri) plans double-check — tickets last minute mat kaatein.",
        "Sehat: chest, stress eating aur sleep. Ghar ka routine stabilize karna hi upay hai.",
        "Saral upay: ghar ke ek pending repair/chore ko January mein khatam karein, aur weekly family meal bina phones ke.",
      ],
    },
    {
      type: "p",
      text: "[Dhanu ka poora rashifal 2027](/blog/rashifal-2027#dhanu-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Makar rashifal January 2027 (Capricorn horoscope January 2027)",
      id: "makar-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 3rd mein (effort ke liye strong), Mangal 8th mein vakri, Rahu Lagna (1st) par, Ketu 7th mein. Guru 1–24 January 8th mein, 25 January se 7th mein — shaadi/partnership window mahine ke aakhir mein khulti hai.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani 3rd mein baar-baar koshish aur communication skills kaam aate hain. Rahu Lagna par ambition high — ethics aur realistic milestones rakhein, hype nahi.",
        "Paisa: Mangal vakri 8th mein joint money, tax aur sudden expense — contingency fund chhootein mat. 25 January ke baad Guru 7th mein business partner talks constructive ho sakti hain.",
        "Rishte / parivaar: Ketu 7th mein emotionally present rehna zaroori hai. Listening pehle; advice baad mein. Engagement talks month-end better than rushed early-Jan.",
        "Sehat: overthinking aur screen fatigue (Rahu Lagna). Night cutoff time set karein.",
        "Saral upay: daily short walk + one honest check-in with partner/close friend, bina phone ke.",
      ],
    },
    {
      type: "p",
      text: "[Makar ka poora rashifal 2027](/blog/rashifal-2027#makar-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Kumbh rashifal January 2027 (Aquarius horoscope January 2027)",
      id: "kumbh-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani 2nd mein (Sade Sati ka aakhri charan), Mangal 7th mein vakri, Rahu 12th, Ketu 6th. Guru 1–24 January 7th mein, 25 January se 6th mein.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Ketu 6th mein daily work aur competition mein steady edge. Guru pehle partnership (7th), phir service/health systems (6th) — client work pehle half mein, process cleanup baad mein.",
        "Paisa: Shani 2nd mein family budget discipline maangta hai — kam kharch, clear priorities. Rahu 12th mein foreign/travel/subscription leaks check karein.",
        "Rishte / parivaar: Mangal vakri 7th mein arguments jaldi garam ho sakte hain; cool-off rule useful hai. Pehle 24 din Guru 7th support deta hai agar aap sunte hain.",
        "Sehat: sleep, eyes aur overwork. Sade Sati ke aakhri charan mein rest guilt-free lein.",
        "Saral upay: ek written monthly budget, aur Saturday ko ek small act of service (time, not money drama).",
      ],
    },
    {
      type: "p",
      text: "[Kumbh ka poora rashifal 2027](/blog/rashifal-2027#kumbh-rashifal-2027)",
    },

    {
      type: "h3",
      text: "Meen rashifal January 2027 (Pisces horoscope January 2027)",
      id: "meen-rashifal-january-2027",
    },
    {
      type: "p",
      text: "Shani Lagna (1st) par — Sade Sati ka beech ka charan — Mangal 6th mein vakri, Rahu 11th, Ketu 5th. Guru 1–24 January 6th mein, 25 January se 5th (santaan/creativity/romance) mein uchch support.",
    },
    {
      type: "ul",
      items: [
        "Career / naukri: Shani Lagna par consistency aur reputation pe kaam. Rahu 11th mein network aur gains — useful contacts follow up karein. 25 January ke baad creative projects (Guru 5th) momentum pakad sakte hain.",
        "Paisa: gains possible (11th), par Lagna Shani kehata hai ki lifestyle inflate mat karein. Emergency fund pehle.",
        "Rishte / parivaar: Ketu 5th mein romance/children themes mein clarity chahiye, confusion nahi. Month-end Guru 5th warmth laata hai agar expectations realistic hain.",
        "Sehat: fatigue aur feet/joints — slow start to workouts. Mangal 6th vakri mein overdoing chores se strain avoid.",
        "Saral upay: fixed sleep + one creative 20-minute slot after 25 January, bina social media ke.",
      ],
    },
    {
      type: "p",
      text: "[Meen ka poora rashifal 2027](/blog/rashifal-2027#meen-rashifal-2027)",
    },

    { type: "h2", text: "January 2027 ke vrat aur tyohaar" },
    {
      type: "p",
      text: "Short list, Drik Panchang (New Delhi). Yeh calendar note hai — kisi rashi ke liye 'must' nahi:",
    },
    {
      type: "table",
      head: ["Tarikh", "Parv / vrat"],
      rows: [
        ["3 Jan 2027 (Sun)", "Saphala Ekadashi"],
        ["7 Jan 2027 (Thu)", "Pausha Amavasya"],
        ["14–15 Jan 2027", "Surya Makar 14 Jan 9:14 PM; Makar Sankranti 15 Jan"],
        ["18 Jan 2027 (Mon)", "Pausha Putrada Ekadashi (Gauna 19 Jan)"],
        ["22 Jan 2027 (Fri)", "Pausha Purnima"],
        ["25 Jan 2027 (Mon)", "Sakat Chauth (moonrise 9:16 PM)"],
      ],
    },

    { type: "h2", text: "January 2027 mein shaadi?" },
    {
      type: "p",
      text: "Kharmas 14 January raat tak chalta hai, isliye vivah season 15 January se khulta hai. 15 se 31 January ke beech 8 tarikh aisi hain jin par Drik Panchang aur GaneshaSpeaks dono sehmat hain — poori table, time aur nakshatra [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein hain.",
    },

    { type: "h2", text: "January ke baad: February 2027 aur poora saal" },
    {
      type: "p",
      text: "January ke baad bhi uchch Guru (25 Jan–26 Jun) aur baaki gochar saal bhar chalte hain. Har rashi ka poora varshik padhaav [Rashifal 2027](/blog/rashifal-2027) mein hai. Career, paisa, shaadi aur sehat ke do daur — pehla hissa vs June ke baad — [saal 2027 kaisa rahega](/blog/saal-2027-kaisa-rahega) mein life-area framing ke saath padhein.",
    },

    { type: "h2", text: "Apna personal January kaise dekhein" },
    {
      type: "p",
      text: "Masik Chandra-rashi rashifal shuruaat hai. Aapka personal January Lagna, grahon ki janam ki strength aur chal rahi Vimshottari dasha se tay hota hai. Astrojanta par [free Kundli](/kundli) banayein — usmein dikhega ki January ke gochar aapke kis bhaav se guzar rahe hain. Dasha ka hisaab [mahadasha kaise nikalein](/blog/vimshottari-mahadasha) mein hai. Phir [AI astrologer](/ai-astrologer) se Hindi ya English mein seedha poochein: “January mein job change theek hai?”, “Property deal rukwaoon?” ya “Shaadi ki baat kab aage badhayein?”.",
    },
  ],
  faqs: [
    {
      q: "January 2027 rashifal kis rashi ke liye achha rahega?",
      a: "Classical gochar se January mein Vrishabh (Shani 11th), Tula (Shani 6th), Vrishchik (Guru 10th phir 9th) aur Kark (25 January ke baad uchch Guru Lagna par) ko zyada sahara dikhta hai. Makar ke liye mahine ka aakhri hissa (Guru 7th) partnership ke liye behtar hai. Aapki dasha is list ko badal sakti hai — isliye yeh weather hai, guarantee nahi.",
    },
    {
      q: "January 2027 mein Guru kab Kark mein aayega?",
      a: "25 January 2027, 12:52 AM IST (Drik Panchang, New Delhi) par Guru vakri hokar Kark mein aata hai. Kark mein Guru uchch hota hai, aur yeh daur 26 June 2027 tak chalta hai.",
    },
    {
      q: "Mangal vakri January 2027 mein kab se kab tak?",
      a: "10 January 2027, 6:28 PM IST se 1 April 2027, 7:36 PM IST tak (Drik Panchang, New Delhi). Is daur mein property, gaadi aur court ke faislon mein jaldbazi se bachein.",
    },
    {
      q: "January 2027 rashifal Chandra rashi se dekhna chahiye ya sun sign se?",
      a: "Chandra rashi se. Vedic masik rashifal janam ke Moon sign se padha jaata hai, Western sun sign se nahi. Apni rashi [Chandra rashi calculator](/moon-sign) se confirm kar lein.",
    },
    {
      q: "January 2027 mein Sade Sati kin rashiyon par hai?",
      a: "Shani Meena mein hai, isliye Kumbh (aakhri charan), Meen (beech ka charan) aur Mesh (pehla charan) par Sade Sati hai. Simha par Ashtama Shani aur Dhanu par Kantak Shani bhi chal raha hai. Detail [Sade Sati 2027](/blog/sade-sati-2027) mein hai.",
    },
    {
      q: "January 2027 mein shaadi ki shubh tarikh kaunsi hain?",
      a: "Kharmas ke baad 15 se 31 January ke beech 8 tarikh hain jin par Drik Panchang aur GaneshaSpeaks dono sehmat hain. Poori list, time aur nakshatra [January 2027 shaadi muhurat](/blog/january-2027-shaadi-muhurat) mein hain.",
    },
  ],
};

const april2027ShaadiMuhurat: Post = {
  slug: "april-2027-shaadi-muhurat",
  title: "April 2027 Shaadi Muhurat: 9 Shubh Tarikh",
  h1: "April 2027 Shaadi Muhurat – 9 Shubh Tarikh, Time aur Nakshatra (Season 18 April Se Khulta Hai)",
  description:
    "April 2027 mein shaadi ki 9 shubh tarikh hain, sab 18 se 28 April ke beech: har din ka muhurat time, nakshatra aur tithi. 1-14 April Kharmas mein band hai.",
  keyword: "april 2027 shaadi muhurat",
  published: "2026-12-14",
  updated: "2026-12-18",
  intro:
    "April 2027 mein shaadi ki 9 shubh tarikh hain: 18, 19, 21, 23, 24, 25, 26, 27 aur 28 April. Saari tarikhein mahine ke aakhri do hafton mein hain, kyunki 1 se 14 April tak Surya Meen rashi mein rehta hai — yani Kharmas — aur us daur mein North Indian panchang vivah muhurat dete hi nahi. Mesha Sankranti 14 April ko dopahar 03:33 PM par hoti hai, par 15 April par shubh nakshatra nahi milta aur 16-17 April par karana ashubh hai, isliye season Sunday 18 April se khulta hai. Neeche har tarikh ka muhurat time (New Delhi, IST), nakshatra aur tithi ek table mein hai, saath mein har window ki lambai, teen weekend dates, aadhi raat paar karti window kaise padhni hai, aur 9 mein se apne parivaar ke liye sahi date kaise chunein. Pichhle mahine ki list [March 2027 shaadi muhurat](/blog/march-2027-shaadi-muhurat) mein hai aur poore saal ki [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) par.",
  body: [
    {
      type: "h2",
      text: "April 2027: nau tarikh, gyaarah din mein",
    },
    {
      type: "p",
      text: "Nau din, aur woh sab 18 se 28 April ke beech ghus jaate hain — 18, 19, 21, 23, 24, 25, 26, 27 aur 28 April (Drik Panchang, New Delhi). Mahine ke pehle sattarah din poore khaali jaate hain: 14 April tak Meena Kharmas chalta hai, aur 15 se 17 April par nakshatra aur karana ki shart poori nahi hoti. Lambai mein zameen-aasmaan ka farak hai — Sunday 18 April lagbhag 15 ghante 53 minute khula rehta hai, jabki Saturday 24 April par sirf 1 ghanta 9 minute milta hai. Weekend teen baar aata hai: 18, 24 aur 25 April. Clock time aur lagna shuddhi purohit se karwaana zaroori hai.",
    },
    {
      type: "h2",
      text: "Season dobara khulne ke baad ki nau tarikh (New Delhi, IST)",
    },
    {
      type: "p",
      text: "Neeche har row ek panchang din hai. Muhurat window, nakshatra aur tithi Drik Panchang ke New Delhi figures hain. Jahan window aadhi raat paar karti hai, wahan khatam hone ka time bracket mein agli calendar tarikh ke saath likha gaya hai — panchang ka din sooryoday se agle sooryoday tak chalta hai, isliye bhor 4 baje ki window pichhle din ke khaate mein aati hai. 23 April par do alag window hain, semicolon se alag karke dikhayi gayi hain.",
    },
    {
      type: "table",
      head: ["Tarikh", "Din", "Muhurat (Drik, New Delhi)", "Nakshatra", "Tithi"],
      rows: [
        ["18 Apr", "Sunday", "06:05 AM to 09:58 PM", "Uttara Phalguni", "Dwadashi, Trayodashi"],
        ["19 Apr", "Monday", "07:44 PM to 04:40 AM (20 Apr)", "Hasta", "Chaturdashi"],
        ["21 Apr", "Wednesday", "04:10 PM to 04:43 AM (22 Apr)", "Swati", "Pratipada, Dwitiya"],
        ["23 Apr", "Friday", "02:13 PM to 03:53 PM; 04:20 AM to 05:47 AM (24 Apr)", "Anuradha", "Tritiya / Chaturthi"],
        ["24 Apr", "Saturday", "05:47 AM to 06:56 AM", "Anuradha", "Chaturthi"],
        ["25 Apr", "Sunday", "03:35 PM to 05:45 AM (26 Apr)", "Mula", "Panchami"],
        ["26 Apr", "Monday", "05:45 AM to 11:29 AM", "Mula", "Panchami, Shashthi"],
        ["27 Apr", "Tuesday", "11:13 PM to 05:43 AM (28 Apr)", "Uttara Ashadha", "Saptami"],
        ["28 Apr", "Wednesday", "05:43 AM to 05:30 PM", "Uttara Ashadha", "Saptami, Ashtami"],
      ],
    },
    {
      type: "p",
      text: "Card chhapwaane se pehle yeh farak saaf kar lein. 27 April ki listing ka matlab hai Tuesday raat 11:13 baje se Wednesday subah 05:43 tak — card par tarikh 27 April hi jaati hai, par mehmaan Wednesday ki bhor mein phere dekhenge. Isi tarah 19 April ki window 20 April ki subah 04:40 par khatam hoti hai, aur 21 April ki 22 April ki subah 04:43 par. Parivaar ko yeh pehle se batana zaroori hai, warna log galat raat ko taiyaar ho jaate hain.",
    },
    {
      type: "h2",
      text: "Nau windows: ek ghante se lekar poore din tak",
    },
    {
      type: "p",
      text: "April ki nau dates ek jaisi bilkul nahi hain. Ek taraf 18 April hai jisme poora din ujaale mein khula padta hai, doosri taraf 24 April jisme ek ghanta nau minute milta hai — aur dono par wahi vidhi nahi ho sakti. Kanyadaan aur pheron ke liye purohit ko ek lamba, bina kate hue block chahiye hota hai, isliye lambai dekhe bina hall book karna is mahine mein sabse bada jokhim hai. Nau dinon ka hisaab Drik ke New Delhi aankdon par naapa gaya hai:",
    },
    {
      type: "ul",
      items: [
        "18 April (Sunday) — April ki sabse lambi aur sabse aasaan window, lagbhag 15 ghante 53 minute, subah 06:05 se raat 09:58 tak. Uttara Phalguni nakshatra mein. Din ki shaadi ho ya shaam ki baraat aur raat ke phere, dono poore aaraam se is window mein aa jaate hain. Season ki pehli tarikh hone ke saath weekend bhi hai, isliye is din par demand sabse zyada rehti hai.",
        "19 April (Monday) — lagbhag 8 ghante 56 minute, raat 07:44 se 20 April ki bhor 04:40 tak. Hasta nakshatra mein. Shaam ki baraat aur raat ke pheron wala classic pattern isi din theek baithta hai.",
        "21 April (Wednesday) — lagbhag 12 ghante 33 minute, shaam 04:10 se 22 April ki bhor 04:43 tak. Swati nakshatra mein. Dopahar baad se raat tak khuli window, jisme lambi rasmein bhi fit ho jaati hain.",
        "23 April (Friday) — do chhoti window. Pehli dopahar 02:13 se 03:53 tak (lagbhag 1 ghanta 40 minute), doosri 24 April ki bhor 04:20 se 05:47 tak (lagbhag 1 ghanta 27 minute). Dono mein se koi bhi akeli poori vidhi ke liye chhoti padti hai, isliye pandit se pehle hi poochh lein ki us samay mein kaunsi rasm hogi.",
        "24 April (Saturday) — April ki sabse chhoti window, sirf 1 ghanta 9 minute, subah 05:47 se 06:56 tak. Anuradha nakshatra mein. Weekend zaroor hai, par window itni chhoti hai ki poora programme usme nahi aata.",
        "25 April (Sunday) — lagbhag 14 ghante 10 minute, dopahar 03:35 se 26 April ki subah 05:45 tak. Mula nakshatra mein. 18 April ke baad mahine ki doosri sabse aaraam wali date, aur weekend par bhi.",
        "26 April (Monday) — lagbhag 5 ghante 44 minute, subah 05:45 se dopahar 11:29 tak. Mula nakshatra mein. Subah ki shaadi ke liye seedha option; shaam ki baraat is window mein nahi aayegi.",
        "27 April (Tuesday) — lagbhag 6 ghante 30 minute, raat 11:13 se 28 April ki subah 05:43 tak. Uttara Ashadha nakshatra mein, bhor ke pheron ke liye.",
        "28 April (Wednesday) — lagbhag 11 ghante 47 minute, subah 05:43 se shaam 05:30 tak. Uttara Ashadha nakshatra mein. Din bhar ki shaadi ke liye mahine ka sabse khula option, par shaam 05:30 ke baad window band ho jaati hai.",
      ],
    },
    {
      type: "p",
      text: "Teen jodiyon par alag se dhyaan dein, kyunki unki do listings asal mein ek hi lagataar window banati hain. 23 April ki doosri window (04:20 AM) seedhe 24 April wali window (05:47 AM se 06:56 AM) se jud jaati hai, yani Saturday 24 April ki subah 04:20 se 06:56 tak lagbhag 2 ghante 36 minute ka ek hi block milta hai. 25 aur 26 April mila kar Sunday dopahar 03:35 se Monday subah 11:29 tak lagbhag 19 ghante 54 minute ka block banta hai — mahine ka sabse bada stretch. Aur 27 aur 28 April mila kar Tuesday raat 11:13 se Wednesday shaam 05:30 tak lagbhag 18 ghante 17 minute milte hain. Jin gharon mein rasmein do dinon mein baantni hain, unke liye yahi teen jodiyan sabse kaam ki hain.",
    },
    {
      type: "h2",
      text: "1 se 17 April tak koi tarikh kyun nahi? Kharmas aur Mesha Sankranti",
    },
    {
      type: "p",
      text: "April ki list 18 tarikh se shuru hone ki pehli wajah Kharmas hai. Surya 15 March 2027 ko subah 07:04 AM par Meen rashi mein jaata hai aur 14 April 2027 ko dopahar 03:33 PM tak wahin rehta hai. Meen Brihaspati (Guru) ki rashi hai, aur jab Surya Guru ki rashi mein hota hai to us saur maas ko North India mein Kharmas kehte hain — panchang us poore daur mein vivah muhurat nahi deta. Isi wajah se Drik 1 se 13 April tak har din par 'Prohibited Solar month' likhta hai, aur 14 April par 'Day partially overlaps with Prohibited Solar month', kyunki us din Sankranti ka moment dopahar mein aata hai. Kharmas ke niyam — kya ruk jaata hai aur kya nahi — [Kharmas 2026](/blog/kharmas-2026) guide mein detail se hain; wahi niyam Meena Kharmas par bhi lagte hain.",
    },
    {
      type: "p",
      text: "Doosri wajah yeh hai ki Kharmas khatam hone ka matlab apne aap muhurat nahi hota. Vivah muhurat ke liye nakshatra, tithi, yoga aur karana — sab ek saath theek hone chahiye, aur ek bhi check fail ho to woh din list se bahar. Mesha Sankranti ke turant baad ke teen din isi tarah kat jaate hain, aur mahine ke aakhir mein do din aur. Drik har rejected din ke saath wajah deta hai:",
    },
    {
      type: "table",
      head: ["Tarikh", "Drik Panchang ki wajah"],
      rows: [
        ["1 se 13 Apr", "Prohibited solar month — poora Meena Kharmas"],
        ["14 Apr", "Din ka ek hissa prohibited saur maas mein chala jaata hai (Mesha Sankranti 03:33 PM)"],
        ["15 Apr", "Shubh nakshatra uplabdh nahi"],
        ["16 aur 17 Apr", "Prohibited karana"],
        ["20 aur 22 Apr", "Prohibited yoga"],
        ["29 aur 30 Apr", "Shubh nakshatra uplabdh nahi"],
      ],
    },
    {
      type: "p",
      text: "Is table se do cheezein saaf hoti hain. Pehli: 20 aur 22 April par nakshatra theek hai — 19 April ki window 20 April ki bhor tak aur 21 April ki window 22 April ki bhor tak chalti hai — par un dono dinon ka yoga ashubh hai, isliye woh alag se list mein nahi aate. Doosri: mahine ke aakhir mein 29 aur 30 April par Chandrama shubh nakshatron se nikal jaata hai, isliye April ki aakhri shaadi ki tarikh 28 April hai aur agla muhurat May mein aata hai.",
    },
    {
      type: "h2",
      text: "Weekend ya weekday: 9 mein se kiske liye kaunsi date",
    },
    {
      type: "p",
      text: "April 2027 ki list ka sabse bada practical faayda yeh hai ki isme teen weekend dates hain — March mein sirf ek thi. Par teeno ka character alag hai:",
    },
    {
      type: "ul",
      items: [
        "Sunday 18 April — mahine ki sabse lambi window (06:05 AM se 09:58 PM) aur poori din ke ujaale mein. Door se aane wale mehmaanon ke liye sabse aasaan date, kyunki Saturday ko safar aur Monday ko wapsi ho jaati hai. Yahi wajah hai ki is din hall, pandit aur caterer sabse pehle book hote hain.",
        "Saturday 24 April — weekend to hai, par window subah 05:47 se 06:56 tak hai, sirf 1 ghanta 9 minute. Pichhli raat wali 23 April ki window jodein to 04:20 AM se shuruaat ho jaati hai, phir bhi poora programme bhor mein hi hoga. Tabhi chunein jab parivaar subah ki chhoti, saadi rasm chahta ho.",
        "Sunday 25 April — dopahar 03:35 se shuru hokar raat bhar chalti hai aur Monday subah 11:29 tak khuli rehti hai. Shaam ki baraat aur raat ke pheron ke liye April ka sabse aaraam wala weekend option, bas mehmaanon ko Monday subah tak rukna pad sakta hai.",
      ],
    },
    {
      type: "p",
      text: "Weekday dates ko bhi pehle se khaarij mat kijiye. 28 April (Wednesday) poori subah se shaam 05:30 tak khuli hai aur din ki shaadi ke liye 18 April ke baad sabse seedha option hai. 21 April (Wednesday) shaam se raat tak chalti hai. Aur agar aapke yahan rasmein do dinon mein hoti hain, to 25-26 April ya 27-28 April ka jod ek weekend date se zyada samay de deta hai.",
    },
    {
      type: "h2",
      text: "Din ke phere, raat ke phere aur aadhi raat paar karti window",
    },
    {
      type: "p",
      text: "Muhurat ki window din ke jis hisse mein padti hai, usi se poora programme banta hai. April 2027 ki nau tarikhein teen saaf tarah ki hain:",
    },
    {
      type: "ul",
      items: [
        "Poore din wali window — 18 April (06:05 AM se 09:58 PM) aur 28 April (05:43 AM se 05:30 PM). Inme haldi, baraat aur phere sab ek hi din mein aa jaate hain.",
        "Shaam se raat tak chalne wali window — 19, 21 aur 25 April. Baraat shaam ko nikalti hai aur phere raat ya bhor mein hote hain. Yeh North India ka sabse aam pattern hai.",
        "Sirf subah ya bhor wali window — 23, 24, 26 aur 27 April. Inme mehmaanon ko ek raat pehle aana padta hai, aur catering ka plan bhi alag hota hai.",
      ],
    },
    {
      type: "p",
      text: "Aadhi raat paar karti window ko padhne ka niyam ek hi hai: panchang ka din sooryoday se agle sooryoday tak chalta hai, isliye 12 baje raat ke baad ka time usi pichhle panchang din ka hissa hai, par clock par woh agli calendar tarikh hoti hai. Card, invitation aur hall booking clock ki tarikh par chalti hai, panchang ki nahi. Sabse surakshit tarika yeh hai ki card par dono likh dein — 'Tuesday 27 April, raat 11:13 baje se' — taaki kisi ko shak na rahe.",
    },
    {
      type: "h2",
      text: "Yeh list kaise bani: source aur cross-check",
    },
    {
      type: "p",
      text: "Zyaadatar wedding-date pages ek panchang copy karke use final bana dete hain. Is page ki har timing kahan se aayi, woh saaf likha hai:",
    },
    {
      type: "ul",
      items: [
        "Har timing Drik Panchang (drikpanchang.com) ke '2027 Hindu Marriage Dates with Muhurat' page se li gayi hai, New Delhi par set karke. Yeh April 2027 ke liye 9 shubh din deta hai aur har rejected din ke saamne wajah bhi likhta hai (prohibited solar month, prohibited karana, prohibited yoga, ya shubh nakshatra ka na milna). 14 December 2026 ko dobara padha gaya.",
        "Cross-check ke liye yahi 9 tarikhein, wahi nakshatra aur wahi tithi hamare saal wale page [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) ki April table mein bhi hain. Us page par sirf woh dates rakhi gayi hain jin par Drik Panchang aur GaneshaSpeaks dono sehmat hain — April mein aisi koi date nahi hai jo sirf ek list par ho.",
        "Mesha Sankranti ka moment do jagah se milaaya gaya: Drik Panchang 14 April 2027 ko dopahar 03:33 PM deta hai (New Delhi), aur ProKerala wahi moment 03:23 PM batata hai. Tarikh par dono sehmat hain, aur dono ke hisaab se Kharmas usi dopahar khatam hota hai.",
      ],
    },
    {
      type: "p",
      text: "Ek convention note, kyunki isse list badal jaati hai: yeh ek North Indian, Purnimant list hai aur sirf panchang shuddhi karti hai. Yeh tithi, nakshatra, yoga, karana aur saur maas dekhti hai — lagna shuddhi nahi karti, aur ladka-ladki ki kundli ke baare mein isse kuch pata nahi chalta. Tamil, Bengali, Marathi aur Mithila panchang apne niyam lagaate hain aur unki April list alag ho sakti hai. Panchang ki websites apne page bina soochna ke badal bhi deti hain, isliye hall pakka karne se pehle source ek baar aur dekh lena chahiye.",
    },
    {
      type: "h2",
      text: "Gyaarah din mein nau shaadiyan: booking ki race",
    },
    {
      type: "p",
      text: "April ka asli dabaav ginti se nahi, ghanepan se aata hai. Nau tarikh gyaarah dinon mein baithi hain, yani ek hi ilaake ke hall, purohit, caterer aur band us hafte ek saath bik jaate hain. Season chaar hafte band rehne ke baad khulta hai, isliye jin gharon ne March mein date nahi pakdi thi, woh sab bhi isi khidki par aate hain. Faisla usi kram se nikalta hai, par is mahine mein backup date rakhna lagbhag zaroori hai.",
    },
    {
      type: "ul",
      items: [
        "Milan se shuruaat karein. Dono ki janam detail [free kundli matching](/matching) mein daalkar aath kooton ka breakdown nikaalein. Kam score ko faisla mat samjhiye — bands aur parihar [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) mein khol kar rakhe gaye hain.",
        "Manglik ki ginti aath kooton se bahar hoti hai, isliye [Manglik check](/manglik) dono ke liye alag se chalana padta hai.",
        "Vidhi ke hisaab se chhantein. Dopahar ki shaadi: 18 aur 28 April. Shaam se raat tak ke phere: 19, 21 aur 25 April. Subah ya bhor ki chhoti rasm: 23, 24, 26 aur 27 April.",
        "Mehmaanon ki chhutti ka hisaab bhi lagaayein. Weekend sirf 18, 24 aur 25 April par aata hai, aur 24 April ki window itni tang hai ki weekend hona bhi kaam nahi aata.",
        "Rasmein do dinon mein hain to jod uthaaiye — 25-26 April aur 27-28 April lagataar lambi window dete hain.",
        "Apne shehar ka time alag se nikalwayein, khaas kar bhor waali dates par — yahan sab kuch New Delhi ke sooryoday par tika hai.",
        "Ek nahi, do tarikh purohit ke saamne rakhein. Is mahine pehli pasand ka hall na milna aam baat hai, aur lagna shuddhi ke baad bhi date khisak sakti hai.",
      ],
    },
    {
      type: "h2",
      text: "Season khulte hi booking: pehle milan, phir paisa",
    },
    {
      type: "p",
      text: "Season khulne ki jaldbaazi mein kram ulta ho jaata hai: advance pehle, kundli baad mein. Phir agar Nadi ya Bhakoot zero par nikle ya Manglik ka sawaal khada ho jaaye, to gyaarah din ki tangi mein doosri date dhoondhna aasaan nahi rehta. [Kundli matching](/matching) mein paanch minute lagte hain, aur dono ki [free kundli](/kundli) bhi saath bana lena behtar hai — purohit ke saamne baat tezi se aage badhti hai.",
    },
    {
      type: "p",
      text: "Ghar bhi naya le rahe hain to dhyaan rahe ki griha pravesh ka hisaab alag chalta hai — usme chandra maas bhi dekha jaata hai. April 2027 mein griha pravesh ka sirf ek din hai, 1 April, aur woh bhi Kharmas ke andar padta hai; poori list [Griha Pravesh Muhurat 2027](/blog/griha-pravesh-muhurat-2027) mein hai. Yani shaadi April ke aakhir mein ho sakti hai, par naye ghar mein pravesh ke liye May ki tarikhein dekhni padengi.",
    },
    {
      type: "h2",
      text: "Chhah galtiyan jo season khulte hi hoti hain",
    },
    {
      type: "ul",
      items: [
        "Ek almanac se tarikh aur doosre se ghadi uthaa lena. Is page ki table poori tarah Drik ke New Delhi aankdon par bani hai.",
        "23, 24 aur 27 April ki bhor waali windows ko agle calendar din ke naam par chhapwa dena, jabki panchang ka din sooryoday se ginnaa jaata hai.",
        "1 se 17 April mein se koi din khud 'achha' maan lena, yeh soch kar ki Kharmas to 14 April ko khatam ho hi gaya. 15, 16 aur 17 April par panchang ko nakshatra aur karana nahi milte.",
        "24 April ke ek ghante nau minute mein poori vidhi thoons dena.",
        "Bina backup date ke gyaarah din ki bheed mein utar jaana; pehli pasand ka hall is hafte aksar pehle hi bik chuka hota hai.",
        "Lagna shuddhi se pehle hi caterer aur band ka token bhar dena, jabki uske baad tarikh aage-peeche ho sakti hai.",
      ],
    },
    {
      type: "h2",
      text: "Bhor wali windows aur shehar ka sooryoday",
    },
    {
      type: "p",
      text: "April ki aadhi list bhor ke aas-paas khulti ya band hoti hai — 23 April ki doosri window 04:20 par shuru hoti hai, 24 April ki 06:56 par khatam, aur 28 April ki 05:43 se chalti hai. Yeh saare kinare sooryoday se bandhe hain, aur sooryoday hi woh cheez hai jo shehar badalne par sabse pehle khisakti hai. Isliye is mahine Delhi ka time apne shehar mein utha lena sirf approximation nahi, galti ban jaata hai.",
    },
    {
      type: "ul",
      items: [
        "Yeh saare aankde raajdhani ke sooryoday par khade hain — aur sooryoday hi woh cheez hai jo shehar badalte hi sabse pehle sarakti hai.",
        "Tarikh poore ilaake mein apni jagah rehti hai. Jo badalta hai woh ghadi ka number hai, aur wahi apne shehar ke liye poochhna hota hai.",
        "Mesha Sankranti ka moment, 14 April dopahar 03:33, poore desh ke liye ek hi hai; woh aakash ki ghatna hai. Par usse aage ki saari windows sooryoday par tiki hain, aur wahi shehar ke saath sarakta hai.",
        "Videsh mein shaadi ho to IST ke number wahan chalte hi nahi; muhurat us mulk ke time zone par dobara banwana padta hai.",
        "Ek panchang poore mohalle ke liye chalta hai, par kundli har jodi ki alag hoti hai. Uska koi shortcut nahi hai.",
      ],
    },
    {
      type: "h2",
      text: "April ke baad: May aur June 2027",
    },
    {
      type: "p",
      text: "April ke aakhir se season poori raftaar pakad leta hai. May 2027 saal ka sabse khula mahina hai jisme 18 tarikh hain, aur 9 May ko Akshaya Tritiya bhi usi list mein hai. June mein 16 tarikh hain. Yani agar April ki nau mein se koi date fit nahi baith rahi, to agle do mahine mein choice kaafi zyada hai. Baaki mahinon ki tarikhein ek hi jagah [Vivah Muhurat 2027](/blog/vivah-muhurat-2027) par mil jaati hain.",
    },
    {
      type: "p",
      text: "Practical salaah: April ki dates 18 se 28 ke beech ghani baithi hain, isliye ek hi hafte mein hall, pandit, caterer aur band par dabaav zyada rehta hai. Agar aap 18 ya 25 April soch rahe hain, to booking jitni jaldi ho sake kar lein, aur ek backup date (jaise 21 ya 28 April) saath mein shortlist rakhein.",
    },
    {
      type: "h2",
      text: "Samet kar ek jagah",
    },
    {
      type: "p",
      text: "April woh mahina hai jisme season chaar hafte band rehne ke baad dobara khulta hai, aur poori list gyaarah dinon mein simti hui hai: 18, 19, 21, 23, 24, 25, 26, 27 aur 28 April. Meena Kharmas 14 April tak chalta hai, aur 15 se 17 April par nakshatra aur karana ki shart poori nahi hoti, isliye pehli tarikh Sunday 18 April ban jaati hai — jo mahine ki sabse khuli window bhi hai. Sabse tang 24 April hai, sirf ek ghanta nau minute. Weekend teen baar aata hai, par unme se do ki window seedhi nahi hai. Is mahine ki do khaas saawdhaaniyan: aadhi raat paar karti windows ko card par theek likhna, aur gyaarah din ki bheed mein ek backup date rakhna. Panchang sirf din shuddh karta hai, lagna nahi — isliye [kundli milan](/matching) pehle, shortlist baad mein, aur advance purohit ki haan ke baad.",
    },
  ],
  faqs: [
    {
      q: "April 2027 mein shaadi ki kitni shubh tarikh hain?",
      a: "9 tarikh — 18, 19, 21, 23, 24, 25, 26, 27 aur 28 April (Drik Panchang, New Delhi). Saari tarikhein mahine ke aakhri do hafton mein hain, kyunki 1 se 14 April tak Meena Kharmas chalta hai aur 15 se 17 April par panchang ki shart poori nahi hoti.",
    },
    {
      q: "April 2027 mein shaadi ki pehli tarikh kaunsi hai?",
      a: "Sunday 18 April 2027, jiska muhurat subah 06:05 AM se raat 09:58 PM tak hai (Drik, New Delhi), Uttara Phalguni nakshatra aur Dwadashi-Trayodashi tithi mein. Yeh April ki sabse lambi window bhi hai — lagbhag 15 ghante 53 minute.",
    },
    {
      q: "18 April se pehle April mein koi shaadi ki tarikh kyun nahi hai?",
      a: "Do wajah hain. 1 se 14 April tak Surya Meen rashi mein hai, yani Meena Kharmas, aur is saur maas mein North Indian panchang vivah muhurat nahi dete. Kharmas 14 April ko dopahar 03:33 PM par Mesha Sankranti ke saath khatam hota hai, par 15 April par shubh nakshatra nahi milta aur 16-17 April par karana ashubh hai. Isliye pehli tarikh 18 April ban jaati hai.",
    },
    {
      q: "Kya 14 April 2027 ko shaadi ho sakti hai?",
      a: "Nahi. Us din Surya dopahar 03:33 PM par Meen se Mesh rashi mein jaata hai, isliye Drik Panchang 14 April par likhta hai ki din ka ek hissa prohibited saur maas mein aata hai, aur us din koi vivah muhurat nahi deta. 14 April ko Mesha Sankranti ki pooja aur daan par koi rok nahi hai — rok sirf vivah jaise sanskaron par hai.",
    },
    {
      q: "April 2027 mein weekend par shaadi ki kaunsi tarikh best hai?",
      a: "Sunday 18 April. Uski window subah 06:05 se raat 09:58 tak hai, yani poora din khula hai, aur mehmaan Saturday ko aakar Monday ko laut sakte hain. Doosra achha weekend option Sunday 25 April hai (dopahar 03:35 se 26 April subah 05:45 tak). Saturday 24 April bhi weekend par hai, par uski window sirf subah 05:47 se 06:56 tak hai.",
    },
    {
      q: "Raat ya bhor ka muhurat kaise padhein — jaise 27 April, 11:13 PM se 05:43 AM?",
      a: "Panchang ka din sooryoday se agle sooryoday tak chalta hai, isliye aadhi raat ke baad ka samay usi pichhle panchang din ka hissa maana jaata hai. Yani 27 April ki listing ka matlab hai Tuesday raat 11:13 baje se Wednesday 28 April ki subah 05:43 baje tak. Card par clock ki tarikh aur time dono likh dein, taaki mehmaanon ko confusion na ho.",
    },
    {
      q: "Muhurat mil gaya to kya gun milan phir bhi zaroori hai?",
      a: "Haan. Yeh list panchang shuddhi hai — isme tithi, nakshatra, yoga, karana aur saur maas dekhe jaate hain, lekin na lagna shuddhi hoti hai aur na ladka-ladki ki kundli. Isliye date shortlist karne se pehle [kundli matching](/matching) karein, [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) padh lein, aur final tarikh apne purohit se confirm karwayein.",
    },
    {
      q: "Kya April ki yeh windows mere shehar mein bhi wahi rahengi?",
      a: "Din wahi rehta hai; khisakta sirf ghadi ka time hai. Yahan ke aankde New Delhi ke sooryoday par tike hain, aur sooryoday shehar ke saath khisakta hai. 24 April par window sirf ek ghanta nau minute ki hai, isliye wahan yeh farak sabse zyada maayne rakhta hai — apne shehar ka time aur lagna shuddhi dono purohit se karwa lein.",
    },
  ],
};

const vedicMoonSignChandraRashi: Post = {
  slug: "vedic-moon-sign-chandra-rashi",
  title: "Vedic Moon Sign: Chandra Rashi Explained",
  h1: "Vedic Moon Sign (Chandra Rashi): What It Is, How It Differs from Sun Sign and Lagna, and Why Matching and Dasha Use It",
  description:
    "Chandra Rashi is your Vedic moon sign — not the Western sun sign. See how it differs from lagna, how birth details find it, and why gun milan and dasha use it.",
  keyword: "vedic moon sign chandra rashi",
  published: "2026-12-23",
  updated: "2026-12-23",
  shortAnswer: {
    heading: "Short answer: what is Chandra Rashi?",
    text: "Chandra Rashi is the sidereal (Vedic) sign the Moon occupied at your birth. In India this is usually what people mean by “meri rashi”: rashifal, Ashtakoot gun milan and Sade Sati are read from it. It is not your Western sun sign, and it is not your Lagna (ascendant). You find it from birth date, time and place; for the step-by-step method see [rashi kaise pata kare](/blog/rashi-kaise-pata-kare), or check in seconds with the free [Vedic moon sign calculator](/moon-sign).",
  },
  intro:
    "Agar aapne kabhi magazine ka “star sign” aur pandit ji ki “rashi” milayi ho, to farak clear hoga — dono aksar match nahi karte. Yeh English guide Chandra Rashi (the Vedic moon sign) ko samjhati hai: what it is, how it differs from the Western sun sign and from Lagna, how birth date, time and place reveal it, and why kundli matching and Vimshottari dasha both start from the Moon. Calm, practical framing — no fear language, and no puja or gemstone pitches. Sidereal zodiac with the Lahiri ayanamsa, the system Indian panchangs use.",
  body: [
    { type: "h2", text: "What Chandra Rashi actually is" },
    {
      type: "p",
      text: "In Jyotish, Chandra Rashi is simply the zodiac sign that held the Moon at the moment you were born. The Moon moves through one rashi in roughly two and a quarter days, so your moon sign is a birth fact, not a personality quiz you pick from a date range in a newspaper.",
    },
    {
      type: "p",
      text: "Classical Indian practice treats the Moon as the karaka of the mind (manas), emotional weather and daily comfort. That is why gochar (transit) rashifal in India is almost always cast from the Moon, and why family forms that ask for “rashi” almost always mean Chandra Rashi — not the tropical sun sign printed next to your birthday on a Western app.",
    },
    {
      type: "p",
      text: "Chandra Rashi sits in the sidereal (nirayana) zodiac. Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa, the same reference most Indian panchangs and kundli software share. That choice is what keeps a Vedic moon sign aligned with the chart your family purohit is likely to use.",
    },

    { type: "h2", text: "Chandra Rashi vs Western sun sign vs Lagna" },
    {
      type: "p",
      text: "Three labels get mixed up online. Keeping them separate saves a lot of wrong-rashi reading:",
    },
    {
      type: "table",
      head: ["Label", "What it marks", "What people usually use it for"],
      rows: [
        [
          "Chandra Rashi (Vedic moon sign)",
          "Sidereal sign of the Moon at birth",
          "Indian rashifal, gun milan, Sade Sati, naamakshar from birth nakshatra",
        ],
        [
          "Western sun sign",
          "Tropical sign of the Sun at birth",
          "Magazine horoscopes and many global astrology apps",
        ],
        [
          "Lagna (ascendant)",
          "Sidereal sign rising on the eastern horizon at birth",
          "The 12 houses of the kundli; needs a reliable birth time",
        ],
      ],
    },
    {
      type: "p",
      text: "The Western sun sign and the Vedic Moon sign answer different questions. The sun sign follows the tropical zodiac; Chandra Rashi follows the sidereal zodiac and tracks the Moon, not the Sun. Ayanamsa (today roughly twenty-four degrees) shifts the tropical and sidereal frames, so even a Vedic Surya rashi often sits one sign behind a tropical sun sign — and your Moon can be in any of the twelve rashis on a given birthday.",
    },
    {
      type: "p",
      text: "Lagna is a third layer. It turns about every two hours, so house cusps and Lagna itself change quickly. Career, body and “how life shows up outwardly” are often read from Lagna; mood, matching and many transit shortcuts stay with the Moon. You need both for a full kundli — but when someone in India says “batao meri rashi”, they almost always want Chandra Rashi.",
    },
    {
      type: "p",
      text: "Naam rashi (from the first letter of a name) is a fourth, separate idea. It only matches the birth Moon when the name was truly chosen from the janm nakshatra’s akshar. Modern names chosen for preference often diverge — another reason birth details beat guesswork.",
    },

    { type: "h2", text: "How birth date, time and place find your moon sign" },
    {
      type: "p",
      text: "Astronomically, the engine needs three inputs: the calendar date of birth, the clock time at that place, and the geographic coordinates (so the software can convert local civil time to a precise instant). From that instant it places the Moon in the sidereal zodiac and reads off the rashi, nakshatra and pada.",
    },
    {
      type: "ul",
      items: [
        "Date alone is sometimes enough: if the Moon stayed inside one rashi for the whole local day, morning and night births share the same Chandra Rashi.",
        "On a day the Moon changes sign, morning and evening births can differ — that is when birth time matters most for the rashi itself.",
        "Nakshatra flips faster than rashi (often within a day), and Lagna flips every couple of hours — both need a trustworthy time for a full chart.",
        "Place matters because time zones and historical offsets differ; use the birth city, not where you live now.",
      ],
    },
    {
      type: "p",
      text: "If you want the practical checklist — documents to check, how to test a missing time with a midnight-to-midnight range, and why newspaper signs disagree — use the Hindi/Hinglish walkthrough [rashi kaise pata kare](/blog/rashi-kaise-pata-kare). To see your own result without doing the arithmetic by hand, open the free [Vedic moon sign calculator](/moon-sign); for Lagna, dasha and the full planetary table, generate a [free janam kundli](/kundli).",
    },

    { type: "h2", text: "Why kundli matching starts from the Moon" },
    {
      type: "p",
      text: "Ashtakoot gun milan scores thirty-six gun across eight koots. Every one of those koots is derived from the bride’s and groom’s Chandra Rashi and birth nakshatra — not from their sun signs. Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot and Nadi all sit on that lunar pair.",
    },
    {
      type: "p",
      text: "That is why a wrong moon sign quietly breaks the whole score: Bhakoot and Nadi in particular can flip from full points to zero if either person’s Chandra Rashi or nakshatra is misstated. Families that only know a naam akshar or a Western sun sign are not matching the same data a classical milan expects.",
    },
    {
      type: "p",
      text: "Gun milan is also not the whole marriage picture. Manglik checks and the seventh-house story need the wider chart, and many families still ask a purohit to weigh dasha timing before locking a date. For the score itself, though, the Moon is the doorway — try a free [kundli matching](/matching) run once both moon signs and nakshatras are confirmed, and read [kundli milan online free](/blog/kundli-milan-online-free) or [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) for how the thirty-six gun are usually read.",
    },

    { type: "h2", text: "Why Vimshottari dasha also begins with the Moon" },
    {
      type: "p",
      text: "Vimshottari is the 120-year dasha scheme most North Indian charts use. Your opening mahadasha is fixed by the Moon’s birth nakshatra, not by the sun sign and not by Lagna. The portion of that nakshatra the Moon had already crossed at birth becomes the “balance” of the first mahadasha; after that balance ends, the fixed planetary order continues.",
    },
    {
      type: "p",
      text: "So Chandra Rashi and nakshatra do two jobs at once in timing work: the rashi frames many transit (gochar) shortcuts from the Moon, and the nakshatra sets which dasha clock you are born inside. If the moon sign or nakshatra is wrong, both the matching score and the dasha timeline shift. The arithmetic — balance, antardasha lengths and a full worked example — is in [Vimshottari mahadasha](/blog/vimshottari-mahadasha); your [free kundli](/kundli) prints the timeline once the birth data is set.",
    },

    { type: "h2", text: "A calm way to use your moon sign" },
    {
      type: "ul",
      items: [
        "Confirm Chandra Rashi and nakshatra from birth details before you trust a rashifal column or a milan printout.",
        "Read Indian monthlies and yearbooks from the Moon; keep Western sun-sign columns as a separate, tropical language.",
        "Use Lagna when you care about houses, career patterning and body significations — after the birth time is reliable.",
        "Treat gun milan and dasha as structured traditional tools, not as fear triggers or sales funnels for remedies.",
      ],
    },
    {
      type: "p",
      text: "If a question about your chart is still open — career timing, a rishta score, a dasha window — ask it against the calculated chart with the [AI astrologer](/ai-astrologer) in Hindi or English. The model interprets engine output; it does not invent planetary positions.",
    },

    { type: "h2", text: "Disclaimer" },
    {
      type: "p",
      text: "Chandra Rashi is an astronomical placement: with correct birth data it is determinate. Interpretations of matching scores, dashas and transits are traditional guidance for reflection, not certainty, and not medical, legal, financial or psychological advice. Astrojanta does not sell gemstones, pujas or paid remedies.",
    },
  ],
  faqs: [
    {
      q: "What is Chandra Rashi in Vedic astrology?",
      a: "Chandra Rashi is the sidereal sign the Moon occupied at your birth. In India it is the usual meaning of “rashi” for rashifal, gun milan and Sade Sati.",
    },
    {
      q: "Is the Vedic moon sign the same as the Western sun sign?",
      a: "No. The Western sun sign uses the tropical zodiac and the Sun; Chandra Rashi uses the sidereal zodiac and the Moon. They often disagree, and that is expected.",
    },
    {
      q: "How is Chandra Rashi different from Lagna?",
      a: "Chandra Rashi is the Moon’s birth sign; Lagna is the sign rising at birth and sets the twelve houses. Matching and many transit shortcuts use the Moon; house-based reading needs Lagna and a good birth time.",
    },
    {
      q: "How do I find my Vedic moon sign from birth details?",
      a: "Enter birth date, time and place in the free [Vedic moon sign calculator](/moon-sign). For a detailed checklist when time is missing, follow [rashi kaise pata kare](/blog/rashi-kaise-pata-kare).",
    },
    {
      q: "Why does kundli matching need Chandra Rashi?",
      a: "Ashtakoot’s thirty-six gun are computed from both people’s Moon signs and nakshatras. A wrong moon sign can change Bhakoot, Nadi and the total score.",
    },
    {
      q: "Why does dasha depend on the Moon?",
      a: "In Vimshottari, the first mahadasha and its remaining balance come from the Moon’s birth nakshatra. That lunar starting point sets the whole 120-year sequence you are born into.",
    },
  ],
};

export const POSTS: Post[] = [
  vedicMoonSignChandraRashi,
  january2027Rashifal,
  february2027Rashifal,
  april2027ShaadiMuhurat,
  makarSankranti2027,
  march2027ShaadiMuhurat,
  kharmas2026,
  february2027ShaadiMuhurat,
  january2027ShaadiMuhurat,
  gunMilanByDateOfBirth,
  vashyaKoota,
  kundliSeShaadiKiUmar,
  taraKoota,
  grahaMaitri,
  yoniKoota,
  janmakshar,
  rashiKaisePataKare,
  mundanMuhurat2027,
  grihaPraveshMuhurat2027,
  grahan2027,
  naamSeGunMilan,
  sadeSati2027,
  saal2027KaisaRahega,
  vivahMuhurat2027,
  kitneGunMilneChahiye,
  ganaDosha,
  bhakootDosha,
  vimshottariMahadasha,
  nadiDosha,
  kaalSarpDosh,
  rashifal2027,
  shaniSadeSati2026,
  aiAstrologerFreeHindi,
  varnaKootaMeaning,
  manglikDoshaMeaning,
  kundliMilanOnlineFree,
  askAstrologerFree,
  aiKundliReader,
  freeAiKundli,
  mercuryRetrograde2026,
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
