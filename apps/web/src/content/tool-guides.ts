export type ToolGuide = {
  id: string;
  path: string;
  appName: string;
  heading: string;
  /** ISO date shown as a visible "Updated" line in the page header. Bump it when the copy changes. */
  updated: string;
  /**
   * Short answer-first block rendered above the long guide (visible copy, [text](/path) links allowed).
   * `paragraphs` holds any further copy that belongs under the same heading.
   */
  lead?: { heading: string; text: string; paragraphs?: string[] };
  /**
   * Paragraphs may contain [text](/path) inline links. `asH2` renders the section title as an H2.
   * An optional `table` is rendered after the paragraphs; its cells may contain inline links too.
   * `afterTable` paragraphs follow the table, for notes that only make sense once it has been read.
   */
  sections: {
    title: string;
    paragraphs: string[];
    asH2?: boolean;
    table?: { head: string[]; rows: string[][] };
    afterTable?: string[];
  }[];
  related: { href: string; label: string; text: string }[];
  /** Blog guides linked from the tool page (slugs from content/blog.ts). */
  guides?: { heading: string; intro: string; slugs: string[]; anchors?: Record<string, string> };
  faqs: { q: string; a: string }[];
};

export const kundliGuide: ToolGuide = {
  id: "kundli",
  path: "/kundli",
  appName: "Astrojanta Free Janam Kundli",
  heading: "What is a Janam Kundli?",
  updated: "2026-12-04",
  lead: {
    heading: "Janam kundli by date of birth: kaise banayein",
    text: "Janam kundli by date of birth kaise banayein: 1) janam tithi, 2) janam ka samay, 3) janam ki jagah daalein. Free kundli mein Lagna, Rashi, Nakshatra, Navamsa, dasha, Manglik aur Sade Sati dikhte hain, Hindi naamon ke saath. Kuch bhi save nahi hota jab tak aap khud save na karein.",
  },
  sections: [
    {
      title: "Your birth chart in Vedic astrology",
      paragraphs: [
        "A Janam Kundli (जन्म कुंडली), also called a birth chart or horoscope, is a map of where the Sun, Moon and planets were in the sky at the exact moment and place you were born. Vedic astrology (Jyotish) uses this map as the foundation for every reading — personality, career, marriage, health and the timing of life events.",
        "Unlike Western astrology, which uses the tropical zodiac tied to the seasons, Vedic astrology uses the sidereal zodiac tied to the fixed stars. The difference between the two is called the ayanamsa. Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa, the standard adopted by the Government of India and used by most Indian astrologers, so your Rashi and Lagna will usually be about one sign behind your Western sun sign.",
      ],
    },
    {
      title: "What you need to make an accurate Kundli",
      paragraphs: [
        "You need three things: date of birth, exact time of birth and place of birth. The date fixes the planets, the place gives the latitude, longitude and time zone, and the time decides the Lagna (ascendant) — the zodiac sign rising on the eastern horizon. The Lagna changes roughly every two hours, so even a 10–15 minute error can shift house positions. Use the time on your birth certificate or hospital record whenever possible.",
      ],
    },
    {
      title: "How to read the main parts of your Kundli",
      paragraphs: [
        "Lagna (Ascendant): the first house and the lens for the whole chart — body, temperament and overall direction in life. The remaining eleven houses (bhavas) follow in order, each ruling an area of life: wealth (2nd), siblings and courage (3rd), home and mother (4th), children and intellect (5th), health and competition (6th), marriage and partnership (7th), longevity and transformation (8th), fortune and dharma (9th), career (10th), gains (11th) and losses or moksha (12th).",
        "Rashi (Moon sign): the sign the Moon occupied at birth. Vedic astrology gives the Moon sign more weight than the Sun sign, and it is used for daily horoscopes, Sade Sati and Kundli matching. Your birth Nakshatra — one of 27 lunar mansions — refines this further.",
        "Grahas (planets): Vedic astrology uses nine grahas — Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn and the lunar nodes Rahu and Ketu. Their sign, house, and the houses they rule describe how each life area plays out.",
        "Divisional charts: the D1 (Rashi chart) is the main chart. The D9 Navamsa chart divides each sign into nine parts and is traditionally read for marriage, spouse and the inner strength of planets.",
        "Once your chart is on screen, read it in a fixed order rather than all at once: the house your question belongs to, that house's lord, the karaka planet, and then the dasha. [Kundli kaise padhein](/blog/ai-kundli-reader) runs that order end to end on a sample chart.",
      ],
    },
    {
      title: "Dasha: the timing system",
      paragraphs: [
        "Vimshottari dasha is a 120-year cycle of planetary periods. Your starting dasha is set by the Nakshatra of your Moon at birth, and each mahadasha (major period) is split into antardashas (sub-periods). Astrologers read the dasha running at any time together with transits to judge when events are likely. Your Kundli lists the dasha sequence with dates so you can see which period you are in now.",
        "If you want to check those dates yourself — or work out a period that falls years ahead — [mahadasha kaise nikalein](/blog/vimshottari-mahadasha) shows the dasha balance formula, the antardasha length grid and a full worked timeline.",
      ],
    },
    {
      title: "AI Kundli: read your chart with an AI astrologer",
      paragraphs: [
        "A chart full of degrees and houses is hard to read on your own. Astrojanta's AI Kundli adds a conversation layer: once your chart is ready, create a free account and ask the AI astrologer questions about it in English, Hindi or Hinglish — career, marriage, money, or which dasha you are running now. The AI only interprets the chart data calculated by our engine; it does not make up planetary positions, and it shows which houses and planets its answer is based on.",
        "Guests get 1 free Kundli per day without signing up (3 tries on the other chart tools). The AI chat needs a free account.",
      ],
    },
    {
      title: "Kundli in Hindi (कुंडली हिंदी में)",
      paragraphs: [
        "अपनी जन्म कुंडली मुफ़्त बनाने के लिए जन्म तिथि, जन्म का सही समय और जन्म स्थान डालें। आपको लग्न, राशि, नक्षत्र, ग्रहों की स्थिति, नवांश कुंडली और विंशोत्तरी दशा तुरंत मिल जाएगी। फिर एआई ज्योतिषी से हिंदी या हिंग्लिश में पूछें — जैसे “मेरी शादी कब होगी?” या “मेरा करियर कैसा रहेगा?”",
      ],
    },
  ],
  related: [
    {
      href: "/matching",
      label: "Kundli Matching (36 Gun Milan)",
      text: "compare two charts for marriage compatibility.",
    },
    { href: "/manglik", label: "Manglik Dosha Calculator", text: "check Mars placement from Lagna and Moon." },
    { href: "/moon-sign", label: "Moon Sign & Nakshatra Calculator", text: "find your Rashi, Nakshatra and pada." },
    { href: "/ai-astrologer", label: "AI Astrologer", text: "ask questions about your Kundli in Hindi or English." },
    {
      href: "/blog/free-ai-kundli-online",
      label: "Guide: how to make and read your Kundli with AI",
      text: "the 12 houses, step-by-step, and a Hindi section.",
    },
  ],
  guides: {
    heading: "Kundli padhne ke liye guides",
    intro: "Kundli ban gayi? Ab Lagna, dasha aur dosh ko step by step samjhein:",
    slugs: [
      "free-ai-kundli-online",
      "ai-kundli-reader",
      "vimshottari-mahadasha",
      "kundli-se-shaadi-ki-umar",
      "rashi-kaise-pata-kare",
      "kaal-sarp-dosh",
      "manglik-dosha-meaning",
      "shani-sade-sati-2026",
    ],
  },
  faqs: [
    {
      q: "Is this Janam Kundli really free?",
      a: "Yes. Generating your Kundli with Lagna, Rashi, Nakshatra, D1 and Navamsa charts, Vimshottari dasha, Manglik and Sade Sati check is free. Guests get 1 free Kundli per day (and 3 tries on the other chart tools) without signing up; the AI chat needs a free account, and Pro only adds more daily attempts.",
    },
    {
      q: "What is an AI Kundli?",
      a: "An AI Kundli is your calculated Vedic birth chart plus an AI astrologer that explains it. Astrojanta calculates the chart with an astronomical ephemeris and Lahiri ayanamsa; the AI then answers your questions about that chart in plain English, Hindi or Hinglish.",
    },
    {
      q: "What if I don't know my exact birth time?",
      a: "The planets' signs will mostly still be correct, but the Lagna and house positions can be wrong because the ascendant changes about every two hours. Use the most precise time you can find; a birth certificate or hospital record is best.",
    },
    {
      q: "Which ayanamsa does Astrojanta use?",
      a: "Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa with the sidereal zodiac, the standard used by most Indian astrologers and almanacs.",
    },
    {
      q: "What is the difference between Lagna and Rashi?",
      a: "Lagna is the sign rising on the eastern horizon at your birth and depends on birth time and place. Rashi is the sign the Moon was in. Both are important; Rashi is used for horoscopes and matching, Lagna for house-based readings.",
    },
    {
      q: "What is Navamsa (D9) used for?",
      a: "The Navamsa divides each sign into nine parts. It is traditionally read for marriage and spouse, and to judge how strong planets in the main D1 chart really are.",
    },
    {
      q: "Can I ask questions about my Kundli in Hindi?",
      a: "Yes. After creating your chart you can chat with the AI astrologer in English, Hindi or Hinglish about career, marriage, dasha and more.",
    },
  ],
};

export const matchingGuide: ToolGuide = {
  id: "matching",
  path: "/matching",
  appName: "Astrojanta Kundli Matching",
  heading: "How Kundli Matching (Ashtakoot Guna Milan) works",
  updated: "2026-12-07",
  lead: {
    heading: "Gun milan kya hai? (Ashtakoot milan, 36 gun)",
    text: "Gun milan kya hai? Ashtakoot milan mein ladke aur ladki ki Chandra rashi aur nakshatra se 8 koot ke kul 36 gun milaye jaate hain. Janam tithi, samay aur jagah daalkar free gun milan karein; result mein har koot ka score aur Nadi aur Bhakoot dosha ke flags dikhte hain.",
    paragraphs: [
      "Kundli matching, also called Gun Milan or Guna Milan (गुण मिलान), is the traditional Vedic method of checking marriage compatibility between two people. The most widely used system in North India is Ashtakoot — 'eight factors' — which compares the Moon sign (Rashi) and birth Nakshatra of the bride and groom and awards up to 36 points (gunas).",
      "Because it is based on the Moon, accurate birth date, time and place for both people matter. The Moon moves through a Nakshatra in about a day, so a wrong birth date or time can change the result.",
    ],
  },
  sections: [
    {
      title: "The 8 kootas and their points",
      paragraphs: [
        "The eight kootas and their maximum gun are fixed. Your result shows the score you actually got in each one, out of the maximum below.",
      ],
      table: {
        head: ["Koot", "Max gun", "What it compares"],
        rows: [
          ["Varna", "1", "Spiritual and ego compatibility, from the varna of each Moon sign"],
          ["Vashya", "2", "Mutual attraction and who influences whom"],
          ["Tara", "3", "Birth-star compatibility, counted from one nakshatra to the other"],
          ["Yoni", "4", "Physical compatibility, from the animal symbol of each nakshatra"],
          ["Graha Maitri", "5", "Mental wavelength: friendship between the two Moon-sign lords"],
          ["Gana", "6", "Temperament: Deva, Manushya or Rakshasa"],
          ["Bhakoot", "7", "Family welfare and finances, from the relative position of the Moon signs"],
          ["Nadi", "8", "Health and progeny, from the Adi, Madhya or Antya nadi"],
          ["Total", "36", "The full Ashtakoot score"],
        ],
      },
    },
    {
      title: "How many gunas should match?",
      paragraphs: [
        "By common convention the total is read in four bands. These are guidelines, not hard rules — an astrologer will also look at the full charts, the 7th house, Venus, the Navamsa and Manglik status.",
      ],
      table: {
        head: ["Gun out of 36", "How it is usually read"],
        rows: [
          [
            "Below 18",
            "Not recommended in classical practice; families usually look at the doshas and the full charts before going ahead",
          ],
          ["18–24", "Average or acceptable, especially when Nadi and Bhakoot are clear"],
          ["25–32", "Very good — the range most families are happy with"],
          ["33–36", "Excellent on paper, and rare; Manglik status and the 7th house are still checked"],
        ],
      },
    },
    {
      title: "Reading the score sensibly",
      paragraphs: [
        "Kitne gun milne chahiye? Poori detail [kitne gun milne chahiye](/blog/kitne-gun-milne-chahiye) guide mein hai.",
        "Nadi (8) and Bhakoot (7) carry 15 of the 36 points between them, so a zero in either drops the total sharply. That is why a 28-gun match with Nadi dosha can worry a pandit more than a 21-gun match with every koot clear — the band alone is never the whole answer.",
      ],
    },
    {
      title: "Nadi dosha and Bhakoot dosha",
      paragraphs: [
        "Nadi dosha occurs when both people have the same Nadi, giving 0 out of 8 points in that koota. Bhakoot dosha occurs when the Moon signs are in certain positions from each other (2/12, 6/8 or 5/9), giving 0 out of 7. Classical texts list exceptions (parihara) that can cancel these doshas, for example when the Moon-sign lords are the same or friends, or in some cases when the Nakshatras differ. Your matching report flags these doshas so you can discuss them in context.",
        "Kundli matching is one input among many. Compatibility, communication and shared values still matter most; treat the score as guidance rather than a verdict.",
        "Matching compares two charts. If the question is about one person — whether the marriage window is even open yet — that is read from the 7th house, Venus and Jupiter, the Navamsa and the dasha instead: see [kundli se shaadi ki umar](/blog/kundli-se-shaadi-ki-umar).",
        "Pehle milan, phir shaadi ki tareekh: gun milan ke baad muhurat dekhna ho to [vivah muhurat 2027](/blog/vivah-muhurat-2027) mein cited panchang ke hisaab se shubh tarikhein hain.",
      ],
    },
  ],
  related: [
    {
      href: "/manglik",
      label: "Manglik Dosha Calculator",
      text: "check both partners for Mangal dosha before matching.",
    },
    { href: "/kundli", label: "Free Janam Kundli", text: "see each partner's full birth chart and dasha." },
    {
      href: "/moon-sign",
      label: "Moon Sign & Nakshatra Calculator",
      text: "find the Rashi and Nakshatra used in matching.",
    },
    {
      href: "/blog/varna-koota-meaning",
      label: "Varna Koota Meaning",
      text: "the rashi-wise varna chart and how its 1 gun is scored.",
    },
    {
      href: "/blog/vashya-koota",
      label: "Vashya Koota",
      text: "the 5 rashi types and how the 2-gun Vashya score is calculated.",
    },
  ],
  guides: {
    heading: "Gun milan ke har koot ki detailed guide",
    intro: "Score dekh liya? Har koot ka matlab, dosha aur parihar yahan padhein:",
    slugs: [
      "kundli-milan-online-free",
      "gun-milan-by-date-of-birth",
      "kitne-gun-milne-chahiye",
      "nadi-dosha",
      "bhakoot-dosha",
      "gana-dosha",
      "graha-maitri",
      "yoni-koota",
      "varna-koota-meaning",
      "vashya-koota",
      "manglik-dosha-meaning",
      "naam-se-gun-milan",
      "janmakshar-matching",
      "kundli-se-shaadi-ki-umar",
    ],
    anchors: {
      "naam-se-gun-milan": "gun milan by name",
      "gun-milan-by-date-of-birth": "gun milan by date of birth",
    },
  },
  faqs: [
    {
      q: "How many gunas are needed for marriage?",
      a: "Traditionally at least 18 out of 36 gunas is considered acceptable, 25–32 is very good and above 32 is excellent. Astrologers also check doshas and the full charts, so the score alone is not the final word.",
    },
    {
      q: "What are the 8 kootas in Ashtakoot matching?",
      a: "Varna (1), Vashya (2), Tara (3), Yoni (4), Graha Maitri (5), Gana (6), Bhakoot (7) and Nadi (8), adding up to 36 points.",
    },
    {
      q: "What is Nadi dosha?",
      a: "Nadi dosha happens when both partners share the same Nadi (Adi, Madhya or Antya), scoring 0 of 8 points. It is traditionally linked to health and progeny, and classical texts list some cancellation conditions.",
    },
    {
      q: "Can I match Kundli by name only?",
      a: "Name-based matching uses the first syllable to guess a Nakshatra and is far less reliable. Astrojanta matches using actual birth date, time and place to calculate each person's Moon sign and Nakshatra.",
    },
    {
      q: "Does Kundli matching check Manglik dosha?",
      a: "Guna Milan itself does not include Manglik dosha. Use the free Manglik calculator for both partners alongside the matching score.",
    },
    {
      q: "Patrika Milan ya Janampatri Milan kya hota hai?",
      a: "Patrika Milan aur Janampatri Milan, Kundli Milan ke hi doosre naam hain. Teeno ka matlab ek hi hai: ladke aur ladki ki janam patrika (kundli) milaakar Ashtakoot ke 36 gun dekhna. Is page par aap dono ki janam tithi, samay aur jagah daalkar free Patrika Milan kar sakte hain; result mein har koot ka score aur Nadi aur Bhakoot dosha ke flags dikhte hain.",
    },
  ],
};

export const manglikGuide: ToolGuide = {
  id: "manglik",
  path: "/manglik",
  appName: "Astrojanta Manglik Dosha Calculator",
  heading: "What is Manglik Dosha?",
  updated: "2026-12-07",
  lead: {
    heading: "Manglik hoon ya nahi?",
    text: "Manglik hoon ya nahi? Agar janam kundli mein Mangal (Mars) 1, 2, 4, 7, 8 ya 12ve bhav mein hai, to kundli ko Manglik kaha jaata hai. Astrojanta Mangal ko Lagna se aur Chandra se — dono se — ginta hai; kuch paramparayein Shukra (Venus) se bhi ginti hain. Upar janam tithi, samay aur jagah daalkar free check karein; result mein cancellation (parihar) notes bhi dikhte hain. Is calculator ko log Mangal dosha ya Kuja dosha calculator bhi kehte hain.",
  },
  sections: [
    {
      title: "Manglik kya hota hai? (Mangal dosha meaning)",
      asH2: true,
      paragraphs: [
        "Manglik dosha, also called Mangal dosha or Kuja dosha (मंगल दोष), is a placement of Mars that Vedic astrology traditionally links to friction in marriage. A person is called Manglik when Mars sits in the 1st, 2nd, 4th, 7th, 8th or 12th house of the birth chart. Astrojanta checks Mars from the Lagna (ascendant) and from the Moon; some traditions also count from Venus.",
        "Mars represents energy, drive, courage and aggression. In houses connected with self, family, home, partnership, longevity and the bed, its fiery nature is said to show up as impatience, arguments or intensity in relationships — which is why the check is part of pre-marriage matching.",
      ],
    },
    {
      title: "Effects and how seriously to take it",
      paragraphs: [
        "Mars falls in one of these six houses for a large share of people, so being Manglik is very common. Its strength varies: Mars in its own signs (Aries, Scorpio) or exalted (Capricorn), or aspected by benefics like Jupiter, is generally considered milder. Results also depend on the rest of the chart and the running dasha. Treat a Manglik result as something to understand, not something to fear.",
      ],
    },
    {
      title: "Manglik result kaise padhein?",
      asH2: true,
      paragraphs: [],
      table: {
        head: ["Result", "Matlab"],
        rows: [
          ["Lagna se Manglik", "Mangal Lagna se 1, 2, 4, 7, 8 ya 12ve bhav mein hai"],
          ["Chandra se Manglik", "Mangal Chandra se in bhavon mein hai"],
          ["Dono se", "Mangal Lagna aur Chandra, dono se in bhavon mein hai"],
          ["Koi nahi", "Dono se Mangal in bhavon mein nahi hai"],
        ],
      },
      afterTable: [
        "Astrojanta Lagna aur Chandra se ginta hai; Shukra se ginti karne wali paramparayein alag result de sakti hain. Parihar (cancellation) ke rules ke liye [Manglik dosh cancel kaise hota hai](/blog/manglik-dosha-meaning#manglik-dosha-cancellation-rules) padhein.",
      ],
    },
    {
      title: "Manglik dosh cancel kaise hota hai? (cancellation conditions)",
      asH2: true,
      paragraphs: [
        "Classical and traditional texts list several situations where Manglik dosha is considered cancelled or reduced. The best known is when both partners are Manglik, so the energies are said to balance. Others include Mars in its own or exaltation sign, Mars in certain signs for specific houses, and strong Jupiter or Venus influence. Different traditions use different lists, so the calculator shows where Mars is placed and notes the cancellation factors it finds rather than giving a single yes/no verdict.",
        "Many people also mention an age-based cancellation (often 28). This is a popular belief rather than a rule found consistently in classical texts.",
      ],
    },
    {
      title: "Remedies people traditionally follow",
      paragraphs: [
        "Traditional remedies include matching with another Manglik partner, Mangal-related prayers such as the Hanuman Chalisa, fasting on Tuesdays and charity. These are cultural and spiritual practices; Astrojanta presents them for information only and does not claim guaranteed outcomes.",
      ],
    },
  ],
  related: [
    {
      href: "/matching",
      label: "Kundli Matching (36 Gun Milan)",
      text: "combine the Manglik check with the guna score.",
    },
    { href: "/kundli", label: "Free Janam Kundli", text: "see Mars and every planet in your full chart." },
    { href: "/moon-sign", label: "Moon Sign Calculator", text: "Manglik is also checked from the Moon." },
  ],
  guides: {
    heading: "Manglik aur shaadi se jude guides",
    intro: "Manglik result ke baad yeh guides padhein:",
    slugs: [
      "manglik-dosha-meaning",
      "kundli-se-shaadi-ki-umar",
      "kundli-milan-online-free",
      "kitne-gun-milne-chahiye",
      "nadi-dosha",
      "bhakoot-dosha",
      "kaal-sarp-dosh",
    ],
    anchors: { "manglik-dosha-meaning": "Manglik dosh cancel kaise hota hai" },
  },
  faqs: [
    {
      q: "How do I know if I am Manglik?",
      a: "You are considered Manglik if Mars is in the 1st, 2nd, 4th, 7th, 8th or 12th house of your birth chart, counted from the Lagna and often also from the Moon. Enter your birth date, time and place in the calculator to check.",
    },
    {
      q: "Can a Manglik marry a non-Manglik?",
      a: "Traditionally, matching two Manglik partners is preferred, but many astrologers allow a match when the dosha is mild or cancelled by other factors in either chart. It should be judged with the full charts and Guna Milan.",
    },
    {
      q: "Does Manglik dosha end at age 28?",
      a: "This is a popular belief, but it is not consistently found in classical texts. Most astrologers look at Mars's actual strength and cancellation factors instead.",
    },
    {
      q: "What cancels Manglik dosha?",
      a: "Common cancellation factors include both partners being Manglik, Mars in its own sign (Aries, Scorpio) or exalted (Capricorn), and benefic aspects from Jupiter. Traditions differ, so the calculator lists the factors it finds.",
    },
    {
      q: "Is Manglik dosha checked from Lagna or Moon?",
      a: "Both. Astrojanta checks Mars from the Lagna and from the Moon, and some traditions also count from Venus. A dosha present from both the Lagna and the Moon is considered stronger.",
    },
  ],
};

export const moonSignGuide: ToolGuide = {
  id: "moon-sign",
  path: "/moon-sign",
  appName: "Astrojanta Moon Sign & Nakshatra Calculator",
  heading: "Moon sign (Rashi) and Nakshatra explained",
  updated: "2026-12-04",
  lead: {
    heading: "Chandra rashi (Moon sign) kya hai?",
    text: "Chandra rashi (Moon sign) woh rashi hai jismein janm ke samay Chandrama tha. Janam tithi, samay aur jagah daalkar apni Chandra rashi, nakshatra aur pada free mein jaanein - Vedic (Lahiri) calculation, sign-up ki zaroorat nahi. Find your Vedic moon sign by date of birth: this is the sign used for rashifal, Sade Sati and kundli matching in India, and it is different from your Western sun sign.",
  },
  sections: [
    {
      title: "What is a Moon sign in Vedic astrology?",
      paragraphs: [
        "Your Moon sign, or Rashi (राशि), is the zodiac sign the Moon occupied at the moment you were born. In Vedic astrology the Moon represents the mind (manas), emotions and how you instinctively respond to life, which is why Indian astrologers give the Rashi more weight than the Sun sign. Daily and yearly horoscopes (rashifal), Sade Sati and Kundli matching are all read from the Moon sign.",
        "The twelve Rashis are Mesh (Aries), Vrishabh (Taurus), Mithun (Gemini), Kark (Cancer), Simha (Leo), Kanya (Virgo), Tula (Libra), Vrishchik (Scorpio), Dhanu (Sagittarius), Makar (Capricorn), Kumbh (Aquarius) and Meen (Pisces).",
      ],
    },
    {
      title: "Why your Vedic sign differs from your Western sign",
      paragraphs: [
        "Western astrology uses the tropical zodiac and usually talks about your Sun sign. Vedic astrology uses the sidereal zodiac, aligned with the fixed stars, and focuses on the Moon. The gap between the two zodiacs (the ayanamsa) is currently about 24 degrees, so planets often fall one sign earlier in a Vedic chart. Astrojanta uses the Lahiri ayanamsa.",
        "The table below compares the two for the Sun, because that is the sign newspapers and Western apps quote. Vedic Sun-sign dates follow the sankranti and shift by about three to four weeks, which is why someone born on 25 July is Leo in a Western horoscope but Kark (Cancer) in a Vedic one. Dates are approximate and can move by a day from year to year; born near a boundary, check with the calculator above.",
      ],
      table: {
        head: ["Rashi (Vedic sign)", "Vedic Sun dates (sidereal, approx.)", "Western Sun dates (tropical)"],
        rows: [
          ["Mesh (Aries)", "14 April – 14 May", "21 March – 19 April"],
          ["Vrishabh (Taurus)", "15 May – 14 June", "20 April – 20 May"],
          ["Mithun (Gemini)", "15 June – 15/16 July", "21 May – 20 June"],
          ["Kark (Cancer)", "16/17 July – 16 August", "21 June – 22 July"],
          ["Simha (Leo)", "17 August – 16 September", "23 July – 22 August"],
          ["Kanya (Virgo)", "17 September – 16/17 October", "23 August – 22 September"],
          ["Tula (Libra)", "17/18 October – 15/16 November", "23 September – 22 October"],
          ["Vrishchik (Scorpio)", "16/17 November – 15 December", "23 October – 21 November"],
          ["Dhanu (Sagittarius)", "16 December – 13/14 January", "22 November – 21 December"],
          ["Makar (Capricorn)", "14/15 January – 12 February", "22 December – 19 January"],
          ["Kumbh (Aquarius)", "13 February – 14 March", "20 January – 18 February"],
          ["Meen (Pisces)", "15 March – 13 April", "19 February – 20 March"],
        ],
      },
    },
    {
      title: "Moon sign, not Sun sign",
      paragraphs: [
        "One thing the table cannot do is give you your Rashi. In India “meri rashi” means the Moon sign, and the Moon moves about one sign every two and a half days, so it has to be calculated from your date, time and place of birth — there are no fixed calendar dates for it. Near a sign boundary the birth time decides it. Step-by-step help is in [rashi kaise pata kare](/blog/rashi-kaise-pata-kare).",
      ],
    },
    {
      title: "What is a Nakshatra?",
      paragraphs: [
        "Nakshatras are the 27 lunar mansions of Vedic astrology, from Ashwini to Revati. Each covers 13°20′ of the zodiac, and the one holding your Moon is your birth star (janma nakshatra). Each Nakshatra is divided into four padas of 3°20′, which link it to the Navamsa chart and to the traditional starting syllables used for baby names.",
        "Your birth Nakshatra decides where your Vimshottari dasha begins, and it is the basis of several kootas in Kundli matching such as Tara, Yoni, Gana and Nadi. Each Nakshatra has a ruling planet, a deity and a symbol that astrologers use to describe temperament.",
      ],
    },
    {
      title: "How to use your result",
      paragraphs: [
        "Use your Rashi to read rashifal and to check Sade Sati — the roughly seven-and-a-half-year period when Saturn transits the sign before, the sign of, and the sign after your Moon. Use your Nakshatra and pada for naming, Kundli matching and understanding your dasha sequence. For the complete picture, generate your full Janam Kundli.",
        "Do Chandra rashiyon ki ek-doosre se position se [bhakoot dosha](/blog/bhakoot-dosha) bhi banta ya cancel hota hai, isliye kundli milan mein Chandra rashi sabse pehle dekhi jaati hai.",
      ],
    },
  ],
  related: [
    { href: "/kundli", label: "Free Janam Kundli", text: "full birth chart with Lagna, houses and dasha." },
    { href: "/matching", label: "Kundli Matching (36 Gun Milan)", text: "uses both partners' Rashi and Nakshatra." },
    { href: "/manglik", label: "Manglik Dosha Calculator", text: "Mars is checked from your Moon sign too." },
  ],
  guides: {
    heading: "Rashi aur nakshatra se jude guides",
    intro: "Apni Chandra rashi jaan li? Ab yeh padhein:",
    slugs: [
      "rashi-kaise-pata-kare",
      "janmakshar-matching",
      "shani-sade-sati-2026",
      "sade-sati-2027",
      "rashifal-2027",
      "saal-2027-kaisa-rahega",
      "naam-se-gun-milan",
    ],
  },
  faqs: [
    {
      q: "Is my Moon sign the same as my zodiac sign?",
      a: "Not usually. The zodiac sign people quote in Western astrology is the tropical Sun sign. Your Vedic Moon sign is the sidereal sign of the Moon at birth and is often completely different.",
    },
    {
      q: "Do I need my birth time to find my Moon sign?",
      a: "Usually the date is enough, because the Moon stays in a sign for about two and a half days. If you were born on a day when the Moon changed sign, the time decides your Rashi and Nakshatra.",
    },
    {
      q: "How many Nakshatras are there?",
      a: "There are 27 Nakshatras, each spanning 13°20′ of the zodiac and divided into four padas of 3°20′.",
    },
    {
      q: "What is Nakshatra pada used for?",
      a: "The pada links your Moon to a Navamsa sign and gives the traditional starting syllable for names. It also refines personality descriptions.",
    },
    {
      q: "Why is my Vedic sign one sign behind my Western sign?",
      a: "Vedic astrology uses the sidereal zodiac. Because of the precession of the equinoxes, it is currently about 24° behind the tropical zodiac used in Western astrology.",
    },
    { q: "Which ayanamsa is used?", a: "Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa." },
  ],
};

export const sadeSatiGuide: ToolGuide = {
  id: "sade-sati",
  path: "/sade-sati",
  appName: "Astrojanta Sade Sati Calculator",
  heading: "Sade Sati (Shani) explained",
  updated: "2026-12-24",
  lead: {
    heading: "Sade Sati kya hai? Free check kaise karein",
    text: "Sade Sati woh ~7.5 saal ka daur hai jab Shani (Saturn) aapki Chandra rashi se pehle, usi, aur uske baad wali rashi mein gochar karta hai. Janam tithi, samay aur jagah daalkar free check karein — status, phase (rising / peak / setting) aur Shani ki relevant rashi periods, Vedic Lahiri calculation se. Sign-up ki zaroorat nahi.",
  },
  sections: [
    {
      title: "How Sade Sati is counted",
      paragraphs: [
        "Sade Sati is counted only from your natal Moon sign (Chandra rashi), not from your Western sun sign or naam rashi. Saturn takes about 29.5 years to circle the zodiac and spends roughly two and a half years in each sign. When it transits the sign before your Moon (12th), the Moon's own sign (1st), and the sign after (2nd), that stretch is called Sade Sati — about seven and a half years in total.",
        "Astrojanta uses the same sidereal Lahiri engine as the rest of the site. The calculator finds your Moon sign from birth details, compares it with Saturn's current sidereal position, and lists the engine-computed windows when Saturn occupies those three signs.",
      ],
    },
    {
      title: "The three phases (chadhti, madhya, utarti)",
      asH2: true,
      paragraphs: [],
      table: {
        head: ["Phase", "Saturn from Moon", "Common name"],
        rows: [
          ["Rising", "12th sign", "Chadhti Sade Sati — the approach"],
          ["Peak", "1st sign (on the Moon)", "Madhya Sade Sati — often felt most strongly"],
          ["Setting", "2nd sign", "Utarti Sade Sati — the winding down"],
        ],
      },
      afterTable: [
        "How a phase feels depends on the whole chart and the running dasha — not on the transit label alone. For year-wise lists see [Shani Sade Sati 2026](/blog/shani-sade-sati-2026) and [Sade Sati 2027](/blog/sade-sati-2027).",
      ],
    },
    {
      title: "What this calculator shows (and what it does not)",
      paragraphs: [
        "You get your Chandra rashi, whether Sade Sati is active now, which phase if it is, Saturn's current sign, and Saturn sign-transit periods for the three Sade Sati signs around today — dates come from our ephemeris, not from guessed calendars. If the engine cannot pin an ingress or egress inside its search span, that date is left blank rather than invented.",
        "This page does not sell gemstones, pujas or paid remedies. For a fuller picture — Lagna, houses and Vimshottari dasha — use the [free Janam Kundli](/kundli).",
      ],
    },
  ],
  related: [
    { href: "/moon-sign", label: "Moon Sign & Nakshatra Calculator", text: "confirm Chandra rashi and birth star." },
    { href: "/kundli", label: "Free Janam Kundli", text: "full chart with dasha and current transits." },
    { href: "/manglik", label: "Manglik Dosha Calculator", text: "Mars check often paired with marriage questions." },
    { href: "/ai-astrologer", label: "AI Astrologer", text: "ask about Sade Sati in Hindi or English." },
  ],
  guides: {
    heading: "Sade Sati aur Shani se jude guides",
    intro: "Status mil gaya? Ab saal-wise lists aur context padhein:",
    slugs: ["shani-sade-sati-2026", "sade-sati-2027", "rashifal-2027", "rashi-kaise-pata-kare", "vimshottari-mahadasha"],
  },
  faqs: [
    {
      q: "How do I know if my Sade Sati is running?",
      a: "Enter your birth date, time and place. If Saturn is currently in the 12th, 1st or 2nd sign from your natal Moon, Sade Sati is active and the calculator names the phase.",
    },
    {
      q: "Is Sade Sati from naam rashi or Moon sign?",
      a: "From the natal Moon sign (Chandra rashi) in the birth chart — not from the naam rashi taken from the first letter of a name.",
    },
    {
      q: "Do I need exact birth time?",
      a: "Usually the date is enough for the Moon sign. If the Moon changed sign on your birth day, the time decides the rashi and therefore the Sade Sati result.",
    },
    {
      q: "Where do the Saturn transit dates come from?",
      a: "From Astrojanta's own calculation engine (sidereal zodiac, Lahiri ayanamsa). Dates are omitted when the engine cannot resolve an ingress or egress in the search window — we do not invent them.",
    },
    {
      q: "Which ayanamsa is used?",
      a: "Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa.",
    },
  ],
};

export const mahadashaGuide: ToolGuide = {
  id: "mahadasha",
  path: "/mahadasha",
  appName: "Astrojanta Mahadasha Calculator",
  heading: "Vimshottari Mahadasha explained",
  updated: "2026-12-25",
  lead: {
    heading: "Mahadasha kya hai? Free check kaise karein",
    text: "Mahadasha Vimshottari dasha ka bada daur hai — Chandra ke janma nakshatra se shuru hota hai, aur har graha ke fixed saal milkar 120 saal ka cycle banate hain. Janam tithi, samay aur jagah daalkar free check karein: dasha balance at birth, poori mahadasha sequence, aur chal rahi mahadasha–antardasha. Wahi Lahiri engine jo [free kundli](/kundli) use karti hai. Sign-up ki zaroorat nahi.",
  },
  sections: [
    {
      title: "How the sequence is calculated",
      paragraphs: [
        "Your starting mahadasha is the lord of the Moon's nakshatra at birth. You do not get that planet's full length: whatever fraction of the nakshatra the Moon had already crossed counts as used before birth. What remains is the dasha balance. After that, the nine lords run in a fixed order — Ketu, Venus, Sun, Moon, Mars, Rahu, Jupiter, Saturn, Mercury — for 7, 20, 6, 10, 7, 18, 16, 19 and 17 years.",
        "Astrojanta uses the same sidereal Lahiri engine as the rest of the site. Dates come from your Moon's exact longitude; if the engine cannot produce a value, that field is left out rather than guessed.",
      ],
    },
    {
      title: "Mahadasha and antardasha",
      asH2: true,
      paragraphs: [],
      table: {
        head: ["Level", "What it is", "Typical length"],
        rows: [
          ["Mahadasha", "Main planetary period", "6 to 20 years, fixed per graha"],
          ["Antardasha (bhukti)", "Sub-period inside the mahadasha", "Months to a few years: (maha × antar) ÷ 120"],
          ["Dasha balance", "Remainder of the birth mahadasha", "A fraction of that lord's full years"],
        ],
      },
      afterTable: [
        "For the full arithmetic — balance formula, antardasha grid and a worked timeline — see [Vimshottari mahadasha kaise nikalein](/blog/vimshottari-mahadasha).",
      ],
    },
    {
      title: "What this calculator shows (and what it does not)",
      paragraphs: [
        "You get your janma nakshatra, Chandra rashi, the dasha balance at birth, the nine-mahadasha sequence with start and end years, the currently running mahadasha–antardasha when the engine can place today inside the cycle, and the antardasha list inside the current mahadasha.",
        "This page does not calculate pratyantardasha or other systems such as Yogini, and it does not sell gemstones, pujas or paid remedies. For Lagna, houses and Navamsa together with the same dasha timeline, use the [free Janam Kundli](/kundli).",
      ],
    },
  ],
  related: [
    { href: "/kundli", label: "Free Janam Kundli", text: "full chart with the same Vimshottari timeline." },
    { href: "/moon-sign", label: "Moon Sign & Nakshatra Calculator", text: "confirm Chandra rashi and birth star." },
    { href: "/sade-sati", label: "Sade Sati Calculator", text: "Shani transit is separate from Shani mahadasha." },
    { href: "/ai-astrologer", label: "AI Astrologer", text: "ask about your running dasha in Hindi or English." },
  ],
  guides: {
    heading: "Mahadasha aur timing se jude guides",
    intro: "Sequence mil gayi? Ab padhne aur timing ke guides:",
    slugs: [
      "vimshottari-mahadasha",
      "ai-kundli-reader",
      "kundli-se-shaadi-ki-umar",
      "shani-sade-sati-2026",
      "rashi-kaise-pata-kare",
    ],
  },
  faqs: [
    {
      q: "Mahadasha kaise nikalte hain?",
      a: "From the Moon's nakshatra at birth. That nakshatra's lord starts your sequence; the unused fraction of the nakshatra becomes the dasha balance, then the fixed 120-year order follows.",
    },
    {
      q: "Dasha balance kya hota hai?",
      a: "The part of the first mahadasha still left at birth. If the Moon had already crossed part of its nakshatra, the same fraction of that lord's years counts as used before you were born.",
    },
    {
      q: "Do I need exact birth time?",
      a: "Yes for a precise balance. The Moon moves about 13° a day — roughly one nakshatra — so a wrong time near a nakshatra boundary can shift every date that follows.",
    },
    {
      q: "Is Shani mahadasha the same as Sade Sati?",
      a: "No. Mahadasha is a dasha period from your own Moon nakshatra; Sade Sati is a Saturn transit around your Moon sign. They can overlap, run separately, or neither apply.",
    },
    {
      q: "Which ayanamsa is used?",
      a: "Astrojanta uses the Lahiri (Chitrapaksha) ayanamsa — the same engine as the free Kundli.",
    },
  ],
};

