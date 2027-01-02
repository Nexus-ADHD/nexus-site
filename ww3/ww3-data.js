// The facts and rules behind the meter. Written by the build; every number here was checked against the quote beside it.
window.WW3 = {
 "rules": {
  "version": 1,
  "written": "2026-12-01",
  "start": 50,
  "min": 0,
  "max": 100,
  "points": {
   "small": 2,
   "medium": 4,
   "big": 6
  },
  "fade": {
   "full_days": 30,
   "half_days": 60
  },
  "one_line": "A scoreboard with receipts. Not the odds of a world war, not a forecast.",
  "reminder": "KNOWLEDGE IS POWER",
  "reminder_sub": "EXPOSE THE TRUTH, DON'T SELL THE FEAR",
  "how_to_read": "This meter asks one question: are the wars that already exist getting wider or narrower? The needle starts at 50, which means the record of the last 60 days points neither way. Only facts on the record move it: confirmed by the government or alliance that acted, by the country it happened to, or by both sides. Each one moves the needle 2, 4 or 6 points, half after 30 days and none after 60, and a fact that points toward calm counts exactly as much as one that points toward a wider war. One side's claim waits at zero until someone else confirms it. Viral claims are checked and listed at zero with what the record says. Fighting inside a war that is already running, and prices like oil, are listed as context at zero.",
  "sizes": [
   "Small is one incident with no one hurt.",
   "Medium is repeated incidents, real damage, or a whole border, airspace or sea lane.",
   "Big is people killed, or a new country fighting.",
   "The same ladder is used in both directions: a ceasefire that ends deaths is big, a talk between ministers is small."
  ],
  "guards": [
   "Every item is one dated fact with a link to a named source, written in our own words, never a headline as given. No link, no item.",
   "Every item has one of four grades: on the record, one side's claim, unproven, or context. Only on the record scores.",
   "Every item says who is saying it, then asks who gains and why now. It asks; it never states a motive and never accuses. It ends with one plain thing a viewer can do with it.",
   "Every number on screen must appear in a quote copied from the source page, kept in the fact file. The build refuses a number it cannot find there.",
   "Every rule has a mirror, and a fact counts the same number of points in either direction.",
   "Fighting inside a war that is already running is listed at zero. The meter scores a war getting wider or narrower, not how loud it is.",
   "Prices (oil, shipping insurance, defence shares) do not score. They are context.",
   "One event scores once, under one rule.",
   "An item counts in full for 30 days, half from day 31 to day 60, then FADED: still listed, zero points.",
   "Fear words are refused by the build: no doom, no countdowns, no brink. Name the risk, name the distance, name what would change it."
  ],
  "bands": [
   {
    "upto": 30,
    "label": "CALMER"
   },
   {
    "upto": 45,
    "label": "LEANING CALMER"
   },
   {
    "upto": 55,
    "label": "BALANCED"
   },
   {
    "upto": 70,
    "label": "LEANING WIDER"
   },
   {
    "upto": 100,
    "label": "WIDER"
   }
  ],
  "rules": [
   {
    "id": "widens",
    "pair": 1,
    "dir": "closer",
    "label": "WAR SPILLS OVER",
    "plain": "A missile, drone or force from a country at war lands in or hits a country that is not in that war, or a new country's forces join the fighting. Confirmed by that country's government or its alliance.",
    "by": "body"
   },
   {
    "id": "narrows",
    "pair": 1,
    "dir": "further",
    "label": "WAR NARROWS",
    "plain": "A ceasefire, truce or prisoner exchange, or a country leaving a war. Confirmed by both sides, or by the country leaving.",
    "by": "body"
   },
   {
    "id": "shut",
    "pair": 2,
    "dir": "closer",
    "label": "BORDER SHUT",
    "plain": "A government closes border crossings, airspace or a sea lane to a rival country for security reasons, on the record.",
    "by": "body"
   },
   {
    "id": "reopen",
    "pair": 2,
    "dir": "further",
    "label": "BORDER REOPENED",
    "plain": "A government reopens border crossings, airspace or a sea lane it had closed for security reasons, on the record.",
    "by": "body"
   },
   {
    "id": "callup",
    "pair": 3,
    "dir": "closer",
    "label": "TROOPS CALLED UP",
    "plain": "A government orders reservists or conscripts to report beyond its routine intake, or moves forces up to a rival's border, on the record. A letter asking people to update their details is not a call-up.",
    "by": "body"
   },
   {
    "id": "standdown",
    "pair": 3,
    "dir": "further",
    "label": "TROOPS STOOD DOWN",
    "plain": "A government ends a call-up or pulls forces back from a rival's border, on the record.",
    "by": "body"
   },
   {
    "id": "shiphit",
    "pair": 4,
    "dir": "closer",
    "label": "SHIPPING HIT",
    "plain": "A commercial ship is struck, mined or seized in a sea lane the world depends on (Hormuz, the Red Sea, the Black Sea, the Baltic, the Taiwan Strait). Confirmed by the owner, the flag country, a navy or the UK's maritime trade office.",
    "by": "body"
   },
   {
    "id": "shipsafe",
    "pair": 4,
    "dir": "further",
    "label": "SHIPPING SAFER",
    "plain": "A sea lane reopens, an escort mission ends because the threat ended, or the authorities lift a war-risk zone, on the record.",
    "by": "body"
   },
   {
    "id": "clause",
    "pair": 5,
    "dir": "closer",
    "label": "ALLIANCE CLAUSE USED",
    "plain": "A country formally asks for NATO Article 4 talks, or Article 5 (an attack on one is an attack on all) or another defence treaty clause is invoked.",
    "by": "body"
   },
   {
    "id": "talks",
    "pair": 5,
    "dir": "further",
    "label": "RIVALS TALK",
    "plain": "Sides at war, or rival powers (the US or NATO and Russia, the US and Iran, the US and China), hold direct talks on the record, led by ministers, a leader's named envoy, or higher.",
    "by": "body"
   },
   {
    "id": "nuclear",
    "pair": 6,
    "dir": "closer",
    "label": "NUCLEAR STEP UP",
    "plain": "A nuclear-armed country changes its doctrine, raises its alert level, tests, or puts nuclear weapons somewhere new, on the record. Words alone do not count.",
    "by": "body"
   },
   {
    "id": "armslimit",
    "pair": 6,
    "dir": "further",
    "label": "NUCLEAR STEP DOWN",
    "plain": "A nuclear-armed country signs, extends or rejoins an arms limit or test ban, or lowers an alert, on the record.",
    "by": "body"
   }
  ],
  "signals": []
 },
 "items": [
  {
   "id": "estonia-road-border-shut-nov-20",
   "date": "2026-12-01",
   "grade": "record",
   "rule": "shut",
   "size": "medium",
   "text": "Estonia closed its road crossings with Russia on December 1. The foreign minister confirmed the closure. Rail freight continues, and the government plans to review the restriction after six months.",
   "sources": [
    {
     "name": "Estonian Government",
     "date": "2026-11-20",
     "url": "https://www.valitsus.ee/en/news/government-suspend-crossings-estonia-russia-road-border"
    },
    {
     "name": "ERR, quoting Estonia's foreign minister",
     "date": "2026-12-01",
     "url": "https://news.err.ee/1610211952/estonia-closes-land-border-crossing-points-with-russia"
    }
   ],
   "quotes": [
    {
     "source": "Estonian Government",
     "quote": "The government has decided to suspend road border crossings between Estonia and Russia from December 1.",
     "url": "https://www.valitsus.ee/en/news/government-suspend-crossings-estonia-russia-road-border"
    },
    {
     "source": "Estonian Government",
     "quote": "After six months, the government will assess whether there is a need to change the restriction",
     "url": "https://www.valitsus.ee/en/news/government-suspend-crossings-estonia-russia-road-border"
    },
    {
     "source": "Estonian Government",
     "quote": "Rail freight will continue in line with the restrictions and arrangements currently in place",
     "url": "https://www.valitsus.ee/en/news/government-suspend-crossings-estonia-russia-road-border"
    },
    {
     "source": "ERR, quoting Estonia's foreign minister",
     "quote": "The border is closed now. Until the threat is gone.",
     "url": "https://news.err.ee/1610211952/estonia-closes-land-border-crossing-points-with-russia"
    }
   ],
   "theater": "Europe",
   "event": "estonia-road-border-2026",
   "why": "The foreign minister confirmed the road crossings had closed. The meter dates the action to the closure and counts the whole road border once.",
   "gains": "Said by Estonia's government and foreign minister. How does the closure affect people on each side, and why is rail freight still running?",
   "use": "Watch whether freight trains keep running and whether the crossings reopen at the six-month review. A closure with a review date is not a war.",
   "rail": "Estonia shut its road crossings with Russia; rail freight still runs.",
   "short": "Estonia shut its road crossings with Russia",
   "status": "scored"
  },
  {
   "id": "estonia-threod-arson-nov-14",
   "date": "2026-11-14",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Estonian authorities say an arson attempt at drone maker Threod was ordered by Russia's military intelligence. Russia's foreign ministry called Estonia's border plan Russophobia, and Russia has denied sabotage claims in Europe before.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-11-15",
     "url": "https://www.aljazeera.com/news/2026/11/15/estonia-to-close-border-crossings-with-russia-after-attack-on-drone-maker"
    },
    {
     "name": "IBTimes UK",
     "date": "2026-12-01",
     "url": "https://www.ibtimes.co.uk/estonia-close-road-crossings-russia-suspected-arson-1832359"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "Estonian authorities said the attacks had been ordered by Russia’s GRU military intelligence.",
     "url": "https://www.aljazeera.com/news/2026/11/15/estonia-to-close-border-crossings-with-russia-after-attack-on-drone-maker"
    },
    {
     "source": "Al Jazeera",
     "quote": "yet another bout of aggressive and unrestrained Russophobia",
     "url": "https://www.aljazeera.com/news/2026/11/15/estonia-to-close-border-crossings-with-russia-after-attack-on-drone-maker"
    },
    {
     "source": "IBTimes UK",
     "quote": "Russia has repeatedly denied allegations of sabotage in Europe.",
     "url": "https://www.ibtimes.co.uk/estonia-close-road-crossings-russia-suspected-arson-1832359"
    }
   ],
   "theater": "Europe",
   "why": "Context, zero points. An attribution by one government is a claim, and sabotage is not one of our six rules. It is listed because it is the reason Estonia gives for the border closure.",
   "gains": "Said by Estonian authorities, and answered by Russia's foreign ministry. Who has shown evidence in public, and what would settle it either way?",
   "use": "Look for a court case or published evidence. Until then, treat it as Estonia's account and Russia's denial side by side.",
   "short": "Estonia blames Russia's military intelligence for the arson",
   "status": "context"
  },
  {
   "id": "russian-missiles-poland-nov-20",
   "date": "2026-11-20",
   "grade": "record",
   "rule": "widens",
   "size": "small",
   "text": "AP reported Russian missiles and a suspected drone falling in Poland. Poland's prime minister confirmed that Russian objects had landed on Polish soil and reported no damage or casualties.",
   "sources": [
    {
     "name": "PBS NewsHour (AP)",
     "date": "2026-11-20",
     "url": "https://www.pbs.org/newshour/world/nato-calls-russian-missiles-landing-in-poland-a-grave-violation-of-airspace"
    },
    {
     "name": "Bangkok Post, quoting the Polish prime minister",
     "date": "2026-11-20",
     "url": "https://www.bangkokpost.com/world/3358389/warsaw-says-russian-missiles-hit-poland"
    }
   ],
   "quotes": [
    {
     "source": "PBS NewsHour (AP)",
     "quote": "Two Russian missiles and a suspected drone came down in Poland on Friday",
     "url": "https://www.pbs.org/newshour/world/nato-calls-russian-missiles-landing-in-poland-a-grave-violation-of-airspace"
    },
    {
     "source": "PBS NewsHour (AP)",
     "quote": "NATO Secretary-General Mark Rutte called the development in Poland a \"grave violation\" of that country's airspace.",
     "url": "https://www.pbs.org/newshour/world/nato-calls-russian-missiles-landing-in-poland-a-grave-violation-of-airspace"
    },
    {
     "source": "PBS NewsHour (AP)",
     "quote": "There was no immediate comment from Moscow",
     "url": "https://www.pbs.org/newshour/world/nato-calls-russian-missiles-landing-in-poland-a-grave-violation-of-airspace"
    },
    {
     "source": "Bangkok Post, quoting the Polish prime minister",
     "quote": "Three Russian objects violated Polish airspace. They fell on Polish land. One exploded. There is no destruction, no casualties",
     "url": "https://www.bangkokpost.com/world/3358389/warsaw-says-russian-missiles-hit-poland"
    }
   ],
   "theater": "Europe",
   "event": "poland-missiles-2026-11",
   "why": "Poland confirmed spillover onto its territory. Its report of no casualties or damage puts this event on the small rung.",
   "gains": "Said by AP, quoting NATO's secretary-general and Poland's prime minister. Were the missiles aimed at Poland or did they stray from strikes on Ukraine, and who has said which?",
   "use": "Watch for Poland asking for formal NATO talks. That is the next real step; a strong statement is not.",
   "rail": "Russian missiles came down in Poland; NATO called it a grave violation.",
   "short": "Russian missiles came down in Poland",
   "status": "scored"
  },
  {
   "id": "uk-100k-callup-claim-unproven",
   "date": "2026-12-01",
   "grade": "unproven",
   "rule": null,
   "size": null,
   "text": "We found no order calling up Britain's strategic reserve. A planned exercise would involve a group drawn from the roughly 95,000-strong reserve. The Ministry of Defence described raising the recall age to 65 as a proposal still subject to parliamentary approval.",
   "sources": [
    {
     "name": "LBC",
     "date": "2026-09-08",
     "url": "https://www.lbc.co.uk/news/uk/army-veterans-recalled-war-armed-forces-bill-military-mobilisation-uk/"
    },
    {
     "name": "GOV.UK",
     "date": "2026-01-15",
     "url": "https://www.gov.uk/government/news/major-boost-to-pool-of-skilled-former-military-personnel-called-upon-in-crises-as-uk-strengthen-preparedness"
    },
    {
     "name": "Ministry of Defence, November update",
     "date": "2026-11-26",
     "url": "https://www.gov.uk/government/publications/the-strategic-reserve/proposed-changes-in-the-armed-forces-bill-2026"
    }
   ],
   "quotes": [
    {
     "source": "LBC",
     "quote": "A group drawn from the UK’s 95,000-strong “strategic reserve” of former servicemen and women will be mobilised next year in an exercise",
     "url": "https://www.lbc.co.uk/news/uk/army-veterans-recalled-war-armed-forces-bill-military-mobilisation-uk/"
    },
    {
     "source": "GOV.UK",
     "quote": "Increase the maximum age for call from 55 to 65",
     "url": "https://www.gov.uk/government/news/major-boost-to-pool-of-skilled-former-military-personnel-called-upon-in-crises-as-uk-strengthen-preparedness"
    },
    {
     "source": "Ministry of Defence, November update",
     "quote": "an extended period of recall up to age 65",
     "url": "https://www.gov.uk/government/publications/the-strategic-reserve/proposed-changes-in-the-armed-forces-bill-2026"
    },
    {
     "source": "Ministry of Defence, November update",
     "quote": "The detail remains subject to parliamentary approval, commencement regulations and final policy.",
     "url": "https://www.gov.uk/government/publications/the-strategic-reserve/proposed-changes-in-the-armed-forces-bill-2026"
    }
   ],
   "theater": "Europe",
   "claim": "Posts say Britain has called up 100,000 former troops to fight Russia.",
   "why": "Unproven, zero points. No government order to report was found. A planned exercise is not a call-up under our rules.",
   "gains": "Said by viral posts, against a radio report and a government release. Who gains when a planned exercise is shared as a call-up for war?",
   "use": "Before sharing a call-up claim, look for the government's own order. Britain's Ministry of Defence publishes them.",
   "short": "No call-up order found; a planned exercise is on record",
   "status": "context",
   "derived": [
    "100,000 is the figure in the posts being checked, not a figure from any source; the reserve's size on the record is about 95,000"
   ]
  },
  {
   "id": "irgc-three-tankers-mines-dec-01",
   "date": "2026-12-01",
   "grade": "claim",
   "rule": "shiphit",
   "size": "medium",
   "text": "Iran's Revolutionary Guard navy says three tankers hit mines in the Strait of Hormuz off Oman. The UK's maritime trade office had not issued alerts for any of them when ABC reported it.",
   "sources": [
    {
     "name": "ABC News",
     "date": "2026-12-01",
     "url": "https://web.archive.org/web/20261202012214/https://abcnews.com/International/live-updates/iran-live-updates-centcom-claims-strike-iranian-minelaying/?id=138525913"
    }
   ],
   "quotes": [
    {
     "source": "ABC News",
     "quote": "Iran's Islamic Revolutionary Guard Corps Navy said in a statement on Tuesday that a third tanker hit a naval mine in the Strait of Hormuz off the northern Omani coast.",
     "url": "https://web.archive.org/web/20261202012214/https://abcnews.com/International/live-updates/iran-live-updates-centcom-claims-strike-iranian-minelaying/?id=138525913"
    },
    {
     "source": "ABC News",
     "quote": "did not immediately issue alerts for any of the three incidents claimed by the IRGC on Tuesday",
     "url": "https://web.archive.org/web/20261202012214/https://abcnews.com/International/live-updates/iran-live-updates-centcom-claims-strike-iranian-minelaying/?id=138525913"
    }
   ],
   "theater": "Middle East",
   "why": "One side's claim, zero points until a ship's owner, flag country, a navy or the UK's maritime trade office confirms it. Confirmed, it would be medium under shipping hit.",
   "gains": "Said by Iran's Revolutionary Guard navy. Who gains if the world believes Hormuz is mined, and why has no ship's owner spoken yet?",
   "use": "Check the UK maritime trade office's alerts and the ships' owners. If they confirm, this moves the needle; if not, it stays a claim.",
   "short": "Iran says three tankers hit mines; no independent alert yet",
   "status": "watching"
  },
  {
   "id": "tanker-struck-oman-nov-10",
   "date": "2026-11-10",
   "grade": "record",
   "rule": "shiphit",
   "size": "small",
   "text": "The UK's maritime trade office said a tanker was struck northeast of Lima in Oman. Iran's Revolutionary Guard navy separately said two tankers caught fire after hitting mines.",
   "sources": [
    {
     "name": "Khaleej Times (Reuters)",
     "date": "2026-11-11",
     "url": "https://www.khaleejtimes.com/business/oil-steadies-as-hormuz-attacks-blunt-hopes-for-iran-truce-2"
    }
   ],
   "quotes": [
    {
     "source": "Khaleej Times (Reuters)",
     "quote": "A tanker was struck northeast of Lima in Oman, the United Kingdom Maritime Trade Operations agency said on Tuesday.",
     "url": "https://www.khaleejtimes.com/business/oil-steadies-as-hormuz-attacks-blunt-hopes-for-iran-truce-2"
    },
    {
     "source": "Khaleej Times (Reuters)",
     "quote": "Iran's Revolutionary Guards Navy said separately on Tuesday that two tankers caught fire after hitting naval mines on an \"unauthorized route\" in the strait.",
     "url": "https://www.khaleejtimes.com/business/oil-steadies-as-hormuz-attacks-blunt-hopes-for-iran-truce-2"
    }
   ],
   "theater": "Middle East",
   "event": "hormuz-tanker-2026-11-10",
   "why": "On the record from the UK's maritime trade office, which confirmed one tanker struck. Iran's figure of two is its own claim and adds nothing. One ship, no injuries reported: small.",
   "gains": "Said by the UK maritime trade office, with a separate claim from Iran. Who is laying mines on that route, and who has shown it?",
   "use": "Shipping hits in Hormuz feed straight into fuel prices. Watch the insurers' war-risk notices as well as the headlines.",
   "rail": "A tanker was struck off Oman, the UK maritime trade office says.",
   "short": "A tanker was struck off Oman",
   "status": "scored"
  },
  {
   "id": "brent-two-month-low-nov-09",
   "date": "2026-11-09",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Brent crude fell by more than $7 a barrel after the settlement on November 9, to its lowest since late August.",
   "sources": [
    {
     "name": "The Nation Thailand",
     "date": "2026-11-09",
     "url": "https://www.nationthailand.com/news/world/40073309"
    }
   ],
   "quotes": [
    {
     "source": "The Nation Thailand",
     "quote": "Brent crude’s losses widened to more than US$7 a barrel after settlement on Monday (November 9, 2026), taking the benchmark to its lowest since late August.",
     "url": "https://www.nationthailand.com/news/world/40073309"
    }
   ],
   "theater": "Markets",
   "why": "Context, zero points. A price is not a widening or a narrowing. Oil is listed because it is where the Gulf tension reaches everyone's wallet, and where this meter meets the AI meter.",
   "gains": "Said by a markets report. Who gains when oil swings on war headlines, and who is on the other side of those trades?",
   "use": "Compare the oil price with the shipping record. A price moving on a claim is different from a price moving on a confirmed event.",
   "short": "Brent fell more than $7 to its lowest since late August",
   "status": "context"
  },
  {
   "id": "prisoner-swap-oct-23",
   "date": "2026-10-23",
   "grade": "record",
   "rule": "narrows",
   "size": "small",
   "text": "Ukraine and Russia swapped prisoners of war. Ukraine says 261 service members and nine civilians came home, and 270 Russian prisoners went back. It was the first swap in two months.",
   "sources": [
    {
     "name": "Kyiv Independent",
     "date": "2026-10-23",
     "url": "https://kyivindependent.com/270-ukrainian-pows-return-home-in-latest-swap-with-russia/"
    },
    {
     "name": "UAE foreign ministry",
     "date": "2026-10-23",
     "url": "https://www.mofa.gov.ae/en/MediaHub/News/2026/10/23/UAE-Russia-Ukraine"
    }
   ],
   "quotes": [
    {
     "source": "Kyiv Independent",
     "quote": "Ukraine and Russia exchanged prisoners of war on Oct. 23, with 261 Ukrainian service members and nine civilians returning home",
     "url": "https://kyivindependent.com/270-ukrainian-pows-return-home-in-latest-swap-with-russia/"
    },
    {
     "source": "Kyiv Independent",
     "quote": "The exchange, the first in two months, also saw 270 Russian",
     "url": "https://kyivindependent.com/270-ukrainian-pows-return-home-in-latest-swap-with-russia/"
    },
    {
     "source": "UAE foreign ministry",
     "quote": "resulting in the release of 270 captives from each side",
     "url": "https://www.mofa.gov.ae/en/MediaHub/News/2026/10/23/UAE-Russia-Ukraine"
    }
   ],
   "theater": "Europe",
   "event": "pow-swap-2026-10-23",
   "why": "The UAE, which mediated the exchange, confirmed the release on both sides. The completed swap qualifies as a small step toward calm.",
   "gains": "Said by Ukraine's president and the Kyiv Independent. What did each side give up to make the swap happen, and why now?",
   "use": "Swaps keep a channel open between the two sides. Watch whether they get bigger and more frequent.",
   "rail": "Ukraine and Russia swapped prisoners, the first swap in two months.",
   "short": "Ukraine and Russia swapped prisoners",
   "status": "scored"
  },
  {
   "id": "abu-dhabi-talks-nov-10",
   "date": "2026-11-10",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "text": "Russian and Ukrainian delegations met face to face in Abu Dhabi for two days of talks run by the United States, their first meeting in nine months. There was no breakthrough on ending the war.",
   "sources": [
    {
     "name": "AP via KUOW",
     "date": "2026-11-11",
     "url": "https://www.kuow.org/npr-news/2026-11-11/russia-and-ukraine-agree-to-a-large-exchange-of-prisoners-of-war-officials-say"
    },
    {
     "name": "Kyiv Independent",
     "date": "2026-11-11",
     "url": "https://kyivindependent.com/large-scale-prisoner-exchange-agreed-as-2nd-day-of-abu-dhabi-talks-concludes-umerov-says/"
    }
   ],
   "quotes": [
    {
     "source": "AP via KUOW",
     "quote": "Hopes had been low for any significant development in the first meeting in nine months between the delegations.",
     "url": "https://www.kuow.org/npr-news/2026-11-11/russia-and-ukraine-agree-to-a-large-exchange-of-prisoners-of-war-officials-say"
    },
    {
     "source": "AP via KUOW",
     "quote": "Vladimir Medinsky, head of the Russian delegation, and Rustem Umerov, who led Kyiv's contingent, confirmed the planned POW exchange",
     "url": "https://www.kuow.org/npr-news/2026-11-11/russia-and-ukraine-agree-to-a-large-exchange-of-prisoners-of-war-officials-say"
    }
   ],
   "theater": "Europe",
   "event": "abu-dhabi-talks-2026-11",
   "why": "AP names Vladimir Medinsky and Rustem Umerov as their respective delegation leads. The direct talks qualify as a small step under the envoys rule.",
   "gains": "Said by AP and the Kyiv Independent, quoting both delegations. What does each side want from the United States as the go-between, and what changed after nine months?",
   "use": "Watch for a second round with a date. One meeting is a channel, not a peace.",
   "rail": "Russia and Ukraine met face to face, their first talks in nine months.",
   "short": "Russia and Ukraine met face to face",
   "status": "scored"
  },
  {
   "id": "big-swap-agreed-nov-11",
   "date": "2026-11-11",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Russia and Ukraine both said they agreed to a large prisoner exchange as the November talks ended. The first stage has since taken place and is scored on its own.",
   "sources": [
    {
     "name": "AP via KUOW",
     "date": "2026-11-11",
     "url": "https://www.kuow.org/npr-news/2026-11-11/russia-and-ukraine-agree-to-a-large-exchange-of-prisoners-of-war-officials-say"
    },
    {
     "name": "Kyiv Independent",
     "date": "2026-11-11",
     "url": "https://kyivindependent.com/large-scale-prisoner-exchange-agreed-as-2nd-day-of-abu-dhabi-talks-concludes-umerov-says/"
    }
   ],
   "quotes": [
    {
     "source": "AP via KUOW",
     "quote": "Russia and Ukraine agreed to a large exchange of prisoners of war, both sides said Wednesday as two days of U.S. mediated talks concluded",
     "url": "https://www.kuow.org/npr-news/2026-11-11/russia-and-ukraine-agree-to-a-large-exchange-of-prisoners-of-war-officials-say"
    },
    {
     "source": "Kyiv Independent",
     "quote": "We reached a fundamental agreement on another large-scale prisoner exchange. Details will be announced soon",
     "url": "https://kyivindependent.com/large-scale-prisoner-exchange-agreed-as-2nd-day-of-abu-dhabi-talks-concludes-umerov-says/"
    }
   ],
   "theater": "Europe",
   "why": "Context, zero points. An agreement to swap is not a swap. The exchange itself is scored under war narrows.",
   "gains": "Said by both delegations. Why announce an exchange without numbers or a date, and does the handover match what was announced?",
   "use": "Compare what was announced in November with what was handed over in December.",
   "short": "The agreed exchange has since begun",
   "status": "context"
  },
  {
   "id": "energy-ceasefire-oct-11",
   "date": "2026-10-11",
   "grade": "claim",
   "rule": "narrows",
   "size": "small",
   "text": "The US president announced that Russia and Ukraine had agreed to stop hitting each other's power plants. The Kremlin did not confirm it, and Ukraine's president said Russia was already breaking it.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-10-12",
     "url": "https://www.aljazeera.com/news/2026/10/12/ukraines-zelenskyy-accuses-russia-of-violating-trumps-energy-ceasefire"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "Kremlin spokesperson Dmitry Peskov said talks for a possible “energy ceasefire” were ongoing",
     "url": "https://www.aljazeera.com/news/2026/10/12/ukraines-zelenskyy-accuses-russia-of-violating-trumps-energy-ceasefire"
    },
    {
     "source": "Al Jazeera",
     "quote": "Trump’s announcement on Sunday that the two countries had agreed to an “energy ceasefire”",
     "url": "https://www.aljazeera.com/news/2026/10/12/ukraines-zelenskyy-accuses-russia-of-violating-trumps-energy-ceasefire"
    }
   ],
   "theater": "Europe",
   "why": "One side's claim, zero points. A ceasefire counts only when both sides confirm it. Confirmed, it would be small under war narrows.",
   "gains": "Said by the US president, with the Kremlin and Kyiv each answering differently. Who gains from announcing a ceasefire before both sides sign it?",
   "use": "When a ceasefire is announced, wait for both sides' own words before counting it.",
   "short": "A US-announced energy ceasefire; the Kremlin did not confirm it",
   "status": "watching"
  },
  {
   "id": "latvia-unidentified-drone-nov-02",
   "date": "2026-11-03",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Latvia issued an air-raid warning overnight. Its armed forces said the drone resembled a type used by Ukraine, and that the drone's origin remained unconfirmed.",
   "sources": [
    {
     "name": "Ukrainska Pravda via Yahoo",
     "date": "2026-11-03",
     "url": "https://www.yahoo.com/news/world/articles/drone-crashes-latvia-nato-aircraft-060900779.html"
    },
    {
     "name": "Latvian Public Media, citing the armed forces",
     "date": "2026-11-03",
     "url": "https://www.lsm.lv/raksts/zinas/latvija/03.11.2026-nbs-svetdien-latvija-visticamak-ielidojis-krievijas-drons-nakti-uz-otrdienu-ukrainas-dronam-lidzigs-lidaparats.a670419/"
    }
   ],
   "quotes": [
    {
     "source": "Ukrainska Pravda via Yahoo",
     "quote": "According to early reports, the object that triggered the alert crashed in the Balvi municipality, near the Russian border.",
     "url": "https://www.yahoo.com/news/world/articles/drone-crashes-latvia-nato-aircraft-060900779.html"
    },
    {
     "source": "Latvian Public Media, citing the armed forces",
     "quote": "tas līdzinājies Ukrainas bruņoto spēku izmantotajiem droniem, tomēr tā tips un izcelsme pagaidām nav apstiprināti",
     "url": "https://www.lsm.lv/raksts/zinas/latvija/03.11.2026-nbs-svetdien-latvija-visticamak-ielidojis-krievijas-drons-nakti-uz-otrdienu-ukrainas-dronam-lidzigs-lidaparats.a670419/"
    }
   ],
   "theater": "Europe",
   "why": "Context, zero points. A visual resemblance falls short of the government's confirmation required by the spillover rule.",
   "gains": "Said by early reports from Ukrainska Pravda. Who will name the drone's origin, and what evidence will they show?",
   "use": "Wait for the Latvian government's finding on where the drone came from.",
   "short": "Latvia reported a drone of unconfirmed origin",
   "status": "context"
  },
  {
   "id": "shenzhen-leaders-talks-nov-19",
   "date": "2026-11-19",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "text": "The presidents of China, Russia and the United States met in Shenzhen. Their joint declaration committed them to further dialogue on nuclear risks. It announced no arms cuts.",
   "sources": [
    {
     "name": "White House",
     "date": "2026-11-19",
     "url": "https://www.whitehouse.gov/briefings-statements/2026/11/u-s-russia-china-heads-of-state-declaration-toward-peace/"
    },
    {
     "name": "Chinese foreign ministry",
     "date": "2026-11-19",
     "url": "https://www.mfa.gov.cn/mfa_eng/xw/zyxw/202611/t20261119_12063266.html"
    }
   ],
   "quotes": [
    {
     "source": "White House",
     "quote": "met in Shenzhen on November 19, 2026",
     "url": "https://www.whitehouse.gov/briefings-statements/2026/11/u-s-russia-china-heads-of-state-declaration-toward-peace/"
    },
    {
     "source": "White House",
     "quote": "The three countries will conduct a dialogue on reducing nuclear risks",
     "url": "https://www.whitehouse.gov/briefings-statements/2026/11/u-s-russia-china-heads-of-state-declaration-toward-peace/"
    },
    {
     "source": "Chinese foreign ministry",
     "quote": "Chinese President Xi Jinping, together with Russian President Vladimir Putin and U.S. President Donald J. Trump, held a China-Russia-U.S. summit in Shenzhen.",
     "url": "https://www.mfa.gov.cn/mfa_eng/xw/zyxw/202611/t20261119_12063266.html"
    }
   ],
   "theater": "Asia Pacific",
   "event": "shenzhen-leaders-summit-2026-11-19",
   "why": "The participating governments confirm direct talks at head-of-state level. The summit counts once as a small move toward calm. The promise of further dialogue earns no arms-control points.",
   "gains": "Said by the White House and China's foreign ministry. What will the participants do next, and when will they report it?",
   "use": "Check the next joint readout for a date or an agreement that changes what the governments actually do.",
   "rail": "The Chinese, Russian and US presidents met in Shenzhen for direct talks.",
   "short": "Chinese, Russian and US presidents held direct talks",
   "status": "scored"
  },
  {
   "id": "pow-swap-dec-15",
   "date": "2026-12-31",
   "grade": "record",
   "rule": "narrows",
   "size": "small",
   "text": "Ukraine and Russia exchanged prisoners of war on December 15 and 16, when Ukraine brought back 1,002 people. The next stages came on December 30 and 31: each side handed over 350 prisoners on each day, officials in both countries said. That completes this exchange. A senior Ukrainian lawmaker says another is planned around January 7.",
   "sources": [
    {
     "name": "NPR",
     "date": "2026-12-16",
     "url": "https://www.npr.org/2026/12/16/nx-s1-6080847/russia-ukraine-prisoner-swap"
    },
    {
     "name": "Kyiv Independent",
     "date": "2026-12-16",
     "url": "https://kyivindependent.com/ukrainian-russian-us-officials-hold-talks-on-belarusian-border-amid-pow-exchange/"
    },
    {
     "name": "Yahoo News, December 23",
     "date": "2026-12-23",
     "url": "https://www.yahoo.com/news/world/articles/leader-ruling-parliamentary-faction-announces-093500598.html"
    },
    {
     "name": "Ukrinform, on the exchange",
     "date": "2026-12-30",
     "url": "https://www.ukrinform.net/rubric-society/4200380-third-phase-of-major-exchange-brings-350-ukrainians-home.html"
    },
    {
     "name": "Yahoo News UK, on the exchange",
     "date": "2026-12-30",
     "url": "https://uk.news.yahoo.com/russia-ukraine-exchange-prisoners-ahead-133500318.html"
    },
    {
     "name": "Yahoo News UK (France 24)",
     "date": "2026-12-30",
     "url": "https://uk.news.yahoo.com/russia-ukraine-swap-350-pows-141225988.html"
    },
    {
     "name": "ABC News (AP), December 31",
     "date": "2026-12-31",
     "url": "https://abcnews.com/International/wireStory/russia-ukraine-enter-2-day-new-year-ceasefire-139277131"
    },
    {
     "name": "NPR, December 31",
     "date": "2026-12-31",
     "url": "https://www.npr.org/2026/12/31/g-s1-161835/russia-ukraine-ceasefire"
    }
   ],
   "quotes": [
    {
     "source": "NPR",
     "quote": "Ukraine and Russia exchanged 500 prisoners of war from each side on Tuesday, Moscow and Kyiv said",
     "url": "https://www.npr.org/2026/12/16/nx-s1-6080847/russia-ukraine-prisoner-swap"
    },
    {
     "source": "Kyiv Independent",
     "quote": "Ukraine and Russia had reached preliminary agreements on another exchange involving around 700 people by the end of December.",
     "url": "https://kyivindependent.com/ukrainian-russian-us-officials-hold-talks-on-belarusian-border-amid-pow-exchange/"
    },
    {
     "source": "Yahoo News, December 23",
     "quote": "On 15-16 December, two stages of a large-scale prisoner swap between Ukraine and Russia took place",
     "url": "https://www.yahoo.com/news/world/articles/leader-ruling-parliamentary-faction-announces-093500598.html"
    },
    {
     "source": "Yahoo News, December 23",
     "quote": "Ukraine brought back 1,002 defenders (500 on the first day and 502 on the second)",
     "url": "https://www.yahoo.com/news/world/articles/leader-ruling-parliamentary-faction-announces-093500598.html"
    },
    {
     "source": "Yahoo News, December 23",
     "quote": "another 700 prisoners of war from each side were planned to be exchanged by the end of 2026",
     "url": "https://www.yahoo.com/news/world/articles/leader-ruling-parliamentary-faction-announces-093500598.html"
    },
    {
     "source": "Ukrinform, on the exchange",
     "quote": "Today saw the third phase of a major prisoner exchange – 350 Ukrainians are returning home",
     "url": "https://www.ukrinform.net/rubric-society/4200380-third-phase-of-major-exchange-brings-350-ukrainians-home.html"
    },
    {
     "source": "Ukrinform, on the exchange",
     "quote": "will take place on 30 December, with the second phase scheduled for 31 December",
     "url": "https://www.ukrinform.net/rubric-society/4200380-third-phase-of-major-exchange-brings-350-ukrainians-home.html"
    },
    {
     "source": "Yahoo News UK, on the exchange",
     "quote": "Russia and Ukraine have each exchanged 350 prisoners of war ahead of a planned New Year ceasefire, according to the Russian defence ministry",
     "url": "https://uk.news.yahoo.com/russia-ukraine-exchange-prisoners-ahead-133500318.html"
    },
    {
     "source": "Yahoo News UK, on the exchange",
     "quote": "which will see the same number exchanged on Thursday",
     "url": "https://uk.news.yahoo.com/russia-ukraine-exchange-prisoners-ahead-133500318.html"
    },
    {
     "source": "Yahoo News UK (France 24)",
     "quote": "350 Russian service members have been returned",
     "url": "https://uk.news.yahoo.com/russia-ukraine-swap-350-pows-141225988.html"
    },
    {
     "source": "ABC News (AP), December 31",
     "quote": "Russia and Ukraine exchanged 350 soldiers from each side at an operation in Belarus, which shares a border with both countries, Moscow and Kyiv officials said",
     "url": "https://abcnews.com/International/wireStory/russia-ukraine-enter-2-day-new-year-ceasefire-139277131"
    },
    {
     "source": "ABC News (AP), December 31",
     "quote": "After swapping the same number the previous day, the two sides wrapped up a series of exchanges that began earlier this month",
     "url": "https://abcnews.com/International/wireStory/russia-ukraine-enter-2-day-new-year-ceasefire-139277131"
    },
    {
     "source": "ABC News (AP), December 31",
     "quote": "A further swap of 500 prisoners on each side is planned for around Jan. 7",
     "url": "https://abcnews.com/International/wireStory/russia-ukraine-enter-2-day-new-year-ceasefire-139277131"
    },
    {
     "source": "NPR, December 31",
     "quote": "The same numbers of prisoners are set to be swapped Thursday in Belarus",
     "url": "https://www.npr.org/2026/12/31/g-s1-161835/russia-ukraine-ceasefire"
    },
    {
     "source": "ABC News (AP), December 31",
     "quote": "according to Davyd Arakhamia, the parliamentary head of Ukraine's governing party",
     "url": "https://abcnews.com/International/wireStory/russia-ukraine-enter-2-day-new-year-ceasefire-139277131"
    }
   ],
   "theater": "Europe",
   "why": "Both sides confirmed the exchanges. They were stages of one large exchange, so it counts once, as small. The last stage extends the date and adds no extra points.",
   "gains": "Said by Ukrainian and Russian officials. Who gains from the exchange, and why around these holidays?",
   "use": "Look around January 7 for the next exchange, and for both sides giving the same count.",
   "short": "Russia and Ukraine exchanged more prisoners",
   "status": "scored",
   "event": "pow-swap-2026-12",
   "rail": "Russia and Ukraine each handed over 350 more prisoners of war on December 31, completing the exchange.",
   "derived": [
    "The Thursday on the page is December 31"
   ]
  },
  {
   "id": "border-talks-dec-16",
   "date": "2026-12-16",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "text": "US envoys met delegations from Ukraine, Russia and Belarus at a crossing on the Belarus and Ukraine border.",
   "sources": [
    {
     "name": "Meduza, citing Belta and TASS",
     "date": "2026-12-16",
     "url": "https://meduza.io/en/news/2026/12/16/u-s-envoys-kushner-and-witkoff-arrive-in-belarus-meet-with-russian-ukrainian-officials"
    },
    {
     "name": "Kyiv Independent",
     "date": "2026-12-16",
     "url": "https://kyivindependent.com/ukrainian-russian-us-officials-hold-talks-on-belarusian-border-amid-pow-exchange/"
    }
   ],
   "quotes": [
    {
     "source": "Meduza, citing Belta and TASS",
     "quote": "met with delegations from Ukraine, Russia, and Belarus at the Novaya Guta border crossing",
     "url": "https://meduza.io/en/news/2026/12/16/u-s-envoys-kushner-and-witkoff-arrive-in-belarus-meet-with-russian-ukrainian-officials"
    },
    {
     "source": "Kyiv Independent",
     "quote": "Ukrainian, U.S., and Russian officials held talks on the Belarusian-Ukrainian border",
     "url": "https://kyivindependent.com/ukrainian-russian-us-officials-hold-talks-on-belarusian-border-amid-pow-exchange/"
    }
   ],
   "theater": "Europe",
   "why": "Delegations from both sides of the war held talks with envoys present. That fits the envoys rule at the small size.",
   "gains": "Said by the Kyiv Independent and Russian state agencies. What did each side bring to the table, and who has said what was agreed?",
   "use": "Watch for a next meeting with a date and a published result.",
   "short": "US, Ukrainian and Russian officials met at the border",
   "status": "scored",
   "event": "belarus-border-talks-2026-12-16",
   "rail": "US, Ukrainian and Russian officials held talks on the Belarus border."
  },
  {
   "id": "putin-trump-call-dec-11",
   "date": "2026-12-11",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "text": "The US and Russian presidents spoke by phone. The Kremlin said Russia proposed two short holiday ceasefires during the call.",
   "sources": [
    {
     "name": "Xinhua, quoting the Kremlin",
     "date": "2026-12-11",
     "url": "https://english.news.cn/europe/20261212/2f811acc6cdf4631b0949088e2236780/c.html"
    },
    {
     "name": "Al Jazeera",
     "date": "2026-12-12",
     "url": "https://www.aljazeera.com/news/2026/12/12/russia-ukraine-agree-holiday-ceasefire-will-it-hold"
    }
   ],
   "quotes": [
    {
     "source": "Xinhua, quoting the Kremlin",
     "quote": "Russian President Vladimir Putin held a phone conversation with U.S. President Donald Trump",
     "url": "https://english.news.cn/europe/20261212/2f811acc6cdf4631b0949088e2236780/c.html"
    },
    {
     "source": "Xinhua, quoting the Kremlin",
     "quote": "Putin had put forward a proposal for two temporary ceasefires",
     "url": "https://english.news.cn/europe/20261212/2f811acc6cdf4631b0949088e2236780/c.html"
    },
    {
     "source": "Al Jazeera",
     "quote": "back-to-back phone calls between United States President Donald Trump and the leaders of Russia and Ukraine",
     "url": "https://www.aljazeera.com/news/2026/12/12/russia-ukraine-agree-holiday-ceasefire-will-it-hold"
    }
   ],
   "theater": "Europe",
   "why": "Rival powers spoke directly at the top level. Small, like other talks. The ceasefire it produced is listed separately at zero.",
   "gains": "Said by the Kremlin's aide as reported by Xinhua, and by Al Jazeera. What did each president want from the call, and what has the White House published about it?",
   "use": "Read each government's own account before trusting one side's version.",
   "short": "Trump and Putin spoke by phone",
   "status": "scored",
   "event": "us-russia-call-2026-12-11",
   "rail": "The US and Russian presidents spoke by phone about a holiday ceasefire."
  },
  {
   "id": "holiday-truce-agreed-dec-11",
   "date": "2026-12-11",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Russia and Ukraine agreed to short holiday truces around New Year and Orthodox Christmas, and Moscow later announced a plan with three of them. The Christmas and New Year truces have since begun, and each is scored on its own.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-12",
     "url": "https://www.aljazeera.com/news/2026/12/12/russia-ukraine-agree-holiday-ceasefire-will-it-hold"
    },
    {
     "name": "Al Jazeera, on the swap",
     "date": "2026-12-15",
     "url": "https://www.aljazeera.com/news/2026/12/15/russia-and-ukraine-conduct-largest-prisoner-swap-of-war"
    },
    {
     "name": "Kyiv Post",
     "date": "2026-12-30",
     "url": "https://www.kyivpost.com/post/94256"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "Moscow and Kyiv have agreed two brief holiday truces",
     "url": "https://www.aljazeera.com/news/2026/12/12/russia-ukraine-agree-holiday-ceasefire-will-it-hold"
    },
    {
     "source": "Al Jazeera",
     "quote": "Moscow later confirmed the agreement.",
     "url": "https://www.aljazeera.com/news/2026/12/12/russia-ukraine-agree-holiday-ceasefire-will-it-hold"
    },
    {
     "source": "Al Jazeera, on the swap",
     "quote": "during three 48-hour ceasefires covering the Christmas and New Year’s holidays",
     "url": "https://www.aljazeera.com/news/2026/12/15/russia-and-ukraine-conduct-largest-prisoner-swap-of-war"
    },
    {
     "source": "Al Jazeera, on the swap",
     "quote": "Kyiv supports the proposed truces",
     "url": "https://www.aljazeera.com/news/2026/12/15/russia-and-ukraine-conduct-largest-prisoner-swap-of-war"
    },
    {
     "source": "Kyiv Post",
     "quote": "The ceasefire, the second of three holiday truces brokered by Washington",
     "url": "https://www.kyivpost.com/post/94256"
    },
    {
     "source": "Al Jazeera, on the swap",
     "quote": "Moscow announced on Monday that Russia’s military will pause hostilities with Ukraine during three 48-hour ceasefires",
     "url": "https://www.aljazeera.com/news/2026/12/15/russia-and-ukraine-conduct-largest-prisoner-swap-of-war"
    }
   ],
   "theater": "Europe",
   "why": "Context, zero points. An agreed date is not yet quiet guns. The truces that began are scored under war narrows.",
   "gains": "Said by both governments, through Al Jazeera. Who will report violations, and will either side publish what it sees?",
   "use": "Check on each truce date whether the guns actually stopped.",
   "short": "Holiday truces agreed; two have begun",
   "status": "context"
  },
  {
   "id": "xi-trump-g20-dec-15",
   "date": "2026-12-15",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "text": "The US and Chinese presidents held face-to-face talks at the summit of major economies in Miami.",
   "sources": [
    {
     "name": "Korea Times",
     "date": "2026-12-17",
     "url": "https://www.koreatimes.co.kr/world/20261217/china-hails-us-ties-after-g20-talks-despite-tensions"
    }
   ],
   "quotes": [
    {
     "source": "Korea Times",
     "quote": "The fourth face-to-face talks this year between the U.S. president and his Chinese counterpart Xi Jinping",
     "url": "https://www.koreatimes.co.kr/world/20261217/china-hails-us-ties-after-g20-talks-despite-tensions"
    }
   ],
   "theater": "Asia",
   "why": "Rival powers talked directly at the top level. Small under the talks rule. Trade and technology outcomes do not score.",
   "gains": "Said by the Korea Times, quoting China's foreign minister. How does each government describe the same meeting, and where do the accounts differ?",
   "use": "Compare China's account with any US account before repeating either.",
   "short": "Trump and Xi talked face to face in Miami",
   "status": "scored",
   "event": "us-china-g20-2026-12",
   "rail": "The US and Chinese presidents talked face to face in Miami."
  },
  {
   "id": "romania-waters-ships-dec-18",
   "date": "2026-12-18",
   "grade": "record",
   "rule": "shiphit",
   "size": "medium",
   "text": "Three commercial ships were struck by drones in Romanian waters. Romania, a NATO member, says the drones were Russian. Moscow denies involvement.",
   "sources": [
    {
     "name": "NBC News (AP)",
     "date": "2026-12-19",
     "url": "https://www.nbcnews.com/world/europe/romanian-president-blames-russia-drone-attacks-3-ships-black-sea-rcna615589"
    }
   ],
   "quotes": [
    {
     "source": "NBC News (AP)",
     "quote": "Three vessels were struck by drones Friday evening in Romanian waters",
     "url": "https://www.nbcnews.com/world/europe/romanian-president-blames-russia-drone-attacks-3-ships-black-sea-rcna615589"
    },
    {
     "source": "NBC News (AP)",
     "quote": "the drones that hit the commercial ships yesterday are Russian drones sent from the Crimean Peninsula",
     "url": "https://www.nbcnews.com/world/europe/romanian-president-blames-russia-drone-attacks-3-ships-black-sea-rcna615589"
    },
    {
     "source": "NBC News (AP)",
     "quote": "Moscow has repeatedly denied any involvement in the incidents.",
     "url": "https://www.nbcnews.com/world/europe/romanian-president-blames-russia-drone-attacks-3-ships-black-sea-rcna615589"
    }
   ],
   "theater": "Europe",
   "why": "The government whose waters were hit confirmed it. Several ships in one night is medium under shipping hit. Drones entering Romanian airspace around the same time add nothing on their own.",
   "gains": "Said by Romania's president, and denied by Moscow. What evidence on the drones has been published, and who has checked it?",
   "use": "Watch whether Romania asks its allies for formal talks. That would be the next real step.",
   "short": "Drones struck three ships in Romanian waters",
   "status": "scored",
   "event": "romania-waters-ships-2026-12-18",
   "rail": "Drones struck three commercial ships in Romanian waters."
  },
  {
   "id": "hormuz-strikes-dec-14-21",
   "date": "2026-12-31",
   "grade": "record",
   "rule": "shiphit",
   "size": "big",
   "text": "The UK's maritime trade office confirmed repeated strikes on ships in the Gulf and near the Strait of Hormuz, including an engine room fire on a gas tanker on December 14. More followed, among them a gas tanker and a cargo ship off Khor Fakkan in the Emirates. The office also received a report of a tanker struck south of Basra in Iraq. On December 24 a tanker at anchor off Oman was hit, with multiple casualties reported, and India said at least two people were missing. On December 25 a tanker was hit in the Gulf off Al Jubail in Saudi Arabia; a fire was put out and all crew were safe. On December 27 another tanker was struck near Khasab in Oman; all crew were reported safe. On December 28 two more ships were struck near Oman. One was the cargo ship Ocean Freedom, first reported as a tanker. India said a sailor on it died, and the ship's manager confirmed a death on board. On December 29 one more tanker was struck in the strait, crew safe, and a projectile exploded near another off Iraq, with no damage reported. On December 30 a vehicle carrier was struck off Fujairah in the Emirates and a fire broke out on board. Late on December 31 a tanker north of Sohar in Oman reported an explosion from an unknown projectile on its side, with no casualties reported. India's shipping minister said the tanker Al Faya was struck by a projectile on December 31 and that three of its crew were missing, two of them Indian. We could not tell whether it is the same ship. Qatar blamed Iran for a strike on a gas carrier partly owned by a Qatari company.",
   "sources": [
    {
     "name": "Cyprus Mail",
     "date": "2026-12-15",
     "url": "https://cyprus-mail.com/2026/12/15/lng-tanker-hit-in-strait-of-hormuz-iran-says-two-tankers-struck-naval-mines"
    },
    {
     "name": "gCaptain",
     "date": "2026-12-22",
     "url": "https://gcaptain.com/lng-tanker-set-ablaze-as-fresh-attacks-rock-middle-east-shipping/"
    },
    {
     "name": "Hatha Alyoum",
     "date": "2026-12-23",
     "url": "https://en.hathalyoum.net/articles/312999"
    },
    {
     "name": "The Peninsula Qatar",
     "date": "2026-12-23",
     "url": "https://thepeninsulaqatar.com/article/23/12/2026/qatar-strongly-condemns-irans-targeting-of-qatari-lng-carrier-al-shamal"
    },
    {
     "name": "gCaptain (Reuters), December 24",
     "date": "2026-12-24",
     "url": "https://gcaptain.com/two-tankers-attacked-off-oman-ukmto-says/"
    },
    {
     "name": "Al Jazeera",
     "date": "2026-12-24",
     "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast"
    },
    {
     "name": "Yahoo News (Investing.com)",
     "date": "2026-12-25",
     "url": "https://www.yahoo.com/news/world/articles/projectile-strikes-tanker-off-saudi-170402853.html"
    },
    {
     "name": "Shafaq News",
     "date": "2026-12-25",
     "url": "https://shafaq.com/en/World/UKMTO-Tanker-hit-off-Saudi-Arabia-s-Jubail"
    },
    {
     "name": "Middle East Eye",
     "date": "2026-12-27",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-struck-unknown-projectile-omans-khasab-ukmto-says"
    },
    {
     "name": "GMA News (Reuters)",
     "date": "2026-12-28",
     "url": "https://www.gmanetwork.com/news/topstories/world/1013985/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/story/"
    },
    {
     "name": "Middle East Eye, December 28",
     "date": "2026-12-28",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-tanker-struck-unknown-projectile-hormuz"
    },
    {
     "name": "Gulf News, December 29",
     "date": "2026-12-29",
     "url": "https://gulfnews.com/business/energy/another-tanker-hit-in-hormuz-ukmto-issues-fresh-warning-as-gulf-shipping-risks-mount-1.500800033"
    },
    {
     "name": "WHBL (Reuters)",
     "date": "2026-12-29",
     "url": "https://whbl.com/2026/12/29/tanker-attacked-off-iraq-another-in-hormuz-ukmto-says/"
    },
    {
     "name": "JNS",
     "date": "2026-12-29",
     "url": "https://www.jns.org/news/world/indian-seafarer-killed-in-drone-attack-on-ship-in-strait-of-hormuz"
    },
    {
     "name": "The Wire",
     "date": "2026-12-29",
     "url": "https://m.thewire.in/article/travel/matter-of-grave-concern-india-condemns-attack-on-vessel-in-strait-of-hormuz-killing-indian-seafarer"
    },
    {
     "name": "Baird Maritime",
     "date": "2026-12-30",
     "url": "https://www.bairdmaritime.com/security/incidents/acts-of-war/strait-hormuz-vessels-projectile-strikes"
    },
    {
     "name": "Yahoo News (Reuters), December 30",
     "date": "2026-12-30",
     "url": "https://www.yahoo.com/news/articles/projectile-hits-vehicle-carrier-gulf-090353374.html"
    },
    {
     "name": "Deccan Herald",
     "date": "2027-01-01",
     "url": "https://www.deccanherald.com/world/west-asia/tanker-reports-explosion-off-omans-sohar-ukmto-says-4274031"
    },
    {
     "name": "Defcon Level, copying the UK warning",
     "date": "2027-01-01",
     "url": "https://www.defconlevel.com/alert/2027-01-01-tanker-reports-explosion-from-unknown-projectile-north-of-sohar-oman"
    },
    {
     "name": "The National, January 1",
     "date": "2027-01-01",
     "url": "https://thenationalnews.com/news/uae/2027/01/01/indian-consulate-in-dubai-focuses-on-safety-of-sailors-after-tanker-attack-in-strait-of-hormuz"
    }
   ],
   "quotes": [
    {
     "source": "Cyprus Mail",
     "quote": "An outbound liquefied natural gas tanker was struck by an unidentified projectile in the Strait of Hormuz on December 14, sparking a fire in its engine room, the United Kingdom Maritime Trade Operations said on Tuesday.",
     "url": "https://cyprus-mail.com/2026/12/15/lng-tanker-hit-in-strait-of-hormuz-iran-says-two-tankers-struck-naval-mines"
    },
    {
     "source": "gCaptain",
     "quote": "an LNG tanker and a cargo ship were struck in separate incidents off Khor Fakkan, UAE, on Tuesday",
     "url": "https://gcaptain.com/lng-tanker-set-ablaze-as-fresh-attacks-rock-middle-east-shipping/"
    },
    {
     "source": "gCaptain",
     "quote": "UK Maritime Trade Operations (UKMTO) issued four new attack warnings Tuesday",
     "url": "https://gcaptain.com/lng-tanker-set-ablaze-as-fresh-attacks-rock-middle-east-shipping/"
    },
    {
     "source": "Hatha Alyoum",
     "quote": "it received a report of a tanker being struck by an “unknown projectile” south of Basra in Iraq",
     "url": "https://en.hathalyoum.net/articles/312999"
    },
    {
     "source": "The Peninsula Qatar",
     "quote": "condemned in the strongest terms the Islamic Republic of Iran's targeting of the liquefied natural gas (LNG) carrier Al Shamal, jointly owned by Qatar Gas Transport Company Limited (Nakilat)",
     "url": "https://thepeninsulaqatar.com/article/23/12/2026/qatar-strongly-condemns-irans-targeting-of-qatari-lng-carrier-al-shamal"
    },
    {
     "source": "gCaptain (Reuters), December 24",
     "quote": "Dec 24 (Reuters)",
     "url": "https://gcaptain.com/two-tankers-attacked-off-oman-ukmto-says/"
    },
    {
     "source": "gCaptain (Reuters), December 24",
     "quote": "a tanker struck by an unknown projectile while at anchor 22 nautical miles north of Oman’s Sohar",
     "url": "https://gcaptain.com/two-tankers-attacked-off-oman-ukmto-says/"
    },
    {
     "source": "gCaptain (Reuters), December 24",
     "quote": "multiple casualties were reported",
     "url": "https://gcaptain.com/two-tankers-attacked-off-oman-ukmto-says/"
    },
    {
     "source": "Al Jazeera",
     "quote": "at least two people are missing and three others have been injured",
     "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast"
    },
    {
     "source": "Al Jazeera",
     "quote": "an oil tanker carrying 13 Indian crew members came under attack near Oman",
     "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast"
    },
    {
     "source": "Al Jazeera",
     "quote": "at least eight Indian crew members had been rescued safely",
     "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast"
    },
    {
     "source": "Al Jazeera",
     "quote": "India says at least two people are missing",
     "url": "https://www.aljazeera.com/news/2026/12/24/two-indian-crew-missing-after-tankers-struck-off-oman-coast"
    },
    {
     "source": "Yahoo News (Investing.com)",
     "quote": "A projectile struck a tanker 66 nautical miles off Al Jubail, Saudi Arabia, on Friday, causing a fire that was later extinguished",
     "url": "https://www.yahoo.com/news/world/articles/projectile-strikes-tanker-off-saudi-170402853.html"
    },
    {
     "source": "Yahoo News (Investing.com)",
     "quote": "All crew members were safe",
     "url": "https://www.yahoo.com/news/world/articles/projectile-strikes-tanker-off-saudi-170402853.html"
    },
    {
     "source": "Shafaq News",
     "quote": "20261225-UKMTO_WARNING_270_26",
     "url": "https://shafaq.com/en/World/UKMTO-Tanker-hit-off-Saudi-Arabia-s-Jubail"
    },
    {
     "source": "Middle East Eye",
     "quote": "A tanker was struck by an unknown projectile 18 nautical miles northeast of Oman's Khasab",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-struck-unknown-projectile-omans-khasab-ukmto-says"
    },
    {
     "source": "Middle East Eye",
     "quote": "27 December 2026",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-struck-unknown-projectile-omans-khasab-ukmto-says"
    },
    {
     "source": "Middle East Eye",
     "quote": "It said all crew were reported safe",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-struck-unknown-projectile-omans-khasab-ukmto-says"
    },
    {
     "source": "GMA News (Reuters)",
     "quote": "Two tankers were struck on Monday near Oman while transiting the Strait of Hormuz, the United Kingdom Maritime Trade Operations agency said",
     "url": "https://www.gmanetwork.com/news/topstories/world/1013985/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/story/"
    },
    {
     "source": "GMA News (Reuters)",
     "quote": "It said all crew members were reported safe",
     "url": "https://www.gmanetwork.com/news/topstories/world/1013985/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/story/"
    },
    {
     "source": "Middle East Eye, December 28",
     "quote": "One crew member was injured",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-tanker-struck-unknown-projectile-hormuz"
    },
    {
     "source": "GMA News (Reuters)",
     "quote": "was struck by an unknown projectile 9 nautical miles east of Kumzar, Oman, injuring one crew member, UKMTO said",
     "url": "https://www.gmanetwork.com/news/topstories/world/1013985/two-tankers-struck-by-projectiles-near-oman-while-transiting-hormuz-ukmto-says/story/"
    },
    {
     "source": "Gulf News, December 29",
     "quote": "A tanker was struck by an unknown projectile while sailing through the Strait of Hormuz, the United Kingdom Maritime Trade Operations (UKMTO) reported on Tuesday, Dec. 29, 2026",
     "url": "https://gulfnews.com/business/energy/another-tanker-hit-in-hormuz-ukmto-issues-fresh-warning-as-gulf-shipping-risks-mount-1.500800033"
    },
    {
     "source": "Gulf News, December 29",
     "quote": "All crew members were reported \"safe\"",
     "url": "https://gulfnews.com/business/energy/another-tanker-hit-in-hormuz-ukmto-issues-fresh-warning-as-gulf-shipping-risks-mount-1.500800033"
    },
    {
     "source": "WHBL (Reuters)",
     "quote": "An unidentified projectile exploded near the starboard side of a tanker 42 nautical miles south of Iraq's Al Faw on Tuesday",
     "url": "https://whbl.com/2026/12/29/tanker-attacked-off-iraq-another-in-hormuz-ukmto-says/"
    },
    {
     "source": "JNS",
     "quote": "An Indian seafarer died of injuries sustained in a drone attack on the Antigua and Barbuda-flagged vessel Ocean Freedom on Monday, Indian Ports, Shipping and Waterways Minister Sarbananda Sonowal announced on Tuesday",
     "url": "https://www.jns.org/news/world/indian-seafarer-killed-in-drone-attack-on-ship-in-strait-of-hormuz"
    },
    {
     "source": "JNS",
     "quote": "did not say who was responsible for the attack",
     "url": "https://www.jns.org/news/world/indian-seafarer-killed-in-drone-attack-on-ship-in-strait-of-hormuz"
    },
    {
     "source": "The Wire",
     "quote": "India on Tuesday (December 29) strongly condemned an attack on an Antigua and Barbuda-flagged commercial vessel in the Strait of Hormuz",
     "url": "https://m.thewire.in/article/travel/matter-of-grave-concern-india-condemns-attack-on-vessel-in-strait-of-hormuz-killing-indian-seafarer"
    },
    {
     "source": "The Wire",
     "quote": "came under attack on Monday, December 28, 2026",
     "url": "https://m.thewire.in/article/travel/matter-of-grave-concern-india-condemns-attack-on-vessel-in-strait-of-hormuz-killing-indian-seafarer"
    },
    {
     "source": "The Wire",
     "quote": "a drone attack on the cargo ship",
     "url": "https://m.thewire.in/article/travel/matter-of-grave-concern-india-condemns-attack-on-vessel-in-strait-of-hormuz-killing-indian-seafarer"
    },
    {
     "source": "WHBL (Reuters)",
     "quote": "No damage, casualties or environmental impact were reported",
     "url": "https://whbl.com/2026/12/29/tanker-attacked-off-iraq-another-in-hormuz-ukmto-says/"
    },
    {
     "source": "Baird Maritime",
     "quote": "Ozellar Ship Management's confirmation that a seafarer on Ocean Freedom was killed",
     "url": "https://www.bairdmaritime.com/security/incidents/acts-of-war/strait-hormuz-vessels-projectile-strikes"
    },
    {
     "source": "Baird Maritime",
     "quote": "a projectile struck the starboard side of her bridge about nine nautical miles east of Kumzar, Oman",
     "url": "https://www.bairdmaritime.com/security/incidents/acts-of-war/strait-hormuz-vessels-projectile-strikes"
    },
    {
     "source": "Baird Maritime",
     "quote": "UKMTO, which first identified the vessel as a tanker, said the master reported one crewmember injured",
     "url": "https://www.bairdmaritime.com/security/incidents/acts-of-war/strait-hormuz-vessels-projectile-strikes"
    },
    {
     "source": "Yahoo News (Reuters), December 30",
     "quote": "Dec 30 (Reuters)",
     "url": "https://www.yahoo.com/news/articles/projectile-hits-vehicle-carrier-gulf-090353374.html"
    },
    {
     "source": "Yahoo News (Reuters), December 30",
     "quote": "five nautical miles east of Fujairah, causing a fire on",
     "url": "https://www.yahoo.com/news/articles/projectile-hits-vehicle-carrier-gulf-090353374.html"
    },
    {
     "source": "Yahoo News (Reuters), December 30",
     "quote": "An unidentified projectile struck a vehicle carrier in the Gulf of Oman on Wednesday, five nautical miles east of Fujairah, causing a fire on board",
     "url": "https://www.yahoo.com/news/articles/projectile-hits-vehicle-carrier-gulf-090353374.html"
    },
    {
     "source": "Deccan Herald",
     "quote": "A tanker reported an explosion caused by an unknown projectile on its port side, 9 nautical miles north of Oman's Sohar, the United Kingdom Maritime Trade Operations (UKMTO) said",
     "url": "https://www.deccanherald.com/world/west-asia/tanker-reports-explosion-off-omans-sohar-ukmto-says-4274031"
    },
    {
     "source": "Deccan Herald",
     "quote": "no casualties were reported",
     "url": "https://www.deccanherald.com/world/west-asia/tanker-reports-explosion-off-omans-sohar-ukmto-says-4274031"
    },
    {
     "source": "Defcon Level, copying the UK warning",
     "quote": "Incident Date: 31 Dec 2026 | Incident Time: 2256UTC",
     "url": "https://www.defconlevel.com/alert/2027-01-01-tanker-reports-explosion-from-unknown-projectile-north-of-sohar-oman"
    },
    {
     "source": "The National, January 1",
     "quote": "three personnel remain unaccounted for, including two Indian seafarers",
     "url": "https://thenationalnews.com/news/uae/2027/01/01/indian-consulate-in-dubai-focuses-on-safety-of-sailors-after-tanker-attack-in-strait-of-hormuz"
    },
    {
     "source": "The National, January 1",
     "quote": "was struck on December 31",
     "url": "https://thenationalnews.com/news/uae/2027/01/01/indian-consulate-in-dubai-focuses-on-safety-of-sailors-after-tanker-attack-in-strait-of-hormuz"
    },
    {
     "source": "The National, January 1",
     "quote": "the Liberia-flagged MT Al Faya tanker was struck by a projectile while sailing towards Fujairah",
     "url": "https://thenationalnews.com/news/uae/2027/01/01/indian-consulate-in-dubai-focuses-on-safety-of-sailors-after-tanker-attack-in-strait-of-hormuz"
    },
    {
     "source": "The National, January 1",
     "quote": "said Indian Shipping Minister Sarbananda Sonowal",
     "url": "https://thenationalnews.com/news/uae/2027/01/01/indian-consulate-in-dubai-focuses-on-safety-of-sailors-after-tanker-attack-in-strait-of-hormuz"
    }
   ],
   "theater": "Middle East",
   "why": "Confirmed by the UK's maritime trade office. This run of strikes counts once: repeated incidents on one sea route. It was medium until December 30. It is now big because a sailor was killed: the maritime office reported the strike, and India's government and the ship's manager confirmed the death.",
   "gains": "Said by the UK maritime trade office, by the ship's manager and India, which has not said who was responsible for the death, and by Qatar, which blames Iran for one strike. Who fired, and who has shown it?",
   "use": "Watch the maritime trade office's alerts and the insurers' war-risk notices.",
   "short": "Repeated strikes on ships near Hormuz; one sailor died",
   "status": "scored",
   "event": "hormuz-strikes-2026-12",
   "rail": "Ships were struck again and again near the Strait of Hormuz. A sailor was killed, his ship's manager confirmed.",
   "derived": [
    "December 25 is the Friday on the maritime office's warning",
    "December 28 is the Monday on the maritime office's reports",
    "December 30 is the day the size was changed on this meter"
   ]
  },
  {
   "id": "lilac-sunk-djibouti-dec-16",
   "date": "2026-12-16",
   "grade": "record",
   "rule": "shiphit",
   "size": "medium",
   "text": "A tanker sank off Djibouti after being struck by an unknown projectile. Part of the crew was reported missing.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-16",
     "url": "https://www.aljazeera.com/news/2026/12/16/oil-tanker-sunk-four-crew-missing-after-attack-off-djibouti"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "A tanker has sunk off the coast of Djibouti after an attack that caused multiple casualties, the United Kingdom Maritime Trade Operations (UKMTO) has reported.",
     "url": "https://www.aljazeera.com/news/2026/12/16/oil-tanker-sunk-four-crew-missing-after-attack-off-djibouti"
    },
    {
     "source": "Al Jazeera",
     "quote": "19 were rescued by a sailing yacht whose Master witnessed the attack, while four remain missing",
     "url": "https://www.aljazeera.com/news/2026/12/16/oil-tanker-sunk-four-crew-missing-after-attack-off-djibouti"
    }
   ],
   "theater": "Middle East",
   "why": "Reported by the UK's maritime trade office. A ship lost is real damage: medium. No death was confirmed on the page read.",
   "gains": "Said by the UK maritime trade office, with crew figures from a security firm, as reported by Al Jazeera. Who fired, and why has no party been named?",
   "use": "Watch for an official finding on who fired and on the missing crew.",
   "short": "A tanker sank off Djibouti after a strike",
   "status": "scored",
   "event": "lilac-djibouti-2026-12-16",
   "rail": "A tanker sank off Djibouti after being struck."
  },
  {
   "id": "kuwait-airbase-dec-14",
   "date": "2026-12-14",
   "grade": "record",
   "rule": "widens",
   "size": "small",
   "text": "Iran's Revolutionary Guard said it struck a military base in Kuwait used by US forces. Kuwait's foreign ministry condemned the attack on its territory.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-14",
     "url": "https://www.aljazeera.com/news/2026/12/14/why-has-iran-struck-kuwaits-airbase-again"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "says it has struck a military base in Kuwait",
     "url": "https://www.aljazeera.com/news/2026/12/14/why-has-iran-struck-kuwaits-airbase-again"
    },
    {
     "source": "Al Jazeera",
     "quote": "Kuwait condemned the attack on its territory",
     "url": "https://www.aljazeera.com/news/2026/12/14/why-has-iran-struck-kuwaits-airbase-again"
    }
   ],
   "theater": "Middle East",
   "why": "A country at war hit a country that is not in that war, and Kuwait's government confirmed it. No injury was reported on the page read: small.",
   "gains": "Said by Iran's Revolutionary Guard and Kuwait's foreign ministry. Who gains if a Gulf host is drawn further in, and what has the United States confirmed?",
   "use": "Watch whether Kuwait asks for help under a defence agreement.",
   "short": "Iran struck a base in Kuwait",
   "status": "scored",
   "event": "kuwait-airbase-2026-12-14",
   "rail": "Iran said it struck a base in Kuwait; Kuwait condemned it."
  },
  {
   "id": "moldova-drones-dec-09",
   "date": "2026-12-09",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Moldova's defence ministry reported two drones crossing its airspace from Ukraine during a Russian attack. No casualties were reported.",
   "sources": [
    {
     "name": "h.ua",
     "date": "2026-12-09",
     "url": "https://en.h.ua/2026/12/09/two-russian-drones-enter-moldovan-airspace"
    },
    {
     "name": "Mezha, citing European Pravda",
     "date": "2026-12-09",
     "url": "https://mezha.net/eng/news/mezha-4cf2ae8172361ae86908dced_2_russian_drones"
    }
   ],
   "quotes": [
    {
     "source": "h.ua",
     "quote": "violated Moldova's airspace on the morning of 9 December during a mass Russian attack on Ukraine",
     "url": "https://en.h.ua/2026/12/09/two-russian-drones-enter-moldovan-airspace"
    },
    {
     "source": "Mezha, citing European Pravda",
     "quote": "Moldova’s Ministry of Defense reported this",
     "url": "https://mezha.net/eng/news/mezha-4cf2ae8172361ae86908dced_2_russian_drones"
    }
   ],
   "theater": "Europe",
   "why": "Context, zero points. Police recovered debris, but the pages read do not show the government saying whose drones they were. The Latvia sighting was treated the same way.",
   "gains": "Said by Moldova's defence ministry, as reported. Whose drones were they, and has the debris been examined?",
   "use": "Look for the ministry's finding on the debris.",
   "short": "Two drones crossed Moldova; owner not confirmed",
   "status": "context"
  },
  {
   "id": "houthi-saudi-strikes-dec",
   "date": "2026-12-31",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Yemen's Houthis and Saudi Arabia keep striking each other. An attack on the Saudi port of Jazan killed one worker in December. On December 30 the Houthis said they had hit four sites in Saudi Arabia, two of them ports. Overnight into December 31 they told people to leave a tower in Riyadh, and the Saudi-led coalition said it destroyed a missile fired toward the Riyadh region. This is fighting inside a war already running.",
   "sources": [
    {
     "name": "The National",
     "date": "2026-12-21",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/21/filipino-worker-killed-and-two-others-injured-in-houthi-attack-on-saudi-port-of-jazan/"
    },
    {
     "name": "Daily Jang",
     "date": "2026-12-30",
     "url": "https://jang.com.pk/en/78497-houthis-claim-four-saudi-strikes-as-oil-tanker-hit-at-aramco-refinery-news"
    },
    {
     "name": "The National, December 31",
     "date": "2026-12-31",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/saudi-led-coalition-says-houthis-have-positioned-naval-mines-in-red-sea/"
    }
   ],
   "quotes": [
    {
     "source": "The National",
     "quote": "A Filipino worker was killed and two others injured in an attack by Yemen’s Houthi rebels on a port in Saudi Arabia’s Red Sea city of Jazan, Saudi authorities said",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/21/filipino-worker-killed-and-two-others-injured-in-houthi-attack-on-saudi-port-of-jazan/"
    },
    {
     "source": "Daily Jang",
     "quote": "hit a tanker moored at the complex early Wednesday",
     "url": "https://jang.com.pk/en/78497-houthis-claim-four-saudi-strikes-as-oil-tanker-hit-at-aramco-refinery-news"
    },
    {
     "source": "Daily Jang",
     "quote": "said it carried out attacks on four sites in Saudi Arabia",
     "url": "https://jang.com.pk/en/78497-houthis-claim-four-saudi-strikes-as-oil-tanker-hit-at-aramco-refinery-news"
    },
    {
     "source": "The National, December 31",
     "quote": "Early on Thursday, the Houthis told people to evacuate Riyadh's Al Majdoul Tower",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/saudi-led-coalition-says-houthis-have-positioned-naval-mines-in-red-sea/"
    },
    {
     "source": "The National, December 31",
     "quote": "it had intercepted and destroyed a ballistic missile",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/saudi-led-coalition-says-houthis-have-positioned-naval-mines-in-red-sea/"
    },
    {
     "source": "Daily Jang",
     "quote": "named operations targeting a power plant in Riyadh, Abha International Airport and the ports of Jeddah and Jazan",
     "url": "https://jang.com.pk/en/78497-houthis-claim-four-saudi-strikes-as-oil-tanker-hit-at-aramco-refinery-news"
    },
    {
     "source": "The National, December 31",
     "quote": "launched by the Houthis towards the Riyadh region",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/saudi-led-coalition-says-houthis-have-positioned-naval-mines-in-red-sea/"
    },
    {
     "source": "The National, December 31",
     "quote": "In response to escalating Houthi attacks since July, Saudi Arabia has resumed",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/saudi-led-coalition-says-houthis-have-positioned-naval-mines-in-red-sea/"
    },
    {
     "source": "The National, December 31",
     "quote": "air strikes against Houthi-held areas in Yemen",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/saudi-led-coalition-says-houthis-have-positioned-naval-mines-in-red-sea/"
    }
   ],
   "theater": "Middle East",
   "why": "Context, zero points. The meter scores a war getting wider or narrower; this is fighting inside one already running.",
   "gains": "Said by Saudi authorities, the coalition and the Houthis. Who gains if the strikes go on, and what does each side say would make it stop?",
   "use": "Watch for a ceasefire both sides confirm, which would score.",
   "short": "Houthis and Saudi Arabia still trading strikes; zero points",
   "status": "context",
   "derived": [
    "December 31 is the Thursday on The National page",
    "one worker is the Filipino worker on the first page",
    "December 30 is the Wednesday on the Daily Jang page"
   ]
  },
  {
   "id": "kuwait-patriot-site-dec-22",
   "date": "2026-12-22",
   "grade": "record",
   "rule": "widens",
   "size": "small",
   "text": "Iran's Revolutionary Guard said it fired missiles at a US air defence site on a base in Kuwait. Kuwait's foreign ministry condemned Iranian attacks on its territory, and its military said its air defences responded.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-22",
     "url": "https://www.aljazeera.com/news/2026/12/22/irans-irgc-says-it-hits-us-patriot-missile-site-at-kuwait-military"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "The IRGC said it fired surface-to-surface missiles at the Patriot site at Ali Al Salem airbase",
     "url": "https://www.aljazeera.com/news/2026/12/22/irans-irgc-says-it-hits-us-patriot-missile-site-at-kuwait-military"
    },
    {
     "source": "Al Jazeera",
     "quote": "strongest condemnation and denunciation of the repeated, illicit Iranian aggressions against the country",
     "url": "https://www.aljazeera.com/news/2026/12/22/irans-irgc-says-it-hits-us-patriot-missile-site-at-kuwait-military"
    },
    {
     "source": "Al Jazeera",
     "quote": "its air defences confronted",
     "url": "https://www.aljazeera.com/news/2026/12/22/irans-irgc-says-it-hits-us-patriot-missile-site-at-kuwait-military"
    }
   ],
   "theater": "Middle East",
   "why": "Kuwait is not in that war, and its government confirmed the attack. It is a separate attack from the one on December 14. No injury was reported on the page read: small.",
   "derived": [
    "December 14 is the date of the earlier Kuwait fact on this meter"
   ],
   "gains": "Said by Iran's Revolutionary Guard and Kuwait's foreign ministry. Who gains if a Gulf host is drawn further in, and what has the United States confirmed?",
   "use": "Watch whether Kuwait asks for help under a defence agreement, or whether mediators get a pause.",
   "short": "Iran struck a base in Kuwait again",
   "status": "scored",
   "event": "kuwait-airbase-2026-12-22",
   "rail": "Iran said it fired on a base in Kuwait; Kuwait condemned it."
  },
  {
   "id": "kuwait-italians-nov-26",
   "date": "2026-11-26",
   "grade": "record",
   "rule": "widens",
   "size": "big",
   "text": "Two Italian technicians were killed in a drone attack on a military site in Kuwait. Kuwait and Italy blamed Iran. Iran denied any part in it and offered a joint investigation.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-11-27",
     "url": "https://www.aljazeera.com/news/2026/11/27/italians-killed-in-kuwait-why-is-iran-denying-responsibility"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "Two Italian technicians were killed in a drone attack on a military site in Kuwait on Thursday",
     "url": "https://www.aljazeera.com/news/2026/11/27/italians-killed-in-kuwait-why-is-iran-denying-responsibility"
    },
    {
     "source": "Al Jazeera",
     "quote": "Iran has denied any involvement.",
     "url": "https://www.aljazeera.com/news/2026/11/27/italians-killed-in-kuwait-why-is-iran-denying-responsibility"
    },
    {
     "source": "Al Jazeera",
     "quote": "offered to mount a joint investigation",
     "url": "https://www.aljazeera.com/news/2026/11/27/italians-killed-in-kuwait-why-is-iran-denying-responsibility"
    },
    {
     "source": "Al Jazeera",
     "quote": "Kuwait and Italy blamed Iran.",
     "url": "https://www.aljazeera.com/news/2026/11/27/italians-killed-in-kuwait-why-is-iran-denying-responsibility"
    }
   ],
   "theater": "Middle East",
   "why": "Kuwait is not in that war, and its government confirmed the attack and blamed Iran. People were killed: big. Iran's denial is listed beside it. Added late, on the December 22 check.",
   "derived": [
    "December 22 is the date this meter was checked"
   ],
   "gains": "Said by Kuwait and Italy, and denied by Iran. Who launched the drones, and will the joint investigation Iran offered take place?",
   "use": "Look for published findings on the drones before settling on who sent them.",
   "short": "Two Italians killed in a drone attack in Kuwait",
   "status": "scored",
   "event": "kuwait-drones-2026-11-26",
   "rail": "A drone attack in Kuwait killed two Italians. Kuwait blamed Iran; Iran denied it."
  },
  {
   "id": "red-sea-ships-dec-19-20",
   "date": "2026-12-30",
   "grade": "record",
   "rule": "shiphit",
   "size": "medium",
   "text": "Ships were hit on both sides of the Red Sea fight. The Saudi-led coalition struck three vessels at a Houthi-held port. A day later a tanker reported being struck at a Saudi oil terminal, the UK's maritime trade office said. On December 30 another tanker was struck at the Jazan refinery; the office said the crew were safe, and the Houthis said they had hit a tanker there. The day before, the Houthis had told ships to stay away from Saudi ports on the Red Sea.",
   "sources": [
    {
     "name": "The National",
     "date": "2026-12-21",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/21/filipino-worker-killed-and-two-others-injured-in-houthi-attack-on-saudi-port-of-jazan/"
    },
    {
     "name": "The Jerusalem Post (Reuters)",
     "date": "2026-12-22",
     "url": "https://www.jpost.com/middle-east/article-918959"
    },
    {
     "name": "Middle East Eye, December 30",
     "date": "2026-12-30",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-struck-tanker-saudi-port"
    },
    {
     "name": "The Maritime Executive",
     "date": "2026-12-30",
     "url": "https://maritime-executive.com/article/second-tanker-hit-at-port-of-jazan-saudi-arabia"
    },
    {
     "name": "3News",
     "date": "2026-12-30",
     "url": "https://3news.com/news/world/houthis-saudi-red-sea-ports-evacuate-jazan-tanker"
    }
   ],
   "quotes": [
    {
     "source": "The National",
     "quote": "On Saturday the coalition targeted three vessels it accused of",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/21/filipino-worker-killed-and-two-others-injured-in-houthi-attack-on-saudi-port-of-jazan/"
    },
    {
     "source": "The Jerusalem Post (Reuters)",
     "quote": "A tanker also reported being struck on Sunday by an unknown projectile while alongside the Saudi Jazan oil terminal, UKMTO said",
     "url": "https://www.jpost.com/middle-east/article-918959"
    },
    {
     "source": "Middle East Eye, December 30",
     "quote": "a verified source reports a tanker has been struck by an unknown projectile",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-struck-tanker-saudi-port"
    },
    {
     "source": "Middle East Eye, December 30",
     "quote": "the crew are reported as safe",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-struck-tanker-saudi-port"
    },
    {
     "source": "Middle East Eye, December 30",
     "quote": "and an oil tanker inside",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-struck-tanker-saudi-port"
    },
    {
     "source": "The Maritime Executive",
     "quote": "At about 0145 hours GMT on the 30th, a tanker was struck by a projectile near the Jazan refinery complex",
     "url": "https://maritime-executive.com/article/second-tanker-hit-at-port-of-jazan-saudi-arabia"
    },
    {
     "source": "The Maritime Executive",
     "quote": "On December 30, after the fact, Houthi forces claimed strikes",
     "url": "https://maritime-executive.com/article/second-tanker-hit-at-port-of-jazan-saudi-arabia"
    },
    {
     "source": "The Maritime Executive",
     "quote": "cited in a December 29 notice calling for evacuation",
     "url": "https://maritime-executive.com/article/second-tanker-hit-at-port-of-jazan-saudi-arabia"
    },
    {
     "source": "3News",
     "quote": "ships which keep calling there could be targeted",
     "url": "https://3news.com/news/world/houthis-saudi-red-sea-ports-evacuate-jazan-tanker"
    },
    {
     "source": "The National",
     "quote": "Saudi-led coalition had earlier struck three vessels at Ras Isa port in Houthi-held Hodeidah province in Yemen",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/21/filipino-worker-killed-and-two-others-injured-in-houthi-attack-on-saudi-port-of-jazan/"
    }
   ],
   "theater": "Middle East",
   "why": "The coalition confirmed its own strikes, and the UK's maritime trade office reported both tankers. Repeated incidents on one sea lane count once: medium. The new strike extends the date and adds no extra points. The attacks on the ports themselves are listed at zero.",
   "gains": "Said by the Saudi-led coalition, the Houthis and the UK's maritime trade office. What were the three ships carrying, and will shipping companies keep calling at Saudi ports?",
   "use": "Watch whether shipping companies pull their vessels from Red Sea ports.",
   "short": "Ships hit on both sides of the Red Sea fight",
   "status": "scored",
   "event": "red-sea-ships-2026-12",
   "rail": "Ships were hit at a Houthi-held port and at a Saudi oil terminal on the Red Sea."
  },
  {
   "id": "moscow-envoys-putin-nov-12",
   "date": "2026-11-12",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "text": "Two US envoys travelled on from the Abu Dhabi talks and met Russia's president in Moscow.",
   "sources": [
    {
     "name": "Ukrainska Pravda, citing the Kremlin press service",
     "date": "2026-11-12",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/12/8062524/"
    }
   ],
   "quotes": [
    {
     "source": "Ukrainska Pravda, citing the Kremlin press service",
     "quote": "has begun at the Kremlin",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/12/8062524/"
    },
    {
     "source": "Ukrainska Pravda, citing the Kremlin press service",
     "quote": "The US negotiators travelled to Moscow from Abu Dhabi",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/12/8062524/"
    },
    {
     "source": "Ukrainska Pravda, citing the Kremlin press service",
     "quote": "Putin said he was glad to see Kushner and Witkoff in Moscow",
     "url": "https://www.pravda.com.ua/eng/news/2026/11/12/8062524/"
    }
   ],
   "theater": "Europe",
   "why": "Rival powers talked directly, a leader with the other leader's named envoys. Small under the talks rule. Added late, on the December 22 check.",
   "derived": [
    "December 22 is the date this meter was checked"
   ],
   "gains": "Said by the Kremlin's press service. What did each side leave willing to change?",
   "use": "Watch for the next meeting date, and whether a European representative is in the room.",
   "short": "US envoys met Russia's president in Moscow",
   "status": "scored",
   "event": "us-russia-moscow-2026-11-12",
   "rail": "US envoys met Russia's president in Moscow after the Abu Dhabi talks."
  },
  {
   "id": "iraq-highway-drone-dec-21",
   "date": "2026-12-21",
   "grade": "claim",
   "rule": "widens",
   "size": "big",
   "text": "A drone strike in southern Iraq killed four people, three of them Iranian. Iran blames the United States. An unnamed US official told The Jerusalem Post that Washington carried it out, and Axios reported the same from a US official, but the US has not confirmed it publicly. Iraq called it a violation of its sovereignty and ordered an investigation.",
   "sources": [
    {
     "name": "Al Jazeera, December 21",
     "date": "2026-12-21",
     "url": "https://www.aljazeera.com/news/2026/12/21/iraq-orders-probe-after-flagrant-violation-drone-strike-kills-four"
    },
    {
     "name": "Al Jazeera, December 22",
     "date": "2026-12-22",
     "url": "https://www.aljazeera.com/news/2026/12/22/mystery-drone-attack-kills-one-iraqi-and-three-iranians-what-do-we-know"
    },
    {
     "name": "The Jerusalem Post",
     "date": "2026-12-24",
     "url": "https://www.jpost.com/middle-east/article-919326"
    },
    {
     "name": "Gulf News",
     "date": "2026-12-24",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "name": "PBS NewsHour (AP)",
     "date": "2026-12-22",
     "url": "https://www.pbs.org/newshour/world/iran-blames-u-s-for-a-rare-drone-strike-in-iraq-that-killed-3-iranians-and-an-iraqi"
    },
    {
     "name": "The Spokesman-Review (Reuters)",
     "date": "2026-12-25",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera, December 21",
     "quote": "Four people have been killed in a drone attack targeting a civilian vehicle in Iraq",
     "url": "https://www.aljazeera.com/news/2026/12/21/iraq-orders-probe-after-flagrant-violation-drone-strike-kills-four"
    },
    {
     "source": "Al Jazeera, December 21",
     "quote": "to establish the circumstances and determine responsibility",
     "url": "https://www.aljazeera.com/news/2026/12/21/iraq-orders-probe-after-flagrant-violation-drone-strike-kills-four"
    },
    {
     "source": "Al Jazeera, December 22",
     "quote": "No one has officially claimed responsibility, but Iran has blamed the United States.",
     "url": "https://www.aljazeera.com/news/2026/12/22/mystery-drone-attack-kills-one-iraqi-and-three-iranians-what-do-we-know"
    },
    {
     "source": "Al Jazeera, December 22",
     "quote": "declined a request from Al Jazeera for comment",
     "url": "https://www.aljazeera.com/news/2026/12/22/mystery-drone-attack-kills-one-iraqi-and-three-iranians-what-do-we-know"
    },
    {
     "source": "The Jerusalem Post",
     "quote": "A US official told The Jerusalem Post that Washington carried out the strike",
     "url": "https://www.jpost.com/middle-east/article-919326"
    },
    {
     "source": "Gulf News",
     "quote": "the US has not publicly confirmed responsibility",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "The Jerusalem Post",
     "quote": "killing a Kataib Hezbollah commander and three Iranians",
     "url": "https://www.jpost.com/middle-east/article-919326"
    },
    {
     "source": "PBS NewsHour (AP)",
     "quote": "criminal attack that violated Iraqi sovereignty",
     "url": "https://www.pbs.org/newshour/world/iran-blames-u-s-for-a-rare-drone-strike-in-iraq-that-killed-3-iranians-and-an-iraqi"
    },
    {
     "source": "Gulf News",
     "quote": "Tehran blamed Washington for that attack",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "The Spokesman-Review (Reuters)",
     "quote": "Axios cited a US official as saying the US carried out a strike on Monday in southern Iraq",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    }
   ],
   "theater": "Middle East",
   "why": "Zero points for now. Iraq confirms the strike but has not said whose drone it was, and an unnamed official is not on the record. If Iraq or the United States says so by name, it would be big under war spills over.",
   "gains": "Said by Iran, which blames the United States, and by two news outlets that each cite an unnamed US official. What will Iraq's investigation find, and will Washington say it by name?",
   "use": "Watch for the result of Iraq's investigation. That is what would move this off zero.",
   "short": "Drone strike in Iraq; Iraq has not said whose",
   "status": "watching"
  },
  {
   "id": "us-blockade-ship-dec-22",
   "date": "2026-12-22",
   "grade": "context",
   "text": "The US military said it disabled a Panama-flagged cargo ship in the Gulf of Oman that was trying to get past its blockade of Iran. It said the crew was unharmed.",
   "sources": [
    {
     "name": "gCaptain",
     "date": "2026-12-22",
     "url": "https://gcaptain.com/u-s-forces-disable-panama-flagged-ship-in-eighth-blockade-enforcement-strike-since-july/"
    }
   ],
   "quotes": [
    {
     "source": "gCaptain",
     "quote": "U.S. forces struck and disabled a Panama-flagged commercial cargo vessel in the Gulf of Oman on Tuesday",
     "url": "https://gcaptain.com/u-s-forces-disable-panama-flagged-ship-in-eighth-blockade-enforcement-strike-since-july/"
    },
    {
     "source": "gCaptain",
     "quote": "without harming its crew",
     "url": "https://gcaptain.com/u-s-forces-disable-panama-flagged-ship-in-eighth-blockade-enforcement-strike-since-july/"
    }
   ],
   "theater": "Middle East",
   "why": "Context, zero points. The ship was hit on the approaches to Hormuz, and strikes on that sea lane already count once.",
   "gains": "Said by the US military. What was the ship carrying, and what do its owner and flag country say?",
   "use": "Count ships hit by every side, not only one.",
   "short": "US military disabled a cargo ship near Hormuz",
   "status": "context",
   "rule": null,
   "size": null
  },
  {
   "id": "hormuz-un-mechanism-dec-22",
   "date": "2026-12-22",
   "grade": "context",
   "text": "The United Nations reported progress in talks with Iran on a system for letting fertilizer shipments pass safely through the Strait of Hormuz. There is no agreement yet.",
   "sources": [
    {
     "name": "Anadolu Agency, on A News",
     "date": "2026-12-22",
     "url": "https://www.anews.com.tr/world/2026/12/22/un-reports-clear-progress-in-talks-with-iran-on-strait-of-hormuz-mechanism"
    }
   ],
   "quotes": [
    {
     "source": "Anadolu Agency, on A News",
     "quote": "clear progress on the discussions",
     "url": "https://www.anews.com.tr/world/2026/12/22/un-reports-clear-progress-in-talks-with-iran-on-strait-of-hormuz-mechanism"
    },
    {
     "source": "Anadolu Agency, on A News",
     "quote": "Once a political agreement is reached, the UN is ready to quickly operationalize it",
     "url": "https://www.anews.com.tr/world/2026/12/22/un-reports-clear-progress-in-talks-with-iran-on-strait-of-hormuz-mechanism"
    },
    {
     "source": "Anadolu Agency, on A News",
     "quote": "shipping agents would submit requests for fertilizer shipments through the strategic waterway",
     "url": "https://www.anews.com.tr/world/2026/12/22/un-reports-clear-progress-in-talks-with-iran-on-strait-of-hormuz-mechanism"
    }
   ],
   "theater": "Middle East",
   "why": "Context, zero points. It points toward calm, but progress in talks is not yet ships moving safely.",
   "gains": "Said by a UN spokesperson. What still has to be agreed, and by whom?",
   "use": "Watch for the first approved shipment. That is the step that could score.",
   "short": "UN reports progress on safe passage at Hormuz",
   "status": "context",
   "rule": null,
   "size": null
  },
  {
   "id": "nigeria-niger-crossings-dec-21",
   "date": "2026-12-21",
   "grade": "context",
   "text": "Nigeria ordered some border crossings with Niger closed after thousands of people expelled by Niger arrived. Its interior minister cited warnings that armed groups could use the movement. Nigeria's military has since sent additional troops to the routes the families use, and says those who have entered are being treated as refugees.",
   "sources": [
    {
     "name": "Anadolu Agency",
     "date": "2026-12-22",
     "url": "https://www.aa.com.tr/en/africa/nigeria-closes-niger-border-crossings-amid-migrant-influx-security-fears/4166696"
    },
    {
     "name": "The Tide, on the troops",
     "date": "2027-01-01",
     "url": "https://www.thetidenewsonline.com/2027/01/military-deploys-more-troops-to-nigeria-niger-border-over-expelled-arabs/"
    }
   ],
   "quotes": [
    {
     "source": "Anadolu Agency",
     "quote": "Nigeria has ordered the closure of selected border crossings with neighboring Niger",
     "url": "https://www.aa.com.tr/en/africa/nigeria-closes-niger-border-crossings-amid-migrant-influx-security-fears/4166696"
    },
    {
     "source": "The Tide, on the troops",
     "quote": "it has deployed additional troops and intensified security operations along Nigeria’s borders with Niger Republic",
     "url": "https://www.thetidenewsonline.com/2027/01/military-deploys-more-troops-to-nigeria-niger-border-over-expelled-arabs/"
    },
    {
     "source": "The Tide, on the troops",
     "quote": "those who had so far entered Nigeria were regarded as refugees",
     "url": "https://www.thetidenewsonline.com/2027/01/military-deploys-more-troops-to-nigeria-niger-border-over-expelled-arabs/"
    },
    {
     "source": "The Tide, on the troops",
     "quote": "the community to leave the Diffa region",
     "url": "https://www.thetidenewsonline.com/2027/01/military-deploys-more-troops-to-nigeria-niger-border-over-expelled-arabs/"
    },
    {
     "source": "The Tide, on the troops",
     "quote": "criminal and terrorist groups operating around the Lake Chad axis were seeking to exploit the movement of people from Niger",
     "url": "https://www.thetidenewsonline.com/2027/01/military-deploys-more-troops-to-nigeria-niger-border-over-expelled-arabs/"
    },
    {
     "source": "Anadolu Agency",
     "quote": "after more than 20,000 migrants entered the country amid intelligence warnings that criminal and terrorist groups could exploit the influx",
     "url": "https://www.aa.com.tr/en/africa/nigeria-closes-niger-border-crossings-amid-migrant-influx-security-fears/4166696"
    },
    {
     "source": "Anadolu Agency",
     "quote": "Interior Minister Olubunmi Tunji-Ojo said late Monday",
     "url": "https://www.aa.com.tr/en/africa/nigeria-closes-niger-border-crossings-amid-migrant-influx-security-fears/4166696"
    },
    {
     "source": "Anadolu Agency",
     "quote": "fled neighboring Niger after the country’s military authorities ordered them to leave by Dec. 31",
     "url": "https://www.aa.com.tr/en/africa/nigeria-closes-niger-border-crossings-amid-migrant-influx-security-fears/4166696"
    },
    {
     "source": "Anadolu Agency",
     "quote": "Nigeria is also engaging Niger and Chad",
     "url": "https://www.aa.com.tr/en/africa/nigeria-closes-niger-border-crossings-amid-migrant-influx-security-fears/4166696"
    }
   ],
   "theater": "Africa",
   "why": "Context, zero points. The rule covers closures aimed at a rival country. This one answers an arrival of expelled families, and the two governments are talking. The extra troops are at zero for the same reason.",
   "gains": "Said by Nigeria's interior minister. Where will the expelled families be able to live?",
   "use": "Look for what Niger and Chad agree to, and for aid groups working in the area.",
   "short": "Nigeria shut some crossings with Niger",
   "status": "context",
   "rule": null,
   "size": null
  },
  {
   "id": "north-korea-nuclear-words-dec-22",
   "date": "2026-12-22",
   "grade": "context",
   "text": "North Korea's leader said his country had taken more measures to strengthen its nuclear forces. He gave no details.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-22",
     "url": "https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "We have taken additional decisive measures for intensifying the national nuclear posture",
     "url": "https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal"
    },
    {
     "source": "Al Jazeera",
     "quote": "Kim did not elaborate on the measures",
     "url": "https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal"
    },
    {
     "source": "Al Jazeera",
     "quote": "an annual year-end event at which Kim sets the policy direction",
     "url": "https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal"
    },
    {
     "source": "Al Jazeera",
     "quote": "The party meeting concluded its four-day run",
     "url": "https://www.aljazeera.com/news/2026/12/21/north-korea-adopts-new-measures-to-strengthen-nuclear-arsenal"
    }
   ],
   "theater": "Asia",
   "why": "Context, zero points. Words alone do not count under the nuclear rule. A test, a new deployment or a changed doctrine would.",
   "gains": "Said by North Korea's state media. Why now, at the yearly party meeting, and what has any outside monitor seen?",
   "use": "Wait for something that can be seen and checked, not a speech.",
   "short": "North Korea spoke of nuclear steps, no details",
   "status": "context",
   "rule": null,
   "size": null
  },
  {
   "id": "christmas-truce-begins-dec-23",
   "date": "2026-12-23",
   "grade": "record",
   "rule": "narrows",
   "size": "medium",
   "text": "The 48-hour Christmas truce between Russia and Ukraine ended late on December 25. Both sides said it largely held, while each accused the other of violations. Ukraine said two people were killed in the Donetsk region during it. Russia did not agree to extend it, and strikes hit Kyiv shortly after it ended. Ukraine said one person was killed there. The New Year truce has since begun, and a third is planned for Orthodox Christmas.",
   "sources": [
    {
     "name": "Xinhua, quoting the Russian Defense Ministry",
     "date": "2026-12-24",
     "url": "https://english.news.cn/europe/20261224/f2b75925ef664461befe01ea10c042e6/c.html"
    },
    {
     "name": "Ukrinform, quoting Ukraine's president",
     "date": "2026-12-23",
     "url": "https://www.ukrinform.net/rubric-polytics/4198393-ukraine-ready-for-ceasefire-will-respond-in-kind-to-any-russian-violations-zelensky.html"
    },
    {
     "name": "Kyiv Independent",
     "date": "2026-12-23",
     "url": "https://kyivindependent.com/christmas-ceasefire-to-begin-at-11-01-p-m-kyiv-time-as-russias-mass-attack-continues/"
    },
    {
     "name": "RTÉ News",
     "date": "2026-12-25",
     "url": "https://www.rte.ie/news/ukraine/2026/1225/1604026-ukraine-russia/"
    },
    {
     "name": "NBC News",
     "date": "2026-12-26",
     "url": "https://www.nbcnews.com/world/ukraine/ukraine-russia-christmas-truce-holds-no-sign-extension-rcna616385"
    },
    {
     "name": "CBS News",
     "date": "2026-12-26",
     "url": "https://cbsnews.com/news/russia-ukraine-christmas-ceasefire-ends-attacks"
    }
   ],
   "quotes": [
    {
     "source": "Xinhua, quoting the Russian Defense Ministry",
     "quote": "A ceasefire has been introduced in the zone of the special military operation in Ukraine from 00:01 Moscow time on December 24 to 00:01 Moscow time on December 26, 2026",
     "url": "https://english.news.cn/europe/20261224/f2b75925ef664461befe01ea10c042e6/c.html"
    },
    {
     "source": "Xinhua, quoting the Russian Defense Ministry",
     "quote": "it had instructed troops to observe a full ceasefire along the entire line of contact in Ukraine",
     "url": "https://english.news.cn/europe/20261224/f2b75925ef664461befe01ea10c042e6/c.html"
    },
    {
     "source": "Ukrinform, quoting Ukraine's president",
     "quote": "Ukraine is prepared to take all necessary steps to ensure a ceasefire, but will respond in kind if Russia violates it",
     "url": "https://www.ukrinform.net/rubric-polytics/4198393-ukraine-ready-for-ceasefire-will-respond-in-kind-to-any-russian-violations-zelensky.html"
    },
    {
     "source": "Ukrinform, quoting Ukraine's president",
     "quote": "the first phase of the ceasefire is due to begin: 48 hours of silence over Christmas",
     "url": "https://www.ukrinform.net/rubric-polytics/4198393-ukraine-ready-for-ceasefire-will-respond-in-kind-to-any-russian-violations-zelensky.html"
    },
    {
     "source": "Ukrinform, quoting Ukraine's president",
     "quote": "That makes three periods of 48 hours each",
     "url": "https://www.ukrinform.net/rubric-polytics/4198393-ukraine-ready-for-ceasefire-will-respond-in-kind-to-any-russian-violations-zelensky.html"
    },
    {
     "source": "Kyiv Independent",
     "quote": "set to begin at 11:01 p.m. Kyiv time on Dec. 23 and last for 48 hours",
     "url": "https://kyivindependent.com/christmas-ceasefire-to-begin-at-11-01-p-m-kyiv-time-as-russias-mass-attack-continues/"
    },
    {
     "source": "Kyiv Independent",
     "quote": "Russia continues its mass missile and drone attack across Ukraine",
     "url": "https://kyivindependent.com/christmas-ceasefire-to-begin-at-11-01-p-m-kyiv-time-as-russias-mass-attack-continues/"
    },
    {
     "source": "RTÉ News",
     "quote": "A 48-hour Christmas truce between Russia and Ukraine has ended",
     "url": "https://www.rte.ie/news/ukraine/2026/1225/1604026-ukraine-russia/"
    },
    {
     "source": "RTÉ News",
     "quote": "with Russia rejecting Ukrainian and European calls for it to be extended",
     "url": "https://www.rte.ie/news/ukraine/2026/1225/1604026-ukraine-russia/"
    },
    {
     "source": "RTÉ News",
     "quote": "with the second and third scheduled for New Year's Eve and Orthodox Christmas in January",
     "url": "https://www.rte.ie/news/ukraine/2026/1225/1604026-ukraine-russia/"
    },
    {
     "source": "RTÉ News",
     "quote": "Russian strikes had killed two people in the frontline Donetsk region",
     "url": "https://www.rte.ie/news/ukraine/2026/1225/1604026-ukraine-russia/"
    },
    {
     "source": "NBC News",
     "quote": "Dec. 25, 2026",
     "url": "https://www.nbcnews.com/world/ukraine/ukraine-russia-christmas-truce-holds-no-sign-extension-rcna616385"
    },
    {
     "source": "NBC News",
     "quote": "Ukraine and Russia said the Christmas truce largely held despite each side accusing the other of violating the two-day ceasefire",
     "url": "https://www.nbcnews.com/world/ukraine/ukraine-russia-christmas-truce-holds-no-sign-extension-rcna616385"
    },
    {
     "source": "CBS News",
     "quote": "which killed one person, injured 13 others and left parts of the city without water, shortly after the expiration of a brief two-day Christmas ceasefire",
     "url": "https://cbsnews.com/news/russia-ukraine-christmas-ceasefire-ends-attacks"
    },
    {
     "source": "CBS News",
     "quote": "Ukraine's emergency services said the strikes on Kyiv killed one person",
     "url": "https://cbsnews.com/news/russia-ukraine-christmas-ceasefire-ends-attacks"
    },
    {
     "source": "NBC News",
     "quote": "Russian attacks on Christmas Eve killed two people and wounded six more in the eastern Donetsk region, The Associated Press reported, citing Ukrainian police",
     "url": "https://www.nbcnews.com/world/ukraine/ukraine-russia-christmas-truce-holds-no-sign-extension-rcna616385"
    }
   ],
   "theater": "Europe",
   "event": "christmas-truce-2026-12",
   "why": "Both sides agreed to the truce and both said it largely held. Medium, because it covered a whole front line but lasted two days. It has now ended. The strikes that followed are fighting inside a war already running, so they are not scored.",
   "gains": "Said by both governments, each counting the other's violations. Who outside the two armies can check those counts, and why was it not extended?",
   "use": "Compare how the New Year truce holds with how this one did. It is the next test of the same agreement.",
   "short": "Christmas truce in Ukraine largely held, then ended",
   "status": "scored",
   "rail": "The two-day Christmas truce in Ukraine largely held, both sides said. It has now ended."
  },
  {
   "id": "finland-shootdown-dec-23",
   "date": "2026-12-23",
   "grade": "record",
   "rule": "widens",
   "size": "small",
   "text": "Russia's president confirmed on December 28 that the cruise missile Finland shot down on December 23 was Russian. He said it was unintentional and blamed a technical fault. Finnish police had identified it the day before. Finland's president had said there was no reason to believe it was a deliberate act against Finland.",
   "sources": [
    {
     "name": "NBC News (AP)",
     "date": "2026-12-23",
     "url": "https://www.nbcnews.com/world/europe/finnish-fighter-jets-shoot-suspected-drone-missile-countrys-airspace-rcna616188"
    },
    {
     "name": "Ukrainska Pravda, citing Yle",
     "date": "2026-12-24",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/24/8069280/"
    },
    {
     "name": "Yahoo News (Reuters)",
     "date": "2026-12-25",
     "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html"
    },
    {
     "name": "RTÉ News",
     "date": "2026-12-25",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "name": "Kyiv Independent, quoting Finnish police",
     "date": "2026-12-27",
     "url": "https://kyivindependent.com/finland-confirms-russian-kh-101-cruise-missile-violated-national-airspace/"
    },
    {
     "name": "CBC News (Reuters)",
     "date": "2026-12-28",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "name": "Daily Sabah",
     "date": "2026-12-28",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    }
   ],
   "quotes": [
    {
     "source": "NBC News (AP)",
     "quote": "shot down a suspected drone or missile in Finland’s airspace on Wednesday after it flew in from Russia",
     "url": "https://www.nbcnews.com/world/europe/finnish-fighter-jets-shoot-suspected-drone-missile-countrys-airspace-rcna616188"
    },
    {
     "source": "Ukrainska Pravda, citing Yle",
     "quote": "the investigation suggests that the object shot down in Finland on 23 December was Ukrainian",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/24/8069280/"
    },
    {
     "source": "Yahoo News (Reuters)",
     "quote": "an object it shot down in its airspace two days ago was \"highly likely\" to have been a Russian cruise missile",
     "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html"
    },
    {
     "source": "Yahoo News (Reuters)",
     "quote": "There was no immediate comment from Moscow",
     "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html"
    },
    {
     "source": "RTÉ News",
     "quote": "was highly likely a Russian Kh-101 cruise missile and it contained explosives",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "source": "RTÉ News",
     "quote": "no reason to believe that this was a deliberate directed act against Finland",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "source": "RTÉ News",
     "quote": "that occurred on 23 December",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "source": "RTÉ News",
     "quote": "Kremlin spokesperson Dmitry Peskov said yesterday he would not comment \"until a proper investigation has been conducted\"",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "source": "Kyiv Independent, quoting Finnish police",
     "quote": "it can be confirmed at this stage that the missile which entered Finnish airspace on 23 December 2026 was a Russian Kh-101 cruise missile",
     "url": "https://kyivindependent.com/finland-confirms-russian-kh-101-cruise-missile-violated-national-airspace/"
    },
    {
     "source": "Kyiv Independent, quoting Finnish police",
     "quote": "Finnish police reported on Dec. 27",
     "url": "https://kyivindependent.com/finland-confirms-russian-kh-101-cruise-missile-violated-national-airspace/"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "admitted on Monday that a Russian missile had violated Finland's airspace last week and he blamed the incident on a technical malfunction, the two nations said",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "Daily Sabah",
     "quote": "Helsinki, Finland, Dec. 28, 2026",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    },
    {
     "source": "Daily Sabah",
     "quote": "the incident was, of course, unintentional and was due to the missile deviating from its intended flight path because of a technical malfunction",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    }
   ],
   "theater": "Europe",
   "why": "Finland is not in that war, and both Finland and Russia now confirm whose missile it was. No one was reported hurt on the pages read: small. Points are unchanged.",
   "gains": "Said by Finland's police and president, and now by Russia's president. What was the technical fault, and will the full investigation be published?",
   "use": "Keep both halves: it was a Russian missile, and both countries' leaders have said it does not look deliberate.",
   "short": "Russia confirms its missile entered Finland",
   "status": "scored",
   "event": "finland-missile-2026-12-23",
   "rail": "Russia confirms the missile Finland shot down was its own and blames a technical fault."
  },
  {
   "id": "bahrain-strikes-nov-21",
   "date": "2026-11-21",
   "grade": "record",
   "rule": "widens",
   "size": "medium",
   "text": "Bahrain said two people were injured in Iranian attacks and a civilian industrial site caught fire. Iran's Revolutionary Guard said it targeted US radars at two air bases there. Bahrain's foreign ministry condemned the attacks.",
   "sources": [
    {
     "name": "Telangana Today (Xinhua)",
     "date": "2026-11-22",
     "url": "https://telanganatoday.com/bahrain-says-two-hurt-in-iranian-strikes-condemns-8c1afdb8"
    }
   ],
   "quotes": [
    {
     "source": "Telangana Today (Xinhua)",
     "quote": "Bahrain said on Sunday that a Bahraini citizen and a Pakistani resident were injured in Iranian attacks on the kingdom on Saturday.",
     "url": "https://telanganatoday.com/bahrain-says-two-hurt-in-iranian-strikes-condemns-8c1afdb8"
    },
    {
     "source": "Telangana Today (Xinhua)",
     "quote": "a civilian industrial facility was targeted, causing a fire at the site",
     "url": "https://telanganatoday.com/bahrain-says-two-hurt-in-iranian-strikes-condemns-8c1afdb8"
    },
    {
     "source": "Telangana Today (Xinhua)",
     "quote": "its aerospace force targeted US radars at two air bases in Bahrain in retaliatory missile and drone strikes",
     "url": "https://telanganatoday.com/bahrain-says-two-hurt-in-iranian-strikes-condemns-8c1afdb8"
    }
   ],
   "theater": "Middle East",
   "event": "bahrain-strikes-2026-11",
   "why": "Both Bahrain and Iran's Revolutionary Guard said it happened. We missed this one earlier and added it late. Medium: people hurt and real damage. The other November attacks on Bahrain are the same run and add nothing.",
   "gains": "Said by Bahrain and by the Revolutionary Guard. What was actually hit, and who has shown it?",
   "use": "Compare what each side says it aimed at with what was damaged, and look for pictures or an outside monitor.",
   "short": "Iranian attacks on Bahrain injured two people",
   "status": "scored",
   "rail": "Bahrain and Iran both confirmed November attacks on Bahrain. Two people were injured."
  },
  {
   "id": "pakistan-afghanistan-strikes-dec-23",
   "date": "2026-12-24",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Pakistan struck two sites in eastern Afghanistan and said it killed 19 fighters. The Taliban government said at least 12 people were killed, most of them women and children. The UN mission counted at least eight civilians killed. Afghanistan then said it hit a site inside Pakistan. Pakistan called that claim baseless.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-24",
     "url": "https://www.aljazeera.com/news/2026/12/23/afghan-taliban-says-12-killed-in-pakistani-air-strike"
    },
    {
     "name": "ABC News (AP)",
     "date": "2026-12-24",
     "url": "https://abcnews.com/International/wireStory/afghanistan-claims-retaliatory-overnight-strikes-pakistani-intelligence-site-139162769"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "Pakistani strikes that Afghan officials said killed at least 12 people, most of them women and children",
     "url": "https://www.aljazeera.com/news/2026/12/23/afghan-taliban-says-12-killed-in-pakistani-air-strike"
    },
    {
     "source": "Al Jazeera",
     "quote": "at least eight civilians had been killed and 19 others wounded, including children",
     "url": "https://www.aljazeera.com/news/2026/12/23/afghan-taliban-says-12-killed-in-pakistani-air-strike"
    },
    {
     "source": "Al Jazeera",
     "quote": "it had killed 19 fighters, including wanted commanders, at two locations in Paktika",
     "url": "https://www.aljazeera.com/news/2026/12/23/afghan-taliban-says-12-killed-in-pakistani-air-strike"
    },
    {
     "source": "Al Jazeera",
     "quote": "Pakistan has attacked Afghanistan repeatedly in recent months",
     "url": "https://www.aljazeera.com/news/2026/12/23/afghan-taliban-says-12-killed-in-pakistani-air-strike"
    },
    {
     "source": "ABC News (AP)",
     "quote": "it carried out overnight strikes targeting what it described as a Pakistani intelligence facility in northwestern Pakistan",
     "url": "https://abcnews.com/International/wireStory/afghanistan-claims-retaliatory-overnight-strikes-pakistani-intelligence-site-139162769"
    },
    {
     "source": "ABC News (AP)",
     "quote": "dismissed Afghanistan's claim Thursday as “baseless” and “frivolous.”",
     "url": "https://abcnews.com/International/wireStory/afghanistan-claims-retaliatory-overnight-strikes-pakistani-intelligence-site-139162769"
    },
    {
     "source": "Al Jazeera",
     "quote": "The United Nations mission in Afghanistan said",
     "url": "https://www.aljazeera.com/news/2026/12/23/afghan-taliban-says-12-killed-in-pakistani-air-strike"
    }
   ],
   "theater": "Asia",
   "why": "Context, zero points. Pakistan has struck there repeatedly in recent months, so this is fighting already running, not a new country joining.",
   "gains": "Said by both governments and the UN, with different counts. Who was at the sites that were hit?",
   "use": "When the counts differ, put the UN figure beside both sides and note who had people on the ground.",
   "short": "Pakistan and Afghanistan trade strike claims",
   "status": "context"
  },
  {
   "id": "gulf-iran-direct-talks-dec",
   "date": "2026-12-18",
   "grade": "context",
   "rule": null,
   "size": null,
   "text": "Saudi Arabia, Qatar, the United Arab Emirates and Oman are reported to be holding direct talks with Iran. The report rests on people familiar with the talks, not on a government statement.",
   "sources": [
    {
     "name": "Aaj English",
     "date": "2026-12-18",
     "url": "https://english.aaj.tv/news/330485420/gulf-states-hold-direct-talks-with-iran-as-us-deal-stalls"
    }
   ],
   "quotes": [
    {
     "source": "Aaj English",
     "quote": "Saudi Arabia, Qatar, the United Arab Emirates (UAE) and Oman engaging Iranian officials, according to people familiar with the discussions",
     "url": "https://english.aaj.tv/news/330485420/gulf-states-hold-direct-talks-with-iran-as-us-deal-stalls"
    }
   ],
   "theater": "Middle East",
   "why": "Context, zero points. It points toward calm, but no government has put a meeting on the record.",
   "gains": "Said by unnamed people familiar with the talks. Will any of these governments confirm a meeting?",
   "use": "Watch for a named minister and a date. That is the step that turns a report into a record.",
   "short": "Gulf states reported in direct talks with Iran",
   "status": "context"
  },
  {
   "id": "stubb-store-putin-call-oct-27",
   "date": "2026-10-27",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "theater": "Europe",
   "event": "stubb-store-putin-call-2026-10-27",
   "status": "scored",
   "text": "The leaders of Finland and Norway, two NATO members that border Russia, phoned Russia's president to press for talks on ending the war in Ukraine.",
   "sources": [
    {
     "name": "Office of Finland's president",
     "date": "2026-10-27",
     "url": "https://www.presidentti.fi/en/president-stubb-and-prime-minister-store-held-a-phone-call-with-president-putin/"
    },
    {
     "name": "Al Jazeera",
     "date": "2026-10-27",
     "url": "https://www.aljazeera.com/news/2026/10/27/russia-targets-kyiv-as-finnish-norwegian-leaders-hold-rare-call-with-putin"
    }
   ],
   "quotes": [
    {
     "source": "Office of Finland's president",
     "quote": "made a phone call with President of Russia Vladimir Putin on Tuesday 27 October in Helsinki",
     "url": "https://www.presidentti.fi/en/president-stubb-and-prime-minister-store-held-a-phone-call-with-president-putin/"
    },
    {
     "source": "Office of Finland's president",
     "quote": "Finland and Norway border Russia",
     "url": "https://www.presidentti.fi/en/president-stubb-and-prime-minister-store-held-a-phone-call-with-president-putin/"
    },
    {
     "source": "Al Jazeera",
     "quote": "held a rare direct phone call with Russian President Vladimir Putin on Tuesday",
     "url": "https://www.aljazeera.com/news/2026/10/27/russia-targets-kyiv-as-finnish-norwegian-leaders-hold-rare-call-with-putin"
    },
    {
     "source": "Al Jazeera",
     "quote": "the Kremlin’s readout of the exchange",
     "url": "https://www.aljazeera.com/news/2026/10/27/russia-targets-kyiv-as-finnish-norwegian-leaders-hold-rare-call-with-putin"
    },
    {
     "source": "Office of Finland's president",
     "quote": "They also emphasized that the war must end and negotiations resume",
     "url": "https://www.presidentti.fi/en/president-stubb-and-prime-minister-store-held-a-phone-call-with-president-putin/"
    }
   ],
   "why": "Leaders of two NATO countries spoke directly with Russia's president, and both sides confirmed it. Small under the talks rule. Added late, so it already counts at half.",
   "gains": "Said by Finland's president's office and the Kremlin. Did the call change anything at the talks that followed?",
   "use": "When leaders call, read both sides' notes and compare what each one left out.",
   "short": "Finland and Norway phoned Russia's president",
   "rail": "The leaders of Finland and Norway spoke with Russia's president by phone."
  },
  {
   "id": "kuwait-drones-dec-24",
   "date": "2026-12-24",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "Kuwait's foreign ministry said the December 24 drone attacks on its territory were launched from Iraq by armed groups. An Iran-backed Iraqi militia, Kataib Hezbollah, then said it had targeted a US base in Kuwait. Kuwait's army said it was intercepting the drones.",
   "sources": [
    {
     "name": "Anadolu Agency",
     "date": "2026-12-24",
     "url": "https://www.aa.com.tr/en/middle-east/kuwait-s-air-defenses-engage-hostile-drones-army/4170277"
    },
    {
     "name": "The Spokesman-Review (Reuters)",
     "date": "2026-12-25",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    },
    {
     "name": "CP24 (AP)",
     "date": "2026-12-25",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    }
   ],
   "quotes": [
    {
     "source": "Anadolu Agency",
     "quote": "any explosions heard were caused by air defense systems intercepting incoming threats",
     "url": "https://www.aa.com.tr/en/middle-east/kuwait-s-air-defenses-engage-hostile-drones-army/4170277"
    },
    {
     "source": "The Spokesman-Review (Reuters)",
     "quote": "drone attacks on the Gulf state had been launched from Iraqi territory by armed groups and militias",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    },
    {
     "source": "The Spokesman-Review (Reuters)",
     "quote": "said on Friday it attacked a US base in Kuwait on Thursday",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    },
    {
     "source": "The Spokesman-Review (Reuters)",
     "quote": "urged the Iraqi government to take measures to halt such attacks",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    },
    {
     "source": "The Spokesman-Review (Reuters)",
     "quote": "he set a deadline ordering Kataib Hezbollah fighters to withdraw from their stronghold in Jurf al-Sakhar...disarm and disband",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    },
    {
     "source": "The Spokesman-Review (Reuters)",
     "quote": "Tehran-backed Iraqi militias have claimed responsibility for attacks on several US bases in the region in solidarity with Iran since the war began",
     "url": "https://www.spokesman.com/stories/2026/dec/25/iran-backed-iraq-militia-says-it-attacked-us-base-/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "giving no details on location or any damage or casualties",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    }
   ],
   "why": "Context, zero points. The rule asks for a drone from a country at war. Kuwait named armed groups in Iraq, not Iraq's government, and Iraq is not one of the countries fighting this war. No damage or injury was reported on the pages read.",
   "gains": "Said by Kuwait's foreign ministry and by the militia itself. Can Iraq's government, which set the group a deadline to disarm, stop attacks from its territory?",
   "use": "Watch what Iraq's government does next, since Kuwait has asked it to stop the launches.",
   "short": "Kuwait: drones came from Iraq; a militia claims it",
   "derived": [
    "December 24 is the Thursday the attack took place, the evening before Kuwait's Friday statement"
   ]
  },
  {
   "id": "romania-drone-dec-19",
   "date": "2026-12-19",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Europe",
   "status": "context",
   "text": "Romanian fighter jets shot down a drone that entered the country's airspace over the Black Sea, a day after ships were hit in Romanian waters. The defence ministry did not say whose drone it was.",
   "sources": [
    {
     "name": "Kyiv Independent",
     "date": "2026-12-19",
     "url": "https://kyivindependent.com/romanian-f-16-pilots-shoot-down-drone-over-black-sea/"
    }
   ],
   "quotes": [
    {
     "source": "Kyiv Independent",
     "quote": "Our pilots shot down a drone that entered Romanian airspace today!",
     "url": "https://kyivindependent.com/romanian-f-16-pilots-shoot-down-drone-over-black-sea/"
    },
    {
     "source": "Kyiv Independent",
     "quote": "the ministry did not identify the origin of the intercepted drone",
     "url": "https://kyivindependent.com/romanian-f-16-pilots-shoot-down-drone-over-black-sea/"
    },
    {
     "source": "Kyiv Independent",
     "quote": "shot down a drone over the Black Sea on Dec. 19",
     "url": "https://kyivindependent.com/romanian-f-16-pilots-shoot-down-drone-over-black-sea/"
    }
   ],
   "why": "Context, zero points. Romania confirms the drone but the page read does not say who launched it. The ship strikes a day earlier are scored on their own.",
   "gains": "Said by Romania's defence ministry. Whose drone was it, and what did the debris show?",
   "use": "Keep the two events apart: Romania blamed Russia for the ship strikes, not for this drone.",
   "short": "Romania shot down a drone; owner not named"
  },
  {
   "id": "sudan-ethiopia-drones-dec-24",
   "date": "2026-12-31",
   "grade": "claim",
   "rule": "widens",
   "size": "big",
   "theater": "Africa",
   "status": "watching",
   "text": "Sudan's army says drones crossed from Ethiopia and fired missiles at two border areas on December 22 and 23. On December 31 a drone hit a hotel in the Sudanese city of Gedaref and killed three people, among them an Al Jazeera cameraman. Sudan's foreign ministry says that drone was launched from Ethiopian territory; Sudanese military sources say it belonged to the paramilitary force fighting Sudan's army. Ethiopia had not commented on that when it was reported. Its prime minister has said no attacks on Sudan will be launched from its territory.",
   "sources": [
    {
     "name": "Mereja",
     "date": "2026-12-24",
     "url": "https://mereja.com/index/840772"
    },
    {
     "name": "Al Jazeera",
     "date": "2026-12-24",
     "url": "https://www.aljazeera.com/news/2026/12/24/ethiopias-abiy-warns-sudans-paramilitary-rsf-to-stay-away-from-border"
    },
    {
     "name": "The Defense Post, December 31",
     "date": "2026-12-31",
     "url": "https://thedefensepost.com/2026/12/31/ethiopia-sudan-metema-shelling/"
    },
    {
     "name": "News.Az",
     "date": "2026-12-31",
     "url": "https://news.az/news/al-jazeera-cameraman-killed-in-drone-strike-on-hot-el-in-sudan"
    }
   ],
   "quotes": [
    {
     "source": "Mereja",
     "quote": "a hostile drone crossed the international border from the direction of Ethiopia at 5 p.m. on Tuesday, December 22",
     "url": "https://mereja.com/index/840772"
    },
    {
     "source": "Mereja",
     "quote": "On Wednesday, December 23, a “strategic” drone crossed from inside Ethiopia",
     "url": "https://mereja.com/index/840772"
    },
    {
     "source": "Mereja",
     "quote": "has not been independently verified",
     "url": "https://mereja.com/index/840772"
    },
    {
     "source": "Al Jazeera",
     "quote": "Ethiopia would not allow attacks on Sudan from its territory",
     "url": "https://www.aljazeera.com/news/2026/12/24/ethiopias-abiy-warns-sudans-paramilitary-rsf-to-stay-away-from-border"
    },
    {
     "source": "Al Jazeera",
     "quote": "Sudan seeks no war with Ethiopia or any other country",
     "url": "https://www.aljazeera.com/news/2026/12/24/ethiopias-abiy-warns-sudans-paramilitary-rsf-to-stay-away-from-border"
    },
    {
     "source": "Mereja",
     "quote": "The drone fired four missiles at military and civilian sites in the border town of Basunda",
     "url": "https://mereja.com/index/840772"
    },
    {
     "source": "Mereja",
     "quote": "fired three missiles toward civilian sites in the Doka border area",
     "url": "https://mereja.com/index/840772"
    },
    {
     "source": "Mereja",
     "quote": "elements present along the Ethiopian-Sudanese border have been informed to stay clear",
     "url": "https://mereja.com/index/840772"
    },
    {
     "source": "Al Jazeera",
     "quote": "fighting the Sudanese army, to stay away from its borders",
     "url": "https://www.aljazeera.com/news/2026/12/24/ethiopias-abiy-warns-sudans-paramilitary-rsf-to-stay-away-from-border"
    },
    {
     "source": "The Defense Post, December 31",
     "quote": "said the drone that struck a hotel in Gedaref early Thursday and killed Al Jazeera cameraman Eltayib Hassan was launched from Ethiopian territory",
     "url": "https://thedefensepost.com/2026/12/31/ethiopia-sudan-metema-shelling/"
    },
    {
     "source": "The Defense Post, December 31",
     "quote": "Sudanese military sources said the drone belonged to the paramilitary RSF",
     "url": "https://thedefensepost.com/2026/12/31/ethiopia-sudan-metema-shelling/"
    },
    {
     "source": "The Defense Post, December 31",
     "quote": "did not immediately comment on the Sudanese claim, which could not be independently verified",
     "url": "https://thedefensepost.com/2026/12/31/ethiopia-sudan-metema-shelling/"
    },
    {
     "source": "The Defense Post, December 31",
     "quote": "called for an immediate, independent, and transparent investigation",
     "url": "https://thedefensepost.com/2026/12/31/ethiopia-sudan-metema-shelling/"
    },
    {
     "source": "News.Az",
     "quote": "three civilians, including Hassan, were killed and 18 others injured in the attack",
     "url": "https://news.az/news/al-jazeera-cameraman-killed-in-drone-strike-on-hot-el-in-sudan"
    }
   ],
   "why": "Zero points for now. This is one side's account and nobody independent has confirmed where the drones came from. It could score under war spills over only if it is confirmed that another country's forces took part. Its size is now big because people were killed.",
   "gains": "Said by Sudan's army and foreign ministry, against Ethiopia's earlier statement. Who flew the drones, from where, and who gains if the two countries fall out?",
   "use": "Al Jazeera has asked for an independent investigation. Wait for what it finds before settling on who did it.",
   "short": "Sudan says drones came from Ethiopia",
   "derived": [
    "December 31 is the Thursday on The Defense Post page"
   ]
  },
  {
   "id": "sudan-ethiopia-border-dec-23",
   "date": "2026-12-23",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Africa",
   "status": "context",
   "text": "Sudan's army is reported to have closed a stretch of about 265 kilometers of its border with Ethiopia and sent reinforcements. We did not find a government statement announcing it.",
   "sources": [
    {
     "name": "SEE News",
     "date": "2026-12-23",
     "url": "https://see.news/sudanese-army-seals-265-km-of-ethiopia-border-amid-escalation-fears"
    }
   ],
   "quotes": [
    {
     "source": "SEE News",
     "quote": "closing a roughly 265-kilometer stretch of the border",
     "url": "https://see.news/sudanese-army-seals-265-km-of-ethiopia-border-amid-escalation-fears"
    },
    {
     "source": "SEE News",
     "quote": "deploying military reinforcements",
     "url": "https://see.news/sudanese-army-seals-265-km-of-ethiopia-border-amid-escalation-fears"
    },
    {
     "source": "SEE News",
     "quote": "to secure its eastern border with Ethiopia",
     "url": "https://see.news/sudanese-army-seals-265-km-of-ethiopia-border-amid-escalation-fears"
    }
   ],
   "why": "Context, zero points. The report names no official, no order and no crossing. A closure to a rival for security reasons, announced by Sudan's government, could score under border shut.",
   "gains": "Said by news reports, with no named official on the page we read. Is there an order, and which crossings does it cover?",
   "use": "Look for the order itself, and for whether people can still cross at the main road.",
   "short": "Sudan reported to have shut part of a border"
  },
  {
   "id": "moldova-warhead-dec-23",
   "date": "2026-12-23",
   "grade": "context",
   "theater": "Europe",
   "status": "context",
   "text": "Moldovan police found drone wreckage in a field and, about 200 meters away, a warhead of about 90 kilograms. Specialists destroyed it safely. The police statement, as reported, does not say whose drone it was.",
   "sources": [
    {
     "name": "Ukrainska Pravda, quoting Moldovan police",
     "date": "2026-12-24",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/24/8069279/"
    },
    {
     "name": "LIGA.net",
     "date": "2026-12-24",
     "url": "https://news.liga.net/en/war/news/thermobaric-warhead-found-near-drone-wreckage-in-moldova---photos"
    }
   ],
   "quotes": [
    {
     "source": "Ukrainska Pravda, quoting Moldovan police",
     "quote": "at a distance of approximately 200 m from where the object was found, an explosive element with a total mass of about 90 kg",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/24/8069279/"
    },
    {
     "source": "LIGA.net",
     "quote": "successfully carried out a controlled detonation of an explosive device",
     "url": "https://news.liga.net/en/war/news/thermobaric-warhead-found-near-drone-wreckage-in-moldova---photos"
    },
    {
     "source": "Ukrainska Pravda, quoting Moldovan police",
     "quote": "several pieces of an unmanned aerial vehicle were discovered in a ploughed field",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/24/8069279/"
    },
    {
     "source": "LIGA.net",
     "quote": "a thermobaric warhead weighing approximately 90 kg was found about 200 meters from the site",
     "url": "https://news.liga.net/en/war/news/thermobaric-warhead-found-near-drone-wreckage-in-moldova---photos"
    },
    {
     "source": "LIGA.net",
     "quote": "The police urged citizens not to approach the area",
     "url": "https://news.liga.net/en/war/news/thermobaric-warhead-found-near-drone-wreckage-in-moldova---photos"
    },
    {
     "source": "LIGA.net",
     "quote": "to follow the authorities' instructions",
     "url": "https://news.liga.net/en/war/news/thermobaric-warhead-found-near-drone-wreckage-in-moldova---photos"
    }
   ],
   "why": "Context, zero points. The pages read do not show the government saying whose drone it was. The December drone sighting in Moldova was treated the same way.",
   "gains": "Said by Moldovan police. Whose drone was it, and will the government say so by name?",
   "use": "If you ever see wreckage like this, do not touch it, keep away and follow the authorities' instructions. That is what the police asked.",
   "short": "Drone wreckage and a warhead found in Moldova",
   "rule": null,
   "size": null
  },
  {
   "id": "armenia-turkey-roadmap-dec-17",
   "date": "2026-12-17",
   "grade": "context",
   "theater": "Europe",
   "status": "context",
   "text": "Armenia's prime minister said Armenia and Turkey have agreed on a roadmap for opening their closed border. He gave no date.",
   "sources": [
    {
     "name": "MassisPost",
     "date": "2026-12-18",
     "url": "https://massispost.com/2026/12/armenia-and-turkey-have-agreed-on-roadmap-for-border-opening-pashinyan-says/"
    }
   ],
   "quotes": [
    {
     "source": "MassisPost",
     "quote": "have already agreed on a roadmap and framework for opening their shared border",
     "url": "https://massispost.com/2026/12/armenia-and-turkey-have-agreed-on-roadmap-for-border-opening-pashinyan-says/"
    },
    {
     "source": "MassisPost",
     "quote": "without specifying a timeframe",
     "url": "https://massispost.com/2026/12/armenia-and-turkey-have-agreed-on-roadmap-for-border-opening-pashinyan-says/"
    }
   ],
   "why": "Context, zero points. It points toward calm, but the border has not opened yet, so there is nothing to score.",
   "gains": "Said by Armenia's prime minister. What does Turkey say, and when would the first crossing open?",
   "use": "Watch for people and goods actually crossing. A plan or a date is not yet an open border.",
   "short": "Armenia and Turkey agree a border roadmap",
   "rule": null,
   "size": null
  },
  {
   "id": "ukraine-bodies-returned-dec-23",
   "date": "2026-12-23",
   "grade": "context",
   "theater": "Europe",
   "status": "context",
   "text": "Ukraine received 251 bodies that Russia says are those of Ukrainian soldiers. Ukraine's president discussed preparations for a new prisoner exchange of up to 700 people.",
   "sources": [
    {
     "name": "UNITED24 Media",
     "date": "2026-12-23",
     "url": "https://united24media.com/war-in-ukraine/ukraine-brings-home-251-fallen-defenders-in-latest-repatriation-operation-25533"
    }
   ],
   "quotes": [
    {
     "source": "UNITED24 Media",
     "quote": "recovered the bodies of 251 deceased individuals",
     "url": "https://united24media.com/war-in-ukraine/ukraine-brings-home-251-fallen-defenders-in-latest-repatriation-operation-25533"
    },
    {
     "source": "UNITED24 Media",
     "quote": "the Russian side claims that the repatriated bodies belong to Ukrainian military personnel",
     "url": "https://united24media.com/war-in-ukraine/ukraine-brings-home-251-fallen-defenders-in-latest-repatriation-operation-25533"
    },
    {
     "source": "UNITED24 Media",
     "quote": "a new prisoner exchange between Ukraine and Russia involving up to 700 people",
     "url": "https://united24media.com/war-in-ukraine/ukraine-brings-home-251-fallen-defenders-in-latest-repatriation-operation-25533"
    },
    {
     "source": "UNITED24 Media",
     "quote": "to discuss preparations for a new prisoner exchange",
     "url": "https://united24media.com/war-in-ukraine/ukraine-brings-home-251-fallen-defenders-in-latest-repatriation-operation-25533"
    },
    {
     "source": "UNITED24 Media",
     "quote": "Ukrainian President Volodymyr Zelenskyy held a phone conversation with Pope Leo XIV",
     "url": "https://united24media.com/war-in-ukraine/ukraine-brings-home-251-fallen-defenders-in-latest-repatriation-operation-25533"
    }
   ],
   "why": "Context, zero points. Returning the dead is not a prisoner exchange, and the next exchange has not happened yet.",
   "gains": "Said by Ukraine's prisoner of war office. When will the next exchange take place?",
   "use": "Watch for both sides confirming the same numbers on the same day.",
   "short": "Ukraine received 251 bodies; next swap discussed",
   "rule": null,
   "size": null
  },
  {
   "id": "iraq-militia-vehicles-dec-24",
   "date": "2026-12-24",
   "grade": "unproven",
   "theater": "Middle East",
   "status": "context",
   "claim": "An outlet linked to Iran's Revolutionary Guard says a US drone hit two militia vehicles in Iraq.",
   "text": "At least five people were reported killed when two vehicles of an Iran-backed militia burned south of Baghdad. A US official denied a US strike. Iraqi security authorities found no evidence of an airstrike. Two militia officials told AP it was a strike.",
   "sources": [
    {
     "name": "Gulf News",
     "date": "2026-12-24",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "name": "CP24 (AP)",
     "date": "2026-12-25",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    }
   ],
   "quotes": [
    {
     "source": "Gulf News",
     "quote": "at least five people were killed on Thursday in an attack on two vehicles",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "Gulf News",
     "quote": "American forces were not responsible",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "Gulf News",
     "quote": "two vehicles caught fire near an oil pipeline but found no evidence that an airstrike had taken place",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "Gulf News",
     "quote": "an outlet linked to Iran's Islamic Revolutionary Guard Corps (IRGC) Quds Force, which blamed a US drone for the incident",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "Gulf News",
     "quote": "the cause of the incident had not been established",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "Gulf News",
     "quote": "belonging to Iraq's Iran-backed Kataib Hezbollah in Jurf al-Sakhar",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "Gulf News",
     "quote": "south of Baghdad",
     "url": "https://gulfnews.com/world/mena/us-denies-striking-iran-backed-militia-vehicles-in-iraq-as-five-die-1.500795630"
    },
    {
     "source": "CP24 (AP)",
     "quote": "A strike in Iraq on Thursday targeted vehicles belonging to Kataib Hezbollah southwest of Baghdad",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "two Iraqi militia officials told The Associated Press",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    }
   ],
   "why": "Unproven, zero points. The accounts conflict and the cause has not been established.",
   "gains": "Said by an outlet linked to Iran's Revolutionary Guard, against a US official and Iraqi authorities. What caused the fire?",
   "use": "Wait for Iraq's finding before sharing any version. Keep this apart from the strike on December 21.",
   "derived": [
    "December 21 is the date of the earlier Iraq fact on this meter"
   ],
   "short": "Militia vehicles burned in Iraq; cause not known",
   "rule": null,
   "size": null
  },
  {
   "id": "finland-aircraft-dec-25",
   "date": "2026-12-25",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Europe",
   "status": "context",
   "text": "Finland's defence ministry said a Russian military aircraft was suspected of entering its airspace over the Gulf of Finland on December 25. Russia's president confirmed on December 28 that a military transport plane had entered for about three minutes, and said its captain corrected course after Finnish air traffic control told him.",
   "sources": [
    {
     "name": "Yahoo News (Reuters)",
     "date": "2026-12-25",
     "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html"
    },
    {
     "name": "RTÉ News",
     "date": "2026-12-25",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "name": "The Defense Post",
     "date": "2026-12-26",
     "url": "https://thedefensepost.com/2026/12/26/finland-probes-suspected-russian-military-aircraft-airspace-violation-off-porvoo/"
    },
    {
     "name": "CBC News (Reuters)",
     "date": "2026-12-28",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "name": "Daily Sabah",
     "date": "2026-12-28",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News (Reuters)",
     "quote": "a Russian military aircraft was suspected of violating Finnish airspace on Friday evening, one of several such incidents in recent years",
     "url": "https://www.yahoo.com/news/articles/finlands-president-says-object-shot-105840901.html"
    },
    {
     "source": "RTÉ News",
     "quote": "The intrusion, over the Gulf of Finland, off Porvoo near Helsinki",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "source": "RTÉ News",
     "quote": "We take the suspected territorial violation seriously and an investigation has been initiated immediately",
     "url": "https://www.rte.ie/news/world/2026/1225/1604036-finland-russia/"
    },
    {
     "source": "The Defense Post",
     "quote": "The Defense Ministry said the aircraft belonged to the Russian armed forces and was suspected of violating Finnish airspace over the Gulf of Finland on Friday evening",
     "url": "https://thedefensepost.com/2026/12/26/finland-probes-suspected-russian-military-aircraft-airspace-violation-off-porvoo/"
    },
    {
     "source": "The Defense Post",
     "quote": "the Border Guard said",
     "url": "https://thedefensepost.com/2026/12/26/finland-probes-suspected-russian-military-aircraft-airspace-violation-off-porvoo/"
    },
    {
     "source": "The Defense Post",
     "quote": "the aircraft was a Russian armed forces An-124 transport plane, that the suspected violation lasted about two minutes",
     "url": "https://thedefensepost.com/2026/12/26/finland-probes-suspected-russian-military-aircraft-airspace-violation-off-porvoo/"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "Putin also confirmed that a Russian AN-124 military aircraft had entered Finnish airspace over the Gulf of Finland for about three minutes",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "adjusted his course and continued towards the intended destination",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "address the Dec. 25 airspace violation",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "Daily Sabah",
     "quote": "Helsinki, Finland, Dec. 28, 2026",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "after Finnish air traffic control had informed him of his error, adjusted his course",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    }
   ],
   "why": "Context, zero points. Russia now confirms the plane crossed the line, but nothing landed or was hit, and that is what the rule counts. It is a separate event from the missile.",
   "gains": "Said by Finland's defence ministry and Border Guard, and by Russia's president. Do the two accounts match on how long it lasted?",
   "use": "Compare the two accounts: Finland's Border Guard first said about two minutes, Russia's president said about three.",
   "short": "Russia confirms a plane briefly entered Finland's airspace",
   "derived": [
    "December 25 is the Friday on the page"
   ]
  },
  {
   "id": "ras-issa-port-dec-25",
   "date": "2026-12-25",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "Yemen's Houthis said a strike on the Ras Issa oil port killed two people and wounded 10, and blamed Saudi Arabia. There was no immediate Saudi comment. AP could not verify the claims.",
   "sources": [
    {
     "name": "CP24 (AP)",
     "date": "2026-12-25",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    }
   ],
   "quotes": [
    {
     "source": "CP24 (AP)",
     "quote": "The Houthi-run Al-Masirah TV said",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "spokesperson for the Houthi-run Health Ministry",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "two people were killed and 10 others wounded",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "He blamed Saudi Arabia for the attack. There was no immediate Saudi comment.",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "could not independently verify the claims",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "Ras Issa port, an oil terminal on the Red Sea",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    },
    {
     "source": "CP24 (AP)",
     "quote": "who have been fighting the Saudi-backed coalition",
     "url": "https://www.cp24.com/news/world/2026/12/25/an-iran-backed-militia-in-iraq-claims-it-targeted-a-us-base-in-kuwait-and-other-mideast-news/"
    }
   ],
   "why": "Context, zero points. This is fighting inside a war already running, and one side's account. Red Sea ship strikes are already counted once on this meter.",
   "gains": "Said by the Houthi-run health ministry and television. Does the Saudi-led coalition confirm any part in it?",
   "use": "Wait for the coalition's account or an outside monitor before settling on who was hit.",
   "short": "Houthis say a strike on an oil port killed two"
  },
  {
   "id": "rubio-wang-call-nov-11",
   "date": "2026-11-11",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "theater": "Asia",
   "status": "scored",
   "event": "rubio-wang-call-2026-11-11",
   "text": "The US secretary of state and China's foreign minister spoke by phone on November 11 about the two presidents' coming visits. The US said they agreed on the importance of leader-level talks on peace and denuclearization. China's own account did not mention denuclearization.",
   "sources": [
    {
     "name": "Yahoo News Canada (Reuters)",
     "date": "2026-11-11",
     "url": "https://ca.news.yahoo.com/chinas-foreign-minister-holds-call-152849963.html"
    },
    {
     "name": "China Daily Asia",
     "date": "2026-11-11",
     "url": "https://www.chinadailyasia.com/hk/article/642588"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News Canada (Reuters)",
     "quote": "Nov 11 (Reuters) - US Secretary of State Marco Rubio and Chinese Foreign Minister Wang Yi agreed on Wednesday on the importance of leader-level talks to advance peace and denuclearization",
     "url": "https://ca.news.yahoo.com/chinas-foreign-minister-holds-call-152849963.html"
    },
    {
     "source": "Yahoo News Canada (Reuters)",
     "quote": "Rubio spoke in a call with Wang Yi to discuss US President Donald Trump's travel to the APEC summit in China next week and Chinese President Xi Jinping's visit to Florida",
     "url": "https://ca.news.yahoo.com/chinas-foreign-minister-holds-call-152849963.html"
    },
    {
     "source": "Yahoo News Canada (Reuters)",
     "quote": "made no mention of talks on denuclearization",
     "url": "https://ca.news.yahoo.com/chinas-foreign-minister-holds-call-152849963.html"
    },
    {
     "source": "China Daily Asia",
     "quote": "Wang made the remarks during a phone conversation with US Secretary of State Marco Rubio",
     "url": "https://www.chinadailyasia.com/hk/article/642588"
    },
    {
     "source": "China Daily Asia",
     "quote": "The call was positive and constructive, said the statement",
     "url": "https://www.chinadailyasia.com/hk/article/642588"
    }
   ],
   "why": "Ministers of two rival powers talked directly, and both governments published an account: small. We missed this one earlier and added it late.",
   "gains": "Said by the US State Department and China's foreign ministry, in accounts that differ. Why does only one side mention denuclearization?",
   "use": "When two governments describe the same call, read both accounts and note what only one of them says.",
   "short": "US and Chinese foreign ministers spoke by phone",
   "rail": "The US and Chinese foreign ministers spoke by phone. Both sides published an account."
  },
  {
   "id": "lithuania-border-troops-dec-01",
   "date": "2026-12-01",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Europe",
   "status": "context",
   "text": "Lithuania added soldiers along its border with Russia's Kaliningrad region toward the end of November, then ended that mission on December 1. Its president said the same week that more units would be sent. Its defence minister said the soldiers can return at any time.",
   "sources": [
    {
     "name": "REFORM.news",
     "date": "2026-12-04",
     "url": "https://reform.news/en/lithuania-withdraws-troops-from-border-with-russia/amp/"
    },
    {
     "name": "Meduza",
     "date": "2026-12-02",
     "url": "https://meduza.io/en/news/2026/12/02/lithuania-sends-troops-to-its-border-with-russia-s-kaliningrad-exclave-citing-russian-provocations-and-threats"
    }
   ],
   "quotes": [
    {
     "source": "REFORM.news",
     "quote": "ended the deployment of military personnel near the border with Russia's Kaliningrad Region on 1 December",
     "url": "https://reform.news/en/lithuania-withdraws-troops-from-border-with-russia/amp/"
    },
    {
     "source": "REFORM.news",
     "quote": "Towards the end of November, the troop deployment was reinforced, so to speak, along the Kaliningrad border",
     "url": "https://reform.news/en/lithuania-withdraws-troops-from-border-with-russia/amp/"
    },
    {
     "source": "REFORM.news",
     "quote": "The soldiers can be brought back at any time when necessary",
     "url": "https://reform.news/en/lithuania-withdraws-troops-from-border-with-russia/amp/"
    },
    {
     "source": "Meduza",
     "quote": "Lithuania will send more forces to its border with Russia's Kaliningrad region",
     "url": "https://meduza.io/en/news/2026/12/02/lithuania-sends-troops-to-its-border-with-russia-s-kaliningrad-exclave-citing-russian-provocations-and-threats"
    },
    {
     "source": "Meduza",
     "quote": "We're moving immediately to step up border security and deploy the necessary military units to the region",
     "url": "https://meduza.io/en/news/2026/12/02/lithuania-sends-troops-to-its-border-with-russia-s-kaliningrad-exclave-citing-russian-provocations-and-threats"
    }
   ],
   "why": "Context, zero points. The move up to the border is dated only to late November and the end of the mission to December 1, so the two cannot be scored fairly side by side. Scoring only the pullback would tell half of it.",
   "gains": "Said by Lithuania's president and its defence minister. Are extra soldiers at that border now, or not?",
   "use": "Look for the defence ministry's current orders. A move and its reversal should be read together.",
   "short": "Lithuania sent troops to a border, then ended it"
  },
  {
   "id": "poland-drone-dec-26",
   "date": "2026-12-26",
   "grade": "record",
   "rule": "widens",
   "size": "small",
   "theater": "Europe",
   "status": "scored",
   "event": "poland-drone-2026-12-26",
   "text": "Poland's military said a Russian drone entered its airspace on the evening of December 26 and came down in the southeast, about 13 kilometers south of Hrubieszów. It said the drone most likely strayed in because of Ukrainian electronic warfare measures and that this was likely unintentional. Prosecutors said on December 27 that it carried a warhead and that the blast broke windows at three farms. No one was hurt. Poland's prime minister said on December 29 that intelligence services had determined the drone was Russian. Russia's president denied on December 28 that a Russian drone entered Poland, and said the drone hit its target in the Rivne region, which is in Ukraine. On December 31 Poland said it had sent Russia a note of protest with photographs.",
   "sources": [
    {
     "name": "Yahoo News, quoting the Polish command",
     "date": "2026-12-26",
     "url": "https://www.yahoo.com/news/world/articles/russian-drone-found-polish-airspace-214827191.html"
    },
    {
     "name": "Washington Examiner",
     "date": "2026-12-26",
     "url": "https://www.washingtonexaminer.com/news/world/4844942/another-russian-drone-enters-nato-airspace-poland-says/"
    },
    {
     "name": "TVN24, quoting prosecutors (Polish)",
     "date": "2026-12-27",
     "url": "https://tvn24.pl/lublin/mietkie-kolonia-rosyjski-dron-spadl-w-polsce-nowe-informacje-z-prokuratury-st9407108"
    },
    {
     "name": "LaPresse",
     "date": "2026-12-28",
     "url": "https://uk.lapresse.it/world-en/2026/12/28/poland-putin-denies-russian-drone-entered-polish-airspace-on-december-26/"
    },
    {
     "name": "Journal Gazette (AP)",
     "date": "2026-12-29",
     "url": "https://www.journalgazette.net/news/world/russia-and-ukraine-will-swap-more-pows-as-kyiv-warns-of-a-major-missile-strike/article_d36a7a08-431f-5ea3-b348-ec3506b278f1.html"
    },
    {
     "name": "Yahoo News (Ukrainska Pravda), December 31",
     "date": "2027-01-01",
     "url": "https://www.yahoo.com/news/world/articles/poland-sends-russia-note-protest-155700326.html"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News, quoting the Polish command",
     "quote": "A Russian drone entered the airspace of NATO member Poland on Saturday evening",
     "url": "https://www.yahoo.com/news/world/articles/russian-drone-found-polish-airspace-214827191.html"
    },
    {
     "source": "Yahoo News, quoting the Polish command",
     "quote": "the airspace violation was likely unintentional",
     "url": "https://www.yahoo.com/news/world/articles/russian-drone-found-polish-airspace-214827191.html"
    },
    {
     "source": "Yahoo News, quoting the Polish command",
     "quote": "the object most likely entered Polish airspace as a result of Ukrainian electronic warfare measures",
     "url": "https://www.yahoo.com/news/world/articles/russian-drone-found-polish-airspace-214827191.html"
    },
    {
     "source": "Yahoo News, quoting the Polish command",
     "quote": "had been found 13 kilometres south of the town of Hrubieszów",
     "url": "https://www.yahoo.com/news/world/articles/russian-drone-found-polish-airspace-214827191.html"
    },
    {
     "source": "Washington Examiner",
     "quote": "A drone, probably Russian, violated Polish airspace near Hrubieszow",
     "url": "https://www.washingtonexaminer.com/news/world/4844942/another-russian-drone-enters-nato-airspace-poland-says/"
    },
    {
     "source": "Washington Examiner",
     "quote": "covering around 20 km before crashing",
     "url": "https://www.washingtonexaminer.com/news/world/4844942/another-russian-drone-enters-nato-airspace-poland-says/"
    },
    {
     "source": "TVN24, quoting prosecutors (Polish)",
     "quote": "mamy do czynienia z dronem, który był wyposażony w głowicę bojową",
     "url": "https://tvn24.pl/lublin/mietkie-kolonia-rosyjski-dron-spadl-w-polsce-nowe-informacje-z-prokuratury-st9407108"
    },
    {
     "source": "TVN24, quoting prosecutors (Polish)",
     "quote": "uszkodzone zostały trzy gospodarstwa rolne - siła eksplozji wybiła w budynkach szyby",
     "url": "https://tvn24.pl/lublin/mietkie-kolonia-rosyjski-dron-spadl-w-polsce-nowe-informacje-z-prokuratury-st9407108"
    },
    {
     "source": "TVN24, quoting prosecutors (Polish)",
     "quote": "Żaden z mieszkańców nie odniósł obrażeń",
     "url": "https://tvn24.pl/lublin/mietkie-kolonia-rosyjski-dron-spadl-w-polsce-nowe-informacje-z-prokuratury-st9407108"
    },
    {
     "source": "TVN24, quoting prosecutors (Polish)",
     "quote": "W niedzielę rzecznik Prokuratury Okręgowej w Lublinie Marcin Kozak poinformował",
     "url": "https://tvn24.pl/lublin/mietkie-kolonia-rosyjski-dron-spadl-w-polsce-nowe-informacje-z-prokuratury-st9407108"
    },
    {
     "source": "LaPresse",
     "quote": "allegedly by a Russian drone. This is not true",
     "url": "https://uk.lapresse.it/world-en/2026/12/28/poland-putin-denies-russian-drone-entered-polish-airspace-on-december-26/"
    },
    {
     "source": "LaPresse",
     "quote": "The target was hit, so the drone could not have flown toward Polish territory",
     "url": "https://uk.lapresse.it/world-en/2026/12/28/poland-putin-denies-russian-drone-entered-polish-airspace-on-december-26/"
    },
    {
     "source": "LaPresse",
     "quote": "they struck one of the targets in the Rivne region",
     "url": "https://uk.lapresse.it/world-en/2026/12/28/poland-putin-denies-russian-drone-entered-polish-airspace-on-december-26/"
    },
    {
     "source": "Journal Gazette (AP)",
     "quote": "Polish Prime Minister Donald Tusk said Tuesday that his country's intelligence services have determined that a drone that crashed in Poland over the weekend was Russian",
     "url": "https://www.journalgazette.net/news/world/russia-and-ukraine-will-swap-more-pows-as-kyiv-warns-of-a-major-missile-strike/article_d36a7a08-431f-5ea3-b348-ec3506b278f1.html"
    },
    {
     "source": "Journal Gazette (AP)",
     "quote": "had been manufactured in recent weeks in Russia",
     "url": "https://www.journalgazette.net/news/world/russia-and-ukraine-will-swap-more-pows-as-kyiv-warns-of-a-major-missile-strike/article_d36a7a08-431f-5ea3-b348-ec3506b278f1.html"
    },
    {
     "source": "Yahoo News (Ukrainska Pravda), December 31",
     "quote": "On Thursday, Wewiór said the ministry had delivered a note of protest to Russian officials in both Moscow and Warsaw",
     "url": "https://www.yahoo.com/news/world/articles/poland-sends-russia-note-protest-155700326.html"
    },
    {
     "source": "Yahoo News (Ukrainska Pravda), December 31",
     "quote": "He said the photographs attached to the note conclusively established the drone's origin",
     "url": "https://www.yahoo.com/news/world/articles/poland-sends-russia-note-protest-155700326.html"
    }
   ],
   "why": "Poland is not in that war, and its military put the crossing on the record. The rule counts the word of the country it happened to, so Russia's denial does not change the points. One drone, broken windows, no one hurt: small. It is a separate event from the missiles that fell in Poland in November.",
   "gains": "Said by Poland's prime minister, military command and prosecutors, and denied by Russia's president. Will Poland publish what its services found?",
   "use": "Two governments disagree. Look for the evidence itself, not only the statement about it.",
   "short": "Poland: Russian drone came down, likely unintentional",
   "rail": "Poland says a Russian drone came down in its southeast; likely unintentional, no one hurt.",
   "derived": [
    "December 26 is the Saturday on the page",
    "December 27 is the Sunday (niedziela) on the Polish page",
    "three farms is trzy gospodarstwa rolne on the Polish page",
    "December 28 is the date of the LaPresse page",
    "December 29 is the Tuesday on the AP page",
    "December 31 is the Thursday on the Yahoo News page"
   ]
  },
  {
   "id": "gallabat-crossing-shut-dec-25",
   "date": "2026-12-27",
   "grade": "record",
   "rule": "shut",
   "size": "small",
   "theater": "Africa",
   "status": "scored",
   "text": "Sudan's foreign minister said on December 27 that Sudan had shut the Gallabat border crossing with Ethiopia for security reasons and was recalling its ambassador for consultations. A state security committee had first closed the crossing on December 25, after fighting there. The paramilitary force fighting Sudan's army says its alliance took the crossing, and neither side's account has been independently verified. Ethiopia denies helping that force.",
   "sources": [
    {
     "name": "Daily Sabah (AFP)",
     "date": "2026-12-26",
     "url": "https://www.dailysabah.com/world/africa/drone-strikes-kill-3-in-sudan-as-army-reports-rsf-incursion-from-ethiopia"
    },
    {
     "name": "Yahoo News (IntelliNews)",
     "date": "2026-12-26",
     "url": "https://www.yahoo.com/news/world/articles/sudan-says-rsf-attacked-gallabat-132116640.html"
    },
    {
     "name": "Horseed Media",
     "date": "2026-12-26",
     "url": "https://horseedmedia.net/en/sudan-closes-gallabat-crossing-after-attack-it-says-rsf-launched-from-ethiopia/429304/"
    },
    {
     "name": "Al Jazeera, December 29",
     "date": "2026-12-29",
     "url": "https://www.aljazeera.com/news/2026/12/29/why-has-sudans-army-accused-ethiopia-of-supporting-rebel-rsf"
    },
    {
     "name": "Radio Tamazuj",
     "date": "2026-12-27",
     "url": "https://www.radiotamazuj.org/en/news/article/sudan-recalls-ambassador-to-ethiopia-after-border-conflict"
    }
   ],
   "quotes": [
    {
     "source": "Daily Sabah (AFP)",
     "quote": "Sudanese authorities said the Gallabat border crossing with Ethiopia had been closed",
     "url": "https://www.dailysabah.com/world/africa/drone-strikes-kill-3-in-sudan-as-army-reports-rsf-incursion-from-ethiopia"
    },
    {
     "source": "Yahoo News (IntelliNews)",
     "quote": "the state security committee has closed the crossing until further notice",
     "url": "https://www.yahoo.com/news/world/articles/sudan-says-rsf-attacked-gallabat-132116640.html"
    },
    {
     "source": "Yahoo News (IntelliNews)",
     "quote": "The RSF said its Tasis alliance had taken the crossing and was still advancing",
     "url": "https://www.yahoo.com/news/world/articles/sudan-says-rsf-attacked-gallabat-132116640.html"
    },
    {
     "source": "Yahoo News (IntelliNews)",
     "quote": "Neither side's account has been independently verified",
     "url": "https://www.yahoo.com/news/world/articles/sudan-says-rsf-attacked-gallabat-132116640.html"
    },
    {
     "source": "Horseed Media",
     "quote": "was closed until further notice on Friday",
     "url": "https://horseedmedia.net/en/sudan-closes-gallabat-crossing-after-attack-it-says-rsf-launched-from-ethiopia/429304/"
    },
    {
     "source": "Al Jazeera, December 29",
     "quote": "Khartoum had shut the Gallabat-Metema border crossing with Ethiopia for security reasons and was recalling its ambassador to Ethiopia for consultations",
     "url": "https://www.aljazeera.com/news/2026/12/29/why-has-sudans-army-accused-ethiopia-of-supporting-rebel-rsf"
    },
    {
     "source": "Al Jazeera, December 29",
     "quote": "Ethiopia denies the charges",
     "url": "https://www.aljazeera.com/news/2026/12/29/why-has-sudans-army-accused-ethiopia-of-supporting-rebel-rsf"
    },
    {
     "source": "Radio Tamazuj",
     "quote": "closed the Gallabat-Metema border crossing following what it described as an attack launched from Ethiopian territory, Foreign Minister Mohieddin Salim said on Sunday",
     "url": "https://www.radiotamazuj.org/en/news/article/sudan-recalls-ambassador-to-ethiopia-after-border-conflict"
    },
    {
     "source": "Radio Tamazuj",
     "quote": "taken on the direct instructions of the Security and Defence Council",
     "url": "https://www.radiotamazuj.org/en/news/article/sudan-recalls-ambassador-to-ethiopia-after-border-conflict"
    },
    {
     "source": "Radio Tamazuj",
     "quote": "December 27, 2026",
     "url": "https://www.radiotamazuj.org/en/news/article/sudan-recalls-ambassador-to-ethiopia-after-border-conflict"
    },
    {
     "source": "Radio Tamazuj",
     "quote": "Sudan's Security and Defence Council declared Ethiopia an aggressor state",
     "url": "https://www.radiotamazuj.org/en/news/article/sudan-recalls-ambassador-to-ethiopia-after-border-conflict"
    }
   ],
   "why": "Listed at zero until now because a local committee shut it during a battle. Sudan's national government has since put the closure on the record, for security reasons, against a neighbour it calls an aggressor. One crossing, not the whole border: small.",
   "gains": "Said by Sudan's foreign minister. The two sides fighting there give opposite accounts of who holds the crossing. Who controls it now, and what would reopen it?",
   "use": "Watch whether people and trade can cross again, and whether the closure spreads to the rest of the border.",
   "short": "Sudan shut a crossing with Ethiopia",
   "derived": [
    "December 25 is the Friday on the page",
    "December 27 is the Sunday on both pages"
   ],
   "event": "gallabat-crossing-2026-12",
   "rail": "Sudan's government shut its Gallabat crossing with Ethiopia for security reasons."
  },
  {
   "id": "sudan-rsf-from-ethiopia-dec-25",
   "date": "2026-12-25",
   "grade": "claim",
   "rule": "widens",
   "size": "big",
   "theater": "Africa",
   "status": "watching",
   "text": "Sudan's army says paramilitary fighters crossed from Ethiopia and attacked its positions on December 25. On December 27 Sudan's security council declared Ethiopia an aggressor state. An adviser to Ethiopia's prime minister says the attack was not launched from its territory. Six countries, among them Saudi Arabia and Egypt, voiced concern about fighters crossing from Ethiopia. An earlier report did not describe the two countries' own armies fighting each other.",
   "sources": [
    {
     "name": "Yahoo News (Al Jazeera)",
     "date": "2026-12-26",
     "url": "https://www.yahoo.com/news/world/articles/happening-along-sudan-ethiopia-border-094832634.html"
    },
    {
     "name": "Daily Sabah (AFP)",
     "date": "2026-12-26",
     "url": "https://www.dailysabah.com/world/africa/drone-strikes-kill-3-in-sudan-as-army-reports-rsf-incursion-from-ethiopia"
    },
    {
     "name": "Al Jazeera, December 27",
     "date": "2026-12-27",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News (Al Jazeera)",
     "quote": "the Ethiopian aggression against our territory using terrorist militias is a declaration of war on Sudan",
     "url": "https://www.yahoo.com/news/world/articles/happening-along-sudan-ethiopia-border-094832634.html"
    },
    {
     "source": "Yahoo News (Al Jazeera)",
     "quote": "crossed the border from Ethiopia to attack their positions in Gadarif since dawn on Friday",
     "url": "https://www.yahoo.com/news/world/articles/happening-along-sudan-ethiopia-border-094832634.html"
    },
    {
     "source": "Yahoo News (Al Jazeera)",
     "quote": "rejected claims that recent attacks came from within the country's borders",
     "url": "https://www.yahoo.com/news/world/articles/happening-along-sudan-ethiopia-border-094832634.html"
    },
    {
     "source": "Yahoo News (Al Jazeera)",
     "quote": "do not indicate direct confrontations between the two countries' armies",
     "url": "https://www.yahoo.com/news/world/articles/happening-along-sudan-ethiopia-border-094832634.html"
    },
    {
     "source": "Daily Sabah (AFP)",
     "quote": "The competing battlefield claims could not be independently verified",
     "url": "https://www.dailysabah.com/world/africa/drone-strikes-kill-3-in-sudan-as-army-reports-rsf-incursion-from-ethiopia"
    },
    {
     "source": "Al Jazeera, December 27",
     "quote": "declared Ethiopia an aggressor state on Sunday",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    },
    {
     "source": "Al Jazeera, December 27",
     "quote": "Saudi Arabia, Egypt, Qatar and Turkiye were among six countries that expressed concern on Sunday about RSF fighters crossing into Sudan from Ethiopia",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    },
    {
     "source": "Al Jazeera, December 27",
     "quote": "the RSF had not launched the attack from Ethiopian territory",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    },
    {
     "source": "Al Jazeera, December 27",
     "quote": "Published On 27 Dec 2026",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    },
    {
     "source": "Al Jazeera, December 27",
     "quote": "Sudan’s Security and Defence Council declared",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    },
    {
     "source": "Al Jazeera, December 27",
     "quote": "an adviser to Ethiopia’s Prime Minister Abiy Ahmed",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    },
    {
     "source": "Al Jazeera, December 27",
     "quote": "urged the United Nations Security Council and the African Union to act",
     "url": "https://www.aljazeera.com/news/2026/12/27/thousands-flee-sudans-gallabat-as-army-rsf-battle-near-ethiopia-border"
    }
   ],
   "why": "Zero points for now. Sudan says it and Ethiopia denies it. It could score under war spills over if someone independent confirms that Ethiopia's forces took part.",
   "gains": "Said by Sudan's army and its security council, and denied by Ethiopia. Who can check where the fighters set out from, and what will the UN Security Council hear?",
   "use": "Separate the strong words from the event: no report we read shows the two countries' armies fighting each other.",
   "short": "Sudan says attackers came from Ethiopia",
   "derived": [
    "December 25 is the Friday on the page"
   ]
  },
  {
   "id": "cuba-warship-dec-24",
   "date": "2026-12-24",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Americas",
   "status": "context",
   "text": "A US Navy ship was filmed off Cuba's north coast on December 24. The US military would not confirm its location and called such movements a routine part of military readiness. The US president said he would decide in the next couple of weeks whether military action against Cuba is necessary. Cuba says it has raised its readiness.",
   "sources": [
    {
     "name": "NBC News",
     "date": "2026-12-26",
     "url": "https://www.nbcnews.com/world/cuba/us-warship-spotted-cuba-trump-weighs-military-action-rcna616469"
    },
    {
     "name": "Al Jazeera",
     "date": "2026-12-26",
     "url": "https://www.aljazeera.com/news/2026/12/26/us-warship-seen-near-cuba-after-trumps-latest-threat-what-we-know-so-far"
    }
   ],
   "quotes": [
    {
     "source": "NBC News",
     "quote": "Drills near a U.S. naval base at Guantanamo Bay in Cuba have raised fears of possible American military action",
     "url": "https://www.nbcnews.com/world/cuba/us-warship-spotted-cuba-trump-weighs-military-action-rcna616469"
    },
    {
     "source": "Al Jazeera",
     "quote": "A United States naval warship has been spotted off Cuba",
     "url": "https://www.aljazeera.com/news/2026/12/26/us-warship-seen-near-cuba-after-trumps-latest-threat-what-we-know-so-far"
    },
    {
     "source": "Al Jazeera",
     "quote": "Videos shot by passengers on a cruise ship",
     "url": "https://www.aljazeera.com/news/2026/12/26/us-warship-seen-near-cuba-after-trumps-latest-threat-what-we-know-so-far"
    },
    {
     "source": "Al Jazeera",
     "quote": "on the north coast of eastern Cuba",
     "url": "https://www.aljazeera.com/news/2026/12/26/us-warship-seen-near-cuba-after-trumps-latest-threat-what-we-know-so-far"
    },
    {
     "source": "NBC News",
     "quote": "the warship passed alongside the Volendam cruise ship on Dec. 24",
     "url": "https://www.nbcnews.com/world/cuba/us-warship-spotted-cuba-trump-weighs-military-action-rcna616469"
    },
    {
     "source": "NBC News",
     "quote": "it could not confirm or deny a vessel’s location",
     "url": "https://www.nbcnews.com/world/cuba/us-warship-spotted-cuba-trump-weighs-military-action-rcna616469"
    },
    {
     "source": "NBC News",
     "quote": "is a routine part of maintaining military readiness",
     "url": "https://www.nbcnews.com/world/cuba/us-warship-spotted-cuba-trump-weighs-military-action-rcna616469"
    },
    {
     "source": "Al Jazeera",
     "quote": "would decide in the “next couple of weeks” whether launching military operations against Cuba was necessary",
     "url": "https://www.aljazeera.com/news/2026/12/26/us-warship-seen-near-cuba-after-trumps-latest-threat-what-we-know-so-far"
    },
    {
     "source": "Al Jazeera",
     "quote": "has updated its defence plans and stepped up military preparations for possible US attacks",
     "url": "https://www.aljazeera.com/news/2026/12/26/us-warship-seen-near-cuba-after-trumps-latest-threat-what-we-know-so-far"
    },
    {
     "source": "NBC News",
     "quote": "Ship tracking data showed the warship",
     "url": "https://www.nbcnews.com/world/cuba/us-warship-spotted-cuba-trump-weighs-military-action-rcna616469"
    }
   ],
   "why": "Context, zero points. A ship seen at sea is not fighting, and words alone do not score. The US has since struck Havana; that is listed and scored on its own.",
   "gains": "Said by a cruise passenger's video, ship tracking data, a Pentagon official and both governments. What were the ship's orders on December 24?",
   "use": "Read this next to the later strike on Havana, and compare what officials said before it with what they said after.",
   "short": "US Navy ship filmed off Cuba's north coast"
  },
  {
   "id": "riyadh-debris-dec-26",
   "date": "2026-12-26",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "Saudi authorities said debris from an intercepted missile killed two women and injured 24 people in Riyadh, and blamed Yemen's Houthis. The Houthis said they attacked two power stations there. The Saudi-led coalition said it took action against four ships it accuses of supplying the Houthis.",
   "sources": [
    {
     "name": "Yahoo News, December 26",
     "date": "2026-12-26",
     "url": "https://www.yahoo.com/news/world/articles/missile-debris-kills-two-women-175447101.html"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News, December 26",
     "quote": "blaming Yemen's Iran-aligned Houthis for the attack",
     "url": "https://www.yahoo.com/news/world/articles/missile-debris-kills-two-women-175447101.html"
    },
    {
     "source": "Yahoo News, December 26",
     "quote": "The Saudi-led coalition, a military alliance supporting Yemen's government, said",
     "url": "https://www.yahoo.com/news/world/articles/missile-debris-kills-two-women-175447101.html"
    },
    {
     "source": "Yahoo News, December 26",
     "quote": "The Houthis said separately on Saturday",
     "url": "https://www.yahoo.com/news/world/articles/missile-debris-kills-two-women-175447101.html"
    },
    {
     "source": "Yahoo News, December 26",
     "quote": "Debris from an intercepted missile has killed two women and injured 24 people in the Saudi capital, Riyadh, authorities said",
     "url": "https://www.yahoo.com/news/world/articles/missile-debris-kills-two-women-175447101.html"
    },
    {
     "source": "Yahoo News, December 26",
     "quote": "said separately on Saturday that they had attacked two power stations in Riyadh",
     "url": "https://www.yahoo.com/news/world/articles/missile-debris-kills-two-women-175447101.html"
    },
    {
     "source": "Yahoo News, December 26",
     "quote": "had taken action against four vessels it accused of supplying the Houthis",
     "url": "https://www.yahoo.com/news/world/articles/missile-debris-kills-two-women-175447101.html"
    }
   ],
   "why": "Context, zero points. This is fighting inside a war already running between the Houthis and the Saudi-led coalition.",
   "gains": "Said by Saudi authorities and the Houthis, each about the other. What did the coalition do to the four ships?",
   "use": "Two people died here and it still scores zero. The meter counts a war getting wider, not how heavy it is.",
   "short": "Missile debris killed two in Riyadh"
  },
  {
   "id": "beirut-strike-dec-26",
   "date": "2026-12-26",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "Israel struck south of Beirut on December 26, and Hezbollah confirmed that its military chief was killed. Lebanon's health ministry said two other people were killed. It was the closest strike to the Lebanese capital since a ceasefire took effect in June. Israel carried out more strikes in Lebanon the next day and said it remained committed to the ceasefire. Lebanon's president called the strikes a flagrant violation of its sovereignty.",
   "sources": [
    {
     "name": "Yahoo News (CNN)",
     "date": "2026-12-27",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News (CNN)",
     "quote": "carried out despite the ceasefire on December 26, 2026",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "Israel carried out further airstrikes in Lebanon on Sunday, a day after an Israeli strike near Beirut killed Hezbollah's military commander",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "Hezbollah acknowledged on Sunday that he was killed",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "Two other people were killed in the strike, according to the Lebanese Health ministry",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "closest to the Lebanese capital since a US-brokered ceasefire took effect in June",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "it remained committed to the ceasefire agreement",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "a flagrant violation of Lebanon's sovereignty and territorial integrity",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "which is just south of the capital Beirut",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    },
    {
     "source": "Yahoo News (CNN)",
     "quote": "Lebanese president Joseph Aoun said",
     "url": "https://www.yahoo.com/news/world/articles/israel-says-targeted-hezbollah-military-222838544.html"
    }
   ],
   "why": "Context, zero points. This is fighting inside a conflict already running. It bears on whether the June ceasefire holds, and that is outside the rules unless a new country joins.",
   "gains": "Said by Israel's military, Hezbollah, and Lebanon's president and health ministry. Does either side call the ceasefire over?",
   "use": "Look for statements on the ceasefire itself from both sides, not only on the target.",
   "short": "Israel killed Hezbollah's military chief near Beirut"
  },
  {
   "id": "chad-lake-attack-dec-24",
   "date": "2026-12-24",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Africa",
   "status": "context",
   "text": "Chad's army said an attack by Boko Haram killed 56 soldiers and wounded 145 near Lake Chad. Chad's president said the attackers came from Niger and fled back there.",
   "sources": [
    {
     "name": "Yahoo News, on Chad",
     "date": "2026-12-26",
     "url": "https://www.yahoo.com/news/articles/boko-haram-attack-killed-56-131211085.html"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News, on Chad",
     "quote": "An attack by Boko Haram militants on a Chadian military patrol",
     "url": "https://www.yahoo.com/news/articles/boko-haram-attack-killed-56-131211085.html"
    },
    {
     "source": "Yahoo News, on Chad",
     "quote": "Chadian soldiers are frequently targeted by Boko Haram in the Lake Chad region",
     "url": "https://www.yahoo.com/news/articles/boko-haram-attack-killed-56-131211085.html"
    },
    {
     "source": "Yahoo News, on Chad",
     "quote": "Chadian President Mahamat Idriss Déby",
     "url": "https://www.yahoo.com/news/articles/boko-haram-attack-killed-56-131211085.html"
    },
    {
     "source": "Yahoo News, on Chad",
     "quote": "killed 56 soldiers and wounded 145 in the Lake Chad region",
     "url": "https://www.yahoo.com/news/articles/boko-haram-attack-killed-56-131211085.html"
    },
    {
     "source": "Yahoo News, on Chad",
     "quote": "We know they came from Niger and fled back to Niger",
     "url": "https://www.yahoo.com/news/articles/boko-haram-attack-killed-56-131211085.html"
    },
    {
     "source": "Yahoo News, on Chad",
     "quote": "the country's army said late on Friday, a day after the attack",
     "url": "https://www.yahoo.com/news/articles/boko-haram-attack-killed-56-131211085.html"
    }
   ],
   "why": "Context, zero points. Boko Haram is an armed group, not a country at war, and it often attacks Chad's soldiers around Lake Chad.",
   "gains": "Said by Chad's army and president. Does Niger agree that the attackers came from its side?",
   "use": "Notice what the meter leaves out: a deadly attack can matter a great deal and still not mean a war between countries is widening.",
   "short": "56 soldiers killed in an attack in Chad"
  },
  {
   "id": "iran-no-serious-talks-dec-26",
   "date": "2026-12-26",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "Iran's foreign minister said there are no serious ceasefire talks with the United States. Iran's foreign ministry said earlier this month that the two still pass messages through go-betweens.",
   "sources": [
    {
     "name": "Shafaq News",
     "date": "2026-12-26",
     "url": "https://shafaq.com/en/Iran/Iran-s-Araghchi-No-serious-ceasefire-talks-with-US"
    }
   ],
   "quotes": [
    {
     "source": "Shafaq News",
     "quote": "In an interview with Russia’s TASS news agency",
     "url": "https://shafaq.com/en/Iran/Iran-s-Araghchi-No-serious-ceasefire-talks-with-US"
    },
    {
     "source": "Shafaq News",
     "quote": "Iranian Foreign Ministry spokesperson Esmaeil Baqaei confirmed earlier this month",
     "url": "https://shafaq.com/en/Iran/Iran-s-Araghchi-No-serious-ceasefire-talks-with-US"
    },
    {
     "source": "Shafaq News",
     "quote": "Iran is not engaged in serious ceasefire negotiations with the United States, Foreign Minister Abbas Araghchi said on Saturday",
     "url": "https://shafaq.com/en/Iran/Iran-s-Araghchi-No-serious-ceasefire-talks-with-US"
    },
    {
     "source": "Shafaq News",
     "quote": "were still exchanging messages through intermediaries, despite the absence of formal negotiations",
     "url": "https://shafaq.com/en/Iran/Iran-s-Araghchi-No-serious-ceasefire-talks-with-US"
    }
   ],
   "why": "Context, zero points. The rule scores direct talks that happen. Talks that are not happening do not move the needle either way.",
   "gains": "Said by Iran's foreign minister to a Russian news agency. What does Washington say about the same messages?",
   "use": "If a direct meeting is announced, look for both governments confirming it.",
   "short": "Iran says no serious talks with the US"
  },
  {
   "id": "russia-draft-2027-dec-25",
   "date": "2026-12-25",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Europe",
   "status": "context",
   "text": "Russia's president set the 2027 military draft at 286,000 people, up 25,000 from this year and below the 295,000 of 2025. Russia's defence ministry says it does not send conscripts to the war, though a conscript who signs a contract can be sent.",
   "sources": [
    {
     "name": "AOL, on the decree",
     "date": "2026-12-26",
     "url": "https://www.aol.com/articles/putin-orders-conscription-another-286-123900000.html"
    },
    {
     "name": "UAWire",
     "date": "2026-12-26",
     "url": "https://uawire.org/putin-raises-russia-s-2027-military-draft-target-to-286-000"
    }
   ],
   "quotes": [
    {
     "source": "AOL, on the decree",
     "quote": "has ordered 286,000 Russians to be drafted into the military next year",
     "url": "https://www.aol.com/articles/putin-orders-conscription-another-286-123900000.html"
    },
    {
     "source": "AOL, on the decree",
     "quote": "representing an increase of 25,000 compared with this year's figure",
     "url": "https://www.aol.com/articles/putin-orders-conscription-another-286-123900000.html"
    },
    {
     "source": "AOL, on the decree",
     "quote": "signed a decree on Christmas Day setting the target for 2027",
     "url": "https://www.aol.com/articles/putin-orders-conscription-another-286-123900000.html"
    },
    {
     "source": "AOL, on the decree",
     "quote": "with 295,000 Russians called up in 2025",
     "url": "https://www.aol.com/articles/putin-orders-conscription-another-286-123900000.html"
    },
    {
     "source": "UAWire",
     "quote": "The Defense Ministry says it does not send conscripts to the war",
     "url": "https://uawire.org/putin-raises-russia-s-2027-military-draft-target-to-286-000"
    },
    {
     "source": "UAWire",
     "quote": "But a conscript can sign a contract, after which the ban no longer applies",
     "url": "https://uawire.org/putin-raises-russia-s-2027-military-draft-target-to-286-000"
    }
   ],
   "why": "Context, zero points. This is Russia's yearly draft. It is larger than this year's, but the rule counts call-ups beyond the routine intake.",
   "gains": "Said by a Russian presidential decree. Why is the number going up, and how many conscripts sign contracts?",
   "use": "Compare the number with earlier years before deciding how big a change it is.",
   "short": "Russia set a larger yearly draft for 2027"
  },
  {
   "id": "benghazi-warship-nov-22",
   "date": "2026-11-22",
   "grade": "record",
   "rule": "widens",
   "size": "medium",
   "theater": "Africa",
   "status": "scored",
   "event": "benghazi-2026-11-22",
   "text": "Ukraine's president said his forces sank a Russian warship docked at Benghazi in Libya on November 22 and damaged a cargo ship. Ten Russian and Libyan crew members were reported injured. Libya's Tripoli-based government condemned the attack, and its eastern-based government said it is not a party to the war.",
   "sources": [
    {
     "name": "RFE/RL",
     "date": "2026-11-23",
     "url": "https://www.rferl.org/a/benghazi-libya-russian-ship-sunk-drone-ukraine/33903623.html"
    },
    {
     "name": "CNN",
     "date": "2026-11-23",
     "url": "https://www.cnn.com/2026/11/22/africa/russian-vessel-libya-suspected-drone-attack-intl"
    }
   ],
   "quotes": [
    {
     "source": "RFE/RL",
     "quote": "Ukrainian special forces attacked and sank a Russian warship off the coast of Libya, and damaged a military cargo ship, President Volodymyr Zelenskyy said",
     "url": "https://www.rferl.org/a/benghazi-libya-russian-ship-sunk-drone-ukraine/33903623.html"
    },
    {
     "source": "RFE/RL",
     "quote": "had been docked at a base at Benghazi, appeared to have been hit by a maritime drone in the November 22 attack",
     "url": "https://www.rferl.org/a/benghazi-libya-russian-ship-sunk-drone-ukraine/33903623.html"
    },
    {
     "source": "RFE/RL",
     "quote": "A total of 10 Russian and Libyan crew members were injured",
     "url": "https://www.rferl.org/a/benghazi-libya-russian-ship-sunk-drone-ukraine/33903623.html"
    },
    {
     "source": "RFE/RL",
     "quote": "The foreign ministry from the Tripoli-based government condemned the Ukrainian attack",
     "url": "https://www.rferl.org/a/benghazi-libya-russian-ship-sunk-drone-ukraine/33903623.html"
    },
    {
     "source": "RFE/RL",
     "quote": "claimed both vessels were legitimate military targets",
     "url": "https://www.rferl.org/a/benghazi-libya-russian-ship-sunk-drone-ukraine/33903623.html"
    },
    {
     "source": "CNN",
     "quote": "said it is not a party to the Russia-Ukraine war",
     "url": "https://www.cnn.com/2026/11/22/africa/russian-vessel-libya-suspected-drone-attack-intl"
    },
    {
     "source": "CNN",
     "quote": "it has launched a joint investigation with Russia into the incident",
     "url": "https://www.cnn.com/2026/11/22/africa/russian-vessel-libya-suspected-drone-attack-intl"
    },
    {
     "source": "CNN",
     "quote": "The GNS, which controls eastern Libya, said it has launched a joint investigation with Russia",
     "url": "https://www.cnn.com/2026/11/22/africa/russian-vessel-libya-suspected-drone-attack-intl"
    }
   ],
   "why": "Ukraine said it did this, and the Tripoli-based government condemned it on the record. Libya is not in that war. Medium, because a ship was sunk in port and people were hurt. We found it late, so it already counts half.",
   "gains": "Said by Ukraine's president and by both of Libya's rival governments. Ukraine calls both ships legitimate military targets. What did the investigation find?",
   "use": "Notice that spillover runs both ways: this meter counts Russian drones in Poland and Ukrainian drones in Libya under the same rule.",
   "short": "Ukraine says it sank a Russian warship in Libya",
   "rail": "Ukraine said it sank a Russian warship docked in Libya, a country not in the war."
  },
  {
   "id": "sparta-ii-baltic-nov-21",
   "date": "2026-11-21",
   "grade": "record",
   "rule": "shiphit",
   "size": "medium",
   "theater": "Europe",
   "status": "scored",
   "event": "sparta-ii-2026-11-21",
   "text": "A Russian cargo ship with links to the military was hit by drones and caught fire in the Baltic Sea on November 21. Finland's armed forces confirmed where it was damaged and said Ukraine was likely behind it. The 16 crew members left the ship in lifeboats.",
   "sources": [
    {
     "name": "CNBC (Reuters)",
     "date": "2026-11-21",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    }
   ],
   "quotes": [
    {
     "source": "CNBC (Reuters)",
     "quote": "A Russian cargo ship with links to the military was hit by drones and caught fire in the Baltic Sea on Saturday in what Finland said was likely an attack by Ukraine",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "The 16-member crew of the Sparta II evacuated onto lifeboats",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "was damaged in international waters west of Russia's Gogland island, Finland's Defence Forces said",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "a drone strike has hit a Russian merchant vessel",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "Nov. 21, 2026",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "Ukraine's Foreign Ministry did not immediately respond to a request for comment",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "corroborating an earlier account by Russian officials",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "The Sparta II is a 121-meter (397-foot) Russian-flagged cargo vessel",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "a cargo vessel had been attacked by two drones in international waters",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    },
    {
     "source": "CNBC (Reuters)",
     "quote": "Finnish Prime Minister Petteri Orpo said on X",
     "url": "https://www.cnbc.com/2026/11/21/russian-cargo-ship-hit-by-drones-in-baltic-finland-tightens-security.html"
    }
   ],
   "why": "Finland's military and officials in Russia, the ship's flag country, both said it was hit, and Finland's prime minister called it a merchant vessel. A ship set on fire is real damage: medium. We found it late, so it already counts half.",
   "gains": "Said by Finland's military and prime minister. Ukraine had not commented on the page we read. What was the ship carrying?",
   "use": "Check who confirmed a strike and who only assessed it. Finland confirmed the damage; who did it was given as likely.",
   "short": "Russian cargo ship hit by drones in the Baltic",
   "rail": "Finland confirmed a Russian cargo ship was hit by drones in the Baltic; it said Ukraine was likely behind it."
  },
  {
   "id": "syria-jordan-crossing-oct-28",
   "date": "2026-10-28",
   "grade": "record",
   "rule": "reopen",
   "size": "small",
   "theater": "Middle East",
   "status": "scored",
   "event": "nasib-jaber-2026-10",
   "text": "Syria and Jordan reopened the Nasib-Jaber border crossing on October 28. It had closed the day before, following Jordanian airstrikes in southern Syria. The two governments moved to address the strikes through a joint security committee.",
   "sources": [
    {
     "name": "SRN News (The Media Line)",
     "date": "2026-10-28",
     "url": "https://srnnews.com/the-media-line-syria-jordan-reopen-sole-border-crossing-after-strikes-agree-to-joint-investigation/"
    }
   ],
   "quotes": [
    {
     "source": "SRN News (The Media Line)",
     "quote": "Syria and Jordan reopened the Nasib-Jaber border crossing Wednesday",
     "url": "https://srnnews.com/the-media-line-syria-jordan-reopen-sole-border-crossing-after-strikes-agree-to-joint-investigation/"
    },
    {
     "source": "SRN News (The Media Line)",
     "quote": "temporarily closed following Jordanian airstrikes in southern Syria",
     "url": "https://srnnews.com/the-media-line-syria-jordan-reopen-sole-border-crossing-after-strikes-agree-to-joint-investigation/"
    },
    {
     "source": "SRN News (The Media Line)",
     "quote": "Traffic through the crossing returned to normal after Tuesday’s closure, according to Syria",
     "url": "https://srnnews.com/the-media-line-syria-jordan-reopen-sole-border-crossing-after-strikes-agree-to-joint-investigation/"
    },
    {
     "source": "SRN News (The Media Line)",
     "quote": "moved to address the strikes through a joint security committee",
     "url": "https://srnnews.com/the-media-line-syria-jordan-reopen-sole-border-crossing-after-strikes-agree-to-joint-investigation/"
    },
    {
     "source": "SRN News (The Media Line)",
     "quote": "Wed, Oct 28, 2026",
     "url": "https://srnnews.com/the-media-line-syria-jordan-reopen-sole-border-crossing-after-strikes-agree-to-joint-investigation/"
    },
    {
     "source": "SRN News (The Media Line)",
     "quote": "Syrian authorities disputed Jordan’s account of the coordination",
     "url": "https://srnnews.com/the-media-line-syria-jordan-reopen-sole-border-crossing-after-strikes-agree-to-joint-investigation/"
    }
   ],
   "why": "A crossing shut after strikes was reopened, and Syria put it on the record. Small, because the closure was brief. We found it late: it counts half today and stops counting tomorrow.",
   "gains": "Said by Syria's authorities, as reported by The Media Line. The two governments gave different accounts of whether the strikes were coordinated. What has the joint committee done since?",
   "use": "Look for reversals too. A border that reopens counts on this meter just as one that shuts does.",
   "short": "Syria and Jordan reopened their border crossing",
   "rail": "Syria and Jordan reopened their border crossing a day after it shut."
  },
  {
   "id": "moldova-drone-crash-dec-27",
   "date": "2026-12-27",
   "grade": "claim",
   "rule": "widens",
   "size": "small",
   "theater": "Europe",
   "status": "watching",
   "text": "Moldova said three drones entered its airspace on December 27. One came down and exploded in a field in the north, about 250 meters from the nearest home. Police said it resembled a Geran-type drone, which Russia has used often. Neither the police nor the defence ministry said whose it was. The foreign ministry called on Russia to respect Moldova's sovereignty.",
   "sources": [
    {
     "name": "WCVB (AP)",
     "date": "2026-12-27",
     "url": "https://www.wcvb.com/article/russia-drone-crash-southeastern-poland/74797767"
    },
    {
     "name": "Ukrainska Pravda, quoting the Moldovan ministry",
     "date": "2026-12-27",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069604/"
    },
    {
     "name": "Kyiv Independent, on Moldova",
     "date": "2026-12-27",
     "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/"
    }
   ],
   "quotes": [
    {
     "source": "WCVB (AP)",
     "quote": "a drone had crashed in the village of Mihaileni in the country’s north",
     "url": "https://www.wcvb.com/article/russia-drone-crash-southeastern-poland/74797767"
    },
    {
     "source": "WCVB (AP)",
     "quote": "resembled a Geran-type drone, which Russia has used frequently",
     "url": "https://www.wcvb.com/article/russia-drone-crash-southeastern-poland/74797767"
    },
    {
     "source": "WCVB (AP)",
     "quote": "three drones had violated Moldova's airspace",
     "url": "https://www.wcvb.com/article/russia-drone-crash-southeastern-poland/74797767"
    },
    {
     "source": "WCVB (AP)",
     "quote": "Neither the police nor the Defense Ministry said who was responsible",
     "url": "https://www.wcvb.com/article/russia-drone-crash-southeastern-poland/74797767"
    },
    {
     "source": "Ukrainska Pravda, quoting the Moldovan ministry",
     "quote": "called on Russia to immediately end its military aggression against Ukraine and respect Moldova's sovereignty",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/27/8069604/"
    },
    {
     "source": "Kyiv Independent, on Moldova",
     "quote": "just 250 meters (820 feet) from the nearest home",
     "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/"
    },
    {
     "source": "Kyiv Independent, on Moldova",
     "quote": "Moldovan police reported on Dec. 27",
     "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/"
    },
    {
     "source": "Kyiv Independent, on Moldova",
     "quote": "crashed and exploded in northern Moldova",
     "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/"
    },
    {
     "source": "Kyiv Independent, on Moldova",
     "quote": "The drone crashed in a field outside the village of Mihaileni",
     "url": "https://kyivindependent.com/suspected-russian-drone-crashes-explodes-in-moldova-near-border-with-ukraine-amid-overnight-attack/"
    }
   ],
   "why": "Zero points for now. The landing is on the record, but Moldova has not named whose drone it was. If it does, this scores small under war spills over. Finland's missile waited the same way.",
   "gains": "Said by Moldova's police and two ministries. Whose drone was it, and will the government say so by name?",
   "use": "Notice the word resembled. It describes how the wreckage looks, not a finished finding.",
   "short": "A drone came down and exploded in Moldova"
  },
  {
   "id": "odesa-cargo-ship-dec-27",
   "date": "2026-12-30",
   "grade": "claim",
   "rule": "shiphit",
   "size": "small",
   "theater": "Europe",
   "status": "watching",
   "text": "Russia's defence ministry said on December 27 that it hit a cargo ship in the Black Sea near Odesa. It said the ship was carrying military cargo to Ukraine. Reuters could not verify the claim. On December 30 the ministry said it had struck another ship, southwest of Odesa.",
   "sources": [
    {
     "name": "Yahoo News (Reuters), on Odesa",
     "date": "2026-12-27",
     "url": "https://www.yahoo.com/news/articles/russia-says-struck-cargo-vessel-072700356.html"
    },
    {
     "name": "CBS News, December 30",
     "date": "2026-12-30",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News (Reuters), on Odesa",
     "quote": "MOSCOW, Dec 27 (Reuters)",
     "url": "https://www.yahoo.com/news/articles/russia-says-struck-cargo-vessel-072700356.html"
    },
    {
     "source": "Yahoo News (Reuters), on Odesa",
     "quote": "as well as a cargo ship in the Black Sea",
     "url": "https://www.yahoo.com/news/articles/russia-says-struck-cargo-vessel-072700356.html"
    },
    {
     "source": "Yahoo News (Reuters), on Odesa",
     "quote": "The ship delivering ‌military cargo ⁠to Ukraine was hit 26 km (16 miles) northeast ⁠of the city of Odesa",
     "url": "https://www.yahoo.com/news/articles/russia-says-struck-cargo-vessel-072700356.html"
    },
    {
     "source": "Yahoo News (Reuters), on Odesa",
     "quote": "not independently verify the Russian ​claims",
     "url": "https://www.yahoo.com/news/articles/russia-says-struck-cargo-vessel-072700356.html"
    },
    {
     "source": "Yahoo News (Reuters), on Odesa",
     "quote": "The Russian Defence Ministry said",
     "url": "https://www.yahoo.com/news/articles/russia-says-struck-cargo-vessel-072700356.html"
    },
    {
     "source": "CBS News, December 30",
     "quote": "was struck at sea southwest of Odesa",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    },
    {
     "source": "CBS News, December 30",
     "quote": "Dec. 30, 2026",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    },
    {
     "source": "CBS News, December 30",
     "quote": "according to the ministry, which also said that a ship carrying what it said were \"military-related supplies\" was struck at sea southwest of Odesa",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    },
    {
     "source": "CBS News, December 30",
     "quote": "The Russian Defense Ministry said its forces hit sites in Kyiv",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    }
   ],
   "why": "Zero points for now. Only Russia has said it. It could score under shipping hit if the owner, the flag country, another navy or the UK's maritime trade office confirms a commercial ship was struck.",
   "gains": "Said by Russia's defence ministry. Which ships were they, whose flags did they fly, and what was on board?",
   "use": "Wait for the ships' names. An owner, a flag country or a maritime office can confirm a strike.",
   "short": "Russia says it hit two ships near Odesa"
  },
  {
   "id": "china-taiwan-sea-operation-dec-23",
   "date": "2026-12-23",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Asia",
   "status": "context",
   "text": "China's transport ministry started a sea law enforcement operation and rescue drills east of Taiwan on December 23. China called it a response to Japan and the Philippines starting talks on a sea boundary there. Taiwan told ships not to follow Chinese traffic orders.",
   "sources": [
    {
     "name": "Asharq Al-Awsat (Reuters)",
     "date": "2026-12-24",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    }
   ],
   "quotes": [
    {
     "source": "Asharq Al-Awsat (Reuters)",
     "quote": "launched a \"special law enforcement\" operation and rescue drills east of Taiwan",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    },
    {
     "source": "Asharq Al-Awsat (Reuters)",
     "quote": "China's Ministry of Transport launched the operation and drills on Wednesday",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    },
    {
     "source": "Asharq Al-Awsat (Reuters)",
     "quote": "unilateral moves by Japan ⁠and the Philippines to begin maritime boundary negotiations east of Taiwan",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    },
    {
     "source": "Asharq Al-Awsat (Reuters)",
     "quote": "warned vessels not to comply with Chinese ‌traffic control orders",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    },
    {
     "source": "Asharq Al-Awsat (Reuters)",
     "quote": "a necessary ‌response to what Beijing described",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    },
    {
     "source": "Asharq Al-Awsat (Reuters)",
     "quote": "Taiwan's Maritime and Port Bureau rejected China's authority",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    },
    {
     "source": "Asharq Al-Awsat (Reuters)",
     "quote": "state broadcaster CCTV reported",
     "url": "https://english.aawsat.com/world/5356738-taiwan-condemns-china-maritime-drills-urges-ships-disregard-orders"
    }
   ],
   "why": "Context, zero points. No ship was reported struck or seized and no sea lane was reported closed on the page we read. We missed it earlier.",
   "gains": "Said by China's transport ministry, through state television, and by Taiwan's port bureau. Did any ship receive an order, and did it change course?",
   "use": "Watch for a named ship that was stopped, or for the operation ending. Either one would be a fact to check.",
   "short": "China ran a sea operation east of Taiwan",
   "derived": [
    "December 23 is the Wednesday on the page"
   ]
  },
  {
   "id": "us-iran-direct-talks-letter-dec-27",
   "date": "2026-12-29",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "The United States sent Iran a message this month asking for direct talks within days and saying it would stop using go-betweens, Axios reported on December 27. Iran's foreign ministry has now confirmed the message. It said direct talks would be meaningless unless they address sanctions and the US naval blockade, and that it had already replied with its demands. An Iranian security official said talks would begin if seven conditions were met, including an end to the fighting.",
   "sources": [
    {
     "name": "Jerusalem Post, on the letter",
     "date": "2026-12-27",
     "url": "https://www.jpost.com/middle-east/article-919520"
    },
    {
     "name": "The Defense Post",
     "date": "2026-12-29",
     "url": "https://thedefensepost.com/2026/12/29/iran-us-talks-sanctions/"
    },
    {
     "name": "Yahoo News UK (Reuters), on Iran",
     "date": "2026-12-28",
     "url": "https://uk.news.yahoo.com/iran-says-no-talks-us-102211908.html"
    }
   ],
   "quotes": [
    {
     "source": "Jerusalem Post, on the letter",
     "quote": "DECEMBER 27, 2026",
     "url": "https://www.jpost.com/middle-east/article-919520"
    },
    {
     "source": "Jerusalem Post, on the letter",
     "quote": "proposed having direct talks “within days”",
     "url": "https://www.jpost.com/middle-east/article-919520"
    },
    {
     "source": "Jerusalem Post, on the letter",
     "quote": "The United States will no longer communicate through mediators",
     "url": "https://www.jpost.com/middle-east/article-919520"
    },
    {
     "source": "Jerusalem Post, on the letter",
     "quote": "which cited a copy of the memo",
     "url": "https://www.jpost.com/middle-east/article-919520"
    },
    {
     "source": "Jerusalem Post, on the letter",
     "quote": "Axios reported on Sunday",
     "url": "https://www.jpost.com/middle-east/article-919520"
    },
    {
     "source": "The Defense Post",
     "quote": "direct negotiations with the United States would be meaningless unless they address sanctions and the US naval blockade, confirming that Washington proposed direct talks this month",
     "url": "https://thedefensepost.com/2026/12/29/iran-us-talks-sanctions/"
    },
    {
     "source": "The Defense Post",
     "quote": "Tehran had replied without delay, restating its demands",
     "url": "https://thedefensepost.com/2026/12/29/iran-us-talks-sanctions/"
    },
    {
     "source": "The Defense Post",
     "quote": "Foreign Ministry spokesman Esmaeil Baqaei said",
     "url": "https://thedefensepost.com/2026/12/29/iran-us-talks-sanctions/"
    },
    {
     "source": "Yahoo News UK (Reuters), on Iran",
     "quote": "negotiations would begin and the Strait of Hormuz would reopen if Iran's seven conditions were met",
     "url": "https://uk.news.yahoo.com/iran-says-no-talks-us-102211908.html"
    },
    {
     "source": "Yahoo News UK (Reuters), on Iran",
     "quote": "an end to fighting on all fronts",
     "url": "https://uk.news.yahoo.com/iran-says-no-talks-us-102211908.html"
    }
   ],
   "why": "Context, zero points. The rule scores direct talks that happen. An offer answered with conditions does not move the needle.",
   "gains": "Said by Axios from a copy of the message, and by Iran's foreign ministry. Will either side change its terms, and through whom?",
   "use": "Conditions are not the same as a refusal to talk. Look for both governments naming a date and a place.",
   "short": "Iran: no direct talks unless sanctions are on the table"
  },
  {
   "id": "iran-nuclear-chief-words-dec-27",
   "date": "2026-12-27",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "Iran's nuclear chief said on December 27 that the pace and scale of its nuclear work have not dropped. He said Iran does not have to allow UN inspections during wartime. His claims remain unverified without agreed inspections.",
   "sources": [
    {
     "name": "Jerusalem Post (Reuters)",
     "date": "2026-12-27",
     "url": "https://www.jpost.com/middle-east/iran-news/article-919469"
    },
    {
     "name": "Clash Report",
     "date": "2026-12-27",
     "url": "https://clashreport.com/world/articles/iran-nuclear-chief-says-program-is-stronger-than-before-despite-strikes-vsw67pvfln"
    }
   ],
   "quotes": [
    {
     "source": "Jerusalem Post (Reuters)",
     "quote": "DECEMBER 27, 2026",
     "url": "https://www.jpost.com/middle-east/iran-news/article-919469"
    },
    {
     "source": "Jerusalem Post (Reuters)",
     "quote": "there had been no reduction in the pace or scale of Tehran's nuclear activities",
     "url": "https://www.jpost.com/middle-east/iran-news/article-919469"
    },
    {
     "source": "Jerusalem Post (Reuters)",
     "quote": "Iran is not required to allow inspections while wartime conditions exist",
     "url": "https://www.jpost.com/middle-east/iran-news/article-919469"
    },
    {
     "source": "Clash Report",
     "quote": "Without agreed inspections, his claims about the program remain unverified",
     "url": "https://clashreport.com/world/articles/iran-nuclear-chief-says-program-is-stronger-than-before-despite-strikes-vsw67pvfln"
    },
    {
     "source": "Jerusalem Post (Reuters)",
     "quote": "the head of the Atomic Energy Organisation of Iran (AEOI), told state media on Sunday",
     "url": "https://www.jpost.com/middle-east/iran-news/article-919469"
    },
    {
     "source": "Jerusalem Post (Reuters)",
     "quote": "allowing inspections from the UN's nuclear watchdog",
     "url": "https://www.jpost.com/middle-east/iran-news/article-919469"
    }
   ],
   "why": "Context, zero points. The nuclear rules cover countries that have nuclear weapons, and words alone do not count.",
   "gains": "Said by the head of Iran's atomic energy organization to state media. What would the UN's inspectors find if they were let in?",
   "use": "Watch for an agreed inspection plan. That is what would turn claims into something checked.",
   "short": "Iran says its nuclear work has not slowed"
  },
  {
   "id": "us-strike-havana-dec-28",
   "date": "2026-12-28",
   "grade": "record",
   "rule": "widens",
   "size": "medium",
   "theater": "Americas",
   "status": "scored",
   "event": "us-strike-havana-2026-12-28",
   "text": "US fighter jets struck a naval shipyard in Havana early on December 28. The US president said it was to remove a drone and missile program. Cuba's president confirmed the strike, said one person was injured, and said his country has no weapons for attacking the US. AP reports the US has not shown evidence for its claim. Cuba cut its remaining diplomatic ties with the US and had not struck back when AP reported it. The UN Security Council met on December 29 and took no vote. The US president said his secretary of state had held good conversations with Cuba. On December 30 Cuba's deputy foreign minister said there is communication but no negotiation.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-28",
     "url": "https://www.aljazeera.com/news/2026/12/28/trump-says-us-launched-strike-against-cuba"
    },
    {
     "name": "NBC News",
     "date": "2026-12-28",
     "url": "https://www.nbcnews.com/world/latin-america/us-launches-military-strike-cuba-rcna616710"
    },
    {
     "name": "AP via OPB",
     "date": "2026-12-28",
     "url": "https://www.opb.org/article/2026/12/28/us-strikes-cuba-in-a-major-escalation-after-threatening-the-island-for-months/"
    },
    {
     "name": "Latin Times",
     "date": "2026-12-29",
     "url": "https://www.latintimes.com/un-security-council-no-action-us-strikes-cuba-603643"
    },
    {
     "name": "teleSUR English",
     "date": "2026-12-30",
     "url": "https://www.telesurenglish.net/cuba-denies-talks-with-united-states/"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "Monday, December 28, 2026",
     "url": "https://www.aljazeera.com/news/2026/12/28/trump-says-us-launched-strike-against-cuba"
    },
    {
     "source": "Al Jazeera",
     "quote": "The attack targeted a “facility belonging to the Revolutionary Armed Forces’ business system”, damaging its infrastructure and injuring one person, he said in a post on X",
     "url": "https://www.aljazeera.com/news/2026/12/28/trump-says-us-launched-strike-against-cuba"
    },
    {
     "source": "Al Jazeera",
     "quote": "said F-35 fighter jets carried out the overnight attack",
     "url": "https://www.aljazeera.com/news/2026/12/28/trump-says-us-launched-strike-against-cuba"
    },
    {
     "source": "NBC News",
     "quote": "The strikes on a naval shipyard in Havana",
     "url": "https://www.nbcnews.com/world/latin-america/us-launches-military-strike-cuba-rcna616710"
    },
    {
     "source": "NBC News",
     "quote": "insisted the country had no offensive weapons to attack the U.S.",
     "url": "https://www.nbcnews.com/world/latin-america/us-launches-military-strike-cuba-rcna616710"
    },
    {
     "source": "AP via OPB",
     "quote": "the U.S. has not provided evidence that the island nation has such capabilities or posed an imminent threat",
     "url": "https://www.opb.org/article/2026/12/28/us-strikes-cuba-in-a-major-escalation-after-threatening-the-island-for-months/"
    },
    {
     "source": "AP via OPB",
     "quote": "Cuba responded by severing remaining diplomatic ties with the U.S.",
     "url": "https://www.opb.org/article/2026/12/28/us-strikes-cuba-in-a-major-escalation-after-threatening-the-island-for-months/"
    },
    {
     "source": "AP via OPB",
     "quote": "Cuba made no immediate move to retaliate militarily",
     "url": "https://www.opb.org/article/2026/12/28/us-strikes-cuba-in-a-major-escalation-after-threatening-the-island-for-months/"
    },
    {
     "source": "AP via OPB",
     "quote": "Trump said his administration was willing to talk with Cuba’s leaders",
     "url": "https://www.opb.org/article/2026/12/28/us-strikes-cuba-in-a-major-escalation-after-threatening-the-island-for-months/"
    },
    {
     "source": "AP via OPB",
     "quote": "said he wanted to avoid military escalation",
     "url": "https://www.opb.org/article/2026/12/28/us-strikes-cuba-in-a-major-escalation-after-threatening-the-island-for-months/"
    },
    {
     "source": "AP via OPB",
     "quote": "a war with Iran",
     "url": "https://www.opb.org/article/2026/12/28/us-strikes-cuba-in-a-major-escalation-after-threatening-the-island-for-months/"
    },
    {
     "source": "NBC News",
     "quote": "what he described as a significant drone and missile program that posed a threat to the U.S.",
     "url": "https://www.nbcnews.com/world/latin-america/us-launches-military-strike-cuba-rcna616710"
    },
    {
     "source": "NBC News",
     "quote": "will appear before the Senate Intelligence Committee on Jan. 5",
     "url": "https://www.nbcnews.com/world/latin-america/us-launches-military-strike-cuba-rcna616710"
    },
    {
     "source": "Latin Times",
     "quote": "The UN Security Council met in emergency session Tuesday on the U.S. strikes on Cuba and adopted no measure",
     "url": "https://www.latintimes.com/un-security-council-no-action-us-strikes-cuba-603643"
    },
    {
     "source": "Latin Times",
     "quote": "the 15-member body put nothing to a vote",
     "url": "https://www.latintimes.com/un-security-council-no-action-us-strikes-cuba-603643"
    },
    {
     "source": "Latin Times",
     "quote": "New York City, US, December 29, 2026",
     "url": "https://www.latintimes.com/un-security-council-no-action-us-strikes-cuba-603643"
    },
    {
     "source": "teleSUR English",
     "quote": "there is no negotiation process or structured dialogue between Cuba and United States",
     "url": "https://www.telesurenglish.net/cuba-denies-talks-with-united-states/"
    },
    {
     "source": "teleSUR English",
     "quote": "There has been communication between both parties",
     "url": "https://www.telesurenglish.net/cuba-denies-talks-with-united-states/"
    },
    {
     "source": "teleSUR English",
     "quote": "claim that Secretary of State Marco Rubio held",
     "url": "https://www.telesurenglish.net/cuba-denies-talks-with-united-states/"
    },
    {
     "source": "teleSUR English",
     "quote": "The statement came two days after U.S. forces bombed an area",
     "url": "https://www.telesurenglish.net/cuba-denies-talks-with-united-states/"
    },
    {
     "source": "teleSUR English",
     "quote": "“extremely good conversations” with the island",
     "url": "https://www.telesurenglish.net/cuba-denies-talks-with-united-states/"
    },
    {
     "source": "teleSUR English",
     "quote": "Cuba’s Deputy Foreign Minister Carlos Fernandez de Cossio said Wednesday",
     "url": "https://www.telesurenglish.net/cuba-denies-talks-with-united-states/"
    }
   ],
   "why": "Both governments confirmed it. The US is at war with Iran, and Cuba is not in that war. Medium: real damage in a capital city and one person hurt, no one reported killed on the pages read. It would be big if deaths are confirmed or if Cuba's forces join the fighting.",
   "gains": "Said by the US president and defense secretary, and by Cuba's president. What evidence will the US show, and what will Congress hear when it is briefed?",
   "use": "Keep two things apart: that the strike happened is confirmed by both sides; the reason given for it has not been shown.",
   "short": "The US struck a naval shipyard in Havana",
   "rail": "The US struck a naval shipyard in Havana. Cuba confirmed it and said one person was injured.",
   "derived": [
    "December 30 is two days after the December 28 strike"
   ]
  },
  {
   "id": "cuba-airspace-us-airlines-dec-28",
   "date": "2026-12-30",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Americas",
   "status": "context",
   "text": "The US aviation regulator barred US airlines from Cuban airspace on December 28. On December 29 it eased the ban, letting flights resume in parts of that airspace. On December 30 it kept the eastern part closed to most US civil aircraft until January 1. It was not a blanket ban on foreign airlines. The European regulator advises European airlines to avoid Cuban airspace until January 4.",
   "sources": [
    {
     "name": "The National News Desk",
     "date": "2026-12-28",
     "url": "https://thenationaldesk.com/news/americas-news-now/faa-federal-aviation-administration-halts-us-flights-in-cuban-airspace-after-military-strikes-on-havana-emergency-restriction-american-airlines-southwest-president-trump"
    },
    {
     "name": "Yahoo Finance (Reuters)",
     "date": "2026-12-29",
     "url": "https://ca.finance.yahoo.com/news/faa-eases-cuba-airspace-restrictions-215700603.html"
    },
    {
     "name": "AVweb",
     "date": "2026-12-30",
     "url": "https://avweb.com/aviation-news/restrictions-over-cuba-airspace-extended/"
    }
   ],
   "quotes": [
    {
     "source": "The National News Desk",
     "quote": "temporarily barred U.S. airlines and other U.S. aircraft from operating in Cuban airspace Monday",
     "url": "https://thenationaldesk.com/news/americas-news-now/faa-federal-aviation-administration-halts-us-flights-in-cuban-airspace-after-military-strikes-on-havana-emergency-restriction-american-airlines-southwest-president-trump"
    },
    {
     "source": "The National News Desk",
     "quote": "it did not amount to a blanket FAA ban on foreign airlines",
     "url": "https://thenationaldesk.com/news/americas-news-now/faa-federal-aviation-administration-halts-us-flights-in-cuban-airspace-after-military-strikes-on-havana-emergency-restriction-american-airlines-southwest-president-trump"
    },
    {
     "source": "Yahoo Finance (Reuters)",
     "quote": "Dec 29 (Reuters)",
     "url": "https://ca.finance.yahoo.com/news/faa-eases-cuba-airspace-restrictions-215700603.html"
    },
    {
     "source": "Yahoo Finance (Reuters)",
     "quote": "scaled back its ban on US airlines flying over Cuba on Tuesday",
     "url": "https://ca.finance.yahoo.com/news/faa-eases-cuba-airspace-restrictions-215700603.html"
    },
    {
     "source": "Yahoo Finance (Reuters)",
     "quote": "EASA has separately advised European airlines to avoid Cuban airspace until January 4",
     "url": "https://ca.finance.yahoo.com/news/faa-eases-cuba-airspace-restrictions-215700603.html"
    },
    {
     "source": "Yahoo Finance (Reuters)",
     "quote": "allowing flights to resume in parts of the country's airspace",
     "url": "https://ca.finance.yahoo.com/news/faa-eases-cuba-airspace-restrictions-215700603.html"
    },
    {
     "source": "Yahoo Finance (Reuters)",
     "quote": "flights would remain prohibited in part of the Havana flight information region",
     "url": "https://ca.finance.yahoo.com/news/faa-eases-cuba-airspace-restrictions-215700603.html"
    },
    {
     "source": "AVweb",
     "quote": "The FAA on Wednesday extended its flight restrictions over eastern Cuba through 2 p.m. EST Friday",
     "url": "https://avweb.com/aviation-news/restrictions-over-cuba-airspace-extended/"
    },
    {
     "source": "AVweb",
     "quote": "applies at all altitudes to most U.S. civil aircraft",
     "url": "https://avweb.com/aviation-news/restrictions-over-cuba-airspace-extended/"
    },
    {
     "source": "AVweb",
     "quote": "restrictions remain in place over the eastern part of the island through New Year's Day",
     "url": "https://avweb.com/aviation-news/restrictions-over-cuba-airspace-extended/"
    }
   ],
   "why": "Context, zero points. The US restricted its own airlines for safety after its own strike; it did not close a border to a rival. Easing that scores nothing for the same reason. We found no report of Cuba closing its airspace.",
   "gains": "Said by the US aviation regulator and the European one. When will the last part reopen?",
   "use": "If you or family have a flight to or over Cuba, check with the airline before you leave for the airport.",
   "short": "US eased its limits on flights over Cuba",
   "derived": [
    "December 28 is the Monday on the page",
    "December 30 is the Wednesday and January 1 the Friday on the AVweb page"
   ]
  },
  {
   "id": "putin-stubb-call-dec-28",
   "date": "2026-12-28",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "theater": "Europe",
   "status": "scored",
   "event": "putin-stubb-call-2026-12-28",
   "text": "Russia's president phoned Finland's president on December 28 about the missile Finland shot down. Finland's president said he apologized. Russia's president said on television that Russia is investigating and will do everything it can to stop it happening again. Finland asked for a full explanation.",
   "sources": [
    {
     "name": "CBC News (Reuters)",
     "date": "2026-12-28",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "name": "Daily Sabah",
     "date": "2026-12-28",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    }
   ],
   "quotes": [
    {
     "source": "CBC News (Reuters)",
     "quote": "Stubb said Putin had initiated Monday's phone call and that it had lasted some 45 minutes",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "He apologized to Finland for what had happened",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "will do everything in our power to ensure that such incidents do not recur in the future",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "President Stubb demanded a full explanation from Russia about the course of events",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "Daily Sabah",
     "quote": "Helsinki, Finland, Dec. 28, 2026",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    },
    {
     "source": "Daily Sabah",
     "quote": "Putin has expressed regret over a cruise missile straying into Finland during a phone call",
     "url": "https://www.dailysabah.com/world/europe/putin-admits-apologizes-for-missile-entering-finnish-airspace"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "I assured the president of Finland that the Russian side is conducting",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "Putin said in televised remarks",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    },
    {
     "source": "CBC News (Reuters)",
     "quote": "a thorough investigation and will do everything in our power",
     "url": "https://www.cbc.ca/news/world/russia-putin-russian-cruise-missile-finland-9.7475785"
    }
   ],
   "why": "The leaders of Russia and a NATO country spoke directly, and both confirmed it. Small under the talks rule, like the October call. The missile itself is a separate event and still counts.",
   "gains": "Said by Finland's president and by Russia's president on television. Will the investigation be published, and will it match what Finland finds?",
   "use": "An apology between neighbours is news too. Notice whether it gets as much airtime as the missile did.",
   "short": "Russia's president apologized to Finland by phone",
   "rail": "Russia's president phoned Finland's president about the missile; Finland says he apologized."
  },
  {
   "id": "fico-putin-moscow-dec-28",
   "date": "2026-12-28",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "theater": "Europe",
   "status": "scored",
   "event": "fico-putin-2026-12-28",
   "text": "Slovakia's prime minister met Russia's president in Moscow on December 28. Slovakia is a NATO member. They discussed the war in Ukraine and energy. The prime minister said he proposed more frequent ceasefires and prisoner exchanges. Opposition politicians at home criticised the visit.",
   "sources": [
    {
     "name": "The Moscow Times",
     "date": "2026-12-28",
     "url": "https://www.themoscowtimes.com/2026/12/28/slovak-pm-fico-putin-discuss-ukraine-and-energy-supplies-in-moscow-a812627"
    },
    {
     "name": "EUobserver",
     "date": "2026-12-28",
     "url": "https://euobserver.com/261964/slovakias-fico-holds-putin-talks-as-critics-accuse-him-of-using-russia-to-boost-election-campaign/"
    },
    {
     "name": "NATO, member countries",
     "date": "2026-12-28",
     "url": "https://www.nato.int/en/about-us/organization/nato-member-countries"
    }
   ],
   "quotes": [
    {
     "source": "The Moscow Times",
     "quote": "held informal talks with Russian President Vladimir Putin, who said at the start of their meeting that they would exchange views on the conflict in Ukraine",
     "url": "https://www.themoscowtimes.com/2026/12/28/slovak-pm-fico-putin-discuss-ukraine-and-energy-supplies-in-moscow-a812627"
    },
    {
     "source": "The Moscow Times",
     "quote": "Fico also said he had proposed more frequent ceasefires and prisoner exchanges between Russia and Ukraine",
     "url": "https://www.themoscowtimes.com/2026/12/28/slovak-pm-fico-putin-discuss-ukraine-and-energy-supplies-in-moscow-a812627"
    },
    {
     "source": "The Moscow Times",
     "quote": "Slovak PM Fico, Putin Discuss Ukraine and Energy Supplies in Moscow",
     "url": "https://www.themoscowtimes.com/2026/12/28/slovak-pm-fico-putin-discuss-ukraine-and-energy-supplies-in-moscow-a812627"
    },
    {
     "source": "NATO, member countries",
     "quote": "marking the accession of Bulgaria, Estonia, Latvia, Lithuania, Romania, Slovakia and Slovenia",
     "url": "https://www.nato.int/en/about-us/organization/nato-member-countries"
    },
    {
     "source": "EUobserver",
     "quote": "held talks with Russian president Vladimir Putin in Moscow on Monday (28 December)",
     "url": "https://euobserver.com/261964/slovakias-fico-holds-putin-talks-as-critics-accuse-him-of-using-russia-to-boost-election-campaign/"
    },
    {
     "source": "EUobserver",
     "quote": "opposition politicians accusing Fico of using his relationship with the Kremlin to strengthen his position",
     "url": "https://euobserver.com/261964/slovakias-fico-holds-putin-talks-as-critics-accuse-him-of-using-russia-to-boost-election-campaign/"
    }
   ],
   "why": "A NATO country's prime minister and Russia's president met in person, on the record. Small under the talks rule, read the same way as the October call by two other NATO leaders. Nothing was agreed on the pages read.",
   "gains": "Said by Slovakia's prime minister and Russia's president. Who was he speaking for, and did Russia answer the ceasefire proposal?",
   "use": "A meeting is not a deal. Look for what each side says was agreed, and whether the other side says the same.",
   "short": "Slovakia's leader met Russia's president in Moscow",
   "rail": "Slovakia's prime minister met Russia's president in Moscow and raised ceasefires."
  },
  {
   "id": "pow-swap-planned-dec-30",
   "date": "2026-12-29",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Europe",
   "status": "context",
   "text": "Ukraine first said 700 of its people would come home on December 30. Russia said the exchange, 700 from each side, would run over December 30 and 31. Ukraine then confirmed the two days. Both halves have since taken place and are listed with the December exchange.",
   "sources": [
    {
     "name": "Kyiv Independent",
     "date": "2026-12-28",
     "url": "https://kyivindependent.com/700-ukrainian-pows-to-return-home-in-dec-30-exchange-top-negotiator-says"
    },
    {
     "name": "TASS",
     "date": "2026-12-29",
     "url": "https://tass.com/politics/2242841"
    },
    {
     "name": "ABC News Australia",
     "date": "2026-12-30",
     "url": "https://www.abc.net.au/news/2026-12-30/ukraine-russia-pow-swap-new-years/107544344"
    },
    {
     "name": "Ukrinform, on the exchange",
     "date": "2026-12-30",
     "url": "https://www.ukrinform.net/rubric-society/4200380-third-phase-of-major-exchange-brings-350-ukrainians-home.html"
    },
    {
     "name": "ABC News (AP), December 31",
     "date": "2026-12-31",
     "url": "https://abcnews.com/International/wireStory/russia-ukraine-enter-2-day-new-year-ceasefire-139277131"
    }
   ],
   "quotes": [
    {
     "source": "Kyiv Independent",
     "quote": "Seven hundred Ukrainians will return home from Russian captivity on Dec. 30",
     "url": "https://kyivindependent.com/700-ukrainian-pows-to-return-home-in-dec-30-exchange-top-negotiator-says"
    },
    {
     "source": "Kyiv Independent",
     "quote": "700 Ukrainian POWs to return home in Dec. 30 exchange",
     "url": "https://kyivindependent.com/700-ukrainian-pows-to-return-home-in-dec-30-exchange-top-negotiator-says"
    },
    {
     "source": "Kyiv Independent",
     "quote": "for Ukrainian Christmas, New Year, and Russian Christmas respectively",
     "url": "https://kyivindependent.com/700-ukrainian-pows-to-return-home-in-dec-30-exchange-top-negotiator-says"
    },
    {
     "source": "TASS",
     "quote": "MOSCOW, December 29",
     "url": "https://tass.com/politics/2242841"
    },
    {
     "source": "TASS",
     "quote": "Another prisoner exchange under the 700 for 700 formula",
     "url": "https://tass.com/politics/2242841"
    },
    {
     "source": "TASS",
     "quote": "on December 30-31",
     "url": "https://tass.com/politics/2242841"
    },
    {
     "source": "ABC News Australia",
     "quote": "confirmed the swap and said it would stretch over two days",
     "url": "https://www.abc.net.au/news/2026-12-30/ukraine-russia-pow-swap-new-years/107544344"
    },
    {
     "source": "ABC News Australia",
     "quote": "said Davyd Arakhamia, the parliamentary head of Ukraine's governing party",
     "url": "https://www.abc.net.au/news/2026-12-30/ukraine-russia-pow-swap-new-years/107544344"
    },
    {
     "source": "ABC News Australia",
     "quote": "Vladimir Medinsky, Russia's chief negotiator in talks, confirmed the swap",
     "url": "https://www.abc.net.au/news/2026-12-30/ukraine-russia-pow-swap-new-years/107544344"
    },
    {
     "source": "Ukrinform, on the exchange",
     "quote": "Today saw the third phase of a major prisoner exchange – 350 Ukrainians are returning home",
     "url": "https://www.ukrinform.net/rubric-society/4200380-third-phase-of-major-exchange-brings-350-ukrainians-home.html"
    },
    {
     "source": "ABC News (AP), December 31",
     "quote": "After swapping the same number the previous day, the two sides wrapped up a series of exchanges that began earlier this month",
     "url": "https://abcnews.com/International/wireStory/russia-ukraine-enter-2-day-new-year-ceasefire-139277131"
    }
   ],
   "why": "Context, zero points. A planned swap is not a swap. The handovers that happened are part of the December exchange, which counts once.",
   "gains": "Said by negotiators for both Ukraine and Russia. Will the next planned exchange also happen on time?",
   "use": "See the December exchange on this page for what took place.",
   "short": "A planned prisoner exchange has been carried out"
  },
  {
   "id": "north-korea-missile-units-dec-29",
   "date": "2026-12-29",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Asia",
   "status": "context",
   "text": "North Korea's leader condemned the US strikes on Cuba in a speech to parliament on December 29 and vowed to expand his nuclear forces. He said two new units with long-range mobile missiles will go on combat alert in January 2027. He also said he still has good feelings toward the US president.",
   "sources": [
    {
     "name": "ABC News (AP)",
     "date": "2026-12-29",
     "url": "https://abcnews.com/International/wireStory/north-korean-leader-condemns-us-cuba-nuclear-weapons-139247235"
    }
   ],
   "quotes": [
    {
     "source": "ABC News (AP)",
     "quote": "rubber-stamp parliament in Pyongyang on Tuesday, Kim condemned U.S. airstrikes on Cuba",
     "url": "https://abcnews.com/International/wireStory/north-korean-leader-condemns-us-cuba-nuclear-weapons-139247235"
    },
    {
     "source": "ABC News (AP)",
     "quote": "two new strategic military units handling mobile ICBMs would enter \"combat alert status\" in January 2027",
     "url": "https://abcnews.com/International/wireStory/north-korean-leader-condemns-us-cuba-nuclear-weapons-139247235"
    },
    {
     "source": "ABC News (AP)",
     "quote": "he still has \"good feelings\" toward U.S. President Donald Trump",
     "url": "https://abcnews.com/International/wireStory/north-korean-leader-condemns-us-cuba-nuclear-weapons-139247235"
    },
    {
     "source": "ABC News (AP)",
     "quote": "vowed to further expand his nuclear forces",
     "url": "https://abcnews.com/International/wireStory/north-korean-leader-condemns-us-cuba-nuclear-weapons-139247235"
    },
    {
     "source": "ABC News (AP)",
     "quote": "state media said Wednesday",
     "url": "https://abcnews.com/International/wireStory/north-korean-leader-condemns-us-cuba-nuclear-weapons-139247235"
    }
   ],
   "why": "Context, zero points. Words alone do not count under the nuclear rule, and the units are not on alert yet. If it happens and is on the record, it can be scored as a nuclear step up.",
   "gains": "Said by North Korea's leader through state media. Why announce it now, and what will outside monitors see in January?",
   "use": "Hold two things together: the missile announcement and the warm words about the US president came in the same speech.",
   "short": "North Korea says two missile units go on alert in January",
   "derived": [
    "December 29 is the Tuesday on the page"
   ]
  },
  {
   "id": "south-korea-hormuz-mission-dec-29",
   "date": "2026-12-29",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "South Korea's parliament voted on December 29 to extend its anti-piracy naval mission and widen its area to waters south of Oman, closer to the Strait of Hormuz. Lawmakers asked the unit to stay out of wars between states; that condition is not legally binding. Iran's foreign ministry said the move violates international law.",
   "sources": [
    {
     "name": "Yahoo News (Reuters)",
     "date": "2026-12-29",
     "url": "https://www.yahoo.com/news/world/articles/south-korean-parliament-approves-expanded-070047116.html"
    },
    {
     "name": "Aju Press",
     "date": "2026-12-29",
     "url": "https://www.ajupress.com/view/20261229163203521"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News (Reuters)",
     "quote": "SEOUL, Dec 29 (Reuters) - South Korea's parliament approved on Tuesday an extension of the deployment of its Cheonghae naval unit",
     "url": "https://www.yahoo.com/news/world/articles/south-korean-parliament-approves-expanded-070047116.html"
    },
    {
     "source": "Yahoo News (Reuters)",
     "quote": "waters south of Oman, closer to the Strait of Hormuz",
     "url": "https://www.yahoo.com/news/world/articles/south-korean-parliament-approves-expanded-070047116.html"
    },
    {
     "source": "Yahoo News (Reuters)",
     "quote": "stay out of wars between states and prioritise troop safety, although the conditions are not legally binding",
     "url": "https://www.yahoo.com/news/world/articles/south-korean-parliament-approves-expanded-070047116.html"
    },
    {
     "source": "Yahoo News (Reuters)",
     "quote": "violates international law and contributes to U.S. belligerency",
     "url": "https://www.yahoo.com/news/world/articles/south-korean-parliament-approves-expanded-070047116.html"
    },
    {
     "source": "Aju Press",
     "quote": "has primarily conducted anti-piracy operations and protected commercial vessels",
     "url": "https://www.ajupress.com/view/20261229163203521"
    },
    {
     "source": "Yahoo News (Reuters)",
     "quote": "Iran's Foreign Ministry said South Korea's move",
     "url": "https://www.yahoo.com/news/world/articles/south-korean-parliament-approves-expanded-070047116.html"
    }
   ],
   "why": "Context, zero points. A vote to widen a patrol area is not a new country fighting. It could score under war spills over if its forces join the fighting.",
   "gains": "Said by South Korea's parliament, and criticized by Iran's foreign ministry. How close to the strait will the ship sail, and under whose command?",
   "use": "Read the mission limits before the reactions. What the unit is allowed to do matters more than what either side calls it.",
   "short": "South Korea widened its naval mission toward Hormuz"
  },
  {
   "id": "pakistan-iran-crossings-dec-29",
   "date": "2026-12-29",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "Pakistan is reported to have shut two border crossings with Iran to commercial goods and limited banking for some Iranian customers. The report on December 29 rests on unnamed sources, who say it comes amid growing US pressure on Pakistan. We did not find a statement from Pakistan's government.",
   "sources": [
    {
     "name": "Middle East Monitor",
     "date": "2026-12-29",
     "url": "https://www.middleeastmonitor.com/20261229-pakistan-tightens-restrictions-on-iran-closes-land-crossings-imposes-banking-curbs/"
    }
   ],
   "quotes": [
    {
     "source": "Middle East Monitor",
     "quote": "the closure of two border crossings, a ban on Iranian commercial goods entering the country and banking restrictions on some Iranian customers, sources told Al Arabiya",
     "url": "https://www.middleeastmonitor.com/20261229-pakistan-tightens-restrictions-on-iran-closes-land-crossings-imposes-banking-curbs/"
    },
    {
     "source": "Middle East Monitor",
     "quote": "amid growing US pressure on Islamabad to scale back its economic and trade ties with Tehran",
     "url": "https://www.middleeastmonitor.com/20261229-pakistan-tightens-restrictions-on-iran-closes-land-crossings-imposes-banking-curbs/"
    }
   ],
   "why": "Context, zero points. The report rests on unnamed sources and describes trade limits. It could score under border shut if Pakistan says on the record that it closed the crossings for security reasons.",
   "gains": "Said by unnamed sources to Al Arabiya. What does Pakistan's government say, and can people still cross?",
   "use": "Look for an official notice from Pakistan before treating this as a closed border.",
   "short": "Reported: Pakistan shut two Iran crossings to goods",
   "derived": [
    "December 29 is the date in the page address"
   ]
  },
  {
   "id": "iraq-militia-hold-order-dec-27",
   "date": "2026-12-30",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Middle East",
   "status": "context",
   "text": "An Iran-aligned militia in Iraq, Kataib Hezbollah, told its fighters on December 27 to hold off from action until new orders, while mediation with Iraq's government went on. Iraq had arrested several of its senior members after the group claimed an attack on a US base in Kuwait. On December 30 Iraq's prime minister thanked that group and three others for committing to put their weapons under state control. His office did not say whether any of them had agreed to hand over their arms.",
   "sources": [
    {
     "name": "Antiwar.com",
     "date": "2026-12-27",
     "url": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
    },
    {
     "name": "The National",
     "date": "2026-12-27",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/27/kataib-hezbollah-orders-fighters-to-stand-down-as-mediation-efforts-under-way-after-us-embassy-threat/"
    },
    {
     "name": "NBC News",
     "date": "2026-12-30",
     "url": "https://www.nbcnews.com/world/iran/iraq-reports-progress-talks-rein-powerful-iran-backed-militia-rcna617032"
    },
    {
     "name": "Al Jazeera",
     "date": "2026-12-30",
     "url": "https://www.aljazeera.com/news/2026/12/30/how-close-iraq-getting-control-over-iran-aligned-kataib-hezbollah"
    },
    {
     "name": "964media",
     "date": "2026-12-31",
     "url": "https://en.964media.com/58004/"
    }
   ],
   "quotes": [
    {
     "source": "Antiwar.com",
     "quote": "on Sunday ordered its fighters to stand down after senior members of the group were arrested by the Iraqi government",
     "url": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
    },
    {
     "source": "Antiwar.com",
     "quote": "please hold off from commencing action until new orders are issued",
     "url": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
    },
    {
     "source": "Antiwar.com",
     "quote": "launched an attack on a US base in Kuwait a day earlier",
     "url": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
    },
    {
     "source": "The National",
     "quote": "as mediation efforts were under way to defuse its confrontation with the government",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/27/kataib-hezbollah-orders-fighters-to-stand-down-as-mediation-efforts-under-way-after-us-embassy-threat/"
    },
    {
     "source": "Antiwar.com",
     "quote": "full readiness and exercise the utmost caution and vigilance",
     "url": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
    },
    {
     "source": "Antiwar.com",
     "quote": "the Iraqi government arrested several senior members of Kataib Hezbollah",
     "url": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
    },
    {
     "source": "Antiwar.com",
     "quote": "prompting the Iran-aligned militia",
     "url": "https://news.antiwar.com/2026/12/27/kataib-hezbollah-orders-stand-down-amid-tensions-in-iraq-following-us-drone-strike/"
    },
    {
     "source": "NBC News",
     "quote": "Iraq said on Wednesday it had made progress with the country’s most powerful Iran-aligned militia to bring it under state control",
     "url": "https://www.nbcnews.com/world/iran/iraq-reports-progress-talks-rein-powerful-iran-backed-militia-rcna617032"
    },
    {
     "source": "NBC News",
     "quote": "stopped short of saying it would disarm",
     "url": "https://www.nbcnews.com/world/iran/iraq-reports-progress-talks-rein-powerful-iran-backed-militia-rcna617032"
    },
    {
     "source": "NBC News",
     "quote": "had produced “positive outcomes”",
     "url": "https://www.nbcnews.com/world/iran/iraq-reports-progress-talks-rein-powerful-iran-backed-militia-rcna617032"
    },
    {
     "source": "Al Jazeera",
     "quote": "had “achieved important milestones”",
     "url": "https://www.aljazeera.com/news/2026/12/30/how-close-iraq-getting-control-over-iran-aligned-kataib-hezbollah"
    },
    {
     "source": "NBC News",
     "quote": "after Prime Minister Ali al-Zaidi met the group to avert armed confrontation",
     "url": "https://www.nbcnews.com/world/iran/iraq-reports-progress-talks-rein-powerful-iran-backed-militia-rcna617032"
    },
    {
     "source": "NBC News",
     "quote": "Secretary-General Abu Hussein al-Hamidawi on Tuesday in the office of Hadi al-Amiri",
     "url": "https://www.nbcnews.com/world/iran/iraq-reports-progress-talks-rein-powerful-iran-backed-militia-rcna617032"
    },
    {
     "source": "964media",
     "quote": "on Wednesday thanked four Iran-aligned armed factions for what his office called their commitment to placing weapons under state control, though it did not say whether any of them had agreed to hand over their arms",
     "url": "https://en.964media.com/58004/"
    },
    {
     "source": "964media",
     "quote": "The statement named Kataib Hezbollah, Harakat al-Nujaba, Ansar Allah al-Awfiya and Kataib Sayyid al-Shuhada",
     "url": "https://en.964media.com/58004/"
    }
   ],
   "why": "Context, zero points. The stand-down rule is for governments, and a deal inside one country is not a truce between countries at war.",
   "gains": "Said by Iraq's prime minister's office. Who gains if the state controls these weapons, and why now?",
   "use": "Watch whether weapons are actually handed over.",
   "short": "Iraq says four militias commit to state control of arms",
   "derived": [
    "December 27 is the Sunday on both pages",
    "December 30 is the Wednesday on the NBC page",
    "three others is the four factions less Kataib Hezbollah"
   ]
  },
  {
   "id": "new-year-truce-begins-dec-30",
   "date": "2026-12-30",
   "grade": "record",
   "rule": "narrows",
   "size": "medium",
   "theater": "Europe",
   "status": "scored",
   "event": "new-year-truce-2026-12-30",
   "text": "A 48-hour New Year truce between Russia and Ukraine began late on December 30, Kyiv time, and ran its full length to late on January 1. Each side says the other broke it thousands of times. Ukraine's military said six civilians were killed and counted 5,726 violations by the last morning. Russia's defence ministry counted 4,007. Reuters could not verify either. US European Command, which monitored it, said there was activity along the front but no major long-range strikes. Hours before it began, Russia hit Ukraine's power grid and a Ukrainian attack killed people in the Russian town of Lgov. A third truce is due around Orthodox Christmas on January 7.",
   "sources": [
    {
     "name": "Kyiv Post",
     "date": "2026-12-30",
     "url": "https://www.kyivpost.com/post/94256"
    },
    {
     "name": "Ukrinform, quoting the General Staff",
     "date": "2026-12-30",
     "url": "https://www.ukrinform.net/rubric-ato/4200474-second-ceasefire-period-to-take-effect-at-1101-pm-today-general-staff.html"
    },
    {
     "name": "RT",
     "date": "2026-12-31",
     "url": "https://rt-english.com/russia/650853-russia-ukraine-new-year-truce/"
    },
    {
     "name": "CBS News, December 30",
     "date": "2026-12-30",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    },
    {
     "name": "Courthouse News (AP), December 31",
     "date": "2026-12-31",
     "url": "https://www.courthousenews.com/russia-and-ukraine-enter-2-day-new-years-ceasefire-and-swap-hundreds-more-prisoners"
    },
    {
     "name": "ABC News Australia, January 1",
     "date": "2026-12-31",
     "url": "https://www.abc.net.au/news/2027-01-01/russia-ukraine-truce-accusations-pows-new-year/107549294"
    },
    {
     "name": "Yahoo News (Reuters), January 1",
     "date": "2027-01-01",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    },
    {
     "name": "The Defense Post, January 1",
     "date": "2027-01-01",
     "url": "https://thedefensepost.com/2027/01/01/us-says-ukraine-truce-holding-as-kyiv-moscow-report-thousands-of-violations/"
    }
   ],
   "quotes": [
    {
     "source": "Kyiv Post",
     "quote": "A 48-hour, US-mediated New Year ceasefire between Ukraine and Russia went into effect at 11:01 p.m. Kyiv time on Wednesday, Dec. 30",
     "url": "https://www.kyivpost.com/post/94256"
    },
    {
     "source": "Ukrinform, quoting the General Staff",
     "quote": "will strictly adhere to the ceasefire, as they have done before",
     "url": "https://www.ukrinform.net/rubric-ato/4200474-second-ceasefire-period-to-take-effect-at-1101-pm-today-general-staff.html"
    },
    {
     "source": "RT",
     "quote": "was completely suspended across Ukrainian territory",
     "url": "https://rt-english.com/russia/650853-russia-ukraine-new-year-truce/"
    },
    {
     "source": "CBS News, December 30",
     "quote": "a Ukrainian air attack killed 10 people and wounded 27 in the city of Lgov",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    },
    {
     "source": "CBS News, December 30",
     "quote": "at energy, heating and water infrastructure",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    },
    {
     "source": "CBS News, December 30",
     "quote": "Russian missile and drone attacks disrupted water and power supplies across parts of Ukraine",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    },
    {
     "source": "Courthouse News (AP), December 31",
     "quote": "There were sporadic reports of ceasefire violations Thursday",
     "url": "https://www.courthousenews.com/russia-and-ukraine-enter-2-day-new-years-ceasefire-and-swap-hundreds-more-prisoners"
    },
    {
     "source": "Courthouse News (AP), December 31",
     "quote": "The Associated Press could not independently confirm the reports",
     "url": "https://www.courthousenews.com/russia-and-ukraine-enter-2-day-new-years-ceasefire-and-swap-hundreds-more-prisoners"
    },
    {
     "source": "ABC News Australia, January 1",
     "quote": "it reported 3,940 infringements of the ceasefire by Russian forces, mostly committed by drones",
     "url": "https://www.abc.net.au/news/2027-01-01/russia-ukraine-truce-accusations-pows-new-year/107549294"
    },
    {
     "source": "ABC News Australia, January 1",
     "quote": "The ceasefire runs from December 31 to January 2",
     "url": "https://www.abc.net.au/news/2027-01-01/russia-ukraine-truce-accusations-pows-new-year/107549294"
    },
    {
     "source": "Yahoo News (Reuters), January 1",
     "quote": "The ceasefire came to a close at 2100 GMT",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    },
    {
     "source": "Yahoo News (Reuters), January 1",
     "quote": "There were no major long-range strikes since the ceasefire began, a notable milestone",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    },
    {
     "source": "Yahoo News (Reuters), January 1",
     "quote": "acknowledged activity on the line of contact as reported by both sides",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    },
    {
     "source": "Yahoo News (Reuters), January 1",
     "quote": "killed at least six civilians and wounded 15",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    },
    {
     "source": "Yahoo News (Reuters), January 1",
     "quote": "Reuters could not verify the reports from either side",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    },
    {
     "source": "Yahoo News (Reuters), January 1",
     "quote": "accused Ukraine of 4,007 violations",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    },
    {
     "source": "The Defense Post, January 1",
     "quote": "Russian forces had broken the truce 5,726 times by 8 a.m. Kyiv time on Friday",
     "url": "https://thedefensepost.com/2027/01/01/us-says-ukraine-truce-holding-as-kyiv-moscow-report-thousands-of-violations/"
    },
    {
     "source": "The Defense Post, January 1",
     "quote": "A third is planned around Orthodox Christmas on January 7",
     "url": "https://thedefensepost.com/2027/01/01/us-says-ukraine-truce-holding-as-kyiv-moscow-report-thousands-of-violations/"
    },
    {
     "source": "RT",
     "quote": "The ceasefire began at 12:01 AM Moscow time on December 31 and expired at the same time on January 2",
     "url": "https://rt-english.com/russia/650853-russia-ukraine-new-year-truce/"
    },
    {
     "source": "ABC News Australia, January 1",
     "quote": "Ukraine says six people were killed by Russia during a new year truce",
     "url": "https://www.abc.net.au/news/2027-01-01/russia-ukraine-truce-accusations-pows-new-year/107549294"
    },
    {
     "source": "Yahoo News (Reuters), January 1",
     "quote": "A spokesperson for US European Command, which monitored the ceasefire",
     "url": "https://www.yahoo.com/news/articles/russia-kills-six-violation-ceasefire-074725675.html"
    }
   ],
   "why": "Both sides agreed to it, and neither called it off before it ended. Medium, like the Christmas truce: a whole front line, but only two days. It is scored apart from that truce because fighting resumed in between. Both sides report violations, and people were killed.",
   "gains": "Said by both militaries, each about the other. Who gains from a pause at New Year, and who outside the two armies can check the counts?",
   "use": "Two truces have now run their length. Check whether the third one starts, and whether long-range strikes stop again.",
   "short": "New Year truce in Ukraine ended; both sides claim violations",
   "rail": "A two-day New Year truce between Russia and Ukraine ran to January 1. Both sides report violations.",
   "derived": [
    "January 1 is the Friday on the Reuters page; 2100 GMT is 11 p.m. in Kyiv"
   ]
  },
  {
   "id": "putin-trump-call-dec-30",
   "date": "2026-12-30",
   "grade": "record",
   "rule": "talks",
   "size": "small",
   "theater": "Europe",
   "status": "scored",
   "event": "us-russia-call-2026-12-30",
   "text": "The US and Russian presidents spoke by phone on December 30. The Kremlin said they agreed to hold a new round of talks on Ukraine in the United Arab Emirates, as early as January. When it was reported, neither Washington nor Kyiv had commented on that plan.",
   "sources": [
    {
     "name": "Türkiye Today",
     "date": "2026-12-30",
     "url": "https://www.turkiyetoday.com/world/kremlin-says-putin-and-trump-agreed-to-a-new-round-of-ukraine-peace-talks-in-the-uae-3235580"
    },
    {
     "name": "Meduza",
     "date": "2026-12-30",
     "url": "https://meduza.io/en/news/2026/12/30/kremlin-announces-new-round-of-ukraine-peace-talks-in-january-after-putin-calls-trump"
    },
    {
     "name": "CBS News, December 30",
     "date": "2026-12-30",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    }
   ],
   "quotes": [
    {
     "source": "Türkiye Today",
     "quote": "agreed Wednesday to hold a new round of US-mediated peace talks on Ukraine in the United Arab Emirates as early as January, the Kremlin said",
     "url": "https://www.turkiyetoday.com/world/kremlin-says-putin-and-trump-agreed-to-a-new-round-of-ukraine-peace-talks-in-the-uae-3235580"
    },
    {
     "source": "Türkiye Today",
     "quote": "Neither Washington nor Kyiv had commented on Ushakov's remarks",
     "url": "https://www.turkiyetoday.com/world/kremlin-says-putin-and-trump-agreed-to-a-new-round-of-ukraine-peace-talks-in-the-uae-3235580"
    },
    {
     "source": "Meduza",
     "quote": "Putin and Trump spoke by phone on the evening of December 30",
     "url": "https://meduza.io/en/news/2026/12/30/kremlin-announces-new-round-of-ukraine-peace-talks-in-january-after-putin-calls-trump"
    },
    {
     "source": "CBS News, December 30",
     "quote": "posted on social media that he had spoken to Russian President Vladimir Putin",
     "url": "https://www.cbsnews.com/news/ukraine-russia-prisoner-of-war-exchange-deadly-strikes-ahead-of-truce/"
    }
   ],
   "why": "Both sides confirm the call. Leaders of rival powers spoke directly: small, like the December 11 call. The planned January talks score nothing until they happen.",
   "gains": "Said by the Kremlin's aide and by the US president. Will Ukraine confirm the January talks, and will Europe have a seat?",
   "use": "Keep the call apart from the plan. The call happened; the talks have not.",
   "short": "Trump and Putin spoke again by phone",
   "rail": "The US and Russian presidents spoke by phone. The Kremlin says new talks are planned.",
   "derived": [
    "The December 11 call is listed on this meter as its own fact"
   ]
  },
  {
   "id": "metema-shelling-dec-27",
   "date": "2026-12-27",
   "grade": "record",
   "rule": "widens",
   "size": "big",
   "theater": "Africa",
   "status": "scored",
   "text": "Ethiopia's foreign ministry said on December 30 that Sudan's army shelled the Ethiopian border town of Metema on December 27 and killed civilians. On December 31 an adviser to Sudan's Sovereign Council rejected this as baseless and said no evidence had been shown. Yale researchers say satellite images show damage from the fighting in Metema, without saying who caused it. Images described by Reuters show most of the fire damage on the Sudanese side. AP could not verify the casualty figures or the two governments' competing claims. Ethiopia denies Sudan's charge that fighters attack Sudan from its soil.",
   "sources": [
    {
     "name": "WTOP (AP)",
     "date": "2026-12-30",
     "url": "https://wtop.com/world/2026/12/ethiopia-accuses-sudans-army-of-trying-to-drag-it-into-civil-war-as-thousands-flee-border-fighting/"
    },
    {
     "name": "Dawan Africa",
     "date": "2026-12-30",
     "url": "https://www.dawan.africa/news/ethiopia-rejects-uk-criticism-accuses-sudan-army-of-attacks"
    },
    {
     "name": "Mereja, on the Yale satellite report",
     "date": "2026-12-28",
     "url": "https://mereja.com/index/840950"
    },
    {
     "name": "ThePrint (Reuters)",
     "date": "2026-12-31",
     "url": "https://theprint.in/world/sudan-denies-ethiopian-charge-of-killing-civilians-by-shelling-border-town/3141496/"
    }
   ],
   "quotes": [
    {
     "source": "WTOP (AP)",
     "quote": "The ministry said that scores of civilians were killed and many more were wounded on Sunday, when Sudan’s army shelled the Ethiopian border town of Metema",
     "url": "https://wtop.com/world/2026/12/ethiopia-accuses-sudans-army-of-trying-to-drag-it-into-civil-war-as-thousands-flee-border-fighting/"
    },
    {
     "source": "WTOP (AP)",
     "quote": "The Associated Press couldn’t independently verify the casualty figures",
     "url": "https://wtop.com/world/2026/12/ethiopia-accuses-sudans-army-of-trying-to-drag-it-into-civil-war-as-thousands-flee-border-fighting/"
    },
    {
     "source": "WTOP (AP)",
     "quote": "The AP couldn’t independently verify the competing claims",
     "url": "https://wtop.com/world/2026/12/ethiopia-accuses-sudans-army-of-trying-to-drag-it-into-civil-war-as-thousands-flee-border-fighting/"
    },
    {
     "source": "Dawan Africa",
     "quote": "civilians were killed and others wounded in the Ethiopian border town of Metema on December 27 during shelling by the Sudanese military",
     "url": "https://www.dawan.africa/news/ethiopia-rejects-uk-criticism-accuses-sudan-army-of-attacks"
    },
    {
     "source": "Dawan Africa",
     "quote": "ADDIS ABABA, 30 December 2026",
     "url": "https://www.dawan.africa/news/ethiopia-rejects-uk-criticism-accuses-sudan-army-of-attacks"
    },
    {
     "source": "Mereja, on the Yale satellite report",
     "quote": "Satellite images show conflict-related damage in Metema in Ethiopia’s Amhara region and in Gallabat across the border in Sudan, Yale University’s Humanitarian Research Lab reported on Monday",
     "url": "https://mereja.com/index/840950"
    },
    {
     "source": "WTOP (AP)",
     "quote": "The army accuses Ethiopia of allowing the rebels to launch attacks from the country’s territory, an allegation that the Ethiopian government rejects",
     "url": "https://wtop.com/world/2026/12/ethiopia-accuses-sudans-army-of-trying-to-drag-it-into-civil-war-as-thousands-flee-border-fighting/"
    },
    {
     "source": "Dawan Africa",
     "quote": "The Ethiopian statement came after British Foreign Secretary Ed Miliband expressed concern",
     "url": "https://www.dawan.africa/news/ethiopia-rejects-uk-criticism-accuses-sudan-army-of-attacks"
    },
    {
     "source": "ThePrint (Reuters)",
     "quote": "Sudan on Thursday rejected Ethiopian accusations that it had killed scores of civilians by shelling the border town of Metema on Sunday",
     "url": "https://theprint.in/world/sudan-denies-ethiopian-charge-of-killing-civilians-by-shelling-border-town/3141496/"
    },
    {
     "source": "ThePrint (Reuters)",
     "quote": "A political and foreign affairs adviser to Sudan’s Sovereign Council told Reuters the allegation was baseless",
     "url": "https://theprint.in/world/sudan-denies-ethiopian-charge-of-killing-civilians-by-shelling-border-town/3141496/"
    },
    {
     "source": "ThePrint (Reuters)",
     "quote": "These are unsubstantiated claims for which not a single verifiable piece of evidence has been presented",
     "url": "https://theprint.in/world/sudan-denies-ethiopian-charge-of-killing-civilians-by-shelling-border-town/3141496/"
    },
    {
     "source": "ThePrint (Reuters)",
     "quote": "SATELLITE IMAGES SHOW FIRE DAMAGE, MOSTLY IN SUDAN",
     "url": "https://theprint.in/world/sudan-denies-ethiopian-charge-of-killing-civilians-by-shelling-border-town/3141496/"
    }
   ],
   "why": "Confirmed by the government of the country that was hit, which is what this rule asks for. Sudan now denies it, so the account is disputed. The satellite report supports that the war reached the town. Big, because Ethiopia reports that civilians were killed. The number is not verified, so we give none. If the account changes, this will be corrected.",
   "gains": "Said by Ethiopia's foreign ministry and denied by an adviser to Sudan's ruling council. Who fired, who gains from a fight between the two countries, and who can get to Metema to check?",
   "use": "Hold on to what is known and what is not: the town was hit; the number of dead and the full story are still disputed.",
   "short": "Ethiopia says Sudan shelled a border town; Sudan denies it",
   "event": "metema-2026-12-27",
   "rail": "Ethiopia says Sudan's army shelled its border town of Metema and killed civilians. Sudan denies it.",
   "derived": [
    "December 31 is the Thursday on the ThePrint page"
   ]
  },
  {
   "id": "moldova-drone-crossing-dec-30",
   "date": "2026-12-30",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Europe",
   "status": "context",
   "text": "Moldova's defence ministry said a jet-powered drone crossed a corner of its airspace from Ukraine's Odesa region on December 30 and left about a minute later. The report does not mention damage or say whose drone it was.",
   "sources": [
    {
     "name": "Deschide.md, quoting the defence ministry",
     "date": "2026-12-30",
     "url": "https://www.deschide.md/ministerul-apararii-o-drona-cu-propulsie-reactiva-a-incalcat-spatiul-aerian-al-republicii-moldova"
    }
   ],
   "quotes": [
    {
     "source": "Deschide.md, quoting the defence ministry",
     "quote": "Incidentul a fost confirmat astăzi, 30 decembrie, la ora 12:11, de Centrul Operații Aeriene al Armatei Naționale",
     "url": "https://www.deschide.md/ministerul-apararii-o-drona-cu-propulsie-reactiva-a-incalcat-spatiul-aerian-al-republicii-moldova"
    },
    {
     "source": "Deschide.md, quoting the defence ministry",
     "quote": "a părăsit spațiul aerian al Republicii Moldova un minut mai târziu, la ora 12:12",
     "url": "https://www.deschide.md/ministerul-apararii-o-drona-cu-propulsie-reactiva-a-incalcat-spatiul-aerian-al-republicii-moldova"
    },
    {
     "source": "Deschide.md, quoting the defence ministry",
     "quote": "din direcția localității Vladiceni, regiunea Odesa, Ucraina",
     "url": "https://www.deschide.md/ministerul-apararii-o-drona-cu-propulsie-reactiva-a-incalcat-spatiul-aerian-al-republicii-moldova"
    },
    {
     "source": "Deschide.md, quoting the defence ministry",
     "quote": "O dronă cu propulsie reactivă a survolat neautorizat teritoriul Republicii Moldova",
     "url": "https://www.deschide.md/ministerul-apararii-o-drona-cu-propulsie-reactiva-a-incalcat-spatiul-aerian-al-republicii-moldova"
    }
   ],
   "why": "Context, zero points. The rule scores something that lands in or hits a country outside the war. This one passed through.",
   "gains": "Said by Moldova's defence ministry. Whose drone was it, and was it off course?",
   "use": "A drone passing through and a drone coming down are different things. The one that came down in Moldova on December 27 is listed separately.",
   "short": "A drone crossed Moldova's airspace for a minute",
   "derived": [
    "The December 27 landing is listed on this meter as its own fact"
   ]
  },
  {
   "id": "france-intercept-study-dec-30",
   "date": "2026-12-30",
   "grade": "context",
   "rule": null,
   "size": null,
   "theater": "Europe",
   "status": "context",
   "text": "The head of France's air force said France is ready to study whether it could intercept Russian missiles over Ukraine. No decision was announced. The Kremlin called the remark escalatory. NATO's chief had said earlier that the alliance has no consensus on the idea.",
   "sources": [
    {
     "name": "Meduza, on France",
     "date": "2026-12-30",
     "url": "https://meduza.io/en/news/2026/12/30/france-ready-to-study-intercepting-russian-missiles-over-ukraine-air-force-chief-says-drawing-kremlin-rebuke"
    }
   ],
   "quotes": [
    {
     "source": "Meduza, on France",
     "quote": "France is ready to assess whether it would be militarily feasible to intercept Russian missiles over Ukraine",
     "url": "https://meduza.io/en/news/2026/12/30/france-ready-to-study-intercepting-russian-missiles-over-ukraine-air-force-chief-says-drawing-kremlin-rebuke"
    },
    {
     "source": "Meduza, on France",
     "quote": "called the remark “quite escalatory.”",
     "url": "https://meduza.io/en/news/2026/12/30/france-ready-to-study-intercepting-russian-missiles-over-ukraine-air-force-chief-says-drawing-kremlin-rebuke"
    },
    {
     "source": "Meduza, on France",
     "quote": "there was no consensus within the alliance on the issue",
     "url": "https://meduza.io/en/news/2026/12/30/france-ready-to-study-intercepting-russian-missiles-over-ukraine-air-force-chief-says-drawing-kremlin-rebuke"
    },
    {
     "source": "Meduza, on France",
     "quote": "Gen. Jérôme Bellanger, chief of staff of the French Air and Space Force, said in an interview with the French newspaper Le Figaro",
     "url": "https://meduza.io/en/news/2026/12/30/france-ready-to-study-intercepting-russian-missiles-over-ukraine-air-force-chief-says-drawing-kremlin-rebuke"
    }
   ],
   "why": "Context, zero points. An offer to study something is words, not a new country's forces joining the fighting.",
   "gains": "Said by France's air force chief in a newspaper interview, and answered by the Kremlin. What would France's government have to decide first?",
   "use": "Listen for the verb. Ready to study is not the same as ready to do.",
   "short": "France may study stopping missiles over Ukraine"
  },
  {
   "id": "us-iran-strikes-weighed-dec-31",
   "date": "2026-12-31",
   "grade": "context",
   "theater": "Middle East",
   "text": "The US president met his security officials on December 30 to discuss options on Iran, including more strikes, people familiar with the talks told reporters. A US official told Axios then that he had not decided. On December 31 Iran's foreign minister said his country is ready for war and that a new attack would affect the whole region. Qatar said it and Oman are holding new talks to calm the situation. The strikes followed on January 1 and are listed on their own.",
   "sources": [
    {
     "name": "CNBC (Reuters), on Iran",
     "date": "2026-12-31",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "name": "The National, on Iran",
     "date": "2026-12-31",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/tehran-says-armed-forces-locked-and-loaded-as-trump-weighs-more-strikes/"
    }
   ],
   "quotes": [
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "at his Florida club Mar-a-Lago on Wednesday he discussed options with national security officials, two people familiar with the talks said",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "any new attacks would threaten the wider Middle East",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "are holding new discussions to",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "The National, on Iran",
     "quote": "He hasn't made a decision yet,” Axios quoted one US official as saying",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/tehran-says-armed-forces-locked-and-loaded-as-trump-weighs-more-strikes/"
    },
    {
     "source": "The National, on Iran",
     "quote": "Iran's Foreign Minister Abbas Araghchi said",
     "url": "https://www.thenationalnews.com/news/mena/2026/12/31/tehran-says-armed-forces-locked-and-loaded-as-trump-weighs-more-strikes/"
    },
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "We are ready for war, more",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "Qatar and Oman, which have acted as mediators in the conflict, are holding new discussions to",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "10 months after the war began with U.S. and Israeli strikes on Iran",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "de-escalate the situation in the region, Doha said on Thursday",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    }
   ],
   "derived": [
    "December 30 is the Wednesday and December 31 the Thursday on both pages",
    "January 1 is the date of the strikes, listed on this meter as its own fact"
   ],
   "why": "Context, zero points. Weighing a strike is not a strike, and words alone do not score. The US and Iran have been at war for 10 months, so fighting between them is not by itself a wider war. A strike that hits another country would be checked under its own rule.",
   "gains": "Said by people familiar with the talks, a US official and Iran's foreign minister. Who gains from this being public now, and what are Qatar and Oman offering?",
   "use": "A plan under discussion is not a decision. Look for what was done, not what was considered.",
   "short": "US weighed more strikes on Iran; they followed on January 1",
   "rule": null,
   "size": null,
   "status": "context"
  },
  {
   "id": "iran-mine-claims-dec-31",
   "date": "2026-12-31",
   "grade": "claim",
   "rule": "shiphit",
   "size": "medium",
   "theater": "Middle East",
   "text": "Iran's military said on December 31 that seven tankers caught fire after hitting sea mines in the Strait of Hormuz. Reuters could not verify it, and the US military has disputed similar claims. The day before, Iran's navy and its Revolutionary Guard had claimed six between them without naming any ship. On January 1 Iran's army said two more tankers caught fire after striking a mine, again without naming them.",
   "sources": [
    {
     "name": "CNBC (Reuters), on Iran",
     "date": "2026-12-31",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "name": "The Defense Post, on the mines",
     "date": "2026-12-30",
     "url": "https://thedefensepost.com/2026/12/30/iran-hormuz-tankers-mines/"
    },
    {
     "name": "The Express Tribune, January 1",
     "date": "2027-01-01",
     "url": "https://tribune.com.pk/story/2648403/2-indian-seafarers-missing-after-liberia-flagged-tanker-attacked-near-strait-of-hormuz"
    }
   ],
   "quotes": [
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "On Thursday, Iran's military said seven tankers had caught fire after hitting sea mines in the Strait of Hormuz",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "CNBC (Reuters), on Iran",
     "quote": "Reuters could not verify the report and U.S. Central Command has previously disputed similar claims",
     "url": "https://www.cnbc.com/2026/12/31/trump-mulls-resuming-iran-strikes.html"
    },
    {
     "source": "The Defense Post, on the mines",
     "quote": "four tankers struck naval mines and caught fire east of the Strait of Hormuz overnight, while the Revolutionary Guards claimed explosions on two more, claims that could not be independently verified",
     "url": "https://thedefensepost.com/2026/12/30/iran-hormuz-tankers-mines/"
    },
    {
     "source": "The Defense Post, on the mines",
     "quote": "Neither force named the vessels or said whether any crew were hurt",
     "url": "https://thedefensepost.com/2026/12/30/iran-hormuz-tankers-mines/"
    },
    {
     "source": "The Express Tribune, January 1",
     "quote": "The Iranian army said on Friday that two oil tankers caught fire after striking a naval mine in the eastern Strait of Hormuz",
     "url": "https://tribune.com.pk/story/2648403/2-indian-seafarers-missing-after-liberia-flagged-tanker-attacked-near-strait-of-hormuz"
    },
    {
     "source": "The Express Tribune, January 1",
     "quote": "The statement did not identify the tankers",
     "url": "https://tribune.com.pk/story/2648403/2-indian-seafarers-missing-after-liberia-flagged-tanker-attacked-near-strait-of-hormuz"
    }
   ],
   "derived": [
    "December 31 is the Thursday on the CNBC page",
    "six is the navy's four and the Guard's two",
    "January 1 is the Friday on the Express Tribune page"
   ],
   "why": "One side's claim, zero points for now. No ship has been named, so nothing can be checked against a ship's owner, its flag country, a navy or the UK's maritime trade office. Strikes already counted in the Hormuz run are not counted again.",
   "gains": "Said by Iran's military. Which ships were they, has any owner confirmed a strike, and who gains if ships believe the strait is mined?",
   "use": "Check the UK maritime trade office's alerts. It has reported strikes by projectiles in these waters.",
   "short": "Iran says seven tankers hit mines; not verified",
   "status": "watching"
  },
  {
   "id": "red-sea-mines-claim-dec-31",
   "date": "2026-12-31",
   "grade": "context",
   "theater": "Middle East",
   "text": "The Saudi-led coalition said on December 31 that the Houthis have begun setting naval mines adrift in the southern Red Sea and that it has removed 26 of them. The Maritime Executive says the claim has not been verified. An analyst at a shipping security firm told CNBC it is unlikely the main shipping lanes were mined. No ship is reported to have hit one on the pages read.",
   "sources": [
    {
     "name": "CNBC, on the Red Sea",
     "date": "2026-12-31",
     "url": "https://www.cnbc.com/2026/12/31/houthi-mine-red-sea-saudi-arabia-iran-war.html"
    },
    {
     "name": "The Maritime Executive, on the mines",
     "date": "2026-12-31",
     "url": "https://maritime-executive.com/article/saudi-forces-accuse-houthis-of-setting-mines-adrift-in-red-sea"
    }
   ],
   "quotes": [
    {
     "source": "CNBC, on the Red Sea",
     "quote": "has discovered and removed 26 naval mines so far",
     "url": "https://www.cnbc.com/2026/12/31/houthi-mine-red-sea-saudi-arabia-iran-war.html"
    },
    {
     "source": "CNBC, on the Red Sea",
     "quote": "It is unlikely they would have mined the Bab-el Mandeb Strait or the main shipping lanes in the Red Sea, he said",
     "url": "https://www.cnbc.com/2026/12/31/houthi-mine-red-sea-saudi-arabia-iran-war.html"
    },
    {
     "source": "CNBC, on the Red Sea",
     "quote": "Saudi Arabia's military said Thursday",
     "url": "https://www.cnbc.com/2026/12/31/houthi-mine-red-sea-saudi-arabia-iran-war.html"
    },
    {
     "source": "The Maritime Executive, on the mines",
     "quote": "The claim has not been verified",
     "url": "https://maritime-executive.com/article/saudi-forces-accuse-houthis-of-setting-mines-adrift-in-red-sea"
    },
    {
     "source": "The Maritime Executive, on the mines",
     "quote": "the Saudi-led coalition claimed Thursday that Houthi fighters have begun setting naval mines adrift in the Red Sea",
     "url": "https://maritime-executive.com/article/saudi-forces-accuse-houthis-of-setting-mines-adrift-in-red-sea"
    },
    {
     "source": "CNBC, on the Red Sea",
     "quote": "have started deploying",
     "url": "https://www.cnbc.com/2026/12/31/houthi-mine-red-sea-saudi-arabia-iran-war.html"
    },
    {
     "source": "CNBC, on the Red Sea",
     "quote": "at the oil chokepoint in the southern Red Sea",
     "url": "https://www.cnbc.com/2026/12/31/houthi-mine-red-sea-saudi-arabia-iran-war.html"
    }
   ],
   "derived": [
    "December 31 is the Thursday on both pages"
   ],
   "why": "Context, zero points. The rule counts a ship that is struck, mined or seized. Mines found in the water are not a ship hit. If a ship hits one and its owner or a navy confirms it, it joins the Red Sea run.",
   "gains": "Said by the Saudi-led coalition, which is fighting the Houthis. Where were the mines found, who else has seen them, and who gains if shippers stay away?",
   "use": "Look for the UK maritime trade office's own notice about the Red Sea lanes.",
   "short": "Saudi side says it removed 26 mines from the Red Sea",
   "rule": null,
   "size": null,
   "status": "context"
  },
  {
   "id": "israel-syria-daraa-dec-31",
   "date": "2026-12-31",
   "grade": "context",
   "theater": "Middle East",
   "text": "Israeli forces entered the village of Abdeen in southern Syria overnight into December 31, with gunfire and shelling around it, then withdrew. Syria's foreign ministry condemned the attacks there and in two other villages and said several people were injured and others detained. Israel had said a patrol in the area came under fire. Israel has sent troops into this part of Syria often since December 2024. On December 30 its prime minister's office said it was ready to begin an initial dialogue with Syria.",
   "sources": [
    {
     "name": "SANA, Syria's state agency",
     "date": "2026-12-31",
     "url": "https://sana.sy/en/syria/2372851/"
    },
    {
     "name": "Bytes Europe (The New Arab)",
     "date": "2026-12-31",
     "url": "https://www.byteseu.com/2618896/"
    },
    {
     "name": "Daily Sabah, on Syria",
     "date": "2026-12-31",
     "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israeli-attacks-on-southern-syria-urges-pullout"
    }
   ],
   "quotes": [
    {
     "source": "SANA, Syria's state agency",
     "quote": "strongly condemned the direct attacks carried out by Israeli occupation forces in the countryside of Daraa and Quneitra provinces, including incursions and shelling targeting the villages of Saida al-Jolan, Maariya, and Abdeen",
     "url": "https://sana.sy/en/syria/2372851/"
    },
    {
     "source": "SANA, Syria's state agency",
     "quote": "resulted in several civilians being injured and others detained",
     "url": "https://sana.sy/en/syria/2372851/"
    },
    {
     "source": "Bytes Europe (The New Arab)",
     "quote": "On Wednesday, Israeli forces claimed that one of their patrols in the area had come under fire",
     "url": "https://www.byteseu.com/2618896/"
    },
    {
     "source": "Bytes Europe (The New Arab)",
     "quote": "Israeli forces withdrew after the attack",
     "url": "https://www.byteseu.com/2618896/"
    },
    {
     "source": "Bytes Europe (The New Arab)",
     "quote": "was prepared to begin an “initial dialogue” with Damascus",
     "url": "https://www.byteseu.com/2618896/"
    },
    {
     "source": "Bytes Europe (The New Arab)",
     "quote": "in the early hours of Thursday morning",
     "url": "https://www.byteseu.com/2618896/"
    },
    {
     "source": "Daily Sabah, on Syria",
     "quote": "Israel has stepped up airstrikes and ground incursions in Syria since the fall of Bashar Assad's regime in December 2024",
     "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israeli-attacks-on-southern-syria-urges-pullout"
    },
    {
     "source": "Bytes Europe (The New Arab)",
     "quote": "Since the fall of the Assad regime in December 2024, Israel has invaded areas of southwestern Syria beyond the Golan Heights",
     "url": "https://www.byteseu.com/2618896/"
    },
    {
     "source": "Bytes Europe (The New Arab)",
     "quote": "launching frequent raids on towns and villages in the area",
     "url": "https://www.byteseu.com/2618896/"
    }
   ],
   "derived": [
    "December 30 is the Wednesday and December 31 the Thursday on the pages",
    "two other villages are Saida al-Jolan and Maariya"
   ],
   "why": "Context, zero points. Israel has held ground and raided villages in this part of Syria since December 2024, so this is a conflict already running there, not one reaching a new place. It would score if it spread to a new area or Syria's army joined the fighting.",
   "gains": "Said by Syria's foreign ministry, and by Israel about its patrol. Who fired first, who gains from a raid just as talks are offered, and why now?",
   "use": "Watch for the first meeting between Israel and Syria. Talks would be worth as much attention as the raid.",
   "short": "Israeli raid in southern Syria; talks also offered",
   "rule": null,
   "size": null,
   "status": "context"
  },
  {
   "id": "unifil-mandate-ends-dec-31",
   "date": "2026-12-31",
   "grade": "context",
   "theater": "Middle East",
   "text": "The mandate of the UN peacekeeping force in southern Lebanon ended on December 31, after 48 years. About 7,500 personnel are due to leave by the end of 2027, and until then they may help Lebanon's army clear mines. Nothing has been agreed to replace the force. The Security Council plans to decide on future support for Lebanon by March 31. The force said on January 1 that it has begun to withdraw.",
   "sources": [
    {
     "name": "The Thursday Times",
     "date": "2026-12-31",
     "url": "https://thursdaytimes.com/2026/12/31/news/international/unifil-mandate-ends-lebanon-un-pullout-begins/"
    },
    {
     "name": "VINnews",
     "date": "2026-12-31",
     "url": "https://vinnews.com/2026/12/31/unifil-mandate-in-lebanon-ends-after-nearly-50-years-as-withdrawal-begins/"
    },
    {
     "name": "The Irish Times, on the peacekeepers",
     "date": "2027-01-01",
     "url": "https://irishtimes.com/world/middle-east/2027/01/01/end-of-an-era-irish-peacekeepers-are-preparing-to-leave-lebanon-what-comes-next"
    }
   ],
   "quotes": [
    {
     "source": "The Thursday Times",
     "quote": "expires on Thursday, 48 years after its first deployment",
     "url": "https://thursdaytimes.com/2026/12/31/news/international/unifil-mandate-ends-lebanon-un-pullout-begins/"
    },
    {
     "source": "The Thursday Times",
     "quote": "UNIFIL still has about 7,500 personnel",
     "url": "https://thursdaytimes.com/2026/12/31/news/international/unifil-mandate-ends-lebanon-un-pullout-begins/"
    },
    {
     "source": "The Thursday Times",
     "quote": "The withdrawal is due to be completed by the end of 2027",
     "url": "https://thursdaytimes.com/2026/12/31/news/international/unifil-mandate-ends-lebanon-un-pullout-begins/"
    },
    {
     "source": "The Thursday Times",
     "quote": "No agreement has yet been reached on what will replace the force",
     "url": "https://thursdaytimes.com/2026/12/31/news/international/unifil-mandate-ends-lebanon-un-pullout-begins/"
    },
    {
     "source": "The Thursday Times",
     "quote": "it intends to decide on future international support for Lebanon by 31 March 2027",
     "url": "https://thursdaytimes.com/2026/12/31/news/international/unifil-mandate-ends-lebanon-un-pullout-begins/"
    },
    {
     "source": "VINnews",
     "quote": "officially ends Thursday",
     "url": "https://vinnews.com/2026/12/31/unifil-mandate-in-lebanon-ends-after-nearly-50-years-as-withdrawal-begins/"
    },
    {
     "source": "The Thursday Times",
     "quote": "peacekeepers may help the Lebanese army with mine clearance",
     "url": "https://thursdaytimes.com/2026/12/31/news/international/unifil-mandate-ends-lebanon-un-pullout-begins/"
    },
    {
     "source": "The Irish Times, on the peacekeepers",
     "quote": "In a statement on Friday, Unifil confirmed it has begun the process of a “safe and orderly drawdown and withdrawal” to be completed by the end of 2027",
     "url": "https://irishtimes.com/world/middle-east/2027/01/01/end-of-an-era-irish-peacekeepers-are-preparing-to-leave-lebanon-what-comes-next"
    }
   ],
   "derived": [
    "December 31 is the Thursday on both pages",
    "January 1 is the Friday on the Irish Times page"
   ],
   "why": "Context, zero points. The stand-down rule is for a government pulling its own forces back from a rival's border. Peacekeepers leaving is neither side standing down.",
   "gains": "Said by the United Nations. Who will watch the border once the force is gone, who gains from its leaving, and why now?",
   "use": "Mark March 31, when the Security Council means to decide on support for Lebanon.",
   "short": "UN peacekeepers' mandate in southern Lebanon has ended",
   "rule": null,
   "size": null,
   "status": "context"
  },
  {
   "id": "cuba-soldiers-havana-dec-31",
   "date": "2026-12-31",
   "grade": "context",
   "theater": "Americas",
   "text": "Soldiers patrolled Havana on December 31 and military vehicles stood at key places in the city, three days after the US strike. AP called the presence increased but limited. The same day Cuba's deputy foreign minister told AP that a serious dialogue with the US is possible if the US respects Cuba and international law.",
   "sources": [
    {
     "name": "WSB Radio (AP)",
     "date": "2026-12-31",
     "url": "https://www.wsbradio.com/news/world/cuban-military/RYRFK5LRUQ3WDFM6J6CLYU3CAM/"
    }
   ],
   "quotes": [
    {
     "source": "WSB Radio (AP)",
     "quote": "on Thursday said “there’s the possibility of a structured, serious and responsible dialogue,”",
     "url": "https://www.wsbradio.com/news/world/cuban-military/RYRFK5LRUQ3WDFM6J6CLYU3CAM/"
    },
    {
     "source": "WSB Radio (AP)",
     "quote": "the U.S. needed to be willing to engage and respect Cuba and international law",
     "url": "https://www.wsbradio.com/news/world/cuban-military/RYRFK5LRUQ3WDFM6J6CLYU3CAM/"
    },
    {
     "source": "WSB Radio (AP)",
     "quote": "an increased — although limited — Cuban military presence in the streets of Havana Thursday",
     "url": "https://www.wsbradio.com/news/world/cuban-military/RYRFK5LRUQ3WDFM6J6CLYU3CAM/"
    },
    {
     "source": "WSB Radio (AP)",
     "quote": "Soldiers patrolled the streets and military vehicles were stationed at key locations",
     "url": "https://www.wsbradio.com/news/world/cuban-military/RYRFK5LRUQ3WDFM6J6CLYU3CAM/"
    },
    {
     "source": "WSB Radio (AP)",
     "quote": "The United States escalated its pressure campaign on Cuba Monday",
     "url": "https://www.wsbradio.com/news/world/cuban-military/RYRFK5LRUQ3WDFM6J6CLYU3CAM/"
    },
    {
     "source": "WSB Radio (AP)",
     "quote": "launching predawn airstrikes on a naval shipyard in Cuba's capital",
     "url": "https://www.wsbradio.com/news/world/cuban-military/RYRFK5LRUQ3WDFM6J6CLYU3CAM/"
    }
   ],
   "derived": [
    "December 31 is the Thursday on the page; the strike was the Monday, three days earlier"
   ],
   "why": "Context, zero points. Troops inside their own capital are not a call-up of reservists or a move to a rival's border, and we found no call-up order. An offer of dialogue is not yet a talk.",
   "gains": "Said by AP reporters in Havana and by Cuba's deputy foreign minister. Who gains from showing soldiers and offering talks on the same day, and will the US answer?",
   "use": "Hold both halves together: soldiers on the street, and a door left open to talks.",
   "short": "Soldiers in Havana; Cuba says dialogue is possible",
   "rule": null,
   "size": null,
   "status": "context"
  },
  {
   "id": "us-israel-strike-iran-jan-01",
   "date": "2027-01-01",
   "grade": "context",
   "status": "context",
   "theater": "Middle East",
   "text": "The United States and Israel began new joint strikes on Iran on January 1, after months without major operations. Both governments confirmed it. Iran fired missiles at Israel in reply. The head of Iran's Medical Council told Iran's Fars news agency that a two-year-old child was killed, and the agency reported four other children in critical condition. We found no independent check of that. Foreign ministers of five countries had been due in Tehran on January 3 for talks.",
   "sources": [
    {
     "name": "WWAY (AP), on the strikes",
     "date": "2027-01-01",
     "url": "https://www.wwaytv3.com/us-and-israel-have-launched-joint-campaign-against-iran/"
    },
    {
     "name": "The Defense Post, on Iran",
     "date": "2027-01-01",
     "url": "https://thedefensepost.com/2027/01/01/iran-launches-missiles-at-israel-after-us-israeli-strikes-idf-says/"
    },
    {
     "name": "Middle East Eye, on the child",
     "date": "2027-01-02",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-year-old-child-killed-four-others-critically-injured-us-israel"
    },
    {
     "name": "TASS, on the Tehran talks",
     "date": "2027-01-01",
     "url": "https://tass.com/world/2244027"
    }
   ],
   "quotes": [
    {
     "source": "WWAY (AP), on the strikes",
     "quote": "President Donald Trump said Friday that the U.S. and Israel have launched new joint strikes against Iran, marking a return to major operations after a months-long lull in the 10-month-old conflict",
     "url": "https://www.wwaytv3.com/us-and-israel-have-launched-joint-campaign-against-iran/"
    },
    {
     "source": "WWAY (AP), on the strikes",
     "quote": "Iran has fired missiles at Israel, according to Iran’s state-run broadcaster and the Israeli military",
     "url": "https://www.wwaytv3.com/us-and-israel-have-launched-joint-campaign-against-iran/"
    },
    {
     "source": "The Defense Post, on Iran",
     "quote": "minutes after Israel announced a joint operation with the US against Iranian commanders, missile launch sites, and air defenses",
     "url": "https://thedefensepost.com/2027/01/01/iran-launches-missiles-at-israel-after-us-israeli-strikes-idf-says/"
    },
    {
     "source": "TASS, on the Tehran talks",
     "quote": "The foreign ministers of Qatar, Turkey, Saudi Arabia, Egypt and Pakistan plan to visit Tehran on Sunday for talks with senior Iranian officials",
     "url": "https://tass.com/world/2244027"
    },
    {
     "source": "Middle East Eye, on the child",
     "quote": "A two-year-old child has been killed and several other children wounded in US-Israeli attacks on Iran, according to the Fars news agency",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-year-old-child-killed-four-others-critically-injured-us-israel"
    },
    {
     "source": "Middle East Eye, on the child",
     "quote": "Four other children were in critical condition, according to the report",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-year-old-child-killed-four-others-critically-injured-us-israel"
    },
    {
     "source": "Middle East Eye, on the child",
     "quote": "The head of Iran’s Medical Council, Mohammad Raiszadeh, told Fars that the child, identified as Hossein, was killed in strikes on residential homes",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-year-old-child-killed-four-others-critically-injured-us-israel"
    }
   ],
   "derived": [
    "January 1 is the Friday and January 3 the Sunday on the pages",
    "five countries are Qatar, Turkey, Saudi Arabia, Egypt and Pakistan"
   ],
   "why": "Context, zero points. This is a large return to fighting, but the US, Israel and Iran have been the sides in this war since it began 10 months ago, and the meter scores a war reaching someone new. Any country outside it that is hit is checked as its own fact.",
   "gains": "Said by the US and Israeli governments and by Iran. Who gains from a return to fighting two days before planned talks, and why now?",
   "use": "First reports change. Look for what each government confirms, and for whether the ministers still travel to Tehran.",
   "short": "US and Israel resume major strikes on Iran; Iran fires back",
   "rule": null,
   "size": null
  },
  {
   "id": "iraq-four-sites-jan-02",
   "date": "2027-01-01",
   "grade": "claim",
   "status": "watching",
   "rule": "widens",
   "size": "medium",
   "theater": "Middle East",
   "text": "Iraq's military said early on January 2, Baghdad time, that four places in Iraq had been attacked. Three were sites of the Popular Mobilization Forces, which are part of Iraq's state forces, including a headquarters in Baghdad's Green Zone. The fourth was a religious hall in Karbala. Iraq did not say who did it. A security source told Shafaq News that two people were wounded.",
   "sources": [
    {
     "name": "WWAY (AP), on the strikes",
     "date": "2027-01-01",
     "url": "https://www.wwaytv3.com/us-and-israel-have-launched-joint-campaign-against-iran/"
    },
    {
     "name": "Hathalyoum, on Iraq",
     "date": "2027-01-02",
     "url": "https://en.hathalyoum.net/articles/314318"
    }
   ],
   "quotes": [
    {
     "source": "WWAY (AP), on the strikes",
     "quote": "Iraq’s military said in a statement that four locations in the country “were subjected to brutal attacks.”",
     "url": "https://www.wwaytv3.com/us-and-israel-have-launched-joint-campaign-against-iran/"
    },
    {
     "source": "WWAY (AP), on the strikes",
     "quote": "is officially part of the Iraqi military – in Baghdad’s Green Zone, two other PMF sites elsewhere, and a Shiite religious hall in Karbala",
     "url": "https://www.wwaytv3.com/us-and-israel-have-launched-joint-campaign-against-iran/"
    },
    {
     "source": "Hathalyoum, on Iraq",
     "quote": "said early on Saturday",
     "url": "https://en.hathalyoum.net/articles/314318"
    },
    {
     "source": "Hathalyoum, on Iraq",
     "quote": "The statement did not say who carried out the attacks",
     "url": "https://en.hathalyoum.net/articles/314318"
    },
    {
     "source": "Hathalyoum, on Iraq",
     "quote": "a security source told Shafaq News that the strike in al-Qaimhad wounded two people",
     "url": "https://en.hathalyoum.net/articles/314318"
    },
    {
     "source": "Hathalyoum, on Iraq",
     "quote": "Strikesalso hit the Husseiniya in Karbala's al-Bubiyat area, the general staffheadquarters in the Green Zone and a PMF logistics support base in TuzKhurmatu",
     "url": "https://en.hathalyoum.net/articles/314318"
    },
    {
     "source": "Hathalyoum, on Iraq",
     "quote": "details would be announced later",
     "url": "https://en.hathalyoum.net/articles/314318"
    }
   ],
   "derived": [
    "three is the four places less the religious hall",
    "It was still January 1 in Chicago, the day this meter uses; January 2 is the Saturday on both pages"
   ],
   "why": "Waiting at zero. Iraq confirmed the attacks, but nobody has said on the record who carried them out, and the rule asks for a country at war. Repeated places hit at once would be medium.",
   "gains": "Said by Iraq's military. Who carried out the attacks, and will anyone say so on the record?",
   "use": "Iraq said it would announce more details later. Look for those, and for any word from the US or Israel.",
   "short": "Iraq says four sites were attacked; no one named"
  },
  {
   "id": "uae-jordan-missiles-jan-02",
   "date": "2027-01-01",
   "grade": "claim",
   "status": "watching",
   "rule": "widens",
   "size": "small",
   "theater": "Middle East",
   "text": "The United Arab Emirates said its air defences intercepted a missile threat early on January 2, local time, and gave the all-clear minutes later. Jordan's state television said the kingdom was intercepting missiles that had entered its airspace. The Emirates did not say who fired. We found no report of anyone hurt in either country.",
   "sources": [
    {
     "name": "Clash Report, on the Emirates",
     "date": "2027-01-02",
     "url": "https://clashreport.com/world/articles/explosions-heard-in-dubai-as-air-raid-sirens-sound-across-the-city-n758ec0ba29"
    },
    {
     "name": "Gulf News, on the alert",
     "date": "2027-01-02",
     "url": "https://gulfnews.com/uae/uae-lifts-missile-alert-situation-is-currently-safe-1.500802913"
    },
    {
     "name": "Daily Beirut, on Jordan",
     "date": "2027-01-02",
     "url": "https://dailybeirut.com/en/world/us-israeli-attack-on-iran-missile-response-from-tehran/"
    }
   ],
   "quotes": [
    {
     "source": "Clash Report, on the Emirates",
     "quote": "Neither UAE authority identified the origin of the threat or gave casualty figures",
     "url": "https://clashreport.com/world/articles/explosions-heard-in-dubai-as-air-raid-sirens-sound-across-the-city-n758ec0ba29"
    },
    {
     "source": "Clash Report, on the Emirates",
     "quote": "any sounds heard by the public resulted from air defense interceptions",
     "url": "https://clashreport.com/world/articles/explosions-heard-in-dubai-as-air-raid-sirens-sound-across-the-city-n758ec0ba29"
    },
    {
     "source": "Gulf News, on the alert",
     "quote": "UAE air defences detected a missile threat at about 4:23 am on Jan. 2",
     "url": "https://gulfnews.com/uae/uae-lifts-missile-alert-situation-is-currently-safe-1.500802913"
    },
    {
     "source": "Gulf News, on the alert",
     "quote": "The all-clear came minutes later through the national early warning system",
     "url": "https://gulfnews.com/uae/uae-lifts-missile-alert-situation-is-currently-safe-1.500802913"
    },
    {
     "source": "Daily Beirut, on Jordan",
     "quote": "Jordanian official television reported that the Kingdom was intercepting missiles that had breached its airspace",
     "url": "https://dailybeirut.com/en/world/us-israeli-attack-on-iran-missile-response-from-tehran/"
    }
   ],
   "derived": [
    "It was still January 1 in Chicago, the day this meter uses"
   ],
   "why": "Waiting at zero. Both countries reported missiles, but the pages read do not show either one naming who fired them. If a country at war is named on the record, each country would be checked as its own fact. No injury is reported on the pages read, so for now that would be small.",
   "gains": "Said by the Emirates' defence ministry and Jordan's state television. Whose missiles were they, and were they aimed at these countries or passing over?",
   "use": "Check the date on any missile alert you see shared. Then look for the two governments' own statements.",
   "short": "Missile alerts in the Emirates and Jordan; no one named"
  },
  {
   "id": "airspace-closures-jan-02",
   "date": "2027-01-01",
   "grade": "context",
   "status": "context",
   "theater": "Middle East",
   "text": "Iran, Iraq and Israel closed their airspace to passenger flights after the new strikes on Iran. Iraq's notice runs for 24 hours. Syria was reported to have halted flights at Damascus airport. Notices for Kuwait, Bahrain, Qatar, the Emirates and Saudi Arabia showed no countrywide closure late on January 1.",
   "sources": [
    {
     "name": "Yahoo News (IntelliNews), on flights",
     "date": "2027-01-02",
     "url": "https://www.yahoo.com/news/world/articles/iran-halts-flights-main-tehran-002123846.html"
    },
    {
     "name": "Deep Arrival, on closed airspace",
     "date": "2027-01-01",
     "url": "https://deeparrival.com/news/iran-airspace-closed-january-2-2027-dubai-doha-flights/"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo News (IntelliNews), on flights",
     "quote": "Its notice covers the Baghdad flight information region for 24 hours",
     "url": "https://www.yahoo.com/news/world/articles/iran-halts-flights-main-tehran-002123846.html"
    },
    {
     "source": "Yahoo News (IntelliNews), on flights",
     "quote": "Syria was reported to have halted flights at Damascus airport and shut its southern airspace for 24 hours",
     "url": "https://www.yahoo.com/news/world/articles/iran-halts-flights-main-tehran-002123846.html"
    },
    {
     "source": "Yahoo News (IntelliNews), on flights",
     "quote": "The Gulf hubs had not followed by late on January 1",
     "url": "https://www.yahoo.com/news/world/articles/iran-halts-flights-main-tehran-002123846.html"
    },
    {
     "source": "Deep Arrival, on closed airspace",
     "quote": "Iran, Iraq and Israel have closed their skies to passenger flights after new US and Israeli strikes on Iran",
     "url": "https://deeparrival.com/news/iran-airspace-closed-january-2-2027-dubai-doha-flights/"
    },
    {
     "source": "Yahoo News (IntelliNews), on flights",
     "quote": "Notices for Kuwait, Bahrain, Qatar, the UAE and Saudi Arabia showed no countrywide closures",
     "url": "https://www.yahoo.com/news/world/articles/iran-halts-flights-main-tehran-002123846.html"
    }
   ],
   "why": "Context, zero points. The rule scores a closure aimed at a rival country. These close the sky to every passenger flight, for safety while missiles are flying.",
   "gains": "Said by the three countries' flight authorities, through travel and business reports. When will each one reopen?",
   "use": "If you have a flight through the region, check with the airline before you leave home.",
   "short": "Iran, Iraq and Israel closed their skies to passenger flights",
   "rule": null,
   "size": null
  },
  {
   "id": "estonia-narva-garrison-jan-01",
   "date": "2027-01-01",
   "grade": "record",
   "status": "scored",
   "rule": "callup",
   "size": "small",
   "theater": "Europe",
   "event": "estonia-narva-2027-01",
   "text": "Estonia's army began a permanent posting in Narva, a city on the river border with Russia, on January 1. It starts with 80 soldiers. Until now troops came in larger numbers only for exercises and ceremonies. A permanent base is due in 2028, with room for up to 500. The brigade commander said the army has been thinking about it for many years and needs more space.",
   "sources": [
    {
     "name": "ERR News, on Narva",
     "date": "2026-12-31",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    },
    {
     "name": "Bytes Europe (citing ERR), on Narva",
     "date": "2027-01-01",
     "url": "https://www.byteseu.com/2620973/"
    },
    {
     "name": "The Defense Post, on Narva",
     "date": "2027-01-01",
     "url": "https://thedefensepost.com/2027/01/01/estonia-stations-troops-permanently-in-narva-on-russian-border/"
    }
   ],
   "quotes": [
    {
     "source": "ERR News, on Narva",
     "quote": "From January 1, the 1st Infantry Brigade will have a permanent presence in Narva. Initially, it will consist of 80 Scouts Battalion soldiers",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    },
    {
     "source": "ERR News, on Narva",
     "quote": "with the possibility of increasing their number to 500 if necessary",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    },
    {
     "source": "ERR News, on Narva",
     "quote": "We have been thinking about it for many years",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    },
    {
     "source": "ERR News, on Narva",
     "quote": "is due to be completed in the second half of 2028",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    },
    {
     "source": "Bytes Europe (citing ERR), on Narva",
     "quote": "On January 1, 2027, the 1st Infantry Brigade of the Estonian Defense Forces began permanent duty in Narva",
     "url": "https://www.byteseu.com/2620973/"
    },
    {
     "source": "The Defense Post, on Narva",
     "quote": "Narva sits on the river that forms NATO’s border with Russia",
     "url": "https://thedefensepost.com/2027/01/01/estonia-stations-troops-permanently-in-narva-on-russian-border/"
    },
    {
     "source": "ERR News, on Narva",
     "quote": "said 1st Infantry Brigade commander Tarmo Kundla",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    },
    {
     "source": "ERR News, on Narva",
     "quote": "there simply is not enough room in Tapa",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    },
    {
     "source": "ERR News, on Narva",
     "quote": "EDF personnel have only been seen in Narva in larger numbers during commemorations of the War of Independence ceasefire or military exercises",
     "url": "https://news.err.ee/1610224609/1st-infantry-brigade-to-station-80-personnel-at-new-narva-base"
    }
   ],
   "why": "A government moved soldiers up to a rival's border to stay, and its brigade commander put it on the record. Small: 80 soldiers in one city, long planned, and no one hurt.",
   "gains": "Said by Estonia's brigade commander, through the public broadcaster. Who gains from the posting, how many soldiers will be there by the autumn, and how does Russia answer?",
   "use": "Watch the number, not the headline. Eighty soldiers is a presence; compare it with what is there in the spring.",
   "rail": "Estonia has stationed soldiers permanently in Narva, a city on its border with Russia.",
   "short": "Estonia stations 80 soldiers in Narva, on Russia's border",
   "derived": [
    "Eighty is the 80 soldiers in the ERR quote"
   ]
  }
 ],
 "checked": "2027-01-01",
 "swept": "2027-01-01"
};
