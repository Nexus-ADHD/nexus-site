// The facts and rules behind the meter. Written by the build; every number here was checked against the quote beside it.
window.BUBBLE = {
 "rules": {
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
  "one_line": "A scoreboard with receipts. Not a forecast, not advice.",
  "reminder": "KNOWLEDGE IS POWER",
  "reminder_sub": "HERE TO INFORM, NOT TO SCARE",
  "how_to_read": "The needle starts at 50. Every fact below is dated, sourced and written in our own words. Each scored fact moves the needle 2, 4 or 6 points, half after 30 days and none after 60, and a fact that points away from a pop counts exactly as much as one that points toward it. Reports with no named source wait at zero. Price moves, up or down, are listed, dated and sourced, at zero points. Each fact also asks who is saying it, who gains, and what you can do with it. The board under the needle follows the debt under the build-out, the way the funds that saw 2008 coming followed the loans.",
  "sizes": [
   "Money facts are sized on the change the fact reports (the amount cut, raised, borrowed, invested or gained), not on a running total: small is under 10 billion dollars, medium is 10 to 100 billion, big is over 100 billion. No dollar figure in the source means small.",
   "Price reactions (falls on good news, holds on bad news, new shares above their asking price): small is under 5 percent, medium is 5 to 15 percent, big is over 15 percent.",
   "Missed payments and debt paid down use the money ladder, on the debt involved.",
   "Ratings: a change of outlook is small, a change of rating is medium, a move across the line between investment grade and below it is big.",
   "Insider sales and purchases are always small.",
   "The same ladder is used in both directions."
  ],
  "guards": [
   "Every item is one dated fact with a link to a named source, written in our own words, never an outlet's headline as given. No link, no item.",
   "Every item says who is saying it, then asks who gains and why now. It asks; it never states a motive and never accuses. It ends with one plain thing a viewer can do with it.",
   "Every number on screen must appear in a quote copied from the source page, kept in the fact file. The build refuses a number it cannot find there.",
   "Only reported results score. A forecast is not a fact yet.",
   "Every rule has a mirror, and a fact counts the same number of points in either direction.",
   "A report that rests only on unnamed sources is WATCHING: on the feed, zero points, until the company confirms or files it.",
   "Prices moving by themselves do not score. That covers share prices and what lenders charge to lend to or insure a borrower. They show as CONTEXT with zero points, on the drops board and the lender row. The meter scores causes, not the mood.",
   "One fact scores once, under one rule. Every scored fact names its event, and two scored facts naming the same event are refused. Bond sales reported as one wave in the same week are one event.",
   "The 2008 rows show what the funds that saw that crisis coming were watching. That is history, not a prediction, and not advice.",
   "An item counts in full for 30 days, half from day 31 to day 60, then FADED: still listed, zero points.",
   "The needle starts at 50 and stays between 0 and 100.",
   "The arrows on the board count every dated item on a row, scored or not. The points count only scored facts.",
   "The 30-day figures are worked out today from the facts' own dates. They are not a record of what this page showed on that day."
  ],
  "bands": [
   {
    "upto": 30,
    "label": "FURTHER FROM A POP"
   },
   {
    "upto": 45,
    "label": "LEANING FURTHER"
   },
   {
    "upto": 55,
    "label": "BALANCED"
   },
   {
    "upto": 70,
    "label": "LEANING CLOSER"
   },
   {
    "upto": 100,
    "label": "CLOSER TO A POP"
   }
  ],
  "board_line": "THE DEBT UNDER THE BUILD-OUT. NOT A FORECAST.",
  "drops_line": "SHARE PRICES ARE CONTEXT: 0 POINTS, UP OR DOWN. NOT ADVICE.",
  "signals": [
   {
    "id": "papers",
    "label": "WHO LENDS, ON WHAT TERMS",
    "lesson": "BURRY: LOAN PAPERS",
    "plain": "Bonds, private loans and ventures kept off a company's own books: who is lending to the build-out, how much, and at what rate.",
    "rules": [
     "debt",
     "cash"
    ]
   },
   {
    "id": "paying",
    "label": "ARE BORROWERS PAYING",
    "lesson": "PAULSON: PAYMENTS",
    "plain": "Missed payments, defaults and broken loan terms on one side; debt repaid early on the other.",
    "rules": [
     "missed",
     "repaid"
    ]
   },
   {
    "id": "insure",
    "label": "COST TO INSURE THE DEBT",
    "lesson": "MOVED FIRST IN 2007",
    "plain": "What lenders charge to lend to, or to insure the debt of, a big AI borrower. It is a price, so every reading here is at zero points.",
    "rules": []
   },
   {
    "id": "ratings",
    "label": "RATINGS",
    "lesson": "MOVED IN JULY 2007",
    "plain": "Rating agency cuts and raises on AI borrowers.",
    "rules": [
     "downgrade",
     "upgrade"
    ]
   },
   {
    "id": "vendor",
    "label": "SUPPLIER FUNDS ITS BUYER",
    "lesson": "WHO HOLDS THE RISK",
    "plain": "A supplier invests in or lends to its own customer, so the money comes back as sales.",
    "rules": [
     "circular"
    ]
   },
   {
    "id": "insiders",
    "label": "WHAT INSIDERS DO",
    "lesson": "NOT A 2008 SIGNAL",
    "plain": "Open-market sales and purchases by the people who run the companies. Not something the 2008 funds relied on: a later study found mortgage insiders did not see the trouble coming.",
    "rules": [
     "insell",
     "inbuy"
    ]
   }
  ],
  "rules": [
   {
    "id": "cut",
    "pair": 1,
    "dir": "closer",
    "label": "SPENDING CUT OR DELAYED",
    "plain": "A lab or cloud company cuts, cancels or delays an AI spending commitment.",
    "mirror": false
   },
   {
    "id": "kept",
    "pair": 1,
    "dir": "further",
    "label": "SPENDING RAISED",
    "plain": "A lab or cloud company raises its AI spending plan, in its own name. A plan left unchanged scores zero.",
    "mirror": true
   },
   {
    "id": "chips",
    "pair": 2,
    "dir": "closer",
    "label": "CHIP ORDERS CANCELLED",
    "plain": "Chip orders or sales are cancelled or fall, confirmed by the buyer or the maker. Sized on the fall.",
    "mirror": false
   },
   {
    "id": "orders",
    "pair": 2,
    "dir": "further",
    "label": "CHIP SALES GROW",
    "plain": "Chip orders or sales grow, reported by the maker or the buyer in its own name. Sized on the rise. A forecast does not count.",
    "mirror": true
   },
   {
    "id": "goodnews",
    "pair": 3,
    "dir": "closer",
    "label": "FALLS ON GOOD NEWS",
    "plain": "An AI stock falls right after reporting good results.",
    "mirror": false
   },
   {
    "id": "badnews",
    "pair": 3,
    "dir": "further",
    "label": "HOLDS ON BAD NEWS",
    "plain": "An AI stock holds or rises right after reporting bad results.",
    "mirror": true
   },
   {
    "id": "debt",
    "pair": 4,
    "dir": "closer",
    "label": "BUILT ON DEBT",
    "plain": "Data centers or AI spending paid for with borrowed money.",
    "mirror": false
   },
   {
    "id": "cash",
    "pair": 4,
    "dir": "further",
    "label": "PAID FROM CASH",
    "plain": "Data centers or AI spending paid for from the company's own sales, stated in its accounts.",
    "mirror": true
   },
   {
    "id": "circular",
    "pair": 5,
    "dir": "closer",
    "label": "CIRCULAR MONEY",
    "plain": "The investor is also the supplier: money goes in as investment and comes back as sales. A supplier that lends to its customer, or stands behind the customer's debts, counts here too.",
    "mirror": false
   },
   {
    "id": "demand",
    "pair": 5,
    "dir": "further",
    "label": "OPEN MARKET PAYS MORE",
    "plain": "New AI shares trade above their asking price on the open market and are still above it after a full week.",
    "mirror": true
   },
   {
    "id": "miss",
    "pair": 6,
    "dir": "closer",
    "label": "SALES FALL",
    "plain": "Sales from people and businesses paying to use AI fall from a year earlier, as reported by the company. Sized on the fall.",
    "mirror": true
   },
   {
    "id": "revenue",
    "pair": 6,
    "dir": "further",
    "label": "PAYING CUSTOMERS",
    "plain": "Sales from people and businesses paying to use AI rise from a year earlier, as reported by the company. Sized on the rise. Chip sales to the labs are scored under chip sales, not here.",
    "mirror": false
   },
   {
    "id": "missed",
    "pair": 7,
    "dir": "closer",
    "label": "A PAYMENT MISSED",
    "plain": "A borrower in the AI build-out misses a payment, defaults, files for bankruptcy or breaks a loan term, confirmed by the company, a filing, a court or a rating agency. Relief granted by its lenders counts here once, as small. Sized on the debt involved. A rating cut that follows is the same event and is listed at zero.",
    "mirror": false,
    "origin": "playbook"
   },
   {
    "id": "repaid",
    "pair": 7,
    "dir": "further",
    "label": "DEBT PAID DOWN",
    "plain": "A borrower in the AI build-out repays debt ahead of schedule from its own cash, or makes good a missed payment, stated in its own name or its filings. A payment made on schedule is listed at zero. Sized on the debt involved.",
    "mirror": false,
    "origin": "playbook"
   },
   {
    "id": "downgrade",
    "pair": 8,
    "dir": "closer",
    "label": "RATING OR OUTLOOK CUT",
    "plain": "Moody's, S&P or Fitch cuts the rating or the outlook on an AI borrower's debt. A rating cut and the price move that follows it are one event and score once.",
    "mirror": false,
    "origin": "playbook"
   },
   {
    "id": "upgrade",
    "pair": 8,
    "dir": "further",
    "label": "RATING OR OUTLOOK RAISED",
    "plain": "Moody's, S&P or Fitch raises the rating or the outlook on an AI borrower's debt.",
    "mirror": false,
    "origin": "playbook"
   },
   {
    "id": "insell",
    "pair": 9,
    "dir": "closer",
    "label": "INSIDERS SELL",
    "plain": "Executives or directors of an AI company sell their own shares on the open market, shown in their own filings. Always small. A sale under a plan set in advance is routine and stays at zero.",
    "mirror": false,
    "origin": "playbook"
   },
   {
    "id": "inbuy",
    "pair": 9,
    "dir": "further",
    "label": "INSIDERS BUY",
    "plain": "Executives or directors of an AI company buy its shares on the open market with their own money, shown in their own filings. Always small.",
    "mirror": false,
    "origin": "playbook"
   }
  ]
 },
 "checked": "2027-01-01",
 "swept": "2027-01-01",
 "items": [
  {
   "id": "sk-dec-2026-chip-exports-full",
   "date": "2027-01-01",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "South Korea's trade ministry said December exports rose 103.3 percent from a year earlier to a record 141.3 billion dollars. Semiconductor exports climbed 258 percent to 74.45 billion dollars.",
   "why": "Context, zero points. A national export total is a trade figure, not one company's reported sales, so it stays at zero, like the December 1 to 20 reading before it.",
   "gains": "Said by South Korea's Ministry of Trade, Industry and Resources, as reported by Yonhap in The Korea Times. How much of the rise is more chips sold, and how much is higher prices per chip?",
   "use": "Watch whether Samsung and SK hynix report the same jump in their own results.",
   "sources": [
    {
     "name": "The Korea Times",
     "date": "2027-01-01",
     "url": "https://www.koreatimes.co.kr/economy/20270101/koreas-monthly-exports-hit-1413-bil-in-dec-on-record-chip-sales"
    }
   ],
   "quotes": [
    {
     "source": "The Korea Times",
     "quote": "South Korea's exports more than doubled from a year earlier to a new record monthly high of $141.3 billion in December, driven by a surge in chip shipments, data showed Friday.",
     "url": "https://www.koreatimes.co.kr/economy/20270101/koreas-monthly-exports-hit-1413-bil-in-dec-on-record-chip-sales"
    },
    {
     "source": "The Korea Times",
     "quote": "Monthly exports jumped 103.3 percent from a year earlier, extending their growth streak to 19 consecutive months since June 2025, the Ministry of Trade, Industry and Resources said in a press release.",
     "url": "https://www.koreatimes.co.kr/economy/20270101/koreas-monthly-exports-hit-1413-bil-in-dec-on-record-chip-sales",
     "about": "South Korea"
    },
    {
     "source": "The Korea Times",
     "quote": "Semiconductor exports climbed 258 percent year-on-year to $74.45 billion in December.",
     "url": "https://www.koreatimes.co.kr/economy/20270101/koreas-monthly-exports-hit-1413-bil-in-dec-on-record-chip-sales",
     "about": "South Korea"
    }
   ],
   "derived": [
    "December 1 to 20: the earlier customs reading already on file"
   ]
  },
  {
   "id": "nvda-dec31-year-end-slip",
   "date": "2026-12-31",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On December 31, 2026, Nvidia closed at 134.85 dollars, down 1.33 percent. The S&P 500 fell 0.90 percent to 7,266 and the Nasdaq Composite fell 0.96 percent to 24,493.",
   "why": "Context, zero points. Share prices moving by themselves do not score, up or down.",
   "gains": "Said by The Motley Fool from December 31 closing prices. How much of a small year-end move is about AI, and how much is about oil, interest rates and light holiday trading?",
   "use": "One small down day is not a trend. Compare it with the next company results before reading much into it.",
   "sources": [
    {
     "name": "The Motley Fool",
     "date": "2026-12-31",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/"
    }
   ],
   "quotes": [
    {
     "source": "The Motley Fool",
     "quote": "closed at $134.85, down 1.33%",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/",
     "about": "Nvidia shares, December 31, 2026"
    },
    {
     "source": "The Motley Fool",
     "quote": "fell 0.90% to 7,266, and the Nasdaq Composite",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/",
     "about": "The S&P 500, December 31, 2026"
    },
    {
     "source": "The Motley Fool",
     "quote": "declined 0.96% to 24,493",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/31/stock-market-today-dec-31-nvidia-ends-2026-down-amid-ai-chip-probe-fallout/",
     "about": "The Nasdaq Composite, December 31, 2026"
    }
   ],
   "derived": [
    "December 31, 2026: the trading day of the Motley Fool recap",
    "S&P 500: the name of the index"
   ],
   "kind": "drop",
   "short": "Nvidia -1.33%, Nasdaq -0.96% on the last day of 2026"
  },
  {
   "id": "fed-fomc-minutes-ai-dec30",
   "date": "2026-12-30",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "In the minutes of the December 8-9, 2026 Federal Open Market Committee meeting released on December 30, 2026, participants emphasized the exceptional strength of investment in data centers, power generation and related equipment and construction, while a couple of participants observed that higher financing costs and investor scrutiny had led firms to reconsider some marginal or speculative AI-related projects.",
   "why": "Context, zero points. Central bank meeting minutes are an official observation rather than a company-confirmed spending cut or new loan, so they sit at zero on the loan-papers row, leaning closer.",
   "gains": "Said by the Federal Reserve in its published committee minutes. Who gains when higher borrowing costs push firms to reconsider marginal AI projects, and which borrowers face the sharpest funding squeeze?",
   "use": "Read the committee's split note on strong build-out spending alongside higher financing costs as a reminder to separate cash-funded builders from debt-funded ones.",
   "sources": [
    {
     "name": "Federal Reserve",
     "date": "2026-12-30",
     "url": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm"
    }
   ],
   "quotes": [
    {
     "source": "Federal Reserve",
     "quote": "In their discussion of business activity, participants emphasized the exceptional strength of investment in data centers, power generation, and related equipment and construction. A couple of participants observed that higher financing costs and investor scrutiny had led firms to reconsider some marginal or speculative AI-related projects.",
     "url": "https://www.federalreserve.gov/monetarypolicy/fomcminutes20261209.htm",
     "about": "Minutes of the Federal Open Market Committee, December 8-9, 2026"
    }
   ],
   "derived": [
    "December 8-9, 2026: meeting date of the FOMC minutes published on federalreserve.gov",
    "December 30, 2026: publication date of the December 8-9, 2026 FOMC minutes"
   ],
   "short": "Fed minutes: costs led some firms to rethink AI projects",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "coreweave-spreads-narrow-dec29",
   "date": "2026-12-29",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "CoreWeave's five-day median bond spread over Treasuries narrowed to 928 basis points in December 29 data, down from a late-2026 spike above 1,200 basis points. Oracle's eased from over 400 to 368 basis points.",
   "why": "Context, zero points. What lenders charge to hold or insure debt is a market price, not a company event. Because the spread narrowed from above 1,200 basis points to 928 basis points, it is read on the insurance row leaning further.",
   "gains": "Said by Stocktwits, citing data highlighted by Carson Group's chief market strategist. Who gains when CoreWeave's borrowing costs ease, and will the easing last?",
   "use": "Track both widenings and narrowings on CoreWeave's credit spread so easing stress shows up beside earlier spikes.",
   "sources": [
    {
     "name": "Stocktwits",
     "date": "2026-12-30",
     "url": "https://stocktwits.com/news-articles/markets/equity/crwv-stock-december-win-coreweave-credit-spread-sinks-year-end-liquidity-push/cN3GrbiRaXB"
    }
   ],
   "quotes": [
    {
     "source": "Stocktwits",
     "quote": "According to Dec. 29 data highlighted by Carson Group Chief Market Strategist Ryan Detrick on X, CoreWeave’s five-day median bond spread over Treasuries sank to 928 basis points, down from its late-2026 spike above 1,200 bps.",
     "url": "https://stocktwits.com/news-articles/markets/equity/crwv-stock-december-win-coreweave-credit-spread-sinks-year-end-liquidity-push/cN3GrbiRaXB"
    },
    {
     "source": "Stocktwits",
     "quote": "Oracle Corp. (ORCL) mirrored the cooldown, easing from over 400 bps to 368 bps.",
     "url": "https://stocktwits.com/news-articles/markets/equity/crwv-stock-december-win-coreweave-credit-spread-sinks-year-end-liquidity-push/cN3GrbiRaXB"
    }
   ],
   "short": "CoreWeave bond spread fell to 928 bps from above 1,200",
   "signal": "insure",
   "lean": "further"
  },
  {
   "id": "singapore-megaspeed-charged-dec28",
   "date": "2026-12-28",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The Singapore Police Force said in a Monday statement that Megaspeed International is suspected of conspiring with another company to illegally divert 576 servers containing Nvidia chips valued at 161.8 million dollars.",
   "why": "Context, zero points. Criminal enforcement allegations against a chip reseller do not fit a scoring rule on the meter, so this update sits at zero beside Singapore's December 20 inspector announcement.",
   "gains": "Said by the Singapore Police Force, as reported by Al Jazeera. Who gains when Singapore moves against suspected diversion of Nvidia servers, and could tighter overseas enforcement slow regional server sales?",
   "use": "Keep export-control enforcement against individual resellers separate from reported chip-maker revenue, while watching filings for any Southeast Asia sales effect.",
   "sources": [
    {
     "name": "Al Jazeera",
     "date": "2026-12-28",
     "url": "https://www.aljazeera.com/news/2026/12/28/singapore-charges-megaspeed-with-illegally-transferring-nvidia-chips"
    }
   ],
   "quotes": [
    {
     "source": "Al Jazeera",
     "quote": "Megaspeed International is suspected of conspiring with another company to illegally divert 576 servers containing Nvidia chips valued at $161.8m, the Singapore Police Force said in a statement on Monday",
     "url": "https://www.aljazeera.com/news/2026/12/28/singapore-charges-megaspeed-with-illegally-transferring-nvidia-chips"
    }
   ],
   "derived": [
    "December 20: date of Singapore's earlier inspector announcement already on file"
   ]
  },
  {
   "id": "sb-energy-ipo-pause-dec25",
   "date": "2026-12-25",
   "status": "watching",
   "rule": "cut",
   "size": "small",
   "text": "SoftBank has put its plan to list SB Energy on hold, Bloomberg reported on December 25, 2026, citing unnamed people. SB Energy is building a data center campus in Ohio for OpenAI and had hoped to raise 5 to 7 billion dollars. SoftBank declined to comment, and an unnamed SB Energy executive said the company still wants to list when market conditions are right.",
   "why": "Watching, zero points. The report rests on unnamed sources, and a share sale put on hold is not a cut to the building plan itself. A confirmed delay or cut to the campus would count.",
   "gains": "Said by unnamed people to Bloomberg, summarized by The Next Web. Who carries the risk if a builder that planned on selling shares has to borrow more instead?",
   "use": "Watch for SB Energy's own filing: a withdrawn listing or a changed building schedule would be a confirmed fact.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-12-25",
     "url": "https://thenextweb.com/news/sb-energy-ipo-pause-softbank-ohio-data-centre"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "Bloomberg reported the pause on Friday, citing people familiar with the matter.",
     "url": "https://thenextweb.com/news/sb-energy-ipo-pause-softbank-ohio-data-centre",
     "about": "SoftBank's plan to list SB Energy"
    },
    {
     "source": "The Next Web",
     "quote": "SoftBank has put on hold its plan to list SB Energy, the company building a $500bn data centre campus in Ohio for OpenAI.",
     "url": "https://thenextweb.com/news/sb-energy-ipo-pause-softbank-ohio-data-centre"
    },
    {
     "source": "The Next Web",
     "quote": "An unnamed SB Energy executive told Bloomberg that the company still wants to go public when market conditions are right. SoftBank declined to comment on the listing.",
     "url": "https://thenextweb.com/news/sb-energy-ipo-pause-softbank-ohio-data-centre"
    },
    {
     "source": "The Next Web",
     "quote": "SB Energy had hoped to raise $5bn to $7bn from the IPO.",
     "url": "https://thenextweb.com/news/sb-energy-ipo-pause-softbank-ohio-data-centre"
    }
   ],
   "derived": [
    "December 25, 2026: the Friday of the Bloomberg report, the date on The Next Web's page"
   ]
  },
  {
   "id": "dec23-chip-bounce",
   "date": "2026-12-23",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On December 23, 2026, the Nasdaq composite rose 1.1 percent to 25,028.96 and the S&P 500 rose 0.8 percent to 7,378.44, as Nvidia and other big chip stocks held firmer a day after steep drops.",
   "why": "Context, zero points. Share prices moving by themselves do not score, up or down.",
   "gains": "Said by The Associated Press from December 23 closing prices. Who was buying chip shares the day after they fell, and was it new money or short-term trading?",
   "use": "Put the bounce beside the fall the day before it, and wait for company results before reading much into either.",
   "sources": [
    {
     "name": "The Associated Press, on ABC News",
     "date": "2026-12-23",
     "url": "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-wednesday-12232026-139154854"
    }
   ],
   "quotes": [
    {
     "source": "The Associated Press, on ABC News",
     "quote": "Indexes followed the trend set by Nvidia and other big stocks of chip companies, which held firmer a day after their steep drops led Wall Street lower on Tuesday.",
     "url": "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-wednesday-12232026-139154854"
    },
    {
     "source": "The Associated Press, on ABC News",
     "quote": "500 rose 60.37 points, or 0.8%, to 7,378.44.",
     "url": "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-wednesday-12232026-139154854",
     "about": "The S&P 500, Wednesday, December 23, 2026"
    },
    {
     "source": "The Associated Press, on ABC News",
     "quote": "The Nasdaq composite rose 282.98 points, or 1.1%, to 25,028.96.",
     "url": "https://abcnews.com/Business/wireStory/major-us-stock-indexes-fared-wednesday-12232026-139154854"
    }
   ],
   "derived": [
    "December 23, 2026: the Wednesday of the Associated Press recap",
    "Dec 23: December 23, 2026"
   ],
   "kind": "bounce",
   "short": "Nasdaq +1.1%, S&P 500 +0.8% as chip stocks steadied Dec 23"
  },
  {
   "id": "cds-snapshot-dec23",
   "date": "2026-12-23",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The cost of insuring Oracle's debt for five years passed 420 basis points in December, then read 355.1 on December 23, 2026. The same day's readings were 1,159.2 for CoreWeave, 164.2 for Broadcom and 130.3 for Nvidia.",
   "why": "Context, zero points. What insurers charge is a price, not a company event. Oracle's cost passed 420 in December and stood lower, at 355.1, on December 23, so this reading leans neither way.",
   "gains": "Said by Coinpaper, citing Financial Times reporting and Bloomberg data. Who is buying this insurance: lenders protecting loans, or traders betting on the price?",
   "use": "Look at where the cost settles, not only at the peak that made the news.",
   "sources": [
    {
     "name": "Coinpaper",
     "date": "2026-12-28",
     "url": "https://coinpaper.com/41455/wall-street-is-paying-record-prices-to-insure-nvidia-and-oracle-debt"
    }
   ],
   "quotes": [
    {
     "source": "Coinpaper",
     "quote": "Oracle's five-year credit default swap (CDS) spread exceeded 420 basis points in December",
     "url": "https://coinpaper.com/41455/wall-street-is-paying-record-prices-to-insure-nvidia-and-oracle-debt"
    },
    {
     "source": "Coinpaper",
     "quote": "AI Companies' Five-Year CDS Spreads December 23, 2026 · Basis points CoreWeave (CRWV) 1,159.2 Oracle (ORCL) 355.1 Broadcom (AVGO) 164.2 Nvidia (NVDA) 130.3",
     "url": "https://coinpaper.com/41455/wall-street-is-paying-record-prices-to-insure-nvidia-and-oracle-debt"
    }
   ],
   "derived": [
    "355: 355.1 in the quote, rounded"
   ],
   "short": "Oracle debt insurance 355 on Dec 23, after topping 420",
   "signal": "insure",
   "lean": "none"
  },
  {
   "id": "avgo-hock-tan-sale-dec23",
   "date": "2026-12-23",
   "status": "scored",
   "rule": "insell",
   "size": "small",
   "text": "Broadcom President and CEO Hock E. Tan sold 43,836 shares of Broadcom common stock on the open market across two transactions, selling 18,836 shares directly on December 21, 2026 at 395.965 dollars per share and 25,000 shares through a trust on December 23, 2026 at a weighted average price of 390.17 dollars per share in trades ranging from 390.00 to 390.53 dollars. His Form 4 filing with the Securities and Exchange Commission marks the preset trading-plan box unchecked (0) and carries no preset-plan footnote.",
   "why": "An executive of a major AI chip supplier sold shares on the open market, shown in his own SEC filing, and the filing does not mark the sale as made under a preset plan. That fits the insiders-sell rule. Insider sales are always small.",
   "gains": "Said by Hock E. Tan in his Form 4 filing with the Securities and Exchange Commission. When a chief executive sells shares and does not mark the sale as preset, is it a view on the price or routine personal planning?",
   "use": "Check the trading-plan box and footnotes on every Form 4 filing, and weigh insider sales cautiously alongside company results since insiders also sell for personal reasons.",
   "sources": [
    {
     "name": "SEC filing, Broadcom",
     "date": "2026-12-23",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Broadcom",
     "quote": "Broadcom Inc.",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml",
     "about": "Issuer in Hock E. Tan Form 4 filing"
    },
    {
     "source": "SEC filing, Broadcom",
     "quote": "President and CEO",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml",
     "about": "Hock E. Tan, Broadcom Inc."
    },
    {
     "source": "SEC filing, Broadcom",
     "quote": "0 ... Common Stock, $0.001 par value",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml",
     "about": "Trading-plan indicator marked 0 (unchecked) on Hock E. Tan Form 4"
    },
    {
     "source": "SEC filing, Broadcom",
     "quote": "2026-12-21 ... S ... 18836 ... 395.965",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml",
     "about": "Hock E. Tan direct open-market sale of Broadcom shares"
    },
    {
     "source": "SEC filing, Broadcom",
     "quote": "2026-12-23 ... S ... 25000 ... 390.17 ... By Trust",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml",
     "about": "Hock E. Tan trust open-market sale of Broadcom shares"
    },
    {
     "source": "SEC filing, Broadcom",
     "quote": "Transaction executed in multiple trades at prices ranging from $390.00 to $390.53 per share.",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml",
     "about": "Hock E. Tan December 23, 2026 sale of 25,000 Broadcom shares"
    },
    {
     "source": "SEC filing, Broadcom",
     "quote": "The prices reported in column 4 above reflect the weighted average sale price per share.",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000102/wk-form4_1798068837.xml",
     "about": "Hock E. Tan December 23, 2026 sale"
    }
   ],
   "rail": "Broadcom CEO Hock Tan sold 43,836 shares; his filing leaves the preset-plan box unchecked",
   "derived": [
    "43,836 shares: 18,836 shares sold December 21 plus 25,000 shares sold December 23",
    "Form 4: SEC insider transaction filing for Broadcom CEO Hock E. Tan",
    "December 21, 2026: 2026-12-21 in the Form 4 XML",
    "December 23, 2026: 2026-12-23 in the Form 4 XML"
   ],
   "event": "broadcom-hock-tan-sale-2026-12"
  },
  {
   "id": "spacex-nvda-250b-report-dec23",
   "date": "2026-12-23",
   "status": "watching",
   "rule": "orders",
   "size": "big",
   "text": "24/7 Wall St., citing a December 23, 2026 New York Times report based on unnamed sources, reported that SpaceX is on track to spend about 250 billion dollars on Nvidia chips in 2027. Neither company has confirmed the figure, and it is not a confirmed purchase order or publicly disclosed contract.",
   "why": "Watching, zero points. The report cites unnamed sources, neither company has confirmed the 250 billion dollar figure, and future 2027 spending is not reported completed sales yet. If confirmed as actual sales growth above 100 billion dollars, it would sit in the big tier.",
   "gains": "Said by The New York Times citing unnamed sources, summarized by 24/7 Wall St. Who gains when an unconfirmed 250 billion dollar chip-spending estimate circulates?",
   "use": "Wait for confirmed revenue or a disclosed purchase contract from Nvidia or SpaceX before treating a reported 2027 spending figure as booked chip sales.",
   "sources": [
    {
     "name": "24/7 Wall St.",
     "date": "2026-12-24",
     "url": "https://247wallst.com/market-movers/2026/12/24/spacex-could-spend-250-billion-on-nvidia-chips-in-2027-more-than-nvidias-entire-revenue-last-year/"
    }
   ],
   "quotes": [
    {
     "source": "24/7 Wall St.",
     "quote": "The New York Times reported on Dec. 23, 2026, citing unnamed sources, that SpaceX ... is on track to spend about $250 billion on NVIDIA ... chips in 2027. Neither company has confirmed the figure; Musk and SpaceX did not respond.",
     "url": "https://247wallst.com/market-movers/2026/12/24/spacex-could-spend-250-billion-on-nvidia-chips-in-2027-more-than-nvidias-entire-revenue-last-year/"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "not a confirmed purchase order or publicly disclosed contract",
     "url": "https://247wallst.com/market-movers/2026/12/24/spacex-could-spend-250-billion-on-nvidia-chips-in-2027-more-than-nvidias-entire-revenue-last-year/",
     "about": "Reported 2027 SpaceX spending on Nvidia chips"
    }
   ],
   "date_label": "Reported Dec 23",
   "derived": [
    "December 23, 2026: Dec. 23, 2026 in the 24/7 Wall St. quote"
   ]
  },
  {
   "id": "sp-nvda-cut-dec22",
   "date": "2026-12-22",
   "status": "scored",
   "rule": "downgrade",
   "size": "medium",
   "text": "S&P Global Ratings cut Nvidia's credit rating one step on December 22, 2026, from AA to AA-, with a negative outlook. It pointed to weaknesses in the company's financial controls and to export investigations, which it noted have not established any violations. S&P said Nvidia's competitive position and finances remain strong.",
   "why": "A rating firm cut the rating itself, so it is medium. S&P's November 25 warning was the first step of the same action, so it now sits at zero and only the cut counts. AA- is still a high grade, far from the line into junk.",
   "gains": "Said by S&P Global Ratings, as reported by Stock Analysis. Who is affected when a major AI supplier is rated a step lower, and what would S&P need to see to reverse it?",
   "use": "Read the reason, not only the letter: S&P pointed to how the company is run, and said its finances remain strong.",
   "sources": [
    {
     "name": "Stock Analysis",
     "date": "2026-12-22",
     "url": "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/"
    }
   ],
   "quotes": [
    {
     "source": "Stock Analysis",
     "quote": "S&P Global Ratings cut Nvidia's credit rating from AA to AA- on Tuesday",
     "url": "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/"
    },
    {
     "source": "Stock Analysis",
     "quote": "AA- is still the fourth-highest grade on S&P's scale. But the outlook is negative",
     "url": "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/",
     "about": "Nvidia's credit rating"
    },
    {
     "source": "Stock Analysis",
     "quote": "S&P warned of a downgrade on November 25, days after Jensen Huang returned as CEO.",
     "url": "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/",
     "about": "Nvidia"
    },
    {
     "source": "Stock Analysis",
     "quote": "Nvidia has reported material weaknesses in its financial controls",
     "url": "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/"
    },
    {
     "source": "Stock Analysis",
     "quote": "S&P noted that the investigations have not established any violations.",
     "url": "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/",
     "about": "Nvidia export investigations"
    },
    {
     "source": "Stock Analysis",
     "quote": "S&P says Nvidia's competitive position and finances remain strong",
     "url": "https://stockanalysis.com/news/nvidia-credit-rating-cut-sp-aa-minus/"
    }
   ],
   "rail": "S&P cut Nvidia's credit rating one step, from AA to AA-",
   "derived": [
    "November 25: the date of S&P's earlier warning, already on file",
    "one step: AA to AA- in the quote",
    "December 22, 2026: the Tuesday in the quote, the date on Stock Analysis's page"
   ],
   "event": "nvidia-rating-sp-2026-12"
  },
  {
   "id": "whitefiber-stonepeak-loan-dec22",
   "date": "2026-12-22",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "WhiteFiber said on December 22, 2026 that its subsidiary received 200 million dollars in a first term loan led by Stonepeak Credit for its NC-1 data center in Madison, North Carolina. The agreement allows 300 million dollars in total. The site is already running under a long-term customer contract.",
   "why": "An AI data center funded with borrowed money, confirmed in the company's own release. 200 million dollars is under 10 billion, so it is small.",
   "gains": "Said by WhiteFiber in its press release filed with the Securities and Exchange Commission. What does the lender get if the customer leaves, and what will WhiteFiber build next?",
   "use": "Note that this site is already running with a customer. Compare that with loans for sites not yet built.",
   "sources": [
    {
     "name": "SEC filing, WhiteFiber",
     "date": "2026-12-22",
     "url": "https://www.sec.gov/Archives/edgar/data/0002042022/000121390026131969/ea031635701ex99-1.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, WhiteFiber",
     "quote": "received $200 million in initial term loan funding led by Stonepeak Credit",
     "url": "https://www.sec.gov/Archives/edgar/data/0002042022/000121390026131969/ea031635701ex99-1.htm",
     "about": "Enovum NC-1 Bidco, LLC, a WhiteFiber subsidiary"
    },
    {
     "source": "SEC filing, WhiteFiber",
     "quote": "under its previously announced credit agreement for the NC-1 data center in Madison, North Carolina",
     "url": "https://www.sec.gov/Archives/edgar/data/0002042022/000121390026131969/ea031635701ex99-1.htm",
     "about": "WhiteFiber"
    },
    {
     "source": "SEC filing, WhiteFiber",
     "quote": "provides for $300 million in total term loan commitments",
     "url": "https://www.sec.gov/Archives/edgar/data/0002042022/000121390026131969/ea031635701ex99-1.htm",
     "about": "WhiteFiber's NC-1 credit agreement"
    },
    {
     "source": "SEC filing, WhiteFiber",
     "quote": "the site is already delivering 40 MW of IT load under a long-term customer contract",
     "url": "https://www.sec.gov/Archives/edgar/data/0002042022/000121390026131969/ea031635701ex99-1.htm",
     "about": "WhiteFiber's NC-1 data center"
    }
   ],
   "rail": "WhiteFiber borrowed 200 million dollars against its North Carolina AI data center",
   "derived": [
    "NC-1: the name of WhiteFiber's data center",
    "December 22, 2026: the date of the press release"
   ],
   "event": "whitefiber-nc1-loan-2026-12"
  },
  {
   "id": "intel-china-commitments-dec22",
   "date": "2026-12-22",
   "status": "watching",
   "rule": "orders",
   "size": "medium",
   "text": "Reuters reported, from unnamed people, that Chinese buyers have committed to more than 2 million of Intel's upcoming Crescent Island AI chips, valued at 16 to 22 billion dollars. One person said no firm orders had been placed, while two others said major Chinese cloud providers had already ordered.",
   "why": "Watching, zero points. The report rests on unnamed people who disagree on whether the orders are firm. Confirmed growth in chip orders or sales would count.",
   "gains": "Said by unnamed people to Reuters, summarized by Stock Analysis. Who gains from news of large commitments before the chip is in mass production, and could new export rules stop the sales?",
   "use": "Wait for Intel to report the orders or the sales in its own results.",
   "sources": [
    {
     "name": "Stock Analysis",
     "date": "2026-12-22",
     "url": "https://stockanalysis.com/news/intel-china-ai-chip-commitments-crescent-island/"
    }
   ],
   "quotes": [
    {
     "source": "Stock Analysis",
     "quote": "has secured purchase commitments in China for more than 2 million of its upcoming Crescent Island AI chips, with ByteDance, Alibaba and Tencent among the prospective buyers, Reuters reports",
     "url": "https://stockanalysis.com/news/intel-china-ai-chip-commitments-crescent-island/",
     "about": "Intel"
    },
    {
     "source": "Stock Analysis",
     "quote": "the Chinese commitments are valued at $16B–$22B",
     "url": "https://stockanalysis.com/news/intel-china-ai-chip-commitments-crescent-island/",
     "about": "Intel's Crescent Island chips"
    },
    {
     "source": "Stock Analysis",
     "quote": "One person told Reuters that no firm orders had been placed, while two others said major Chinese cloud providers had already ordered the chip.",
     "url": "https://stockanalysis.com/news/intel-china-ai-chip-commitments-crescent-island/",
     "about": "Intel's Crescent Island chips"
    }
   ]
  },
  {
   "id": "house-ai-chip-curbs-dec21",
   "date": "2026-12-21",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The U.S. House of Representatives voted 331 to 0 on December 21, 2026 to pass the Export Controls Modernization Act of 2026 (S. 6088), completing congressional passage after the Senate passed Senator Tom Cotton's bill without amendment by unanimous consent on December 20, 2026. The roll call recorded 166 Republicans and 165 Democrats in favor, with 101 members not voting, on legislation that would tighten controls on advanced AI chips and semiconductor-manufacturing equipment, cover remote access to computing power, require chip-security mechanisms and increase civil penalties.",
   "why": "Context, zero points. Congressional passage of export-control legislation is a government policy step rather than a company-confirmed order cancellation or sales drop, so it sits at zero beside the earlier Senate vote.",
   "gains": "Said by Securities.io, citing the congressional action record. Who gains when Congress moves to tighten AI chip and remote-compute export controls, and what share of chip-maker revenue could be affected if the bill is enacted?",
   "use": "Watch whether the bill is signed into law and check upcoming chip-maker filings for any disclosed impact on foreign sales or compliance costs.",
   "sources": [
    {
     "name": "Securities.io",
     "date": "2026-12-21",
     "url": "https://www.securities.io/house-passes-export-controls-modernization-act-in-331-0-vote/"
    }
   ],
   "quotes": [
    {
     "source": "Securities.io",
     "quote": "The U.S. House voted 331-0 on December 21, 2026, to pass the Export Controls Modernization Act of 2026, completing congressional passage of legislation that would tighten controls on advanced AI chips and semiconductor-manufacturing equipment.",
     "url": "https://www.securities.io/house-passes-export-controls-modernization-act-in-331-0-vote/"
    },
    {
     "source": "Securities.io",
     "quote": "If enacted, the measure would also cover remote access to computing power, require chip-security mechanisms and increase civil penalties for export-control violations.",
     "url": "https://www.securities.io/house-passes-export-controls-modernization-act-in-331-0-vote/",
     "about": "Export Controls Modernization Act of 2026 (S. 6088)"
    },
    {
     "source": "Securities.io",
     "quote": "The roll call recorded 166 Republicans and 165 Democrats in favor, with 101 members not voting.",
     "url": "https://www.securities.io/house-passes-export-controls-modernization-act-in-331-0-vote/",
     "about": "House vote on the Export Controls Modernization Act of 2026"
    },
    {
     "source": "Securities.io",
     "quote": "Senator Tom Cotton sponsored S. 6088, which the Senate introduced and passed without amendment by unanimous consent on December 20, 2026, according to the congressional action record.",
     "url": "https://www.securities.io/house-passes-export-controls-modernization-act-in-331-0-vote/"
    }
   ]
  },
  {
   "id": "senate-ai-chip-curbs-dec20",
   "date": "2026-12-20",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The U.S. Senate passed the Export Controls Modernization Act (S. 6088) by unanimous consent and sent the package to the House following hearings on the smuggling of Nvidia chips to China. Introduced by Senator Tom Cotton, the bill combines the AI OVERWATCH Act, the Chip Security Act, the MATCH Act and Senator Dave McCormick's Remote Access Security Act, including location-verification mechanisms on export-controlled chips and controls covering remote access.",
   "why": "Context, zero points. Legislation passing the Senate is a government export-control step rather than a company-confirmed order cancellation or sales drop, so it sits at zero like earlier federal chip-export rules.",
   "gains": "Said by SiliconANGLE, citing Senate sponsors Tom Cotton and Dave McCormick. Who gains when Congress moves to tighten AI chip export controls and require location checks, and how much foreign chip revenue could be affected if the House passes the bill?",
   "use": "Track whether the House passes S. 6088 and watch upcoming filings from Nvidia and other chip makers for any disclosed sales impact.",
   "sources": [
    {
     "name": "SiliconANGLE",
     "date": "2026-12-20",
     "url": "https://siliconangle.com/2026/12/20/senate-passes-ai-chip-export-control-package-after-hearings-on-nvidia-chip-smuggling/"
    }
   ],
   "quotes": [
    {
     "source": "SiliconANGLE",
     "quote": "The U.S. Senate passed a package of artificial intelligence chip export control bills by unanimous consent early today, sending the legislation to the House after weeks of hearings on the smuggling of Nvidia Corp. chips to China.",
     "url": "https://siliconangle.com/2026/12/20/senate-passes-ai-chip-export-control-package-after-hearings-on-nvidia-chip-smuggling/"
    },
    {
     "source": "SiliconANGLE",
     "quote": "Introduced by Senator Tom Cotton as S. 6088, the Export Controls Modernization Act combines three measures that had been working through Congress for months: the AI OVERWATCH Act, the Chip Security Act and the MATCH Act.",
     "url": "https://siliconangle.com/2026/12/20/senate-passes-ai-chip-export-control-package-after-hearings-on-nvidia-chip-smuggling/"
    },
    {
     "source": "SiliconANGLE",
     "quote": "According to Senator Dave McCormick, the package also carries his Remote Access Security Act, which would extend export controls to remote access of controlled technology.",
     "url": "https://siliconangle.com/2026/12/20/senate-passes-ai-chip-export-control-package-after-hearings-on-nvidia-chip-smuggling/",
     "about": "Export Controls Modernization Act (S. 6088)"
    },
    {
     "source": "SiliconANGLE",
     "quote": "Cotton's Chip Security Act, first introduced in May 2025, would require security mechanisms such as location verification on export-controlled chips to help detect illegal diversion.",
     "url": "https://siliconangle.com/2026/12/20/senate-passes-ai-chip-export-control-package-after-hearings-on-nvidia-chip-smuggling/"
    }
   ]
  },
  {
   "id": "singapore-megaspeed-inspector-dec20",
   "date": "2026-12-20",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Singapore Senior Minister K. Shanmugam said the government will appoint an inspector under the Companies Act to investigate Megaspeed, a Singapore-headquartered Nvidia customer facing U.S. chip-diversion scrutiny, along with related companies in the chips business. In a CBS 60 Minutes segment published on December 20, Shanmugam said the inspector will have full powers to examine records and that criminal charges could potentially arise from the findings, while Megaspeed denied wrongdoing and said it conducts legitimate and lawful business.",
   "why": "Context, zero points. A government investigation into a chip buyer does not fit any scoring rule on the meter, so it is recorded as regulatory context at zero.",
   "gains": "Said by Singapore Senior Minister K. Shanmugam and Megaspeed, as reported by MLQ.ai. Who gains when Singapore expands oversight of overseas Nvidia chip buyers, and could tighter checks slow regional server sales?",
   "use": "Keep enforcement probes into individual chip resellers separate from reported chip orders, while watching for any disclosed drop in Southeast Asia revenue.",
   "sources": [
    {
     "name": "MLQ.ai",
     "date": "2026-12-20",
     "url": "https://mlq.ai/news/singapore-to-appoint-inspector-to-investigate-megaspeed-and-related-firms/"
    }
   ],
   "quotes": [
    {
     "source": "MLQ.ai",
     "quote": "Singapore will appoint an inspector under the Companies Act to investigate Megaspeed, the Singapore-headquartered Nvidia customer at the center of the U.S. chip-diversion scandal, along with a group of related companies in the chips business, Senior Minister K. Shanmugam said.",
     "url": "https://mlq.ai/news/singapore-to-appoint-inspector-to-investigate-megaspeed-and-related-firms/"
    },
    {
     "source": "MLQ.ai",
     "quote": "Shanmugam also described the probe to CBS's 60 Minutes in a segment published on Dec. 20",
     "url": "https://mlq.ai/news/singapore-to-appoint-inspector-to-investigate-megaspeed-and-related-firms/",
     "about": "Singapore's Companies Act investigation of Megaspeed"
    },
    {
     "source": "MLQ.ai",
     "quote": "criminal charges could potentially arise based on the facts that have been found",
     "url": "https://mlq.ai/news/singapore-to-appoint-inspector-to-investigate-megaspeed-and-related-firms/",
     "about": "Singapore Senior Minister K. Shanmugam on Megaspeed"
    },
    {
     "source": "MLQ.ai",
     "quote": "We decided to appoint an inspector who will have full powers to go in and look at records",
     "url": "https://mlq.ai/news/singapore-to-appoint-inspector-to-investigate-megaspeed-and-related-firms/",
     "about": "Singapore Senior Minister K. Shanmugam speaking to 60 Minutes"
    },
    {
     "source": "MLQ.ai",
     "quote": "Megaspeed, which denies wrongdoing, says it \"conducts legitimate and lawful business\".",
     "url": "https://mlq.ai/news/singapore-to-appoint-inspector-to-investigate-megaspeed-and-related-firms/"
    }
   ],
   "derived": [
    "December 20: Dec. 20 in the MLQ.ai quote"
   ]
  },
  {
   "id": "sk-dec-chip-exports-dec20",
   "date": "2026-12-20",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Korea Customs Service figures show semiconductor exports for December 1 to 20 up 237.3% to $39.279 billion, a record for the period and 49.8% of the country's total exports of $78.858 billion.",
   "why": "Context, zero points. A national export total is a running trade figure, not one company's reported sales, so it stays at zero.",
   "gains": "Said by the Korea Customs Service, as reported by Seoul Economic Daily. Who gains when chips make up this much of one country's exports, and how much of the rise is price rather than volume?",
   "use": "Watch the next export reading for whether chip shipments keep rising or turn down.",
   "sources": [
    {
     "name": "Seoul Economic Daily",
     "date": "2026-12-21",
     "url": "https://en.sedaily.com/economy/2026/12/21/koreas-dec-1-20-exports-hit-record-789-billion-chips-498"
    }
   ],
   "quotes": [
    {
     "source": "Seoul Economic Daily",
     "quote": "Exports from Dec. 1 to 20 totaled $78.858 billion on a customs-clearance basis, up 83.5% from a year earlier, the Korea Customs Service said on Dec. 21.",
     "url": "https://en.sedaily.com/economy/2026/12/21/koreas-dec-1-20-exports-hit-record-789-billion-chips-498",
     "about": "South Korea's exports"
    },
    {
     "source": "Seoul Economic Daily",
     "quote": "By item, semiconductor exports jumped 237.3% to $39.279 billion, a record for the period. Their share of total exports was 49.8%, up 22.7 percentage points from a year earlier.",
     "url": "https://en.sedaily.com/economy/2026/12/21/koreas-dec-1-20-exports-hit-record-789-billion-chips-498",
     "about": "South Korea's semiconductor exports, Korea Customs Service"
    }
   ],
   "derived": [
    "December 1 to 20: Dec. 1 to 20 in the Seoul Economic Daily quote"
   ]
  },
  {
   "id": "micron-dec18-fall-on-beat",
   "date": "2026-12-18",
   "status": "scored",
   "rule": "goodnews",
   "size": "medium",
   "text": "Micron Technology shares closed at 806.37 dollars on Friday, December 18, down 6.22 percent from Thursday's close, after Micron reported record fiscal first-quarter revenue of 63.61 billion dollars, up from 13.64 billion dollars a year earlier.",
   "why": "An AI chip stock closing down right after reporting record sales fits the falls-on-good-news rule. A 6.22 percent fall is between 5 and 15 percent, so it is medium.",
   "gains": "Said by The Motley Fool from the December 18 close, with sales from Micron's report as relayed by Unite.AI. When sales are several times larger than a year earlier and the shares still fall, who is selling and what are they watching next?",
   "use": "Read a post-earnings fall alongside Micron's reported sales growth to see whether investors are questioning how long current memory margins can last.",
   "sources": [
    {
     "name": "The Motley Fool",
     "date": "2026-12-18",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/18/stock-market-today-dec-18-micron-stock-finds-its-footing-after-post-earnings-plunge-despite-record-results/"
    },
    {
     "name": "Unite.AI",
     "date": "2026-12-17",
     "url": "https://www.unite.ai/micron-posts-record-quarter-as-ai-demand-lifts-memory-sales/"
    }
   ],
   "quotes": [
    {
     "source": "The Motley Fool",
     "quote": "Micron Technology (NASDAQ: MU) shares closed Friday at $806.37, down 6.22% from Thursday's close despite recovering from an intraday decline of more than 11%.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/18/stock-market-today-dec-18-micron-stock-finds-its-footing-after-post-earnings-plunge-despite-record-results/"
    },
    {
     "source": "The Motley Fool",
     "quote": "The company delivered record fiscal first-quarter revenue of $63.6 billion, comfortably beating expectations",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/18/stock-market-today-dec-18-micron-stock-finds-its-footing-after-post-earnings-plunge-despite-record-results/",
     "about": "Micron Technology"
    },
    {
     "source": "Unite.AI",
     "quote": "Micron's fiscal first-quarter revenue reached $63.61 billion, up from $13.64 billion a year earlier, as its cloud and data-center businesses expanded sharply.",
     "url": "https://www.unite.ai/micron-posts-record-quarter-as-ai-demand-lifts-memory-sales/"
    }
   ],
   "rail": "Micron shares fell 6.22 percent to 806.37 dollars after record quarterly results",
   "derived": [
    "December 18: the Friday of the close in The Motley Fool recap dated Dec 18, 2026"
   ],
   "event": "micron-goodnews-2026-12"
  },
  {
   "id": "dec18-ai-market-bounce",
   "date": "2026-12-18",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On December 18, Anthropic shares finished at 155.07 dollars after a 12.78 percent one-day jump, pushing its market value past 2 trillion dollars ahead of its December 21 entry into the Nasdaq-100.",
   "why": "Context, zero points. Share prices moving up or down do not score. Bounces are listed beside falls so the feed tracks both directions.",
   "gains": "Said by 24/7 Wall St. from December 18 closing prices. Who gains from a sharp rally ahead of a major index entry, and how much of the move reflects mechanical fund buying?",
   "use": "Compare Anthropic's rally with Micron's same-day post-earnings fall to avoid reading one stock as the whole AI market.",
   "sources": [
    {
     "name": "24/7 Wall St.",
     "date": "2026-12-19",
     "url": "https://247wallst.com/investing/2026/12/19/anthropic-just-surpassed-2-trillion-in-market-value-and-is-19-billion-away-from-dethroning-elon-musks-spacex-heres-which-stock-has-the-edge/"
    }
   ],
   "quotes": [
    {
     "source": "24/7 Wall St.",
     "quote": "Anthropic Just Surpassed $2 Trillion in Market Value and Is $19 Billion Away From Dethroning Elon Musk's SpaceX",
     "url": "https://247wallst.com/investing/2026/12/19/anthropic-just-surpassed-2-trillion-in-market-value-and-is-19-billion-away-from-dethroning-elon-musks-spacex-heres-which-stock-has-the-edge/"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "On Dec. 18, the two newly public giants closed at almost the same price. Anthropic finished at $155.07 after a 12.78% one-day jump, and SpaceX closed at $154.00.",
     "url": "https://247wallst.com/investing/2026/12/19/anthropic-just-surpassed-2-trillion-in-market-value-and-is-19-billion-away-from-dethroning-elon-musks-spacex-heres-which-stock-has-the-edge/"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "Anthropic enters the Nasdaq-100 before trading opens on Dec. 21",
     "url": "https://247wallst.com/investing/2026/12/19/anthropic-just-surpassed-2-trillion-in-market-value-and-is-19-billion-away-from-dethroning-elon-musks-spacex-heres-which-stock-has-the-edge/"
    }
   ],
   "date_label": "Dec 18",
   "derived": [
    "December 18: Dec. 18 in the 24/7 Wall St. quote",
    "December 21: Dec. 21 in the 24/7 Wall St. quote"
   ],
   "kind": "bounce",
   "short": "Anthropic rose 12.78% to $155.07, topping $2 trillion"
  },
  {
   "id": "sharon-ai-brookfield-debt-dec18",
   "date": "2026-12-18",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Sharon AI announced on December 18, 2026 that its Australian subsidiary entered an agreement on December 17, 2026 with funds owned or controlled by Brookfield Infrastructure Group for up to 400 million dollars in senior secured, GPU-backed debt to finance AI infrastructure, including an 8,000-GPU Nvidia B300 cluster at a Sydney data center. A Form 8-K identifies Facility A as up to 150 million dollars available for 45 days and Facility B as up to 250 million dollars available for 12 months, in each case subject to conditions precedent, with unused commitments canceled when availability periods end.",
   "why": "Context, zero points. The filing sets conditional credit ceilings (up to 150 million and 250 million dollars) subject to conditions precedent rather than a confirmed drawn borrowing amount, so under the size rules it does not score yet. It is read on the loan-papers row, leaning closer.",
   "gains": "Said by Sharon AI in its December 18 announcement and Form 8-K, as reported by Unite.AI. Who gains when a private lender structures GPU-backed credit in conditional tranches, and who bears the loss if chip resale values fall?",
   "use": "Check subsequent filings to see how much of the 400 million dollar GPU-backed facility Sharon AI actually draws and on what interest terms.",
   "sources": [
    {
     "name": "Unite.AI",
     "date": "2026-12-18",
     "url": "https://www.unite.ai/sharon-ai-secures-up-to-400m-in-senior-secured-debt-for-gpu-deployment/"
    }
   ],
   "quotes": [
    {
     "source": "Unite.AI",
     "quote": "Sharon AI has secured up to US$400 million in senior secured, GPU-backed debt from Brookfield to finance AI infrastructure, and says the infrastructure for its 8,000-GPU NVIDIA B300 cluster has been deployed at a Sydney data center.",
     "url": "https://www.unite.ai/sharon-ai-secures-up-to-400m-in-senior-secured-debt-for-gpu-deployment/"
    },
    {
     "source": "Unite.AI",
     "quote": "SAI AU No. 2 Pty Ltd, an indirect wholly owned Australian subsidiary, entered the agreement on December 17, 2026 with funds owned or controlled by Brookfield Infrastructure Group.",
     "url": "https://www.unite.ai/sharon-ai-secures-up-to-400m-in-senior-secured-debt-for-gpu-deployment/",
     "about": "Sharon AI's Brookfield debt facility"
    },
    {
     "source": "Unite.AI",
     "quote": "A Form 8-K filed with the U.S. Securities and Exchange Commission identifies Facility A as up to US$150 million and Facility B as up to US$250 million.",
     "url": "https://www.unite.ai/sharon-ai-secures-up-to-400m-in-senior-secured-debt-for-gpu-deployment/",
     "about": "Sharon AI's Brookfield debt facility"
    },
    {
     "source": "Unite.AI",
     "quote": "Facility A can be drawn for 45 days from the agreement date and Facility B for 12 months, in each case subject to conditions precedent. Unused commitments are canceled when their availability periods end.",
     "url": "https://www.unite.ai/sharon-ai-secures-up-to-400m-in-senior-secured-debt-for-gpu-deployment/",
     "about": "Sharon AI's Brookfield debt facility"
    },
    {
     "source": "Unite.AI",
     "quote": "Brookfield is the sole lender for the company's second GPU-backed financing, announced on December 18, 2026.",
     "url": "https://www.unite.ai/sharon-ai-secures-up-to-400m-in-senior-secured-debt-for-gpu-deployment/",
     "about": "Sharon AI's Brookfield debt facility"
    }
   ],
   "short": "Sharon AI signed up to $400M GPU-backed debt line with Brookfield",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "pltr-glazer-plan-sale-dec17",
   "date": "2026-12-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Palantir Technologies Chief Financial Officer and Treasurer David A. Glazer exercised 9,000 vested Class A stock options at 4.72 dollars per share on December 17, 2026 and immediately sold all 9,000 shares on the open market at 187.12 dollars per share. His Form 4 submitted on December 21, 2026 states the transactions were carried out under a preexisting Rule 10b5-1 trading plan entered into on September 16, 2026.",
   "why": "Context, zero points. An insider sale executed under a preset trading plan adopted months earlier is routine and does not score.",
   "gains": "Said by David A. Glazer's Form 4 filing, as reported by Kalkine Media. Because a Rule 10b5-1 plan is set months before current market news, does this scheduled sale signal a new view on Palantir or routine option monetization?",
   "use": "Check the Rule 10b5-1 plan adoption date in insider filings before treating a scheduled executive sale as a fresh directional signal.",
   "sources": [
    {
     "name": "Kalkine Media",
     "date": "2026-12-21",
     "url": "https://kalkinemedia.com/news/world-news/palantir-cfo-david-glazer-executes-and-sells-9000-stock-options-on-december-17-2026"
    }
   ],
   "quotes": [
    {
     "source": "Kalkine Media",
     "quote": "On December 21, 2026, David A. Glazer, Chief Financial Officer and Treasurer of Palantir Technologies Inc., submitted a Form 4 disclosing the exercise of 9,000 employee stock options and the immediate sale of the resulting Class A Common Stock shares on December 17, 2026.",
     "url": "https://kalkinemedia.com/news/world-news/palantir-cfo-david-glazer-executes-and-sells-9000-stock-options-on-december-17-2026"
    },
    {
     "source": "Kalkine Media",
     "quote": "Glazer exercised 9,000 vested Class A Common Stock options at a $4.72 exercise price per share on December 17, 2026",
     "url": "https://kalkinemedia.com/news/world-news/palantir-cfo-david-glazer-executes-and-sells-9000-stock-options-on-december-17-2026"
    },
    {
     "source": "Kalkine Media",
     "quote": "All 9,000 shares obtained were sold immediately at $187.12 per share on the same day.",
     "url": "https://kalkinemedia.com/news/world-news/palantir-cfo-david-glazer-executes-and-sells-9000-stock-options-on-december-17-2026",
     "about": "David A. Glazer's December 17 sale of Palantir shares"
    },
    {
     "source": "Kalkine Media",
     "quote": "The filing clarifies that these transactions were \"part of a related series of transactions undertaken on December 17, 2026 pursuant to a preexisting Rule 10b5-1 trading plan,\" which was \"entered into on September 16, 2026\"",
     "url": "https://kalkinemedia.com/news/world-news/palantir-cfo-david-glazer-executes-and-sells-9000-stock-options-on-december-17-2026",
     "about": "David A. Glazer's December 17 Palantir Form 4 filing"
    }
   ],
   "date_label": "Dec 17",
   "short": "Palantir CFO sold 9,000 shares under preset 10b5-1 plan",
   "signal": "insiders",
   "lean": "none"
  },
  {
   "id": "micron-fy27-q1-sales-dec17",
   "date": "2026-12-17",
   "status": "scored",
   "rule": "orders",
   "size": "medium",
   "text": "Micron Technology reported fiscal first-quarter revenue of 63.61 billion dollars for the quarter ended December 3, 2026, up from 13.64 billion dollars a year earlier as its cloud and data-center businesses expanded.",
   "why": "A chip maker reporting sales growth in its own results for a completed quarter. The 49.97 billion dollar year-over-year rise is between 10 and 100 billion dollars, so it is medium (see the arithmetic).",
   "gains": "Said by Micron Technology, as relayed by Unite.AI. Who gains when a chip maker's sales rise this fast in one year, and can its buyers keep paying at this pace?",
   "use": "Read chip sales growth alongside the buyers' own borrowing to see whether the chips are paid for from customer sales or from debt.",
   "sources": [
    {
     "name": "Unite.AI",
     "date": "2026-12-17",
     "url": "https://www.unite.ai/micron-posts-record-quarter-as-ai-demand-lifts-memory-sales/"
    }
   ],
   "quotes": [
    {
     "source": "Unite.AI",
     "quote": "Micron's fiscal first-quarter revenue reached $63.61 billion, up from $13.64 billion a year earlier, as its cloud and data-center businesses expanded sharply.",
     "url": "https://www.unite.ai/micron-posts-record-quarter-as-ai-demand-lifts-memory-sales/"
    },
    {
     "source": "Unite.AI",
     "quote": "GAAP net income was $47.21 billion, or $41.19 per diluted share, for the quarter ended December 3, 2026; revenue and earnings per share surpassed the high ends of Micron's previous guidance ranges.",
     "url": "https://www.unite.ai/micron-posts-record-quarter-as-ai-demand-lifts-memory-sales/"
    }
   ],
   "rail": "Micron reported fiscal first-quarter sales of 63.61 billion dollars, up from 13.64 billion a year earlier",
   "derived": [
    "49.97 billion dollars: 63.61 billion minus 13.64 billion is 49.97 billion dollars, between 10 and 100 billion, so medium."
   ],
   "event": "micron-sales-2026-12"
  },
  {
   "id": "nvda-dec17-bounce",
   "date": "2026-12-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia shares closed up 11.90 percent at 137.95 dollars, while the Nasdaq Composite finished up 4.14 percent at 24,420.",
   "why": "Context, zero points. Prices moving up or down do not score. A bounce is listed the same way as a fall.",
   "gains": "Said by The Motley Fool in its end-of-day market recap. Who gains from a sharp single-day rebound in chip shares, and how durable is a one-day swing?",
   "use": "Log big up days right beside big down days so a single session's swing is not mistaken for a lasting trend.",
   "sources": [
    {
     "name": "The Motley Fool",
     "date": "2026-12-17",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/17/stock-market-today-dec-17-nvidia-jumps-on-renewed-ai-chip-demand-ahead-of-micron-earnings/"
    }
   ],
   "quotes": [
    {
     "source": "The Motley Fool",
     "quote": "Nvidia ... stock closed at $137.95, up 11.90%.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/17/stock-market-today-dec-17-nvidia-jumps-on-renewed-ai-chip-demand-ahead-of-micron-earnings/"
    },
    {
     "source": "The Motley Fool",
     "quote": "The Nasdaq Composite ... finished at 24,420, up 4.14%.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/17/stock-market-today-dec-17-nvidia-jumps-on-renewed-ai-chip-demand-ahead-of-micron-earnings/"
    }
   ],
   "date_label": "Dec 17",
   "kind": "bounce",
   "short": "Nvidia rose 11.90% and the Nasdaq finished up 4.14%"
  },
  {
   "id": "character-ai-sale-dec17",
   "date": "2026-12-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Minnesota Attorney General Keith Ellison announced that a bipartisan coalition of 48 attorneys general reached an agreement with Smirks & Pangs, the buyer of Character.AI's platform and assets in its bankruptcy sale, setting privacy and safety rules for roughly 21 million U.S. user accounts including 2.1 million minors.",
   "why": "Context, zero points. The release covers privacy and safety terms attached to the bankruptcy sale of an AI chatbot platform. No rule on the meter scores the terms of a sale, so it is listed at zero.",
   "gains": "Said by Minnesota Attorney General Keith Ellison in a press release. Who gains when state officials set privacy rules on the bankruptcy sale of an AI chatbot platform, and what happens to users' private conversations when an AI company is sold?",
   "use": "Keep the bankruptcy sale of a consumer AI chatbot platform separate from debt trouble at data center builders: they are different stories.",
   "sources": [
    {
     "name": "Minnesota Attorney General's Office",
     "date": "2026-12-17",
     "url": "https://www.ag.state.mn.us/Office/Communications/2026/12/17_CharacterAI.asp"
    }
   ],
   "quotes": [
    {
     "source": "Minnesota Attorney General's Office",
     "quote": "Minnesota Attorney General Keith Ellison announced today that he and a bipartisan coalition of 48 attorneys general have secured significant consumer privacy and artificial-intelligence safety protections as part of the bankruptcy sale of AI chatbot platform Character.AI.",
     "url": "https://www.ag.state.mn.us/Office/Communications/2026/12/17_CharacterAI.asp"
    },
    {
     "source": "Minnesota Attorney General's Office",
     "quote": "The agreement with Smirks & Pangs, the company acquiring Character.AI's platform and assets, resolves the coalition's objection to the potential sale of sensitive personal information and private conversations associated with approximately 21 million U.S. user accounts, including 2.1 million accounts registered to minors.",
     "url": "https://www.ag.state.mn.us/Office/Communications/2026/12/17_CharacterAI.asp"
    }
   ]
  },
  {
   "id": "broadcom-fy26-concentration-dec16",
   "date": "2026-12-16",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "In its fiscal 2026 Form 10-K filed with the Securities and Exchange Commission, Broadcom disclosed that aggregate sales through all channels to its top five end customers accounted for approximately 50 percent of revenue in fiscal 2026, up from 40 percent in fiscal 2025. Direct sales to one semiconductor solutions distributor accounted for 49 percent of revenue in fiscal 2026, up from 32 percent in fiscal 2025.",
   "why": "Context, zero points. Customer concentration disclosed in an annual filing does not fit a scoring rule, and Broadcom's fourth-quarter AI chip sales growth is already scored separately.",
   "gains": "Said by Broadcom in its fiscal 2026 Form 10-K filed with the Securities and Exchange Commission. Who carries more leverage when five end customers generate about 50 percent of a chip supplier's revenue?",
   "use": "Keep customer concentration in view alongside chip revenue growth: if one or two large AI buyers slow orders, the effect on a concentrated supplier is magnified.",
   "sources": [
    {
     "name": "SEC filing, Broadcom",
     "date": "2026-12-16",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000094/avgo-20261101.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Broadcom",
     "quote": "Direct sales to one semiconductor solutions customer, which is a distributor, accounted for 49% and 32% of our revenue for fiscal years 2026 and 2025, respectively. We believe aggregate sales through all channels to our top five end customers, the entity composition of which varied between periods, accounted for approximately 50% and 40% of our revenue for fiscal years 2026 and 2025, respectively.",
     "url": "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000094/avgo-20261101.htm",
     "about": "Broadcom Inc., Form 10-K for fiscal year 2026"
    }
   ],
   "derived": [
    "Form 10-K: Broadcom's annual report for fiscal 2026 filed December 16, 2026"
   ]
  },
  {
   "id": "terawulf-notes-priced-dec16",
   "date": "2026-12-16",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "TeraWulf subsidiary Raylan Finance LLC priced 5.25 billion dollars of 10.250 percent senior secured notes due in 2031 at an issue price of 97.500 percent to help finance its Justified Data Campus in Kentucky leased to Anthropic, with Anthropic contractually bearing part of the annual interest cost. The private offering is expected to close on December 28, 2026.",
   "why": "AI data center construction paid for with borrowed money, confirmed as priced debt in TeraWulf's December 16, 2026 announcement (updating the earlier offering notice, which stayed at zero). 5.25 billion dollars is under 10 billion, so it is small.",
   "gains": "Said by TeraWulf, reported by Securities.io. Who gains when a tenant contractually shares part of the annual interest cost on a landlord's data center bond, and what does the interest rate say about what lenders demanded?",
   "use": "Compare the 10.250 percent coupon and 97.500 percent issue price with earlier data center bonds to see how borrowing costs for AI sites are moving.",
   "sources": [
    {
     "name": "Securities.io",
     "date": "2026-12-16",
     "url": "https://www.securities.io/terawulfs-raylan-finance-prices-5-25b-senior-secured-notes/"
    }
   ],
   "quotes": [
    {
     "source": "Securities.io",
     "quote": "TeraWulf subsidiary Raylan Finance LLC has priced $5.25 billion of senior secured notes to help finance a Kentucky data center campus leased to Anthropic, with Anthropic contractually bearing part of the annual interest cost.",
     "url": "https://www.securities.io/terawulfs-raylan-finance-prices-5-25b-senior-secured-notes/"
    },
    {
     "source": "Securities.io",
     "quote": "The December 16, 2026 announcement sets the financing terms for the Justified Data Campus; TeraWulf expects the private offering to close on December 28, 2026, subject to market and other conditions.",
     "url": "https://www.securities.io/terawulfs-raylan-finance-prices-5-25b-senior-secured-notes/"
    },
    {
     "source": "Securities.io",
     "quote": "The 10.250% notes are due in 2031 and were priced at an issue price of 97.500%.",
     "url": "https://www.securities.io/terawulfs-raylan-finance-prices-5-25b-senior-secured-notes/"
    }
   ],
   "rail": "TeraWulf subsidiary priced 5.25 billion dollars of 10.250% notes due 2031 for an Anthropic AI campus",
   "event": "terawulf-notes-2026-12"
  },
  {
   "id": "anthropic-17b-chip-talks-dec16",
   "date": "2026-12-16",
   "status": "watching",
   "rule": "circular",
   "size": "medium",
   "text": "Startup Fortune, citing a December 16 Bloomberg report, reported that Goldman Sachs, Apollo Global Management and Blackstone are in talks on a financing of about 17 billion dollars for Anthropic to buy Nvidia chips.",
   "why": "Watching, zero points. The report cites Bloomberg on talks rather than a confirmed or closed financing agreement in Anthropic's or Nvidia's own name. If confirmed at 17 billion dollars, it would sit in the 10 to 100 billion dollar medium tier.",
   "gains": "Said by Bloomberg, summarized by Startup Fortune. Who gains when talks over about 17 billion dollars of financing for chips surface in the press before any terms are signed?",
   "use": "Wait for a signed filing or announcement from Anthropic or the lenders before counting reported financing talks as committed debt.",
   "sources": [
    {
     "name": "Startup Fortune (citing Bloomberg)",
     "date": "2026-12-16",
     "url": "https://startupfortune.com/anthropic-is-in-talks-to-borrow-17-billion-from-goldman-apollo-and-blackstone-for-nvidia-chips/"
    }
   ],
   "quotes": [
    {
     "source": "Startup Fortune (citing Bloomberg)",
     "quote": "Goldman Sachs, Apollo Global Management and Blackstone are in talks on a financing of about $17 billion for Anthropic to buy Nvidia chips, according to a December 16 Bloomberg report.",
     "url": "https://startupfortune.com/anthropic-is-in-talks-to-borrow-17-billion-from-goldman-apollo-and-blackstone-for-nvidia-chips/"
    }
   ]
  },
  {
   "id": "nvda-china-chips-halt-dec16",
   "date": "2026-12-16",
   "status": "watching",
   "rule": "chips",
   "size": "small",
   "text": "Silicon Republic, citing Reuters, reported that Nvidia is halting shipments to China of AI chips permitted under U.S. export controls, including the L20, RTX Pro 5000 and RTX Pro 6000D models.",
   "why": "Watching, zero points. The suspension was reported by Reuters without a public confirmation or dollar figure from Nvidia itself, so it waits at zero under the chip-orders rule.",
   "gains": "Said by Reuters, summarized by Silicon Republic. Who gains when a halt in China chip shipments is reported before the company speaks to it in its own name, and how much revenue is actually affected?",
   "use": "Wait for Nvidia's own filings or earnings disclosures to confirm whether export-compliant China chip sales were halted and what dollar impact followed.",
   "sources": [
    {
     "name": "Silicon Republic (citing Reuters)",
     "date": "2026-12-16",
     "url": "https://www.siliconrepublic.com/business/nvidia-reportedly-halts-more-ai-chip-sales-to-china"
    }
   ],
   "quotes": [
    {
     "source": "Silicon Republic (citing Reuters)",
     "quote": "Nvidia is reportedly halting AI chip shipments to China that it is permitted to sell under the US' strict export controls to the country.",
     "url": "https://www.siliconrepublic.com/business/nvidia-reportedly-halts-more-ai-chip-sales-to-china"
    },
    {
     "source": "Silicon Republic (citing Reuters)",
     "quote": "The latest suspended models include the L20, RTX Pro 5000 and RTX Pro 6000D products, according to Reuters, which was first to report the news yesterday (15 December).",
     "url": "https://www.siliconrepublic.com/business/nvidia-reportedly-halts-more-ai-chip-sales-to-china"
    }
   ],
   "date_label": "Reported Dec 16"
  },
  {
   "id": "toronto-hyperscale-pause-dec16",
   "date": "2026-12-16",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Toronto City Council voted to pause new large-scale data centers for one year, adopting an interim control bylaw barring land or building use for data processing where floor area exceeds 5,000 square meters in listed employment and industrial zones while planners rewrite rules. The motion cited power and water servicing demand, round-the-clock cooling noise and backup-generator air quality.",
   "why": "Context, zero points. A municipal land-use pause stops local building permits rather than reflecting an AI lab or cloud company cutting its own spending plan, the same way local permit halts in Europe wait at zero.",
   "gains": "Said by MLQ.ai, summarizing Toronto City Council's bylaw vote. Who gains when a major city pauses large data center permits for a year, and do planned AI builds simply move to neighboring jurisdictions?",
   "use": "Separate local permitting pauses from voluntary spending cuts by AI companies, while watching whether grid and municipal limits slow build schedules.",
   "sources": [
    {
     "name": "MLQ.ai",
     "date": "2026-12-16",
     "url": "https://mlq.ai/news/toronto-pauses-new-hyperscale-ai-data-centers-for-a-year/"
    }
   ],
   "quotes": [
    {
     "source": "MLQ.ai",
     "quote": "Toronto City Council has voted to pause new large-scale ... data centers for one year, adopting an interim control bylaw at its Dec. 9 and 10 meeting that stops the city from issuing building permits for the facilities while planners rewrite the rules for them",
     "url": "https://mlq.ai/news/toronto-pauses-new-hyperscale-ai-data-centers-for-a-year/"
    },
    {
     "source": "MLQ.ai",
     "quote": "The bylaw bars using land or buildings for data processing where the floor area exceeds 5,000 square meters (about 53,800 sq ft) in listed employment and industrial zones, and expires one year after enactment.",
     "url": "https://mlq.ai/news/toronto-pauses-new-hyperscale-ai-data-centers-for-a-year/"
    },
    {
     "source": "MLQ.ai",
     "quote": "The motion lists power and water servicing demand, round-the-clock cooling noise and backup-generator air quality as the land-use concerns behind the pause.",
     "url": "https://mlq.ai/news/toronto-pauses-new-hyperscale-ai-data-centers-for-a-year/",
     "about": "Toronto City Council data center pause"
    }
   ],
   "date_label": "Reported Dec 16"
  },
  {
   "id": "oracle-supplier-loan-dec15",
   "date": "2026-12-15",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "In its quarterly report for the second quarter of fiscal 2027, Oracle disclosed that it entered into a secured delayed-draw term loan credit agreement with a supplier providing aggregate commitments of up to 15.7 billion dollars. Borrowings may be drawn in separate tranches through March 29, 2029, and may only be used to fund specified equipment purchases for approved data center deployments and related transaction costs. Oracle said no borrowings were outstanding under the agreement as of November 30.",
   "why": "Context, zero points. The source gives a ceiling (up to), not a measured amount, and Oracle says nothing had been borrowed at the quarter's end. The meter sizes a fact on the change it reports, so a ceiling does not score. It is read on the supplier row, leaning closer, the same way as the guarantee totals disclosed in November.",
   "gains": "Said by Oracle in its quarterly filing with the Securities and Exchange Commission. Who gains when an equipment supplier finances its own buyer's data center purchases, and who carries the loss if demand slows before borrowings are repaid?",
   "use": "Check future quarterly filings to see how much of the supplier facility Oracle draws and how those borrowings sit beside its regular debt.",
   "sources": [
    {
     "name": "SEC filing, Oracle",
     "date": "2026-12-15",
     "url": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Oracle",
     "quote": "During the second quarter of fiscal 2027, we entered into a secured delayed draw term loan credit agreement with a supplier that provides for aggregate commitments of up to... 15.7 billion",
     "url": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm",
     "about": "Oracle's Supplier Credit Agreement"
    },
    {
     "source": "SEC filing, Oracle",
     "quote": "Borrowings may be drawn in separate tranches through March 29, 2029, subject to customary conditions.",
     "url": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm",
     "about": "Oracle's Supplier Credit Agreement"
    },
    {
     "source": "SEC filing, Oracle",
     "quote": "may only be used to fund specified equipment purchases for approved data center deployments and related transaction costs",
     "url": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm",
     "about": "Oracle's Supplier Credit Agreement"
    },
    {
     "source": "SEC filing, Oracle",
     "quote": "As of November 30, 2026, no borrowings were outstanding under the Supplier Credit Agreement.",
     "url": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526497485/orcl-20261130.htm"
    }
   ],
   "short": "Oracle got a supplier credit line of up to 15.7 billion",
   "signal": "vendor",
   "lean": "closer"
  },
  {
   "id": "nvda-teter-plan-sale-dec14",
   "date": "2026-12-14",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia executive vice president, general counsel and secretary Timothy S. Teter sold 30,463 shares through his family trust on December 14, 2026 across three tranches of 4,629, 16,700 and 9,134 shares at weighted average prices of 127.2796, 128.5293 and 129.1612 dollars. His Form 4 filing states the sales were made under a Rule 10b5-1 trading plan adopted on May 22, 2026.",
   "why": "Context, zero points. An insider sale executed under a trading plan adopted months in advance is routine and does not score.",
   "gains": "Said by Timothy S. Teter's Form 4 filing with the Securities and Exchange Commission. Because a trading plan is set months ahead of current news, did this sale reflect a new view or an automated schedule?",
   "use": "Check the Rule 10b5-1 adoption date in Form 4 footnotes before treating an executive stock sale as a fresh market signal.",
   "sources": [
    {
     "name": "SEC filing, Nvidia",
     "date": "2026-12-16",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Nvidia",
     "quote": "Teter Timothy S.",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml",
     "about": "Nvidia reporting officer"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "EVP, General Counsel and Sec",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml",
     "about": "Timothy S. Teter, Nvidia"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "The reported transaction was effected pursuant to a Rule 10b5-1 trading plan adopted by the Reporting Person on May 22, 2026.",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml",
     "about": "Timothy S. Teter's December 14 sales of Nvidia shares"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "2026-12-14 ... 4629 ... 127.2796",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml",
     "about": "First December 14 sale tranche by Timothy S. Teter's family trust"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "2026-12-14 ... 16700 ... 128.5293",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml",
     "about": "Second December 14 sale tranche by Timothy S. Teter's family trust"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "2026-12-14 ... 9134 ... 129.1612",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml",
     "about": "Third December 14 sale tranche by Timothy S. Teter's family trust"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "Reflects 30,463 shares transferred without consideration from the Reporting Person to The Horne Teter Family Living Trust",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000169684126000022/wk-form4_1797458686.xml",
     "about": "Timothy S. Teter's December 14 Nvidia Form 4 filing"
    }
   ],
   "date_label": "Dec 14",
   "derived": [
    "30,463 shares: 4,629 plus 16,700 plus 9,134 shares sold across three December 14 tranches",
    "Form 4: SEC insider transaction filing for Timothy S. Teter"
   ],
   "short": "Nvidia general counsel sold 30,463 shares under preset 10b5-1 plan",
   "signal": "insiders",
   "lean": "none"
  },
  {
   "id": "oracle-q2-fy27-results-dec14",
   "date": "2026-12-14",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Oracle reported fiscal second-quarter total revenue rose 38 percent from a year earlier to 22.1 billion dollars, with total cloud revenue up 80 percent to 14.3 billion dollars and cloud infrastructure revenue up 146 percent to 10.0 billion dollars. Remaining performance obligations rose 115 billion dollars from a year earlier to 638 billion dollars.",
   "why": "Context, zero points. As with Oracle's first-quarter results, the figure covers cloud infrastructure as a whole rather than sales from AI use alone, and remaining performance obligations are contracted future sales rather than reported sales.",
   "gains": "Said by Oracle in its quarterly earnings release furnished to the Securities and Exchange Commission. Who gains when contracted future obligations are placed beside quarterly revenue, and how quickly will the 638 billion dollar backlog turn into cash?",
   "use": "Keep reported quarterly cloud revenue of 14.3 billion dollars and contracted future obligations of 638 billion dollars in separate columns when reading cloud earnings.",
   "sources": [
    {
     "name": "SEC filing, Oracle",
     "date": "2026-12-14",
     "url": "https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Oracle",
     "quote": "Oracle Corporation (NYSE: ORCL) today announced Q2 FY27 results with strong revenue and profit growth. Total quarterly revenues increased 38% to $22.1 billion",
     "url": "https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm"
    },
    {
     "source": "SEC filing, Oracle",
     "quote": "Cloud revenues (IaaS + SaaS) increased 80% to $14.3 billion. Cloud Infrastructure (IaaS) grew 146% to $10.0 billion and Cloud Applications (SaaS) grew 10% to $4.3 billion.",
     "url": "https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm",
     "about": "Oracle Q2 FY27"
    },
    {
     "source": "SEC filing, Oracle",
     "quote": "Remaining Performance Obligations or RPO up $115 billion year-over-year to $638 billion.",
     "url": "https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm",
     "about": "Oracle Q2 FY27"
    }
   ]
  },
  {
   "id": "terawulf-notes-offering-dec14",
   "date": "2026-12-14",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "TeraWulf announced on December 14 that its subsidiary Raylan Finance LLC intends to offer 5.25 billion dollars of senior secured notes due 2031 to help finance construction and development of its Justified Data Campus in Hawesville, Kentucky, comprising three data center buildings under a 20-year lease with Anthropic.",
   "why": "Context, zero points. The 5.25 billion dollar bond offering is announced as an intended sale subject to market conditions rather than priced or closed debt. It is read on the loan-papers row, leaning closer.",
   "gains": "Said by TeraWulf in its press release filed with the Securities and Exchange Commission. Who gains from a secured bond sale tied to a single 20-year tenant lease, and what interest rate will buyers demand when the notes price?",
   "use": "Watch for the pricing filing to see the final size and interest rate of the 5.25 billion dollar notes once sold.",
   "sources": [
    {
     "name": "SEC filing, TeraWulf",
     "date": "2026-12-14",
     "url": "https://www.sec.gov/Archives/edgar/data/1083301/000162828026078720/tectonic-exx993pressrelease.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, TeraWulf",
     "quote": "December 14, 2026 -- TeraWulf Inc. (Nasdaq: WULF)... today announced that its subsidiary, Raylan Finance LLC (the \"Issuer\"), intends to offer, subject to market conditions and other factors, $5.25 billion aggregate principal amount of senior secured notes due 2031",
     "url": "https://www.sec.gov/Archives/edgar/data/1083301/000162828026078720/tectonic-exx993pressrelease.htm"
    },
    {
     "source": "SEC filing, TeraWulf",
     "quote": "The Issuer intends to use the net proceeds from the offering to finance a portion of the cost of the construction and development of TeraWulf's Justified Data Campus in Hawesville, Kentucky, comprising three data center buildings under a 20-year lease with Anthropic",
     "url": "https://www.sec.gov/Archives/edgar/data/1083301/000162828026078720/tectonic-exx993pressrelease.htm"
    }
   ],
   "short": "TeraWulf launched a 5.25 billion dollar AI campus bond sale",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "msft-busan-dc-stall-dec13",
   "date": "2026-12-13",
   "status": "watching",
   "rule": "cut",
   "size": "small",
   "text": "The Korea Economic Daily reported, citing unnamed industry and government sources, that Microsoft's planned 125-megawatt third AI data center in Busan, South Korea has not cleared the country's power grid impact assessment and that Microsoft is weighing shelving the expansion and redirecting investment to Japan or neighboring countries. Microsoft did not comment and has not announced a change to its Korea plans.",
   "why": "Watching, zero points. The report rests on unnamed industry and government sources, and Microsoft has not commented or confirmed any pause or relocation.",
   "gains": "Said by unnamed industry and government sources to the Korea Economic Daily, reported by MLQ.ai. Who gains from publicizing a grid-review bottleneck: local officials seeking policy changes, or developers pushing for faster power approvals?",
   "use": "Wait for a statement from Microsoft or South Korean grid authorities before counting a Busan relocation as a confirmed delay.",
   "sources": [
    {
     "name": "MLQ.ai (citing Korea Economic Daily)",
     "date": "2026-12-13",
     "url": "https://mlq.ai/news/microsoft-reportedly-weighs-japan-after-its-busan-ai-data-center-stalls/"
    }
   ],
   "quotes": [
    {
     "source": "MLQ.ai (citing Korea Economic Daily)",
     "quote": "Microsoft is considering shelving a planned AI data center expansion in Busan, South Korea, and redirecting the investment to Japan or other neighboring countries after the project failed to clear the country's power grid review, the Korea Economic Daily (Hankyung) reported on Dec. 13, citing unnamed industry and government sources",
     "url": "https://mlq.ai/news/microsoft-reportedly-weighs-japan-after-its-busan-ai-data-center-stalls/"
    },
    {
     "source": "MLQ.ai (citing Korea Economic Daily)",
     "quote": "The stalled project is a 125-megawatt third AI data center in the International Industrial Logistics City in Busan's Gangseo district.",
     "url": "https://mlq.ai/news/microsoft-reportedly-weighs-japan-after-its-busan-ai-data-center-stalls/",
     "about": "Microsoft's planned Busan AI data center expansion"
    },
    {
     "source": "MLQ.ai (citing Korea Economic Daily)",
     "quote": "Neither report included a comment from Microsoft, and the company has not announced any change to its Korea plans",
     "url": "https://mlq.ai/news/microsoft-reportedly-weighs-japan-after-its-busan-ai-data-center-stalls/"
    }
   ]
  },
  {
   "id": "huawei-ascend-1m-chips-dec12",
   "date": "2026-12-12",
   "status": "scored",
   "rule": "orders",
   "size": "small",
   "text": "Huawei Rotating Chairman Eric Xu reported at Huawei's 2026 Global Core Supplier Conference, published on its official Xinsheng Community channel, that full-year 2026 shipments of Huawei's Ascend AI computing products surpassed 1 million units, exceeding early-year expectations. Xu also cautioned that insufficient supply will remain the main limit on Huawei's development in the coming years.",
   "why": "Reported AI chip shipments exceeded expectations in Huawei's own name; no dollar figure is given for the chip sales rise, so under the size ladder it is small. Five-year targets and annual revenue estimates are not scored.",
   "gains": "Said by Huawei Rotating Chairman Eric Xu on Huawei's official Xinsheng Community channel, reported by MLQ.ai. Who gains from highlighting domestic AI chip volume at a supplier conference while warning of supply limits?",
   "use": "Read Huawei's Ascend volume alongside Nvidia and Broadcom results to track how much AI hardware demand is shifting to non-U.S. suppliers.",
   "sources": [
    {
     "name": "MLQ.ai (citing Huawei Xinsheng Community)",
     "date": "2026-12-12",
     "url": "https://mlq.ai/news/huawei-ascend-ai-chip-shipments-top-1-million-as-2026-revenue-heads-past-1-trillion-yuan/"
    }
   ],
   "quotes": [
    {
     "source": "MLQ.ai (citing Huawei Xinsheng Community)",
     "quote": "Huawei Technologies' full-year shipments of its Ascend artificial intelligence computing products surpassed 1 million units in 2026, exceeding early-year expectations",
     "url": "https://mlq.ai/news/huawei-ascend-ai-chip-shipments-top-1-million-as-2026-revenue-heads-past-1-trillion-yuan/"
    },
    {
     "source": "MLQ.ai (citing Huawei Xinsheng Community)",
     "quote": "In remarks from Huawei's 2026 Global Core Supplier Conference published on its official Xinsheng Community channel, Rotating Chairman Eric Xu (Xu Zhijun) said the company's results had \"withstood the harshest test\"",
     "url": "https://mlq.ai/news/huawei-ascend-ai-chip-shipments-top-1-million-as-2026-revenue-heads-past-1-trillion-yuan/"
    },
    {
     "source": "MLQ.ai (citing Huawei Xinsheng Community)",
     "quote": "Even at 1 million units, Xu warned that \"insufficient supply will remain the main shortcoming limiting Huawei's development in the coming years\"",
     "url": "https://mlq.ai/news/huawei-ascend-ai-chip-shipments-top-1-million-as-2026-revenue-heads-past-1-trillion-yuan/",
     "about": "Huawei Rotating Chairman Eric Xu on Ascend AI chips"
    }
   ],
   "rail": "Huawei reported 2026 Ascend AI chip shipments passed 1 million units",
   "event": "huawei-ascend-2026-12"
  },
  {
   "id": "openai-enterprise-miss-dec12",
   "date": "2026-12-12",
   "status": "watching",
   "rule": "miss",
   "size": "small",
   "text": "Following its earlier revenue-pacing report, The Wall Street Journal reported that OpenAI missed most of its November revenue targets, including a 42 percent shortfall on its enterprise product target, with corporate sales growing 1 percent month over month and consumer sales 6 percent. The report cited sharp spending drops at customers including GitHub, Jane Street and OpenRouter after the launch of GPT 6.2, while CEO Sam Altman acknowledged there was stuff people did not like about 6.2.",
   "why": "Watching, zero points. The revenue figures come from unnamed sources reported by The Wall Street Journal and measure internal targets rather than a company-reported year-over-year fall in sales.",
   "gains": "Said by unnamed sources to The Wall Street Journal, summarized by TechCrunch, with a product comment from OpenAI CEO Sam Altman. Who gains from detailing November enterprise target misses ahead of further funding rounds?",
   "use": "Compare leaked internal target misses with OpenAI's own audited revenue statements when they are released.",
   "sources": [
    {
     "name": "TechCrunch (citing WSJ)",
     "date": "2026-12-12",
     "url": "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/"
    }
   ],
   "quotes": [
    {
     "source": "TechCrunch (citing WSJ)",
     "quote": "OpenAI missed most of its revenue targets in November, and growth has slowed significantly from the summer and early fall, according to a report in the Wall Street Journal.",
     "url": "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/"
    },
    {
     "source": "TechCrunch (citing WSJ)",
     "quote": "For example, the WSJ says sales of OpenAI's enterprise product missed the company's revenue target by 42%.",
     "url": "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/"
    },
    {
     "source": "TechCrunch (citing WSJ)",
     "quote": "Overall, the company's sales to corporate customers only grew a reported 1% month-over-month, while its consumer business grew 6%. The WSJ also claims spending among key OpenAI customers like GitHub, Jane Street, and OpenRouter has fallen sharply.",
     "url": "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/",
     "about": "OpenAI"
    },
    {
     "source": "TechCrunch (citing WSJ)",
     "quote": "as well as a lackluster launch of GPT 6.2, prompting CEO Sam Altman to acknowledge, \"Clearly, there was stuff people didn't like about 6.2.\"",
     "url": "https://techcrunch.com/2026/12/12/openai-reportedly-sees-major-revenue-slowdown/",
     "about": "OpenAI CEO Sam Altman"
    }
   ]
  },
  {
   "id": "dimon-jpm-dc-deals-dec11",
   "date": "2026-12-11",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "JPMorgan Chase CEO Jamie Dimon said in a December 11 CNBC interview that the bank has walked away from a lot of data center deals it viewed as improperly structured, adding that someone would get hurt though the damage would not be systemic. The report noted the Federal Reserve's November Financial Stability Report put the largest US banks' exposure to tech firms, data center developers, financing vehicles and utilities at close to 1 trillion dollars, while JPMorgan holds 29 billion dollars of loans and commitments in the property category that includes data centers.",
   "why": "Context, zero points. A bank chief's remarks on turning down deals and a Federal Reserve exposure estimate sit on the loan-papers row rather than under a scored company event.",
   "gains": "Said by JPMorgan Chase CEO Jamie Dimon on CNBC, reported by TIKR.com. Who gains when the largest US bank publicly stresses that it walked away from aggressive data center loans during a bank-stock pullback?",
   "use": "Watch big-bank earnings in January for concrete numbers on data center loan books, credit reserves and terms.",
   "sources": [
    {
     "name": "TIKR.com",
     "date": "2026-12-13",
     "url": "https://www.tikr.com/blog/jamie-dimon-jpmorgan-has-walked-away-from-a-lot-of-data-center-deals-its-bank-stock-slump-looks-misplaced"
    }
   ],
   "quotes": [
    {
     "source": "TIKR.com",
     "quote": "The Fed's November Financial Stability Report put the largest US banks' exposure to tech firms, data center developers, related financing vehicles and utilities at close to $1 trillion.",
     "url": "https://www.tikr.com/blog/jamie-dimon-jpmorgan-has-walked-away-from-a-lot-of-data-center-deals-its-bank-stock-slump-looks-misplaced"
    },
    {
     "source": "TIKR.com",
     "quote": "CNBC's Karen Finerman asked Dimon about it in an interview that aired on Fast Money on Dec. 11. \"We've walked away from a lot of data center deals,\" he said, because the bank thought they were improperly done. Then he looked ahead, saying someone would get hurt but that the damage wouldn't be systemic.",
     "url": "https://www.tikr.com/blog/jamie-dimon-jpmorgan-has-walked-away-from-a-lot-of-data-center-deals-its-bank-stock-slump-looks-misplaced",
     "about": "JPMorgan Chase CEO Jamie Dimon"
    },
    {
     "source": "TIKR.com",
     "quote": "JPMorgan still has potential AI exposure through its private-credit financing and $29 billion of loans and commitments in the property category that includes data centers.",
     "url": "https://www.tikr.com/blog/jamie-dimon-jpmorgan-has-walked-away-from-a-lot-of-data-center-deals-its-bank-stock-slump-looks-misplaced"
    }
   ],
   "derived": [
    "December 11: Dec. 11 in the TIKR.com quote",
    "1 trillion dollars: $1 trillion in the TIKR.com quote",
    "29 billion dollars: $29 billion in the TIKR.com quote"
   ],
   "short": "Dimon says JPMorgan walked away from data center deals",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "nasdaq100-anthropic-coreweave-dec11",
   "date": "2026-12-11",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nasdaq Global Indexes announced late Friday that Anthropic will join the Nasdaq-100 Index before markets open on December 21 under its Fast Entry provisions, while AI cloud provider CoreWeave will be removed in the annual December reconstitution.",
   "why": "Context, zero points. An index reconstitution reflects market-value thresholds rather than one of the meter's scoring rules, and shows a public AI lab entering the index as a debt-heavy AI cloud operator exits.",
   "gains": "Said by Nasdaq Global Indexes, reported by Seeking Alpha via TradingView. Who gains from passive index-fund flows when a major index swaps one AI company for another?",
   "use": "Treat index additions and removals as mechanical fund flows, not a judgment on either company's balance sheet.",
   "sources": [
    {
     "name": "TradingView (Seeking Alpha)",
     "date": "2026-12-12",
     "url": "https://www.tradingview.com/news/seekingalpha:6e1eae398094b:0-anthropic-to-join-nasdaq-100-effective-dec-21-coreweave-to-exit/"
    }
   ],
   "quotes": [
    {
     "source": "TradingView (Seeking Alpha)",
     "quote": "Anthropic, PBC ANT is scheduled to join the Nasdaq-100 Index before the markets open on Dec. 21 alongside four other firms, while the neocloud provider CoreWeave CRWV is slated to exit, according to a statement from the Nasdaq Global Indexes late Friday.",
     "url": "https://www.tradingview.com/news/seekingalpha:6e1eae398094b:0-anthropic-to-join-nasdaq-100-effective-dec-21-coreweave-to-exit/"
    },
    {
     "source": "TradingView (Seeking Alpha)",
     "quote": "which are being removed as part of the index's annual reconstitution in December. Nasdaq-100, which tracks the performance of 100 of the largest non-financial firms listed on the Nasdaq Stock Market, was previously expected to add Anthropic ANT later this month in line with the Fast Entry provisions outlined in its Index Methodology.",
     "url": "https://www.tradingview.com/news/seekingalpha:6e1eae398094b:0-anthropic-to-join-nasdaq-100-effective-dec-21-coreweave-to-exit/",
     "about": "CoreWeave and other firms exiting the Nasdaq-100"
    }
   ],
   "derived": [
    "December 21: Dec. 21 in the quote"
   ]
  },
  {
   "id": "broadcom-chip-bounce-dec11",
   "date": "2026-12-11",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Broadcom closed up 8.7 percent at 350.80 dollars on December 11 after its quarterly results, while Nvidia rose 1.6 percent to 127.39 dollars and Qualcomm rose 2.4 percent to 155.65 dollars. The Nasdaq Composite gained 1.1 percent to 23,588 and the S&P 500 rose 0.3 percent to 7,066.",
   "why": "Context, zero points. Prices moving up or down do not score. A bounce is listed the same way as a fall.",
   "gains": "Said by The Motley Fool from December 11 closing prices. Who gains when chip shares rebound the day after a broad sell-off, and what changed in the underlying loans?",
   "use": "Read a rebound next to the prior day's fall and check whether borrowing terms moved with the share prices.",
   "sources": [
    {
     "name": "The Motley Fool",
     "date": "2026-12-11",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-broadcom-jumps-on-better-than-expected-fiscal-q4-results-and-raised-ai-guidance/"
    }
   ],
   "quotes": [
    {
     "source": "The Motley Fool",
     "quote": "Broadcom's revenue surge to $35.4 billion and a lifted dividend are drawing investors, today, Dec. 11, 2026.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-broadcom-jumps-on-better-than-expected-fiscal-q4-results-and-raised-ai-guidance/"
    },
    {
     "source": "The Motley Fool",
     "quote": "stock price closed at $350.80, up 8.7%.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-broadcom-jumps-on-better-than-expected-fiscal-q4-results-and-raised-ai-guidance/",
     "about": "Broadcom, December 11"
    },
    {
     "source": "The Motley Fool",
     "quote": "The S&P 500 (SNPINDEX: ^GSPC) rose 0.3% to 7,066, and the Nasdaq Composite (NASDAQINDEX: ^IXIC) gained 1.1% to 23,588.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-broadcom-jumps-on-better-than-expected-fiscal-q4-results-and-raised-ai-guidance/"
    },
    {
     "source": "The Motley Fool",
     "quote": "Among semiconductors and infrastructure software peers, Nvidia... closed at $127.39, up 1.6%, and Qualcomm... closed at $155.65, up 2.4%.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-today-dec-11-broadcom-jumps-on-better-than-expected-fiscal-q4-results-and-raised-ai-guidance/"
    }
   ],
   "kind": "bounce",
   "short": "Broadcom +8.7%, Nasdaq +1.1%, Nvidia +1.6% on Dec 11"
  },
  {
   "id": "rowan-stampede-pause-dec11",
   "date": "2026-12-11",
   "status": "scored",
   "rule": "cut",
   "size": "small",
   "text": "Rowan Digital Infrastructure paused construction on its 400-megawatt Stampede data center in Temple, Texas, part of a planned 4.2 billion dollar campus. After ERCOT audited 252 large-load projects and cleared 234, Rowan CEO Charley Daitch told Bloomberg the reclassification left Rowan without certainty on when the site can connect at full capacity, and the company said it will hold construction until its complaint is resolved.",
   "why": "A named data center developer paused construction on a 4.2 billion dollar AI campus in its own name, which is under 10 billion dollars, so it is small.",
   "gains": "Said by Rowan Digital Infrastructure CEO Charley Daitch to Bloomberg, as reported by Tom's Hardware. Who gains from raising a public dispute over grid clearance: the developer seeking priority power, or the grid operator holding back load?",
   "use": "Track whether ERCOT clears the remaining 18 queued projects and whether power-grid delays keep pushing back data center schedules.",
   "sources": [
    {
     "name": "Tom's Hardware",
     "date": "2026-12-11",
     "url": "https://www.tomshardware.com/tech-industry/data-centers/400-megawatt-texas-ai-data-center-pauses-construction-amid-uncertainty-about-electrical-grid-connection-operator-complains-of-unfair-ercot-reclassification-following-governor-abbot-moratorium"
    }
   ],
   "quotes": [
    {
     "source": "Tom's Hardware",
     "quote": "Stampede, a 400-megawatt data center under construction in Temple, Texas, is currently facing a delay as its operator, Rowan Digital Infrastructure Pty, worries if power will be available in time for the project.",
     "url": "https://www.tomshardware.com/tech-industry/data-centers/400-megawatt-texas-ai-data-center-pauses-construction-amid-uncertainty-about-electrical-grid-connection-operator-complains-of-unfair-ercot-reclassification-following-governor-abbot-moratorium"
    },
    {
     "source": "Tom's Hardware",
     "quote": "The Temple data center is part of Rowan Digital's plan to build a $4.2-billion campus in Texas",
     "url": "https://www.tomshardware.com/tech-industry/data-centers/400-megawatt-texas-ai-data-center-pauses-construction-amid-uncertainty-about-electrical-grid-connection-operator-complains-of-unfair-ercot-reclassification-following-governor-abbot-moratorium"
    },
    {
     "source": "Tom's Hardware",
     "quote": "Out of the 252 proposed large facilities that it audited, only 234",
     "url": "https://www.tomshardware.com/tech-industry/data-centers/400-megawatt-texas-ai-data-center-pauses-construction-amid-uncertainty-about-electrical-grid-connection-operator-complains-of-unfair-ercot-reclassification-following-governor-abbot-moratorium",
     "about": "ERCOT's audit of large-load grid requests in Texas"
    },
    {
     "source": "Tom's Hardware",
     "quote": "The company says that it will hold construction until its complaint against the grid operator has been resolved.",
     "url": "https://www.tomshardware.com/tech-industry/data-centers/400-megawatt-texas-ai-data-center-pauses-construction-amid-uncertainty-about-electrical-grid-connection-operator-complains-of-unfair-ercot-reclassification-following-governor-abbot-moratorium",
     "about": "Rowan Digital Infrastructure"
    },
    {
     "source": "Tom's Hardware",
     "quote": "ERCOT's reclassification means Rowan no longer has certainty on when the project can connect to the grid at full capacity",
     "url": "https://www.tomshardware.com/tech-industry/data-centers/400-megawatt-texas-ai-data-center-pauses-construction-amid-uncertainty-about-electrical-grid-connection-operator-complains-of-unfair-ercot-reclassification-following-governor-abbot-moratorium",
     "about": "Rowan Digital CEO Charley Daitch, quoted via Bloomberg"
    }
   ],
   "rail": "Rowan paused its 400 MW Temple, Texas AI campus over grid timing",
   "derived": [
    "under 10 billion dollars: the small threshold in the meter's size ladder; 4.2 billion is below 10 billion",
    "remaining 18 queued projects: 252 audited minus 234 cleared equals 18"
   ],
   "event": "rowan-stampede-pause-2026-12"
  },
  {
   "id": "nvda-vera-rubin-leasing-dec11",
   "date": "2026-12-11",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "In notes prepared for a closed-door hearing before the U.S. House Intelligence Committee, Nvidia CEO Jensen Huang wrote that new compliance measures will shift Nvidia to effectively leasing rather than selling AI systems to regional cloud providers, starting with Vera Rubin. Under the model, Nvidia plans to supply complete integrated computer systems and retain ownership of them for their entire useful life.",
   "why": "Context, zero points. A planned compliance and leasing model described in congressional testimony is not a signed financing transaction or a reported sales change, so it stays at zero.",
   "gains": "Said by Nvidia CEO Jensen Huang in prepared congressional testimony, as reported by Tom's Hardware. Who gains if Nvidia keeps ownership of Vera Rubin systems leased to regional clouds, and who carries the depreciation risk if AI rental demand cools?",
   "use": "Watch Nvidia's upcoming financial filings to see whether retaining hardware ownership for regional clouds shifts chip sales onto Nvidia's own balance sheet.",
   "sources": [
    {
     "name": "Tom's Hardware",
     "date": "2026-12-11",
     "url": "https://www.tomshardware.com/tech-industry/big-tech/nvidia-to-tackle-chip-smuggling-by-leasing-advanced-ai-chips-to-regional-cloud-providers-rather-than-selling-them-end-to-end-compliance-business-model-means-nvidia-will-retain-ownership-of-chips-for-entire-useful-lifespan-starting-with-vera-rubin"
    }
   ],
   "quotes": [
    {
     "source": "Tom's Hardware",
     "quote": "In notes prepared by embattled CEO Jensen Huang for a closed-door hearing in front of the United States House Intelligence Committee, he wrote that new compliance measures will lead to a policy that means Nvidia will effectively lease, rather than sell, AI systems to regional cloud providers, starting with Vera Rubin.",
     "url": "https://www.tomshardware.com/tech-industry/big-tech/nvidia-to-tackle-chip-smuggling-by-leasing-advanced-ai-chips-to-regional-cloud-providers-rather-than-selling-them-end-to-end-compliance-business-model-means-nvidia-will-retain-ownership-of-chips-for-entire-useful-lifespan-starting-with-vera-rubin"
    },
    {
     "source": "Tom's Hardware",
     "quote": "Under this model, NVIDIA will supply complete, integrated computer systems and retain ownership of them for their entire useful life, giving us visibility into where every system is and who is using it.",
     "url": "https://www.tomshardware.com/tech-industry/big-tech/nvidia-to-tackle-chip-smuggling-by-leasing-advanced-ai-chips-to-regional-cloud-providers-rather-than-selling-them-end-to-end-compliance-business-model-means-nvidia-will-retain-ownership-of-chips-for-entire-useful-lifespan-starting-with-vera-rubin",
     "about": "Nvidia CEO Jensen Huang's prepared House Intelligence Committee remarks"
    }
   ]
  },
  {
   "id": "tsmc-nov-2026-sales-dec10",
   "date": "2026-12-10",
   "status": "scored",
   "rule": "orders",
   "size": "small",
   "text": "TSMC reported consolidated net revenue for November 2026 of approximately NT$561.91 billion, up 63.5 percent from November 2025 and down 4.3 percent from October 2026. Cumulative revenue from January through November 2026 reached NT$5,047.52 billion, up 45.3 percent from the same period in 2025.",
   "why": "Chip sales grew from a year earlier, reported by the maker in its own filing. Because the filing reports in New Taiwan dollars with no U.S. dollar rise stated, it is scored small.",
   "gains": "Said by TSMC in its Form 6-K filing with the Securities and Exchange Commission. Does a 63.5 percent year-over-year rise in monthly foundry sales show sustained end-user demand, or customers pulling orders ahead?",
   "use": "Compare monthly foundry sales growth with cloud and AI lab revenue growth to see whether end-customer demand keeps pace with chip shipments.",
   "sources": [
    {
     "name": "SEC filing, TSMC",
     "date": "2026-12-10",
     "url": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000870/tsm-revenue20261210.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, TSMC",
     "quote": "FORM 6-K",
     "url": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000870/tsm-revenue20261210.htm",
     "about": "TSMC's December 10, 2026 filing"
    },
    {
     "source": "SEC filing, TSMC",
     "quote": "revenue for November 2026 was approximately NT$561.91 billion, a decrease of 4.3 percent from October 2026 and an increase of 63.5 percent from November 2025.",
     "url": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000870/tsm-revenue20261210.htm",
     "about": "TSMC consolidated net revenue"
    },
    {
     "source": "SEC filing, TSMC",
     "quote": "Revenue for January through November 2026 totaled NT$5,047.52 billion, an increase of 45.3 percent compared to the same period in 2025.",
     "url": "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000870/tsm-revenue20261210.htm",
     "about": "TSMC consolidated net revenue"
    }
   ],
   "rail": "TSMC November sales rose 63.5 percent year over year to NT$561.91B",
   "event": "tsmc-nov-2026-sales-2026-12"
  },
  {
   "id": "ai-selloff-dec10",
   "date": "2026-12-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On December 10, the S&P 500 fell 2.91 percent to 7,047, the Nasdaq Composite fell 3.03 percent to 23,334, and the Dow Jones Industrial Average fell 3.13 percent to 49,149. The sell-off followed the Federal Reserve's 25-basis-point rate hike on December 9, November annual inflation at 3.7 percent, and Nscale's pause on a West Virginia data center for Anthropic.",
   "why": "Context, zero points. Share prices moving by themselves do not score, up or down.",
   "gains": "Said by The Motley Fool from December 10 closing prices. Who gains from a sharp one-day drop, and how much of the move came from higher rates versus AI spending news?",
   "use": "Separate broad interest-rate moves from company-specific AI news before drawing conclusions from a red day.",
   "sources": [
    {
     "name": "The Motley Fool",
     "date": "2026-12-10",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/"
    }
   ],
   "quotes": [
    {
     "source": "The Motley Fool",
     "quote": "Down 2.91% to 7,047, the S&P 500",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/"
    },
    {
     "source": "The Motley Fool",
     "quote": "while the Nasdaq Composite... tumbled 3.03% to 23,334 on AI spending concerns.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/"
    },
    {
     "source": "The Motley Fool",
     "quote": "The Dow Jones Industrial Average... also plunged, falling 3.13% to 49,149.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/"
    },
    {
     "source": "The Motley Fool",
     "quote": "The S&P 500 slumped Dec. 10, following the Federal Reserve's 25-basis-point hike on Dec. 9 and today's release of U.S. Consumer Price Index (CPI) data for November 2026, which showed annual inflation still elevated at 3.7%.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/"
    },
    {
     "source": "The Motley Fool",
     "quote": "Another factor weighing on markets was the announcement that Nvidia -backed data center builder Nscale paused work on a West Virginia site for Anthropic while seeking funding.",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/"
    }
   ],
   "kind": "drop",
   "short": "S&P 500 -2.91%, Nasdaq -3.03%, Dow -3.13% on Dec 10"
  },
  {
   "id": "cds-softbank-oracle-nvda-dec10",
   "date": "2026-12-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Bloomberg data charts shared by economist Mohamed El-Erian showed SoftBank's credit default swap spread rose from around 200 basis points to more than 600 basis points by December 2026. Over the same span, Oracle's five-year spread climbed from around 120-130 basis points to more than 400 basis points, and Nvidia's spread rose to approximately 150 basis points.",
   "why": "Context, zero points. The cost of insuring debt is a price, not a company event, so it sits on the insurance row with its direction.",
   "gains": "Said by IDNFinancials, reporting Bloomberg charts posted by Mohamed El-Erian. Who buys and sells credit protection on large tech borrowers, and do wider spreads reflect debt risk or hedging of stock positions?",
   "use": "Watch whether Oracle and SoftBank debt insurance spreads stay above 400 and 600 basis points as new AI bonds come to market.",
   "sources": [
    {
     "name": "IDNFinancials",
     "date": "2026-12-10",
     "url": "https://www.idnfinancials.com/news/72987/el-erian-highlights-widening-cds-spreads-among-tech-giants"
    }
   ],
   "quotes": [
    {
     "source": "IDNFinancials",
     "quote": "Between November 2025 and December 2026, SoftBank's CDS spread rose sharply from around 200 basis points (bps) to more than 600 bps.",
     "url": "https://www.idnfinancials.com/news/72987/el-erian-highlights-widening-cds-spreads-among-tech-giants"
    },
    {
     "source": "IDNFinancials",
     "quote": "Meanwhile, Nvidia's CDS spread also followed an upward trend, reaching approximately 150 bps towards the end of the period.",
     "url": "https://www.idnfinancials.com/news/72987/el-erian-highlights-widening-cds-spreads-among-tech-giants"
    },
    {
     "source": "IDNFinancials",
     "quote": "The second chart shows movements in Oracle's CDS spread for the five-year ORCLCP CDS USD SR 5Y D14 Corp instrument. This credit risk indicator increased from around 120-130 bps at the beginning of the period to more than 400 bps in December 2026.",
     "url": "https://www.idnfinancials.com/news/72987/el-erian-highlights-widening-cds-spreads-among-tech-giants"
    }
   ],
   "short": "SoftBank CDS tops 600 bps, Oracle 400 bps, Nvidia 150 bps",
   "signal": "insure",
   "lean": "closer"
  },
  {
   "id": "nvda-kress-plan-sale-dec10",
   "date": "2026-12-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia chief financial officer Colette Kress sold 7,451 shares on the open market on December 10 across three tranches of 861, 5,691 and 899 shares at weighted average prices of 130.84, 131.67 and 132.28 dollars. Her filing states the sales were made under a Rule 10b5-1 trading plan adopted on June 16, 2026.",
   "why": "Context, zero points. An insider sale made under a trading plan set months in advance is routine and does not score.",
   "gains": "Said by Colette Kress's Form 4 filing with the Securities and Exchange Commission. A plan is set before current news is known: did the selling come from a new choice or an automated schedule?",
   "use": "Check the Rule 10b5-1 checkbox and adoption date in Form 4 footnotes before treating an executive sale as a warning sign.",
   "sources": [
    {
     "name": "SEC filing, Nvidia",
     "date": "2026-12-11",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Nvidia",
     "quote": "FORM 4 UNITED STATES SECURITIES AND EXCHANGE COMMISSION",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml",
     "about": "Colette Kress's December 11, 2026 Nvidia filing"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "Kress Colette",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml",
     "about": "Nvidia reporting officer"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "EVP & Chief Financial Officer",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml",
     "about": "Colette Kress, Nvidia"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "The reported transaction was effected pursuant to a Rule 10b5-1 trading plan adopted by the Reporting Person on June 16, 2026.",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml",
     "about": "Colette Kress's December 10 sales of Nvidia shares"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "12/10/2026 S (3) 861 D $ 130.84",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml",
     "about": "Colette Kress's first December 10 sale tranche"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "12/10/2026 S (3) 5,691 D $ 131.67",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml",
     "about": "Colette Kress's second December 10 sale tranche"
    },
    {
     "source": "SEC filing, Nvidia",
     "quote": "12/10/2026 S (3) 899 D $ 132.28",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000158867026000018/xslF345X06/wk-form4_1797026684.xml",
     "about": "Colette Kress's third December 10 sale tranche"
    }
   ],
   "date_label": "Dec 10",
   "derived": [
    "7,451 shares: 861 plus 5,691 plus 899 shares sold across the three December 10 tranches"
   ],
   "short": "Nvidia CFO sold 7,451 shares under preset 10b5-1 plan",
   "signal": "insiders",
   "lean": "none"
  },
  {
   "id": "fitch-ai-contagion-report-dec9",
   "date": "2026-12-09",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Fitch Ratings published a December 9 special report titled AI Overbuild Credit Risk Contained for Now, but Contagion Risk Rising. Analysts Frederic Gits and Yee Man Chin said the AI build-out is a bigger threat to stock markets than to credit markets today, while off-balance-sheet guarantees and GPU-backed financing make industry debt harder to measure.",
   "why": "Context, zero points. This is a sector warning rather than a rating or outlook change on a named borrower.",
   "gains": "Said by Fitch Ratings analysts Frederic Gits and Yee Man Chin, as reported by Startup Fortune. Who gains from a warning on off-balance-sheet debt: bond buyers demanding higher terms, or a rating agency flagging risks ahead of time?",
   "use": "Watch whether Fitch follows this sector report with outlook or rating cuts on specific data center borrowers.",
   "sources": [
    {
     "name": "Startup Fortune",
     "date": "2026-12-10",
     "url": "https://startupfortune.com/fitch-warns-the-debt-behind-the-ai-boom-could-spread-losses-through-credit-markets/"
    }
   ],
   "quotes": [
    {
     "source": "Startup Fortune",
     "quote": "Fitch Ratings published a special report on December 9 titled \"AI Overbuild Credit Risk Contained for Now, but Contagion Risk Rising,\" written by analysts Frederic Gits and Yee Man Chin.",
     "url": "https://startupfortune.com/fitch-warns-the-debt-behind-the-ai-boom-could-spread-losses-through-credit-markets/"
    },
    {
     "source": "Startup Fortune",
     "quote": "Fitch says the AI buildout is a bigger threat to stock markets than to the credit system today.",
     "url": "https://startupfortune.com/fitch-warns-the-debt-behind-the-ai-boom-could-spread-losses-through-credit-markets/"
    },
    {
     "source": "Startup Fortune",
     "quote": "Fitch points to the growing use of off-balance-sheet guarantees and GPU-backed financing.",
     "url": "https://startupfortune.com/fitch-warns-the-debt-behind-the-ai-boom-could-spread-losses-through-credit-markets/"
    },
    {
     "source": "Startup Fortune",
     "quote": "Fitch says this makes it harder to measure how much debt the industry is really carrying",
     "url": "https://startupfortune.com/fitch-warns-the-debt-behind-the-ai-boom-could-spread-losses-through-credit-markets/",
     "about": "off-balance-sheet guarantees and GPU-backed financing"
    }
   ],
   "short": "Fitch: AI credit risk contained, contagion risk rising",
   "signal": "ratings",
   "lean": "closer"
  },
  {
   "id": "blackrock-private-credit-dec9",
   "date": "2026-12-09",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "BlackRock chief financial officer Martin Small said private credit is outperforming most other segments of the fixed income market despite redemption pressures. Speaking at the Goldman Sachs US Financial Services Conference, Small said institutional investors kept committing capital to closed-end direct lending funds at record levels and BlackRock had not seen evidence of widespread defaults.",
   "why": "Context, zero points. An executive's statement on credit conditions is not an early debt repayment or missed payment by an AI borrower, so it sits on the payments row leaning further.",
   "gains": "Said by BlackRock CFO Martin Small, reported by Private Equity Wire citing Reuters. Who gains from calming private credit nerves: a major asset manager raising direct-lending funds, or borrowers relying on private loans?",
   "use": "Weigh reassurances from large lenders alongside actual default and redemption numbers across private credit funds.",
   "sources": [
    {
     "name": "Private Equity Wire",
     "date": "2026-12-09",
     "url": "https://privateequitywire.com/news/blackrock-cfo-says-private-credit-outperforming-despite-redemption-pressures"
    }
   ],
   "quotes": [
    {
     "source": "Private Equity Wire",
     "quote": "BlackRock Chief Financial Officer Martin Small has said private credit is outperforming most other segments of the fixed income market despite ongoing redemption pressures across the industry, according to a report by Reuters.",
     "url": "https://privateequitywire.com/news/blackrock-cfo-says-private-credit-outperforming-despite-redemption-pressures"
    },
    {
     "source": "Private Equity Wire",
     "quote": "Small said institutional investors continued to commit capital to closed-end direct lending funds at record levels, adding that BlackRock had not seen evidence of widespread defaults across the asset class.",
     "url": "https://privateequitywire.com/news/blackrock-cfo-says-private-credit-outperforming-despite-redemption-pressures"
    }
   ],
   "short": "BlackRock CFO: no widespread defaults in private credit",
   "signal": "paying",
   "lean": "further"
  },
  {
   "id": "broadcom-q4-ai-chips-dec9",
   "date": "2026-12-09",
   "status": "scored",
   "rule": "orders",
   "size": "medium",
   "text": "Broadcom reported 22.3 billion dollars in AI chip sales for its fourth quarter, up 245 percent from a year earlier, a rise of about 15.8 billion dollars. Total quarterly revenue reached 35.44 billion dollars, up 97 percent from a year earlier. Broadcom also said it expects first quarter fiscal 2027 revenue to double from the prior year to 38.7 billion dollars.",
   "why": "A chip maker reporting its own AI chip sales rising in its own name. Working back from the stated 245 percent growth, the rise is about 15.8 billion dollars, between 10 and 100 billion, so it is medium. The 38.7 billion dollar forecast for next quarter is not scored: a forecast is not a fact yet.",
   "gains": "Said by Broadcom chief executive Hock Tan and in Broadcom's fourth-quarter results, as reported by SiliconANGLE. Who gains when a chip maker's surging sales are read as proof of lasting demand, and are its customers' own AI sales growing as fast?",
   "use": "Set Broadcom's 22.3 billion dollar AI chip quarter beside what its hyperscaler buyers report in AI revenue and borrowing.",
   "sources": [
    {
     "name": "SiliconANGLE",
     "date": "2026-12-09",
     "url": "https://siliconangle.com/2026/12/09/its-business-as-usual-for-broadcom-as-ai-chip-sales-surge-245-driving-another-earnings-and-revenue-beat/"
    }
   ],
   "quotes": [
    {
     "source": "SiliconANGLE",
     "quote": "revealed that sales of those AI chips specifically soared 245% compared to a year earlier, accounting for $22.3 billion of the company's overall sales",
     "url": "https://siliconangle.com/2026/12/09/its-business-as-usual-for-broadcom-as-ai-chip-sales-surge-245-driving-another-earnings-and-revenue-beat/",
     "about": "Broadcom chief executive Hock Tan, on Q4 AI chip sales"
    },
    {
     "source": "SiliconANGLE",
     "quote": "Revenue for the period leapt 97% from a year earlier to $35.44 billion, edging past analysts' $34.88 billion consensus estimate.",
     "url": "https://siliconangle.com/2026/12/09/its-business-as-usual-for-broadcom-as-ai-chip-sales-surge-245-driving-another-earnings-and-revenue-beat/",
     "about": "Broadcom's fourth-quarter revenue"
    },
    {
     "source": "SiliconANGLE",
     "quote": "For the first quarter of fiscal 2027, the chipmaker said it expects its revenue to double from the prior year to $38.7 billion",
     "url": "https://siliconangle.com/2026/12/09/its-business-as-usual-for-broadcom-as-ai-chip-sales-surge-245-driving-another-earnings-and-revenue-beat/",
     "about": "Broadcom"
    }
   ],
   "rail": "Broadcom's AI chip sales reached 22.3 billion dollars, up 245 percent in a year",
   "derived": [
    "about 15.8 billion rise: 22.3 billion divided by 3.45 is about 6.5 billion a year earlier, and 22.3 minus 6.5 is about 15.8 billion"
   ],
   "event": "broadcom-ai-chips-2026-12"
  },
  {
   "id": "nscale-monarch-pause-dec9",
   "date": "2026-12-09",
   "status": "scored",
   "rule": "cut",
   "size": "small",
   "text": "AI cloud developer Nscale announced a managed ramp-down and temporary pause in construction at its Monarch Compute Campus in Mason County, West Virginia, saying full project financing is not yet secured and current market conditions are causing it to take more time. A company spokesperson said construction is expected to resume after financing closes in the first quarter of 2027.",
   "why": "An AI cloud and data center company delaying a build-out commitment in its own name because financing is not yet in place. No dollar figure for the paused construction is given in Nscale's statement, so it is small.",
   "gains": "Said by Nscale in a statement reported by West Virginia MetroNews. Who gains when a developer frames a financing halt as a managed ramp-down, and what happens to tenant timelines if financing slips past the first quarter of 2027?",
   "use": "Watch whether Nscale closes project financing in the first quarter of 2027 or whether other debt-funded campuses pause for the same reason.",
   "sources": [
    {
     "name": "West Virginia MetroNews",
     "date": "2026-12-09",
     "url": "https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/"
    }
   ],
   "quotes": [
    {
     "source": "West Virginia MetroNews",
     "quote": "Nscale, which is building a sprawling campus for data centers in Mason County, has announced a temporary pause in construction as it seeks to secure financing for the Monarch Compute Campus",
     "url": "https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/"
    },
    {
     "source": "West Virginia MetroNews",
     "quote": "As of today, we are beginning a managed ramp-down of work at the Monarch Compute Campus, with work expected to temporarily pause as we address project financing.",
     "url": "https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/",
     "about": "Nscale's statement on December 9, 2026"
    },
    {
     "source": "West Virginia MetroNews",
     "quote": "full financing for Monarch is not yet secured, and current market conditions are causing it to take more time.",
     "url": "https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/",
     "about": "Nscale's statement"
    },
    {
     "source": "West Virginia MetroNews",
     "quote": "will resume and accelerate after the project financing is closed, which is expected to be in the first quarter of 2027.",
     "url": "https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/",
     "about": "Nscale spokesperson, on Monarch Compute Campus construction"
    }
   ],
   "rail": "Nscale paused work at its West Virginia AI data center campus over financing delays",
   "event": "nscale-monarch-pause-2026-12"
  },
  {
   "id": "adobe-ai-first-revenue-dec9",
   "date": "2026-12-09",
   "status": "scored",
   "rule": "revenue",
   "size": "small",
   "text": "Adobe reported in its fiscal 2026 results that AI-first revenue more than tripled year over year to over 450 million dollars. Total fourth-quarter revenue was 6.87 billion dollars, up 11 percent year over year.",
   "why": "A software company reporting rising sales from people and businesses paying to use AI in its own filing. Over 450 million dollars is under 10 billion, so the rise is small.",
   "gains": "Said by Adobe in its fourth-quarter earnings release filed with the Securities and Exchange Commission. Who gains from highlighting AI-first sales alongside total quarterly revenue, and how big a share of the business is AI today?",
   "use": "Compare the 450 million dollar AI-first line with Adobe's 6.87 billion dollar quarter to see both the growth rate and the current size.",
   "sources": [
    {
     "name": "SEC filing, Adobe",
     "date": "2026-12-09",
     "url": "https://www.sec.gov/Archives/edgar/data/796343/000079634326000177/adbeex991q426.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Adobe",
     "quote": "FY26 AI-first revenue more than triples year over year to over $450 million.",
     "url": "https://www.sec.gov/Archives/edgar/data/796343/000079634326000177/adbeex991q426.htm",
     "about": "Adobe"
    },
    {
     "source": "SEC filing, Adobe",
     "quote": "Adobe achieved record revenue of $6.87 billion in its fourth quarter of FY2026, which represents 11% year-over-year growth, or 10% in constant currency.",
     "url": "https://www.sec.gov/Archives/edgar/data/796343/000079634326000177/adbeex991q426.htm"
    }
   ],
   "rail": "Adobe reported FY26 AI-first revenue more than tripled to over 450 million dollars",
   "event": "adobe-ai-first-revenue-2026-12"
  },
  {
   "id": "nvda-delayed-10q-controls-dec9",
   "date": "2026-12-09",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "In its delayed quarterly report filed December 9, Nvidia said its disclosure controls and procedures were not effective due to material weaknesses in internal control over financial reporting, and warned that potential fines and penalties tied to its review of certain Taiwan deliveries of controlled products are reasonably possible and could be material. A separate filing disclosed that chief executive Jensen Huang forfeited unvested equity awards valued at about 189 million dollars upon his November resignation and agreed to a 1 dollar annual base salary after his reinstatement.",
   "why": "Context, zero points. Internal control weaknesses, possible export-compliance fines, and executive pay changes are governance and regulatory disclosures rather than a scoring rule on the meter.",
   "gains": "Said by Nvidia in its quarterly report and current report filed with the Securities and Exchange Commission. Who carries the risk while export-control reviews remain open, and what will it take to satisfy auditors and rating agencies?",
   "use": "Read the controls and export-compliance notes in Nvidia's filing yourself, and watch S&P's CreditWatch review.",
   "sources": [
    {
     "name": "SEC filing, Nvidia 10-Q",
     "date": "2026-12-09",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm"
    },
    {
     "name": "SEC filing, Nvidia 8-K",
     "date": "2026-12-07",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/nvda-20261207.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Nvidia 10-Q",
     "quote": "our Chief Executive Officer and our Chief Financial Officer have concluded that our disclosure controls and procedures (as defined in Rule 13a-15(e) under the Exchange Act) were not effective... due to the material weaknesses in our internal control over financial reporting, as previously disclosed in our Form 12b-25, filed with the SEC on December 4, 2026, and as described below.",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm",
     "about": "Nvidia"
    },
    {
     "source": "SEC filing, Nvidia 10-Q",
     "quote": "We continue to review certain Taiwan deliveries of controlled products involving one customer to ensure compliance with U.S. export rules and regulations. If we have violated applicable export control rules and regulations with respect to these deliveries, we will self-report and could be subject to fines and penalties. We believe potential fines and penalties related to this export control compliance matter are reasonably possible and could be material.",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm",
     "about": "Nvidia"
    },
    {
     "source": "SEC filing, Nvidia 8-K",
     "quote": "Upon his resignation, Mr. Huang forfeited all equity awards that were unvested, valued at approximately $189 million based on the Company's closing stock price on November 11, 2026, assuming maximum achievement of associated corporate performance goals.",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/nvda-20261207.htm",
     "about": "Nvidia chief executive Jensen Huang"
    },
    {
     "source": "SEC filing, Nvidia 8-K",
     "quote": "After Mr. Huang's reinstatement as the Company's President and Chief Executive Officer, the Committee determined, and Mr. Huang agreed, to reduce his annual base salary to $1",
     "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000100/nvda-20261207.htm",
     "about": "Nvidia chief executive Jensen Huang"
    }
   ],
   "derived": [
    "December 9: filing date of Nvidia's Form 10-Q; 1 dollar: $1 in the Form 8-K quote"
   ]
  },
  {
   "id": "applied-digital-notes-dec8",
   "date": "2026-12-08",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "Applied Digital announced on December 8 that its subsidiary APLD ComputeCo 4 priced 1.49 billion dollars of 8.500 percent senior secured notes due 2031 at an issue price of 95.607 percent. Proceeds are designated to build a 150 megawatt data center at its Delta Forge 1 AI campus in Boyce, Louisiana, leased to a Meta Platforms subsidiary, and to repay a November 20 secured bridge loan.",
   "why": "AI data center construction paid for with borrowed money, confirmed in the company's own SEC filing: 1.49 billion dollars is under 10 billion, so it is small.",
   "gains": "Said by Applied Digital in its filing with the Securities and Exchange Commission. Who carries the risk when an AI campus is funded with secured notes sold below face value?",
   "use": "Note both the 8.500 percent coupon and the 95.607 percent issue price: selling below face value lifts the effective cost of borrowing.",
   "sources": [
    {
     "name": "SEC filing, Applied Digital",
     "date": "2026-12-08",
     "url": "https://www.sec.gov/Archives/edgar/data/1144879/000149315226055870/form8-k.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Applied Digital",
     "quote": "On December 8, 2026, Applied Digital Corporation, a Nevada corporation (the \"Company\"), issued a press release announcing that APLD ComputeCo 4 LLC (\"APLD ComputeCo 4\"), its subsidiary, priced its offering of $1.49 billion aggregate principal amount of 8.500% senior secured notes due 2031 (the \"Notes\") at an issue price of 95.607% (the \"Offering\").",
     "url": "https://www.sec.gov/Archives/edgar/data/1144879/000149315226055870/form8-k.htm"
    },
    {
     "source": "SEC filing, Applied Digital",
     "quote": "APLD ComputeCo 4 intends to use the net proceeds from the Offering to (i) fund the development and construction of a 150 MW (critical IT load) data center building at Delta Forge 1, the Company's AI Factory campus in Boyce, Louisiana currently leased to a subsidiary of Meta Platforms, Inc., (ii) repay in full the aggregate principal balance, if any, plus any accrued interest under the secured bridge loan facility entered into on November 20, 2026",
     "url": "https://www.sec.gov/Archives/edgar/data/1144879/000149315226055870/form8-k.htm"
    }
   ],
   "rail": "Applied Digital unit priced 1.49 billion dollars of 8.500 percent AI data center notes",
   "derived": [
    "150 megawatt: 150 MW in the filing"
   ],
   "event": "applied-digital-notes-2026-12"
  },
  {
   "id": "coreweave-ddtl-financing-dec7",
   "date": "2026-12-07",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "CoreWeave announced on December 7 that it priced a 4.3 billion dollar delayed draw term loan facility at SOFR plus 300 basis points, backed by contracted customer workloads and supporting HPC infrastructure, as part of more than 9.5 billion dollars in parent- and asset-level capital initiatives to fund its existing backlog through 2027. The package also included a 3 billion dollar equity and warrant offering purchased by Jane Street, about 650 million dollars raised via its at-the-market equity program in the fourth quarter, and more than 1.5 billion dollars expected from an incremental customer prepayment.",
   "why": "AI cloud infrastructure funded with a new 4.3 billion dollar term loan facility, stated in CoreWeave's own press release: the borrowed debt portion of 4.3 billion dollars is under 10 billion, so it is small.",
   "gains": "Said by CoreWeave in its own press release. Who carries the risk when equity, customer prepayments and a 4.3 billion dollar term loan are bundled together?",
   "use": "Separate the 4.3 billion dollar debt facility from the equity and prepayments, and check the SOFR plus 300 basis points rate against CoreWeave's unsecured bond yields.",
   "sources": [
    {
     "name": "CoreWeave press release",
     "date": "2026-12-07",
     "url": "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx"
    }
   ],
   "quotes": [
    {
     "source": "CoreWeave press release",
     "quote": "December 7, 2026 Latest Transactions to Deliver More than $9.5 billion of Parent- and Asset-Level Capital",
     "url": "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx",
     "about": "CoreWeave financing announcement"
    },
    {
     "source": "CoreWeave press release",
     "quote": "Earlier today, CoreWeave announced the pricing of a $3 billion equity offering through the sale of 7 million shares of Class A common stock and 43 million pre-funded warrants at a price of $60 per share and 50 million detachable warrants with an exercise price of $95 per share... The securities offered will be purchased from the underwriters by Jane Street.",
     "url": "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx"
    },
    {
     "source": "CoreWeave press release",
     "quote": "In addition, CoreWeave received approximately $650 million of proceeds from using a portion of its ATM program in Q4 2026 and expects to receive more than $1.5 billion in an incremental customer prepayment.",
     "url": "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx"
    },
    {
     "source": "CoreWeave press release",
     "quote": "As a result of these successful capital initiatives, CoreWeave has satisfied its expected parent-level capital requirements to fund its backlog through 2027.",
     "url": "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx"
    },
    {
     "source": "CoreWeave press release",
     "quote": "Separately, CoreWeave recently priced a $4.3 billion delayed draw term loan facility (DDTL 4.5 Facility) at SOFR + 300 basis points, reflecting strong investor demand. Backed by contracted customer workloads and the HPC infrastructure that supports them, the DDTL 4.5 Facility reflects CoreWeave's proven approach to financing infrastructure investments against customer commitments.",
     "url": "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Advances-Financing-Strategy-to-Fund-Existing-Backlog-Through-2027/default.aspx"
    }
   ],
   "rail": "CoreWeave priced a 4.3 billion dollar delayed draw term loan for AI cloud build-out",
   "derived": [
    "under 10 billion: the small threshold in the meter's size ladder; 4.3 billion is below 10 billion",
    "4.3 billion dollar: $4.3 billion in the release",
    "9.5 billion dollars: $9.5 billion in the release",
    "3 billion dollar: $3 billion in the release",
    "650 million dollars: $650 million in the release",
    "1.5 billion dollars: $1.5 billion in the release",
    "fourth quarter: Q4 2026 in the release",
    "SOFR plus 300 basis points: SOFR + 300 basis points in the release"
   ],
   "event": "coreweave-ddtl-2026-12"
  },
  {
   "id": "equinix-senior-notes-dec7",
   "date": "2026-12-07",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Equinix Europe 2 Financing Corporation LLC offered 750 million dollars of 6.300 percent senior notes due 2034, guaranteed by Equinix, Inc., to fund acquisitions, development opportunities, working capital and refinancing of upcoming maturities.",
   "why": "Context, zero points. The prospectus lists general corporate purposes and refinancing existing debt alongside development, without tying the bond specifically to an AI data center build-out, so it is read on the loan-papers row rather than scored under the debt rule.",
   "gains": "Said by Equinix in its prospectus supplement filed with the Securities and Exchange Commission. Who gains when a data center landlord borrows to roll over debt and fund expansion?",
   "use": "Compare an investment-grade data center landlord's 6.300 percent borrowing rate with what higher-risk AI builders pay.",
   "sources": [
    {
     "name": "SEC filing, Equinix",
     "date": "2026-12-07",
     "url": "https://www.sec.gov/Archives/edgar/data/1101239/000110465926135586/tm2630906-2_424b2.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Equinix",
     "quote": "Equinix Europe 2 Financing Corporation LLC (the \"Issuer\"), a Delaware limited liability company that is an indirect, wholly-owned subsidiary of Equinix, Inc. (the \"Parent\"), is offering $750,000,000 aggregate principal amount of 6.300% Senior Notes due 2034 (the \"notes\").",
     "url": "https://www.sec.gov/Archives/edgar/data/1101239/000110465926135586/tm2630906-2_424b2.htm"
    },
    {
     "source": "SEC filing, Equinix",
     "quote": "The date of this prospectus supplement is December 7, 2026.",
     "url": "https://www.sec.gov/Archives/edgar/data/1101239/000110465926135586/tm2630906-2_424b2.htm",
     "about": "Equinix Europe 2 Financing Corporation LLC senior notes offering"
    },
    {
     "source": "SEC filing, Equinix",
     "quote": "We intend to use the net proceeds from this offering to fund the acquisition of additional properties or businesses, fund development opportunities, and to provide for working capital and other general corporate purposes, including but not limited to refinancing upcoming maturities and for repayment of existing borrowings.",
     "url": "https://www.sec.gov/Archives/edgar/data/1101239/000110465926135586/tm2630906-2_424b2.htm",
     "about": "Equinix Europe 2 Financing Corporation LLC"
    }
   ],
   "derived": [
    "750 million dollars: $750,000,000 in the prospectus supplement"
   ],
   "short": "Equinix unit offered 750 million dollars of 6.300 percent notes",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "openai-q4-revenue-target-dec4",
   "date": "2026-12-04",
   "status": "watching",
   "rule": "miss",
   "size": "small",
   "text": "The Wall Street Journal, citing unnamed sources familiar with the situation, reported that OpenAI's annual revenue run rate stood at 50 billion dollars in late November, roughly flat from two months earlier and nearly 20 percent below its fourth-quarter target. OpenAI told the Journal it ended the third quarter with more than 130 billion dollars on its balance sheet.",
   "why": "Watching, zero points. The report rests on unnamed sources and describes missing an internal target rather than a company-reported fall in year-over-year sales.",
   "gains": "Said by unnamed sources to The Wall Street Journal, summarized by ForkLog, with a balance-sheet response from OpenAI. Who gains from leaking internal revenue pacing: rivals, short sellers, or investors negotiating terms?",
   "use": "Wait for OpenAI's own reported numbers or audited filings before counting leaked run-rate figures as a confirmed sales drop.",
   "sources": [
    {
     "name": "ForkLog (citing WSJ)",
     "date": "2026-12-04",
     "url": "https://forklog.com/en/wsj-openai-misses-revenue-forecast-by-20/"
    }
   ],
   "quotes": [
    {
     "source": "ForkLog (citing WSJ)",
     "quote": "OpenAI’s annual revenue run rate stood at $50 billion in late November, nearly 20% below its fourth-quarter target, The Wall Street Journal reported, citing people familiar with the situation.",
     "url": "https://forklog.com/en/wsj-openai-misses-revenue-forecast-by-20/"
    },
    {
     "source": "ForkLog (citing WSJ)",
     "quote": "The figure was roughly unchanged from two months earlier, the sources said.",
     "url": "https://forklog.com/en/wsj-openai-misses-revenue-forecast-by-20/",
     "about": "OpenAI's annual revenue run rate"
    },
    {
     "source": "ForkLog (citing WSJ)",
     "quote": "OpenAI told the Journal it had more than $130 billion on its balance sheet at the end of the third quarter, an amount it considers sufficient for long-term planning.",
     "url": "https://forklog.com/en/wsj-openai-misses-revenue-forecast-by-20/"
    }
   ]
  },
  {
   "id": "c3ai-q2-revenue-fall-dec2",
   "date": "2026-12-02",
   "status": "scored",
   "rule": "miss",
   "size": "small",
   "text": "Enterprise AI software company C3.ai reported fiscal second-quarter total revenue of 53.2 million dollars, down about 29.1 percent or 21.9 million dollars from 75.1 million dollars a year earlier, and withdrew its previously issued full-year fiscal 2027 guidance.",
   "why": "Reported sales from people and businesses paying to use AI software fell from a year earlier, confirmed in the company's own filing. The drop of about 21.9 million dollars is under 10 billion, so it is small.",
   "gains": "Said by C3.ai in its fiscal second-quarter earnings release filed with the Securities and Exchange Commission. Who gains from putting a steep revenue drop down to a business-model transition, and will customers return under the new pricing?",
   "use": "Hold enterprise AI software results beside chipmaker growth: chip demand and end-customer software sales do not always move together.",
   "sources": [
    {
     "name": "SEC filing, C3.ai",
     "date": "2026-12-02",
     "url": "https://www.sec.gov/Archives/edgar/data/1577526/000157752626000186/ex991-fy27xq2earnings.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, C3.ai",
     "quote": "Total Revenue was $53.2 million.",
     "url": "https://www.sec.gov/Archives/edgar/data/1577526/000157752626000186/ex991-fy27xq2earnings.htm",
     "about": "C3.ai, fiscal second quarter 2027"
    },
    {
     "source": "SEC filing, C3.ai",
     "quote": "in thousands ... Total revenue ... 53,245 ... 75,147",
     "url": "https://www.sec.gov/Archives/edgar/data/1577526/000157752626000186/ex991-fy27xq2earnings.htm",
     "about": "C3.ai total revenue in thousands of dollars, three months ended October 31, 2026 versus October 31, 2025"
    },
    {
     "source": "SEC filing, C3.ai",
     "quote": "Due to the Company's transition to a new business model based on C3 Code and the resulting reduced near-term predictability of financial results, the Company is withdrawing its previously-issued guidance for full-year fiscal 2027.",
     "url": "https://www.sec.gov/Archives/edgar/data/1577526/000157752626000186/ex991-fy27xq2earnings.htm",
     "about": "C3.ai"
    }
   ],
   "rail": "C3.ai quarterly revenue fell about 29.1 percent to 53.2 million dollars and full-year guidance was withdrawn",
   "derived": [
    "75.1 million, 21.9 million fall, about 29.1 percent: table figures in thousands are 53,245 versus 75,147 a year earlier, down 21,902 thousand (about 21.9 million dollars, or 29.1 percent)"
   ],
   "event": "c3ai-q2-fy27-revenue-2026-12"
  },
  {
   "id": "amazon-convertible-notes-dec1",
   "date": "2026-12-01",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Amazon announced on December 1 the pricing of 13.0 billion dollars of 0.75 percent convertible senior notes due 2030, with an initial purchasers option for up to an additional 2.0 billion dollars and expected net proceeds of about 12.96 billion dollars. Amazon said it intends to use about 1,385 million dollars for capped call transactions and the remainder for general corporate purposes including debt repayment, acquisitions, investments, working capital and capital expenditures.",
   "why": "Context, zero points. As with Equinix's offering, Amazon's release designates proceeds for general corporate purposes including debt repayment, acquisitions and capital expenditures without tying the notes specifically to AI data center construction, so it sits on the loan-papers row rather than scoring under the debt rule.",
   "gains": "Said by Amazon in its own press release. Who carries the upside and who carries the risk when 13.0 billion dollars is borrowed at 0.75 percent in convertible notes?",
   "use": "Compare Amazon's 0.75 percent convertible coupon with the higher interest rates smaller AI infrastructure borrowers pay.",
   "sources": [
    {
     "name": "Amazon press release",
     "date": "2026-12-01",
     "url": "https://press.aboutamazon.com/2026/12/amazon-com-inc-announces-pricing-of-13-billion-0-75-convertible-senior-notes"
    }
   ],
   "quotes": [
    {
     "source": "Amazon press release",
     "quote": "Amazon.com, Inc. (NASDAQ:AMZN) today announced the pricing of its private offering of $13.0 billion aggregate principal amount of 0.75% Convertible Senior Notes due 2030",
     "url": "https://press.aboutamazon.com/2026/12/amazon-com-inc-announces-pricing-of-13-billion-0-75-convertible-senior-notes",
     "about": "Amazon December 1, 2026 convertible notes pricing"
    },
    {
     "source": "Amazon press release",
     "quote": "December 01, 2026 Amazon.com, Inc. Announces Pricing of $13 Billion 0.75% Convertible Senior Notes",
     "url": "https://press.aboutamazon.com/2026/12/amazon-com-inc-announces-pricing-of-13-billion-0-75-convertible-senior-notes"
    },
    {
     "source": "Amazon press release",
     "quote": "Amazon has also granted to the initial purchasers of the notes an option to purchase, for settlement within a 13-day period beginning on, and including, the date on which the notes are first issued, up to an additional $2.0 billion aggregate principal amount of the notes.",
     "url": "https://press.aboutamazon.com/2026/12/amazon-com-inc-announces-pricing-of-13-billion-0-75-convertible-senior-notes"
    },
    {
     "source": "Amazon press release",
     "quote": "Amazon expects the net proceeds from the offering of the notes to be approximately $12.96 billion",
     "url": "https://press.aboutamazon.com/2026/12/amazon-com-inc-announces-pricing-of-13-billion-0-75-convertible-senior-notes"
    },
    {
     "source": "Amazon press release",
     "quote": "Amazon intends to use approximately $1,385 million of the net proceeds from the offering to pay the cost of the capped call transactions",
     "url": "https://press.aboutamazon.com/2026/12/amazon-com-inc-announces-pricing-of-13-billion-0-75-convertible-senior-notes"
    },
    {
     "source": "Amazon press release",
     "quote": "Amazon intends to use the remainder of the net proceeds from the offering for general corporate purposes, which may include, but are not limited to, repayment of debt, acquisitions, investments, working capital, investments in its subsidiaries, and capital expenditures.",
     "url": "https://press.aboutamazon.com/2026/12/amazon-com-inc-announces-pricing-of-13-billion-0-75-convertible-senior-notes"
    }
   ],
   "derived": [
    "December 1: December 01, 2026 in the release",
    "13.0 billion dollars: $13.0 billion in the release",
    "0.75 percent: 0.75% in the release",
    "2.0 billion dollars: $2.0 billion in the release",
    "12.96 billion dollars: $12.96 billion in the release",
    "1,385 million dollars: $1,385 million in the release"
   ],
   "short": "Amazon priced 13 billion dollars of 0.75% convertible notes",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "marvell-q3-datacenter-dec1",
   "date": "2026-12-01",
   "status": "scored",
   "rule": "orders",
   "size": "small",
   "text": "Marvell Technology reported record fiscal third-quarter revenue of 3.155 billion dollars, up 52 percent year over year, led by data center chip sales that grew 75 percent to 2,650.4 million dollars from 1,517.9 million dollars a year earlier, a rise of about 1.13 billion dollars.",
   "why": "A chip maker reporting its own data center chip sales rising in its SEC filing. The rise of about 1.13 billion dollars is under 10 billion, so it is small.",
   "gains": "Said by Marvell Technology in its third-quarter earnings release filed with the Securities and Exchange Commission. Who gains from strong custom-chip and optical-networking growth, and how concentrated is it among a few cloud buyers?",
   "use": "Check whether data center chip growth holds up across both GPU makers and custom-silicon suppliers like Broadcom and Marvell.",
   "sources": [
    {
     "name": "SEC filing, Marvell Technology",
     "date": "2026-12-01",
     "url": "https://www.sec.gov/Archives/edgar/data/1835632/000110465926133339/tm2630963d1_ex99-1.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Marvell Technology",
     "quote": "Marvell delivered record third-quarter fiscal 2027 revenue of $3.155 billion, up 52% year over year, driven by continued strong demand across our Data Center portfolio, where revenue growth accelerated to 75% year over year",
     "url": "https://www.sec.gov/Archives/edgar/data/1835632/000110465926133339/tm2630963d1_ex99-1.htm",
     "about": "Marvell chairman and chief executive Matt Murphy"
    },
    {
     "source": "SEC filing, Marvell Technology",
     "quote": "Data center ... 2,650.4 ... 1,517.9",
     "url": "https://www.sec.gov/Archives/edgar/data/1835632/000110465926133339/tm2630963d1_ex99-1.htm",
     "about": "Marvell's data center net revenue in millions of dollars, three months ended October 31, 2026 versus a year earlier"
    }
   ],
   "rail": "Marvell's data center chip revenue grew 75 percent to 2,650.4 million dollars",
   "derived": [
    "2,650.4 million, 1,517.9 million, about 1.13 billion rise: table values are in millions of dollars, 2,650.4 minus 1,517.9 is 1,132.5 million (about 1.13 billion dollars)"
   ],
   "event": "marvell-q3-datacenter-2026-12"
  },
  {
   "id": "google-farciennes-halt-nov29",
   "date": "2026-11-29",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Google halted work on an AI data centre at Farciennes, Belgium, after local officials said it was building without the right permit, saying it had stopped in line with the authorities' direction and pending more guidance. The site had a 2024 permit for a 1 billion euro air-cooled campus; a later permit for river-water cooling was refused, and Google's appeal is due to be heard on 7 January.",
   "why": "Context, zero points. The work was stopped on the authorities' direction over a permit, not by a change in Google's spending plan, and no amount or end date for the pause is given. When it is not clear a spending commitment was cut or delayed, it waits at zero.",
   "gains": "Said by Google's spokesperson to POLITICO, as reported by The Next Web. Who gains from the halt: local residents worried about water, the region that set the rules, or rival sites that can build sooner?",
   "use": "Watch the 7 January hearing. If Google later moves or drops the site in its own name, that would be a fact for the spending rule.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-11-29",
     "url": "https://thenextweb.com/news/google-reportedly-halts-its-belgian-data-centre-in-a-wallonia-permit-row"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "Google has stopped work on an AI data centre in Farciennes, Belgium, after local officials said it was building without the right permit.",
     "url": "https://thenextweb.com/news/google-reportedly-halts-its-belgian-data-centre-in-a-wallonia-permit-row"
    },
    {
     "source": "The Next Web",
     "quote": "We have halted works consistent with the direction from local authorities and pending additional guidance",
     "url": "https://thenextweb.com/news/google-reportedly-halts-its-belgian-data-centre-in-a-wallonia-permit-row",
     "about": "Google"
    },
    {
     "source": "The Next Web",
     "quote": "Google won a permit in 2024 for an €1bn data centre campus cooled by air.",
     "url": "https://thenextweb.com/news/google-reportedly-halts-its-belgian-data-centre-in-a-wallonia-permit-row"
    },
    {
     "source": "The Next Web",
     "quote": "Its appeal to Belgium's Council of State is due to be heard on 7 January",
     "url": "https://thenextweb.com/news/google-reportedly-halts-its-belgian-data-centre-in-a-wallonia-permit-row",
     "about": "Google"
    },
    {
     "source": "The Next Web",
     "quote": "The new plan had fewer buildings, cooled with water from the nearby River Sambre.",
     "url": "https://thenextweb.com/news/google-reportedly-halts-its-belgian-data-centre-in-a-wallonia-permit-row",
     "about": "Google's amended plan"
    }
   ],
   "short": "Google halted work on a Belgian AI data centre over a permit"
  },
  {
   "id": "nov27-best-week",
   "date": "2026-11-27",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On Friday, in a session cut short after Thanksgiving, the S&P 500 rose 1.6 percent to 7,297.49 and the Nasdaq 2.3 percent to 24,129.50. The S&P 500 gained 5.6 percent for the week, its best week since April 2025, a week after it had closed more than 10 percent below its record.",
   "why": "Context, zero points. Prices moving up or down do not score. A bounce is listed the same way as a fall.",
   "gains": "Said by the Associated Press from the day's closing numbers. Who gains when a sharp fall is followed by a sharp rise, and what changed in between?",
   "use": "Treat a big week up the way you treat a big week down: look for the cause, not the mood.",
   "sources": [
    {
     "name": "Associated Press (WSVN)",
     "date": "2026-11-27",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    }
   ],
   "quotes": [
    {
     "source": "Associated Press (WSVN)",
     "quote": "The S&P 500 index rose 1.6%.",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    },
    {
     "source": "Associated Press (WSVN)",
     "quote": "The benchmark index notched a gain of 5.6% for the week, its strongest since April of 2025.",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    },
    {
     "source": "Associated Press (WSVN)",
     "quote": "It also marks a sharp turnaround from last week, when the S&P 500 index slumped and finished more than 10% below its all-time high set last month.",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    },
    {
     "source": "Associated Press (WSVN)",
     "quote": "All told, the S&P 500 rose 114.71 points to 7,297.49. The Dow gained 591.99 points, or 1.2%, to 50,774.94, and the Nasdaq rose 543.70 points, or 2.3%, to 24,129.50.",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    },
    {
     "source": "Associated Press (WSVN)",
     "quote": "U.S. markets were closed on Thursday for Thanksgiving.",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    }
   ],
   "kind": "bounce",
   "short": "S&P 500 had its best week since April 2025"
  },
  {
   "id": "ant-first-week-nov27",
   "date": "2026-11-27",
   "status": "scored",
   "rule": "demand",
   "size": "medium",
   "text": "Anthropic's shares, sold at 83 dollars, closed the first full week of trading at 91.88 dollars after rising 11 percent on Friday, about 10.7 percent above the asking price and below the 115 dollar high of the first day.",
   "why": "New AI shares still above their asking price after a full week on the open market: about 10.7 percent above, so 5 to 15 percent is medium. The buyers are not named, the price is well off its first-day high, and a hot start can also mark a top.",
   "gains": "Said by the exchange's closing prices, as reported by the Associated Press. Who gains from a listing that holds its price: the company, its banks, its early holders? Does one week show lasting demand?",
   "use": "Keep the 83 dollar asking price in mind. If the shares fall below it later, that is worth noting as much as this.",
   "sources": [
    {
     "name": "Associated Press (WSVN)",
     "date": "2026-11-27",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    }
   ],
   "quotes": [
    {
     "source": "Associated Press (WSVN)",
     "quote": "Anthropic, which is the first major frontier lab to go public, rose 11% to $91.88. It remains above its IPO price of $83 per share, though it has eased back from reaching a high of $115 on its first day of trading last week.",
     "url": "https://wsvn.com/news/us-world/stocks-jumped-strongest-week-ever/"
    }
   ],
   "rail": "Anthropic's shares held above their 83 dollar asking price after a full week",
   "derived": [
    "about 10.7 percent above the asking price: 91.88 divided by 83 is 1.107"
   ],
   "event": "anthropic-listing-week-2026-11"
  },
  {
   "id": "coreweave-insure-nov25",
   "date": "2026-11-25",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The cost of insuring CoreWeave's debt for five years reached 1,314 basis points by November 25, about 13.1 percent of the amount insured each year; a separate reading put it at 1,407. CoreWeave had about 47.5 billion dollars of debt at the end of September, about 11 billion dollars of it due in 2027.",
   "why": "Context, zero points. The cost of insuring debt is a price, not a company event. It is listed because the insurance price rose again after easing earlier in the month.",
   "gains": "Said by TokenPost from market readings. Who sells this insurance and who buys it, and does a high price reflect worry about CoreWeave or bets placed against it?",
   "use": "Watch the 2027 repayments. The insurance price will tell you how sure lenders are that CoreWeave can roll them over.",
   "sources": [
    {
     "name": "TokenPost",
     "date": "2026-11-26",
     "url": "https://www.tokenpost.com/news/investing/63230"
    }
   ],
   "quotes": [
    {
     "source": "TokenPost",
     "quote": "CoreWeave's five-year credit-default swap spread reached 1,314 basis points by Nov. 25",
     "url": "https://www.tokenpost.com/news/investing/63230"
    },
    {
     "source": "TokenPost",
     "quote": "A separate market reading placed the spread at 1,407 basis points.",
     "url": "https://www.tokenpost.com/news/investing/63230",
     "about": "CoreWeave's five-year credit-default swap spread"
    },
    {
     "source": "TokenPost",
     "quote": "The company had about $47.5 billion in total debt as of Sept. 30, including about $11 billion in principal due in 2027.",
     "url": "https://www.tokenpost.com/news/investing/63230",
     "about": "CoreWeave"
    }
   ],
   "derived": [
    "about 13.1 percent a year: 100 basis points is one percentage point, so 1,314 basis points is 13.14 percentage points"
   ],
   "short": "CoreWeave debt insurance at 1,314 basis points by Nov 25",
   "signal": "insure",
   "lean": "closer"
  },
  {
   "id": "banks-sell-dc-loans-nov25",
   "date": "2026-11-25",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "ING offered about 500 million dollars of data center loans for sale, HSBC sold about 300 million dollars of a loan for a New Mexico project at prices in the mid-80s percent of face value, and Societe Generale sought buyers for 300 million dollars of loans tied to Oracle projects. Together about 1.1 billion dollars sold or offered.",
   "why": "Context, zero points. Banks selling loans is not a scoring rule, and the details rest on people familiar with the sales. The source says the discounts are a repricing of building risk, not proof that borrowers stopped paying.",
   "gains": "Said by people familiar with the sales, as reported by Roic and Crypto Briefing. Who buys a loan at a discount, and who gains when the original lender steps back?",
   "use": "Watch the price a loan sells for. Near face value means buyers trust the project; a deep discount means they are worried about it.",
   "sources": [
    {
     "name": "Roic",
     "date": "2026-11-25",
     "url": "https://www.roic.ai/news/banks-offload-ai-data-center-loans-as-construction-risks-mount-11-25-2026"
    },
    {
     "name": "Crypto Briefing",
     "date": "2026-11-25",
     "url": "https://cryptobriefing.com/banks-sell-ai-data-center-loans/"
    }
   ],
   "quotes": [
    {
     "source": "Roic",
     "quote": "ING has offered approximately $500 million in data center loans for sale",
     "url": "https://www.roic.ai/news/banks-offload-ai-data-center-loans-as-construction-risks-mount-11-25-2026"
    },
    {
     "source": "Roic",
     "quote": "according to people familiar with the matter",
     "url": "https://www.roic.ai/news/banks-offload-ai-data-center-loans-as-construction-risks-mount-11-25-2026"
    },
    {
     "source": "Roic",
     "quote": "HSBC sold roughly $300 million of an $18 billion construction-financing package for Project Jupiter at prices in the mid-80s percent of face value",
     "url": "https://www.roic.ai/news/banks-offload-ai-data-center-loans-as-construction-risks-mount-11-25-2026"
    },
    {
     "source": "Roic",
     "quote": "The three figures total approximately $1.1 billion of loans sold or offered",
     "url": "https://www.roic.ai/news/banks-offload-ai-data-center-loans-as-construction-risks-mount-11-25-2026"
    },
    {
     "source": "Roic",
     "quote": "The discounts reflect a repricing of construction risk rather than evidence that banks have stopped financing AI or that borrowers have defaulted.",
     "url": "https://www.roic.ai/news/banks-offload-ai-data-center-loans-as-construction-risks-mount-11-25-2026"
    },
    {
     "source": "Crypto Briefing",
     "quote": "Société Générale is trying to offload $300 million in loans linked to Oracle projects in Wisconsin and Texas.",
     "url": "https://cryptobriefing.com/banks-sell-ai-data-center-loans/"
    },
    {
     "source": "Crypto Briefing",
     "quote": "HSBC reportedly sold roughly $300 million of a separate loan tied to a New Mexico project, at a discount.",
     "url": "https://cryptobriefing.com/banks-sell-ai-data-center-loans/"
    }
   ],
   "short": "Banks offered about 1.1 billion of data center loans for sale",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "sp-nvda-creditwatch-nov25",
   "date": "2026-11-25",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "S&P put Nvidia's AA issuer and senior unsecured debt ratings on CreditWatch negative, with a possible cut of one notch within 90 days, and lowered its management and governance assessment to neutral from positive. Moody's kept its Aa1 rating and stable outlook the same day. Nvidia's shares closed at 149.30 dollars, down 3.91 percent.",
   "why": "Context, zero points. This was S&P's warning that it might cut Nvidia's rating. The cut came on December 22 and is scored there, so the warning and the cut count once, sized on the cut. It was scored as small until then. Moody's earlier outlook change is a separate event by a separate firm.",
   "gains": "Said by S&P Global Ratings, as reported by InvestingLive and FinanceFeeds. Moody's read the same week the other way. Who gains when two rating firms disagree, and what would settle it?",
   "use": "A watch is a rating firm saying it may move. Note the 90 day clock and watch for board changes that could head off a cut.",
   "sources": [
    {
     "name": "InvestingLive",
     "date": "2026-11-26",
     "url": "https://investinglive.com/stocks/s-p-puts-nvidia-s-aa-rating-on-watch-for-a-possible-cut-as-moody-s-holds-steady/"
    },
    {
     "name": "FinanceFeeds",
     "date": "2026-11-26",
     "url": "https://financefeeds.com/nvidia-shares-sp-creditwatch-negative/"
    }
   ],
   "quotes": [
    {
     "source": "InvestingLive",
     "quote": "S&P placed Nvidia's AA issuer and senior unsecured debt ratings on CreditWatch negative, with a possible downgrade within 90 days",
     "url": "https://investinglive.com/stocks/s-p-puts-nvidia-s-aa-rating-on-watch-for-a-possible-cut-as-moody-s-holds-steady/"
    },
    {
     "source": "InvestingLive",
     "quote": "It expects any cut to be limited to one notch",
     "url": "https://investinglive.com/stocks/s-p-puts-nvidia-s-aa-rating-on-watch-for-a-possible-cut-as-moody-s-holds-steady/",
     "about": "S&P Global Ratings"
    },
    {
     "source": "InvestingLive",
     "quote": "It lowered its management and governance assessment to neutral from positive",
     "url": "https://investinglive.com/stocks/s-p-puts-nvidia-s-aa-rating-on-watch-for-a-possible-cut-as-moody-s-holds-steady/",
     "about": "S&P Global Ratings, on Nvidia"
    },
    {
     "source": "InvestingLive",
     "quote": "Moody's kept its Aa1 rating and stable outlook on the same day",
     "url": "https://investinglive.com/stocks/s-p-puts-nvidia-s-aa-rating-on-watch-for-a-possible-cut-as-moody-s-holds-steady/"
    },
    {
     "source": "FinanceFeeds",
     "quote": "Nvidia shares closed at $149.30 on Wednesday, 25 November, down 3.91%, after S&P Global Ratings placed the chipmaker",
     "url": "https://financefeeds.com/nvidia-shares-sp-creditwatch-negative/"
    }
   ],
   "derived": [
    "December 22: the date of S&P's cut, in its own entry on this list"
   ],
   "short": "S&P put Nvidia's AA rating on watch for a possible cut",
   "signal": "ratings",
   "lean": "closer"
  },
  {
   "id": "adi-nov24-fall",
   "date": "2026-11-24",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Analog Devices fell 17.37 percent on Tuesday to close at 312.95 dollars, its worst day since May 1998, right after a quarter that beat on revenue and earnings. It gave a cautious outlook for its next quarter and plans for a sizeable rise in capital spending.",
   "why": "Context, zero points. Half of its sales are industrial, so it is not read as an AI stock here, and the outlook was cautious, so it is not a clean fall on good news. Prices alone do not score.",
   "gains": "Said by a markets writer on Yahoo Finance and by Simply Wall St, from the day's closing price and the company's results. Who gains from a big one-day fall in a chipmaker that beat its numbers?",
   "use": "When a company beats and still falls, read its outlook and spending plan: that is usually what the price is reacting to.",
   "sources": [
    {
     "name": "24/7 Wall St. (Yahoo Finance)",
     "date": "2026-11-25",
     "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-stock-just-had-132243496.html"
    },
    {
     "name": "Simply Wall St",
     "date": "2026-11-27",
     "url": "https://simplywall.st/stocks/us/semiconductors/nasdaq-adi/analog-devices/news/analog-devices-adi-shares-fell-17-in-their-steepest-drop-sin"
    }
   ],
   "quotes": [
    {
     "source": "24/7 Wall St. (Yahoo Finance)",
     "quote": "The stock fell 17.37% Tuesday and closed at $312.95.",
     "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-stock-just-had-132243496.html",
     "about": "Analog Devices"
    },
    {
     "source": "24/7 Wall St. (Yahoo Finance)",
     "quote": "That was its worst day since May 1998 in daily price history going back to 1980",
     "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-stock-just-had-132243496.html",
     "about": "Analog Devices"
    },
    {
     "source": "24/7 Wall St. (Yahoo Finance)",
     "quote": "The gap opened right after a quarter that beat on both revenue and earnings.",
     "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-stock-just-had-132243496.html",
     "about": "Analog Devices"
    },
    {
     "source": "24/7 Wall St. (Yahoo Finance)",
     "quote": "industrial makes up 50% of ADI's sales",
     "url": "https://finance.yahoo.com/markets/stocks/articles/analog-devices-stock-just-had-132243496.html"
    },
    {
     "source": "Simply Wall St",
     "quote": "then issued a cautious outlook for fiscal Q1",
     "url": "https://simplywall.st/stocks/us/semiconductors/nasdaq-adi/analog-devices/news/analog-devices-adi-shares-fell-17-in-their-steepest-drop-sin",
     "about": "Analog Devices"
    },
    {
     "source": "Simply Wall St",
     "quote": "plans for a sizeable increase in capital expenditures",
     "url": "https://simplywall.st/stocks/us/semiconductors/nasdaq-adi/analog-devices/news/analog-devices-adi-shares-fell-17-in-their-steepest-drop-sin",
     "about": "Analog Devices"
    }
   ],
   "kind": "drop",
   "short": "Analog Devices fell 17.37 percent, worst day since 1998"
  },
  {
   "id": "core-scientific-bridge-loan-nov23",
   "date": "2026-11-23",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "Core Scientific entered into a 1.125 billion dollar senior secured delayed-draw bridge credit agreement with lenders led by Morgan Stanley Senior Funding on November 23, drawing 925 million dollars at closing with 200.0 million dollars remaining available. The filing says proceeds may be used for data center asset development, and the loans carry term SOFR plus 3.50 percent a year.",
   "why": "AI data center spending paid for with borrowed money, confirmed in the company's own filing: 1.125 billion dollars in total commitments and 925 million dollars drawn, both under 10 billion, so it is small.",
   "gains": "Said by Core Scientific in its filing with the Securities and Exchange Commission. Who gains from a senior secured bridge loan: the builder keeping its sites moving, or the banks arranging the debt?",
   "use": "Compare the 3.50 percent margin above term SOFR with what larger cloud borrowers pay, and watch whether Core Scientific replaces this bridge loan with longer-term debt.",
   "sources": [
    {
     "name": "SEC filing, Core Scientific",
     "date": "2026-11-30",
     "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Core Scientific",
     "quote": "On November 23, 2026 (the \"Closing Date\"), Core Scientific, Inc. (the \"Company\") entered into a Delayed-Draw Bridge Credit Agreement",
     "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm"
    },
    {
     "source": "SEC filing, Core Scientific",
     "quote": "Morgan Stanley Senior Funding, Inc., as administrative agent and collateral agent",
     "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm",
     "about": "Core Scientific's bridge credit agreement"
    },
    {
     "source": "SEC filing, Core Scientific",
     "quote": "The Credit Agreement provides for a senior secured loan facility (the \"Term Loan Facility\") in an aggregate principal amount of $1.125 billion",
     "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm",
     "about": "Core Scientific"
    },
    {
     "source": "SEC filing, Core Scientific",
     "quote": "The Borrowers borrowed $925 million of the $1.125 billion initially available under the Credit Agreement on November 23, 2026, with the remaining $200.0 million available for draw subject to the satisfaction of specified conditions",
     "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm",
     "about": "Core Scientific's borrowing entities"
    },
    {
     "source": "SEC filing, Core Scientific",
     "quote": "Loans under the Term Loan Facility bear interest at a rate equal to term SOFR (subject to a 0% floor), plus an applicable margin of 3.50% per annum.",
     "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm",
     "about": "Core Scientific's bridge loan"
    },
    {
     "source": "SEC filing, Core Scientific",
     "quote": "Proceeds of loans under the Term Loan Facility may be used (a) for general corporate purposes related to the development of data center assets",
     "url": "https://www.sec.gov/Archives/edgar/data/1839341/000183934126000033/core-20261123.htm",
     "about": "Core Scientific's bridge loan"
    }
   ],
   "rail": "Core Scientific borrowed 925 million dollars under a 1.125 billion bridge loan",
   "event": "core-scientific-bridge-loan-2026-11"
  },
  {
   "id": "nvda-huang-back",
   "date": "2026-11-23",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia's board reinstated Jensen Huang as president and chief executive on Monday by a unanimous vote, and said its committee's investigation will run to its conclusion. At the close Nvidia was up 31.48 percent at 165.05 dollars, the S&P 500 up 4.73 percent at 7,237.17 and the Nasdaq composite up 6.51 percent. NBC notes Nvidia was still down 30 percent from its October 6 record high.",
   "why": "Context, zero points. A change at the top is not one of the scoring rules, and the price move that followed is a price. A bounce counts the same as a fall: nothing. The figures are the day's closing numbers from two end-of-day recaps.",
   "gains": "Said by Nvidia's board in its own release, with the closing prices from The Motley Fool and StockTitan and the record-high comparison from NBC News. The release says the vote was unanimous and the investigation continues. What changed since he resigned, and who gains from a fast return?",
   "use": "Treat a bounce the way you treat a fall. The investigation is still open, so wait for what it finds.",
   "sources": [
    {
     "name": "Nvidia",
     "date": "2026-11-23",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
    },
    {
     "name": "NBC News",
     "date": "2026-11-23",
     "url": "https://www.nbcnews.com/business/markets/stocks-rebound-ai-tech-selloff-nvidia-rcna610833"
    },
    {
     "name": "The Motley Fool",
     "date": "2026-11-23",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/11/23/stock-market-today-nov-23-nvidia-surges-31-adding-nearly-usd1-trillion-in-market-value-as-jensen-huang-reclaims-ceo-role/"
    },
    {
     "name": "The Motley Fool, market close",
     "date": "2026-11-23",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/11/23/stock-market-today-nov-23-markets-rebound-from-correction-on-ai-relief-rally/"
    },
    {
     "name": "StockTitan",
     "date": "2026-11-23",
     "url": "https://www.stocktitan.net/articles/stock-market-today-live-november-23-2026"
    }
   ],
   "quotes": [
    {
     "source": "Nvidia",
     "quote": "today announced that effective immediately, Jensen Huang has been reinstated as President and Chief Executive Officer and as a member of the Board.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
    },
    {
     "source": "Nvidia",
     "quote": "The Board of Directors voted unanimously to reinstate Mr. Huang",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
    },
    {
     "source": "Nvidia",
     "quote": "investigation will proceed to conclusion.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director",
     "about": "the board committee's investigation"
    },
    {
     "source": "NBC News",
     "quote": "Major U.S. stock indexes soared Monday to their best day since April 2025, as Wall Street cheered Jensen Huang’s return to Nvidia.",
     "url": "https://www.nbcnews.com/business/markets/stocks-rebound-ai-tech-selloff-nvidia-rcna610833"
    },
    {
     "source": "The Motley Fool",
     "quote": "staged a historic comeback on Monday, November 23, surging 31.48% to close at $165.05",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/11/23/stock-market-today-nov-23-nvidia-surges-31-adding-nearly-usd1-trillion-in-market-value-as-jensen-huang-reclaims-ceo-role/",
     "about": "Nvidia's shares"
    },
    {
     "source": "StockTitan",
     "quote": "The S&P 500 index itself closed at 7,237.17 at 4:00 p.m. ET, up 4.73% from Friday's close.",
     "url": "https://www.stocktitan.net/articles/stock-market-today-live-november-23-2026"
    },
    {
     "source": "The Motley Fool, market close",
     "quote": "surged 6.51% to 24,090",
     "url": "https://www.fool.com/coverage/stock-market-today/2026/11/23/stock-market-today-nov-23-markets-rebound-from-correction-on-ai-relief-rally/",
     "about": "the Nasdaq Composite on November 23"
    },
    {
     "source": "NBC News",
     "quote": "Even with the day’s jump higher, Nvidia shares are still down 30% from their record high on Oct. 6.",
     "url": "https://www.nbcnews.com/business/markets/stocks-rebound-ai-tech-selloff-nvidia-rcna610833"
    }
   ],
   "kind": "bounce",
   "short": "Nvidia rose 31.48 percent as its chief was reinstated"
  },
  {
   "id": "hpe-after-results-nov23",
   "date": "2026-11-23",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "HPE reported fiscal fourth-quarter revenue of 14.5 billion dollars, up 50 percent from a year earlier, with server sales up 94.7 percent to 8.8 billion, and raised its fiscal 2027 revenue outlook. Its forecast for the current quarter, 14 billion to 14.6 billion dollars, sat just under the highest analyst estimate of 14.7 billion. Its shares were down 6.90 percent after hours.",
   "why": "Context, zero points. An after-hours price is not a close, and the results were mixed: sales and the year's outlook rose, but the forecast for this quarter came in under the most hopeful estimate. That is not a clean fall on good news. Prices alone do not score.",
   "gains": "Said by HPE in its own results, with the after-hours price from StockTitan and the estimates from Stocktwits. StockTitan notes the release does not explain the move. Who set the highest estimate, and who gains when a forecast is measured against it?",
   "use": "Wait for the next full day's close before reading meaning into an after-hours move.",
   "sources": [
    {
     "name": "StockTitan",
     "date": "2026-11-23",
     "url": "https://www.stocktitan.net/articles/stock-market-today-live-november-23-2026"
    },
    {
     "name": "Stocktwits",
     "date": "2026-11-23",
     "url": "https://stocktwits.com/news-articles/markets/equity/hpe-stock-drops-8-after-hours-as-q1-outlook-marginally-falls-short-of-expectations/cNbrYexR9jA"
    }
   ],
   "quotes": [
    {
     "source": "StockTitan",
     "quote": "HPE was down 6.90% in after-hours trading at 7:59 p.m. ET on November 23, 2026, against its 4:00 p.m. ET close.",
     "url": "https://www.stocktitan.net/articles/stock-market-today-live-november-23-2026"
    },
    {
     "source": "StockTitan",
     "quote": "That evening it reported fiscal fourth-quarter revenue of $14.5 billion, up 50% from a year earlier, and raised its revenue outlook for fiscal 2027.",
     "url": "https://www.stocktitan.net/articles/stock-market-today-live-november-23-2026",
     "about": "HPE"
    },
    {
     "source": "StockTitan",
     "quote": "The release does not explain the stock move.",
     "url": "https://www.stocktitan.net/articles/stock-market-today-live-november-23-2026",
     "about": "HPE's results release"
    },
    {
     "source": "Stocktwits",
     "quote": "For the current fiscal first quarter ending in January, HPE forecast revenue between $14 billion and $14.6 billion.",
     "url": "https://stocktwits.com/news-articles/markets/equity/hpe-stock-drops-8-after-hours-as-q1-outlook-marginally-falls-short-of-expectations/cNbrYexR9jA"
    },
    {
     "source": "Stocktwits",
     "quote": "the top-line range fell just shy of the most bullish analyst projections of $14.7 billion",
     "url": "https://stocktwits.com/news-articles/markets/equity/hpe-stock-drops-8-after-hours-as-q1-outlook-marginally-falls-short-of-expectations/cNbrYexR9jA",
     "about": "HPE's forecast for the current quarter"
    },
    {
     "source": "Stocktwits",
     "quote": "server revenue soared 94.7% to $8.8 billion",
     "url": "https://stocktwits.com/news-articles/markets/equity/hpe-stock-drops-8-after-hours-as-q1-outlook-marginally-falls-short-of-expectations/cNbrYexR9jA",
     "about": "HPE's Cloud & AI division in the quarter"
    }
   ],
   "kind": "drop",
   "short": "HPE fell 6.90 percent after hours on its results night"
  },
  {
   "id": "tsmc-nov23-bounce",
   "date": "2026-11-23",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "TSMC's US-listed shares rose 44.89 dollars, or 14.08 percent, on Monday, November 23, to close at 363.60 dollars after falling 9.48 percent to 318.71 dollars on Friday, November 20. It was the shares' largest one-day percentage gain since October 28, 2008, when they rose 21.07 percent, though the close stayed about 25 percent below the October 5 record of 485.80 dollars.",
   "why": "Context, zero points. A bounce counts the same as a fall: zero points. Listed so big rallies sit on the price-moves board beside big falls.",
   "gains": "Said by exchange closing prices, as reported in a markets recap. Who gains from framing a single-day rally as a turning point while the shares remain about 25 percent below their October 5 record?",
   "use": "Keep a single big up-day in context by checking the close before it and the record high above it.",
   "sources": [
    {
     "name": "24/7 Wall St.",
     "date": "2026-11-24",
     "url": "https://247wallst.com/investing/2026/11/24/tsmc-stock-just-had-its-best-day-since-2008/"
    }
   ],
   "quotes": [
    {
     "source": "24/7 Wall St.",
     "quote": "On Monday, November 23, 2026, the U.S.-listed shares of Taiwan Semiconductor Manufacturing ... rose $44.89, or 14.08%, and closed at $363.60.",
     "url": "https://247wallst.com/investing/2026/11/24/tsmc-stock-just-had-its-best-day-since-2008/"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "The gain followed a 9.48% drop to $318.71 on Friday, November 20.",
     "url": "https://247wallst.com/investing/2026/11/24/tsmc-stock-just-had-its-best-day-since-2008/",
     "about": "TSMC's US-listed shares"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "Monday was the ADR's biggest one-day percentage gain since October 28, 2008, when it rose 21.07%.",
     "url": "https://247wallst.com/investing/2026/11/24/tsmc-stock-just-had-its-best-day-since-2008/",
     "about": "TSMC's US-listed shares"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "still closed about 25% below its record close of $485.80 on October 5, 2026",
     "url": "https://247wallst.com/investing/2026/11/24/tsmc-stock-just-had-its-best-day-since-2008/",
     "about": "TSMC's US-listed shares on November 23"
    }
   ],
   "kind": "bounce",
   "short": "TSMC US shares rose 14.08 percent, best day since 2008"
  },
  {
   "id": "musk-cash-shortage-warning",
   "date": "2026-11-21",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Elon Musk wrote on X that the cash shortage will be nuts next year, and that even a few months of industry delays between paying for computing power and earning money from it will mean hundreds of billions of extra dollars just for working capital. He asked where that money will come from.",
   "why": "Context, zero points. A warning is a reading, not an event, and a forecast is not a fact yet. It leans closer because it asks who will lend to cover the gap. IBTimes UK notes he gave no public working for the figure.",
   "gains": "Said by Elon Musk in his own post, as quoted by Business Today and IBTimes UK. Who gains from a warning that money will be short, and who would be doing the lending?",
   "use": "Watch the money itself: new loans and bond sales for data center builders, and the rates they pay.",
   "sources": [
    {
     "name": "Business Today",
     "date": "2026-11-22",
     "url": "https://www.businesstoday.in/technology/artificial-intelligence/story/elon-musk-warns-ai-industry-faces-a-massive-cash-crunch-in-2027-over-compute-delays-why-568922-2026-11-22"
    },
    {
     "name": "IBTimes UK",
     "date": "2026-11-23",
     "url": "https://www.ibtimes.co.uk/elon-musk-warns-data-centre-delays-could-leave-ai-firms-short-cash-says-it-going-nuts-1834077"
    }
   ],
   "quotes": [
    {
     "source": "Business Today",
     "quote": "Musk wrote on X",
     "url": "https://www.businesstoday.in/technology/artificial-intelligence/story/elon-musk-warns-ai-industry-faces-a-massive-cash-crunch-in-2027-over-compute-delays-why-568922-2026-11-22"
    },
    {
     "source": "Business Today",
     "quote": "The cash shortage is also going to be nuts next year. Even cumulative industry delays of a few months between paying for compute and getting it reliable enough to generate revenue will mean hundreds of billions of incremental dollars just for working capital. Where will that come from?",
     "url": "https://www.businesstoday.in/technology/artificial-intelligence/story/elon-musk-warns-ai-industry-faces-a-massive-cash-crunch-in-2027-over-compute-delays-why-568922-2026-11-22",
     "about": "Elon Musk, in his post on X"
    },
    {
     "source": "IBTimes UK",
     "quote": "The warning on Saturday, 21 November 2026",
     "url": "https://www.ibtimes.co.uk/elon-musk-warns-data-centre-delays-could-leave-ai-firms-short-cash-says-it-going-nuts-1834077",
     "about": "Elon Musk's post"
    },
    {
     "source": "IBTimes UK",
     "quote": "He provided no public calculations for his estimate",
     "url": "https://www.ibtimes.co.uk/elon-musk-warns-data-centre-delays-could-leave-ai-firms-short-cash-says-it-going-nuts-1834077",
     "about": "Elon Musk"
    }
   ],
   "short": "Musk warned of a cash shortage for AI builders next year",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "nvda-nov20-fall",
   "date": "2026-11-20",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia fell 14 percent on Friday, three days after reporting doubled sales. The S&P 500 fell 3.7 percent and the Nasdaq composite 5.3 percent, and the Nasdaq 100 fell 5.6 percent, briefly more than 20 percent below its recent high. The Dow and the S&P 500 both closed more than 10 percent below their highs.",
   "why": "Context, zero points. Reuters is reported to say the SEC is looking at Nvidia's accounting. That is a report, not a finding, so this is not a clean fall on good news. Prices alone do not score.",
   "gains": "Said by wire services and market reporters. The accounting review is a report, not a finding. Who gains from a big one-day number, and what changed in the business itself that day?",
   "use": "A one-day price is not a verdict. Read the facts around this one before reacting to it.",
   "sources": [
    {
     "name": "UPI",
     "date": "2026-11-20",
     "url": "https://www.upi.com/Top_News/US/2026/11/20/stocks-dow-jones-nasdaq-correction-territory/1061795214998/"
    },
    {
     "name": "CNBC TV18",
     "date": "2026-11-21",
     "url": "https://www.tradingview.com/news/cnbctv:2618fe25f094b:0/"
    },
    {
     "name": "The Decoder",
     "date": "2026-11-21",
     "url": "https://the-decoder.com/us-technology-stocks-suffer-their-worst-weekly-loss-since-the-pandemic-as-ai-doubts-pile-up/"
    },
    {
     "name": "StockAnalysis",
     "date": "2026-11-17",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/"
    },
    {
     "name": "AP (La Nacion)",
     "date": "2026-11-21",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-11202026-nid20112026/"
    }
   ],
   "quotes": [
    {
     "source": "UPI",
     "quote": "Nvidia falling 14%.",
     "url": "https://www.upi.com/Top_News/US/2026/11/20/stocks-dow-jones-nasdaq-correction-territory/1061795214998/"
    },
    {
     "source": "CNBC TV18",
     "quote": "Nvidia shares fell 14% on Friday.",
     "url": "https://www.tradingview.com/news/cnbctv:2618fe25f094b:0/"
    },
    {
     "source": "UPI",
     "quote": "Both the Dow and S&P 500 closed more than 10% below their recent highs.",
     "url": "https://www.upi.com/Top_News/US/2026/11/20/stocks-dow-jones-nasdaq-correction-territory/1061795214998/"
    },
    {
     "source": "UPI",
     "quote": "Nasdaq-100 briefly entered bear market territory after falling more than 20% from its recent high.",
     "url": "https://www.upi.com/Top_News/US/2026/11/20/stocks-dow-jones-nasdaq-correction-territory/1061795214998/"
    },
    {
     "source": "CNBC TV18",
     "quote": "The Nasdaq 100 fell 5.6% on Friday, capping its worst week since March 2020.",
     "url": "https://www.tradingview.com/news/cnbctv:2618fe25f094b:0/"
    },
    {
     "source": "CNBC TV18",
     "quote": "Reuters reported that the US Securities & Exchanges Commission is exploring possible accounting issues at the company.",
     "url": "https://www.tradingview.com/news/cnbctv:2618fe25f094b:0/",
     "about": "Nvidia"
    },
    {
     "source": "StockAnalysis",
     "quote": "Revenue grew 103% from a year earlier to $115.8B in the fiscal third quarter, which ended October 25.",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/",
     "about": "Nvidia's results, reported November 17"
    },
    {
     "source": "AP (La Nacion)",
     "quote": "The S&P 500 fell 265.44 points, or 3.7%, to 6,910.39.",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-11202026-nid20112026/"
    },
    {
     "source": "AP (La Nacion)",
     "quote": "The Nasdaq composite fell 1,261.47 points, or 5.3%, to 22,617.73.",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-11202026-nid20112026/"
    }
   ],
   "kind": "drop",
   "short": "S&P 500 fell 3.7 percent, Nasdaq 5.3, Nvidia 14 percent"
  },
  {
   "id": "ant-listing-two-days",
   "date": "2026-11-20",
   "status": "watching",
   "rule": "demand",
   "size": "medium",
   "text": "Anthropic sold its shares at 83 dollars, opened at 111.50 on Nasdaq and closed its first day at 97.17. On its second day it fell 8.5 percent to 88.91, which is 7 percent above the 83 dollar asking price.",
   "why": "Watching, zero points. The rule needs a full week of trading above the asking price, and this is two days, the second one down.",
   "gains": "Said by the exchange's own prices. Who gains from a strong first day: the company, its banks, its early holders? Does a strong first day show lasting demand?",
   "use": "Note the asking price, 83 dollars. Where the price sits after a full week tells you more than day one.",
   "sources": [
    {
     "name": "NPR",
     "date": "2026-11-19",
     "url": "https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo"
    },
    {
     "name": "CNBC TV18",
     "date": "2026-11-21",
     "url": "https://www.tradingview.com/news/cnbctv:2618fe25f094b:0/"
    },
    {
     "name": "UPI",
     "date": "2026-11-20",
     "url": "https://www.upi.com/Top_News/US/2026/11/20/stocks-dow-jones-nasdaq-correction-territory/1061795214998/"
    }
   ],
   "quotes": [
    {
     "source": "NPR",
     "quote": "at an IPO price of $83 per share.",
     "url": "https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo"
    },
    {
     "source": "NPR",
     "quote": "opened trading on the Nasdaq under the ticker symbol ANT at $111.50.",
     "url": "https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo"
    },
    {
     "source": "NPR",
     "quote": "They eased over the trading day to end 17% higher at $97.17.",
     "url": "https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo",
     "about": "Anthropic's shares on day one"
    },
    {
     "source": "CNBC TV18",
     "quote": "knocked off another 8.5% on Friday... closing at $88.91.",
     "url": "https://www.tradingview.com/news/cnbctv:2618fe25f094b:0/",
     "about": "Anthropic's shares"
    },
    {
     "source": "UPI",
     "quote": "Anthropic shares fell 8.5% Friday.",
     "url": "https://www.upi.com/Top_News/US/2026/11/20/stocks-dow-jones-nasdaq-correction-territory/1061795214998/"
    }
   ],
   "derived": [
    "7 percent above the asking price: 88.91 divided by 83 is 1.071"
   ]
  },
  {
   "id": "slide-since-oct6",
   "date": "2026-11-20",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "By Friday's close the S&P 500 was 10.7 percent below its record close of October 6, and Nvidia was 48 percent below its own record. That Sunday the President put the fall 100 percent on the Democrats. The same day his Treasury Secretary called it a combination of things and added the Federal Reserve.",
   "why": "Context, zero points. A price fall and the causes two officials gave for it. Prices alone do not score, and a stated cause is a claim until a dated fact backs it.",
   "gains": "Said by the President on Truth Social and by Treasury Secretary Scott Bessent on CBS. Both pointed at the other party, and the Treasury Secretary added the central bank. AP's market reporters wrote that AI shares had been shaky for months. Which of these stories can be checked against a date, and who gains from each one?",
   "use": "Check a stated cause against the calendar. By early November Reuters had already counted five Nasdaq falls of more than 500 points since the middle of October.",
   "sources": [
    {
     "name": "Yahoo Finance",
     "date": "2026-11-20",
     "url": "https://finance.yahoo.com/markets/live/stock-market-today-friday-november-19-dow-sp-500-nasdaq-anthropic-nvidia-141644188.html"
    },
    {
     "name": "24/7 Wall St.",
     "date": "2026-11-21",
     "url": "https://247wallst.com/investing/2026/11/21/nvidia-stock-has-crashed-48-and-now-trades-at-15-times-earnings-its-cheapest-in-more-than-a-decade-and-cheaper-than-microsoft-and-broadcom/"
    },
    {
     "name": "HuffPost (Yahoo News)",
     "date": "2026-11-22",
     "url": "https://www.yahoo.com/news/politics/articles/trump-points-finger-dems-stock-202605438.html"
    },
    {
     "name": "CBS News",
     "date": "2026-11-22",
     "url": "https://www.cbsnews.com/news/transcript-treasury-secretary-scott-bessent-face-the-nation-with-margaret-brennan-nov-22-2026/"
    },
    {
     "name": "AP (WCAX)",
     "date": "2026-11-17",
     "url": "https://www.wcax.com/2026/11/17/another-wipeout-hits-wall-street-nvidia-other-jittery-ai-stocks-swing-lower/?outputType=amp"
    },
    {
     "name": "Reuters (The Express Tribune)",
     "date": "2026-11-06",
     "url": "https://tribune.com.pk/story/2639009/investors-wipe-25t-off-nasdaq-as-blue-tsunami-prompts-ai-fears"
    }
   ],
   "quotes": [
    {
     "source": "Yahoo Finance",
     "quote": "The S&P 500 has fallen 10.7% from its all-time closing high of 7,818.93 on Oct. 6",
     "url": "https://finance.yahoo.com/markets/live/stock-market-today-friday-november-19-dow-sp-500-nasdaq-anthropic-nvidia-141644188.html"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "Nvidia closed at $125.53 on Friday, 48% below its Oct. 6 record.",
     "url": "https://247wallst.com/investing/2026/11/21/nvidia-stock-has-crashed-48-and-now-trades-at-15-times-earnings-its-cheapest-in-more-than-a-decade-and-cheaper-than-microsoft-and-broadcom/"
    },
    {
     "source": "HuffPost (Yahoo News)",
     "quote": "The Market is down more than 6 Trillion Dollars since the Democrats' rather strange 'win' on November 3rd,",
     "url": "https://www.yahoo.com/news/politics/articles/trump-points-finger-dems-stock-202605438.html",
     "about": "the President's post on Truth Social"
    },
    {
     "source": "HuffPost (Yahoo News)",
     "quote": "This is 100% due to the fact that the Democrats are",
     "url": "https://www.yahoo.com/news/politics/articles/trump-points-finger-dems-stock-202605438.html",
     "about": "the President's post on Truth Social"
    },
    {
     "source": "CBS News",
     "quote": "Well, I think it's a combination of things.",
     "url": "https://www.cbsnews.com/news/transcript-treasury-secretary-scott-bessent-face-the-nation-with-margaret-brennan-nov-22-2026/",
     "about": "Treasury Secretary Scott Bessent, asked what happened in the markets"
    },
    {
     "source": "CBS News",
     "quote": "we could see that the market sell-off actually began as the Democrats moved ahead in the polls",
     "url": "https://www.cbsnews.com/news/transcript-treasury-secretary-scott-bessent-face-the-nation-with-margaret-brennan-nov-22-2026/",
     "about": "Treasury Secretary Scott Bessent"
    },
    {
     "source": "CBS News",
     "quote": "We've also seen some very hawkish remarks from the Federal Reserve.",
     "url": "https://www.cbsnews.com/news/transcript-treasury-secretary-scott-bessent-face-the-nation-with-margaret-brennan-nov-22-2026/",
     "about": "Treasury Secretary Scott Bessent"
    },
    {
     "source": "AP (WCAX)",
     "quote": "AI-related stocks have been shaky for months because of a rolling chain of worries.",
     "url": "https://www.wcax.com/2026/11/17/another-wipeout-hits-wall-street-nvidia-other-jittery-ai-stocks-swing-lower/?outputType=amp"
    },
    {
     "source": "Reuters (The Express Tribune)",
     "quote": "the fifth decline of more than 500 points in the Nasdaq Composite since mid-October",
     "url": "https://tribune.com.pk/story/2639009/investors-wipe-25t-off-nasdaq-as-blue-tsunami-prompts-ai-fears",
     "about": "November 5"
    }
   ],
   "date_label": "Oct 6 to Nov 20",
   "kind": "drop",
   "short": "S&P 500 off 10.7 percent since Oct 6; Nvidia off 48 percent"
  },
  {
   "id": "ant-founders-ipo-sale-nov20",
   "date": "2026-11-20",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Anthropic's first insider sale filings, posted after the close on Monday, November 23, show chief executive Dario Amodei and president and board chair Daniela Amodei each selling 3,378,378 Class A shares on November 20 at the 83.00 dollar offering price, or 280,405,374 dollars each and about 560.8 million dollars together.",
   "why": "Context, zero points. Shares sold at the 83.00 dollar offering price as part of the IPO are not open-market sales under the insiders-sell rule, and Anthropic's pricing release already disclosed shares sold by existing holders.",
   "gains": "Said by Anthropic's insider filings, as reported in a markets recap. Who receives the proceeds when founders sell shares in a listing, and how much of their stake did they keep?",
   "use": "Distinguish IPO offering sales by existing holders from open-market sales after trading begins, and check what share of each seller's stake was sold.",
   "sources": [
    {
     "name": "24/7 Wall St.",
     "date": "2026-11-24",
     "url": "https://247wallst.com/investing/2026/11/24/dario-and-daniela-amodei-each-sold-280-million-of-anthropic-stock-in-the-ipo/"
    }
   ],
   "quotes": [
    {
     "source": "24/7 Wall St.",
     "quote": "Anthropic (NASDAQ:ANT) posted its first insider sale filings after the close on Monday, November 23, 2026. They show chief executive Dario Amodei and president and board chair Daniela Amodei each selling 3,378,378 Class A shares on November 20 at $83.00 a share. That comes to $280,405,374 each, or about $560.8 million together.",
     "url": "https://247wallst.com/investing/2026/11/24/dario-and-daniela-amodei-each-sold-280-million-of-anthropic-stock-in-the-ipo/"
    }
   ],
   "short": "Anthropic founders sold 560.8 million of stock at IPO price",
   "signal": "insiders",
   "lean": "none"
  },
  {
   "id": "spacex-chip-debt-nov19",
   "date": "2026-11-19",
   "status": "scored",
   "rule": "debt",
   "size": "medium",
   "text": "SpaceX sold 32 billion dollars of bonds through a trust that buys Nvidia chips and leases them to the company. The largest piece, about 25.2 billion dollars, was priced to yield 8.259 percent, when high-grade company debt averaged 5.95 percent.",
   "why": "AI spending paid for with borrowed money: 32 billion dollars, so 10 to 100 billion is medium. The trust keeps the debt off SpaceX's own books, but its lease payments are what pay the lenders back.",
   "gains": "Said by Bloomberg, as reported by Quartz and The Motley Fool. Who earns the 8 percent, who arranged the trust, and who carries the risk if the chips lose value before the leases end?",
   "use": "Compare what a borrower pays with the average for safe company debt. A wide gap is lenders asking to be paid for risk.",
   "sources": [
    {
     "name": "The Motley Fool",
     "date": "2026-11-20",
     "url": "https://www.fool.com/investing/2026/11/20/spacex-just-raised-32-billion-for-ai-chips-lenders-want-elon-musk-to-keep-them-on-earth/"
    },
    {
     "name": "Quartz",
     "date": "2026-11-20",
     "url": "https://qz.com/spacex-32-billion-ai-chip-debt-yields-112026"
    }
   ],
   "quotes": [
    {
     "source": "The Motley Fool",
     "quote": "SpaceX sold $32 billion of bonds through a trust that buys Nvidia chips and leases them to the company, with the largest piece priced at a yield above 8%.",
     "url": "https://www.fool.com/investing/2026/11/20/spacex-just-raised-32-billion-for-ai-chips-lenders-want-elon-musk-to-keep-them-on-earth/"
    },
    {
     "source": "The Motley Fool",
     "quote": "The largest piece, about $25.2 billion, was priced at a yield of 8.259%. The average yield on high-grade U.S. corporate debt was 5.95% that day",
     "url": "https://www.fool.com/investing/2026/11/20/spacex-just-raised-32-billion-for-ai-chips-lenders-want-elon-musk-to-keep-them-on-earth/"
    },
    {
     "source": "The Motley Fool",
     "quote": "Functionally, however, SpaceX is still the one borrowing, and its quarterly lease payments are what pay the bondholders back.",
     "url": "https://www.fool.com/investing/2026/11/20/spacex-just-raised-32-billion-for-ai-chips-lenders-want-elon-musk-to-keep-them-on-earth/"
    },
    {
     "source": "Quartz",
     "quote": "SpaceX sold $32 billion of debt tied to Nvidia $NVDA chips on Thursday, with most of it priced at yields above 8%, according to Bloomberg.",
     "url": "https://qz.com/spacex-32-billion-ai-chip-debt-yields-112026"
    }
   ],
   "rail": "SpaceX borrowed 32 billion dollars to pay for Nvidia chips",
   "event": "spacex-chip-debt-2026-11"
  },
  {
   "id": "nand-price-fall-forecast",
   "date": "2026-11-19",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "An electronics trade site reports that contract prices for flash memory are expected to start falling in the first quarter of 2027, as Chinese cloud providers cut their orders by more than US providers are adding.",
   "why": "Context, zero points. It is a forecast, not a result reported by a chip maker or a buyer.",
   "gains": "Said by Evertiq, an electronics trade site. Who gains when a price turn is called early, and what will the makers' own results show?",
   "use": "Wait for a maker or a buyer to report a cut in its own results before treating it as one.",
   "sources": [
    {
     "name": "Evertiq",
     "date": "2026-11-19",
     "url": "https://evertiq.com/news/2026-11-19-nand-flash-prices-set-to-fall-in-2027-as-chinese-cloud-firms-cut-orders"
    }
   ],
   "quotes": [
    {
     "source": "Evertiq",
     "quote": "Contract prices are expected to start falling in the first quarter of 2027, as Chinese cloud providers cut their SSD orders by more than US providers are adding.",
     "url": "https://evertiq.com/news/2026-11-19-nand-flash-prices-set-to-fall-in-2027-as-chinese-cloud-firms-cut-orders"
    }
   ],
   "date_label": "Nov 19"
  },
  {
   "id": "pltr-cto-plan-sale-nov19",
   "date": "2026-11-19",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Palantir's chief technology officer, Shyam Sankar, converted 300,000 Class B shares to Class A on November 19 and sold them on the open market. His filing says the sales ran under a trading plan entered into on August 10, 2026, the same plan as his earlier sales.",
   "why": "Context, zero points. A sale under a plan set in advance is routine. Only an open-market sale or purchase outside a plan would score, and it would always be small.",
   "gains": "Said by his own filing with the Securities and Exchange Commission. A plan is set before the news is known. Did the pace of selling change after the plan was set?",
   "use": "Check the footnote for a preset plan and its date before reading meaning into an insider sale.",
   "sources": [
    {
     "name": "SEC filing, Palantir",
     "date": "2026-11-19",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000019/xslF345X06/wk-form4_1795482132.xml"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, Palantir",
     "quote": "Officer title: Chief Technology Officer and Executive Vice President.",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000019/xslF345X06/wk-form4_1795482132.xml",
     "about": "Shyam Sankar"
    },
    {
     "source": "SEC filing, Palantir",
     "quote": "undertaken on November 19, 2026 pursuant to a preexisting Rule 10b5-1 trading plan",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000019/xslF345X06/wk-form4_1795482132.xml",
     "about": "Shyam Sankar's sales"
    },
    {
     "source": "SEC filing, Palantir",
     "quote": "entered into on August 10, 2026.",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000019/xslF345X06/wk-form4_1795482132.xml",
     "about": "the Palantir trading plan"
    },
    {
     "source": "SEC filing, Palantir",
     "quote": "The Reporting Person converted 300,000 shares of Class B Common Stock to Class A Common Stock and immediately sold the resulting shares of Class A Common Stock in the open market.",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000019/xslF345X06/wk-form4_1795482132.xml",
     "about": "Shyam Sankar"
    }
   ],
   "date_label": "Nov 19",
   "short": "Palantir's tech chief sold again under his preset plan",
   "signal": "insiders",
   "lean": "none"
  },
  {
   "id": "nvda-after-results",
   "date": "2026-11-18",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia rose 3.6 percent after hours on results that beat expectations, then closed the next day down 2.9 percent.",
   "why": "Context, zero points. The report of the fall says one session cannot separate the results from the company's other troubles and the wider market, so this is not a clean fall on good news. Prices alone do not score.",
   "gains": "Said by Nvidia's own results and by Magica, a small markets site. Who gains when good news stops lifting a price? Why were sales that doubled not enough?",
   "use": "When good news stops moving a price, watch the next question investors ask: who is paying for all these chips?",
   "sources": [
    {
     "name": "Magica",
     "date": "2026-11-19",
     "url": "https://magica.com/news/nvidia-shares-fall-first-earnings-after-huang-exit"
    },
    {
     "name": "StockAnalysis",
     "date": "2026-11-17",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/"
    }
   ],
   "quotes": [
    {
     "source": "Magica",
     "quote": "Nvidia shares fell 2.9% on Wednesday despite quarterly results and revenue guidance above analyst expectations.",
     "url": "https://magica.com/news/nvidia-shares-fall-first-earnings-after-huang-exit"
    },
    {
     "source": "Magica",
     "quote": "One session cannot isolate the contribution of Nvidia's leadership troubles",
     "url": "https://magica.com/news/nvidia-shares-fall-first-earnings-after-huang-exit"
    },
    {
     "source": "StockAnalysis",
     "quote": "Nvidia shares rose 3.6% after hours, as of 4:31 p.m. ET, after closing 0.4% lower.",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/"
    },
    {
     "source": "StockAnalysis",
     "quote": "Revenue grew 103% from a year earlier to $115.8B in the fiscal third quarter, which ended October 25.",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/"
    }
   ]
  },
  {
   "id": "cloud-borrowing-2026",
   "date": "2026-11-18",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Five of the biggest cloud companies had issued about 277 billion dollars of debt this year by November 11, against about 108 billion in all of 2025.",
   "why": "Context, zero points. A running total for the year is not one event. The dated bond sales are scored on the day they happened.",
   "gains": "Said by Fitch, a firm that rates this kind of debt. Who earns when companies borrow this much, and who carries the risk?",
   "use": "Read a yearly total as scale, not as news. Ask how much of the building is paid from sales and how much is borrowed.",
   "sources": [
    {
     "name": "Fitch (TNGlobal)",
     "date": "2026-11-18",
     "url": "https://technode.global/2026/11/18/surging-ai-borrowing-to-raise-corporate-bond-market-volatility-in-2027-says-fitch/"
    }
   ],
   "quotes": [
    {
     "source": "Fitch (TNGlobal)",
     "quote": "about $108 billion in 2025 and approximately $277 billion in 2026 as at Nov 11.",
     "url": "https://technode.global/2026/11/18/surging-ai-borrowing-to-raise-corporate-bond-market-volatility-in-2027-says-fitch/",
     "about": "debt issued by Amazon, Alphabet, Meta, Oracle and Microsoft"
    }
   ],
   "date_label": "As of Nov 11",
   "short": "Five cloud firms issued about 277 billion of debt this year",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "moodys-nvda-outlook",
   "date": "2026-11-18",
   "status": "scored",
   "rule": "downgrade",
   "size": "small",
   "text": "Moody's lowered its outlook on Nvidia's debt to stable from positive and called the chief executive's resignation a negative for the company's credit. It kept the rating itself.",
   "why": "A rating firm lowering its outlook on an AI borrower. An outlook change is small. The rating was kept, and the source notes the cost of insuring the debt had already climbed before Moody's moved.",
   "gains": "Said by Moody's, a credit rating firm. The source notes the cost of insuring the debt had already climbed before Moody's moved. Is this an early warning or a late one, and who gains from a rating that moves slowly?",
   "use": "An outlook is a rating firm's hint about its next move. This one was set before Nvidia's board brought its chief back, so watch whether Moody's revisits it.",
   "sources": [
    {
     "name": "InvestingLive",
     "date": "2026-11-18",
     "url": "https://investinglive.com/stocks/moody-s-cuts-nvidia-outlook-to-stable-saying-huang-s-exit-clouds-strategy-and-policy/"
    },
    {
     "name": "Newsquawk",
     "date": "2026-11-18",
     "url": "https://www.newsquawk.com/headlines/moodys-cuts-nvidia-nvda-outlook-to-stable-affirms-aa1-rating"
    },
    {
     "name": "Nvidia",
     "date": "2026-11-23",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
    }
   ],
   "quotes": [
    {
     "source": "InvestingLive",
     "quote": "Moody's lowered Nvidia's outlook to stable from positive, calling Jensen Huang's resignation credit negative",
     "url": "https://investinglive.com/stocks/moody-s-cuts-nvidia-outlook-to-stable-saying-huang-s-exit-clouds-strategy-and-policy/"
    },
    {
     "source": "InvestingLive",
     "quote": "protection costs had already climbed as the leadership crisis unfolded",
     "url": "https://investinglive.com/stocks/moody-s-cuts-nvidia-outlook-to-stable-saying-huang-s-exit-clouds-strategy-and-policy/",
     "about": "the cost of insuring Nvidia's debt"
    },
    {
     "source": "Newsquawk",
     "quote": "Moody's cuts Nvidia (NVDA) outlook to stable, affirms Aa1 rating",
     "url": "https://www.newsquawk.com/headlines/moodys-cuts-nvidia-nvda-outlook-to-stable-affirms-aa1-rating"
    },
    {
     "source": "Nvidia",
     "quote": "today announced that effective immediately, Jensen Huang has been reinstated as President and Chief Executive Officer",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director",
     "about": "Nvidia's board, five days after Moody's acted"
    }
   ],
   "rail": "Moody's lowered its outlook on Nvidia's debt to stable from positive",
   "event": "nvda-outlook-moodys-2026-11"
  },
  {
   "id": "ant-pricing-release-nov18",
   "date": "2026-11-18",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Anthropic's own release says it priced its first public share sale at 83 dollars a share, and that it receives none of the money from shares sold by existing holders.",
   "why": "Context, zero points. This is the listing terms in the company's own name. The price move after listing is already on the meter under the first-two-days fact.",
   "gains": "Said by Anthropic, in a company release. Who gains when a sale is told through its price, and how much of the money goes to the company versus to earlier holders?",
   "use": "For any listing, ask how much of the sale is new money for the company and how much is existing holders selling.",
   "sources": [
    {
     "name": "Anthropic",
     "date": "2026-11-18",
     "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
    }
   ],
   "quotes": [
    {
     "source": "Anthropic",
     "quote": "Anthropic, PBC priced its initial public offering of its Class A common stock at $83.00 per share.",
     "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
    },
    {
     "source": "Anthropic",
     "quote": "Anthropic will not receive any proceeds from the sale of shares by the selling stockholders.",
     "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
    }
   ],
   "date_label": "Nov 18"
  },
  {
   "id": "ant-circular-money",
   "date": "2026-11-17",
   "status": "scored",
   "rule": "circular",
   "size": "medium",
   "text": "After the listing Amazon's stake comes to 14.7 percent of Anthropic and Google's to 13.7 percent, in non-voting shares, and both are among its biggest suppliers. Chip and cloud suppliers also committed 26 billion dollars to its stock at the listing price. Anthropic has committed about 900 billion dollars, mostly for computing.",
   "why": "The investors are also the suppliers. The dated deal is the 26 billion dollar stock purchase, and 10 to 100 billion is medium. The 900 billion is a running commitment, shown for scale, and does not set the size. The stakes and the purchase overlap, so together they score once.",
   "gains": "Said by Anthropic's own filing, reported by TechCrunch. Who gains twice when the owner is also the one being paid? If the customer cannot pay, who covers the bill?",
   "use": "Follow the circle. When the investor is also the seller, sales alone do not prove outside demand.",
   "sources": [
    {
     "name": "TechCrunch, Nov 17",
     "date": "2026-11-17",
     "url": "https://techcrunch.com/2026/11/17/amazon-and-google-will-together-own-nearly-30-of-anthropic-after-its-ipo/"
    },
    {
     "name": "TechCrunch, Nov 19",
     "date": "2026-11-19",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    }
   ],
   "quotes": [
    {
     "source": "TechCrunch, Nov 17",
     "quote": "Amazon's total stake will come in at just shy of 15% (14.7% to be exact).",
     "url": "https://techcrunch.com/2026/11/17/amazon-and-google-will-together-own-nearly-30-of-anthropic-after-its-ipo/"
    },
    {
     "source": "TechCrunch, Nov 17",
     "quote": "Google, meanwhile, will own just under 14% (13.7%), also in non-voting shares.",
     "url": "https://techcrunch.com/2026/11/17/amazon-and-google-will-together-own-nearly-30-of-anthropic-after-its-ipo/"
    },
    {
     "source": "TechCrunch, Nov 19",
     "quote": "Nvidia, AMD, Microsoft, Broadcom, Micron, and TSMC have joined Google in committing $26 billion to Anthropic",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    },
    {
     "source": "TechCrunch, Nov 19",
     "quote": "$26 billion to Anthropic at its IPO price in a private placement.",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    },
    {
     "source": "TechCrunch, Nov 19",
     "quote": "Anthropic has already committed to spend $900 billion, primarily for compute and infrastructure, according to a regulatory filing.",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    },
    {
     "source": "TechCrunch, Nov 19",
     "quote": "These companies are not just investors; they're also Anthropic's biggest suppliers.",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    }
   ],
   "rail": "Amazon (14.7 percent) and Google (13.7 percent) part-own Anthropic and are among its biggest suppliers",
   "event": "anthropic-listing-stakes-2026-11"
  },
  {
   "id": "nvda-sales-doubled",
   "date": "2026-11-17",
   "status": "scored",
   "rule": "orders",
   "size": "medium",
   "text": "Nvidia reported 115.8 billion dollars of sales for the three months to October 25, up 103 percent in a year. That is about 58.8 billion more than the same months a year earlier.",
   "why": "The chip maker's own reported sales rose by about 58.8 billion: 10 to 100 billion is medium. The mirror of cancelled orders. Its forecast of about 130 billion for next quarter is not scored: a forecast is not a fact yet.",
   "gains": "Said by Nvidia's own results, its first since its chief executive resigned. Who needs this report to read strong? Who is buying these chips, and with whose money?",
   "use": "Sales are a result. The forecast is a promise. Check the result against what the buyers say they will spend, and how they are paying.",
   "sources": [
    {
     "name": "StockAnalysis",
     "date": "2026-11-17",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/"
    },
    {
     "name": "SiliconANGLE",
     "date": "2026-11-17",
     "url": "https://siliconangle.com/?p=854715"
    },
    {
     "name": "Magica",
     "date": "2026-11-19",
     "url": "https://magica.com/news/nvidia-shares-fall-first-earnings-after-huang-exit"
    }
   ],
   "quotes": [
    {
     "source": "StockAnalysis",
     "quote": "Revenue grew 103% from a year earlier to $115.8B in the fiscal third quarter, which ended October 25.",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/"
    },
    {
     "source": "StockAnalysis",
     "quote": "Revenue of $130B, plus or minus 3%, with no data center compute revenue from China assumed.",
     "url": "https://stockanalysis.com/news/nvda-q3-fy2027-earnings-beat/"
    },
    {
     "source": "SiliconANGLE",
     "quote": "Business as usual for Nvidia as it beats expectations in first earnings call after Huang's resignation",
     "url": "https://siliconangle.com/?p=854715"
    },
    {
     "source": "Magica",
     "quote": "$57.0 billion",
     "url": "https://magica.com/news/nvidia-shares-fall-first-earnings-after-huang-exit",
     "about": "Nvidia's sales in the same three months a year earlier, from the article's table"
    }
   ],
   "rail": "Nvidia reported 115.8 billion dollars of sales in three months, up 103 percent in a year",
   "derived": [
    "58.8 billion more: 115.8 minus 57.0"
   ],
   "event": "nvda-q3-sales-2026-11"
  },
  {
   "id": "nvda-guarantees",
   "date": "2026-11-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia disclosed up to 118 billion dollars of guarantees tied to AI data center projects. The source says the exposure on leases OpenAI pays will reach a maximum of 105 billion dollars. Nvidia said it had made no guarantee payments as of October 25.",
   "why": "Context, zero points. The source gives a ceiling, not the change since the last report, and no payment has been made. Totals do not score. It is read on the supplier row, leaning closer.",
   "gains": "Said by Nvidia with its own results, reported by a data center trade paper. The guarantees help customers secure the sites where Nvidia's systems go. Who carries the bill if a customer cannot pay?",
   "use": "A guarantee does not show up as debt until it is called. Look for the word guarantee in a company's filings, not only the word debt.",
   "sources": [
    {
     "name": "Data Center Knowledge",
     "date": "2026-11-18",
     "url": "https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees"
    }
   ],
   "quotes": [
    {
     "source": "Data Center Knowledge",
     "quote": "disclosed up to $118 billion in financial guarantees tied to AI infrastructure projects.",
     "url": "https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees"
    },
    {
     "source": "Data Center Knowledge",
     "quote": "The guarantees put Nvidia on the hook for financing arrangements designed to help customers secure the land, power, and facilities needed to deploy its systems.",
     "url": "https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees"
    },
    {
     "source": "Data Center Knowledge",
     "quote": "Exposure will reach a maximum of $105 billion and then decline over the lease terms as OpenAI makes payments.",
     "url": "https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees"
    },
    {
     "source": "Data Center Knowledge",
     "quote": "Nvidia said it had made no guarantee payments as of Oct. 25.",
     "url": "https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees"
    }
   ],
   "short": "Nvidia disclosed up to 118 billion dollars of guarantees",
   "signal": "vendor",
   "lean": "closer"
  },
  {
   "id": "nvda-board-no-reinstate-nov17",
   "date": "2026-11-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On Nvidia's results call on November 17 its board chair, Harvey Jones, said the board had accepted Jensen Huang's resignation and did not intend to reinstate him as chief executive. Six days later, on November 23, Nvidia's own release said the board had voted unanimously to reinstate him.",
   "why": "Context, zero points. A change at the top is not one of the scoring rules. What is confirmed: both statements are in Nvidia's own name, one on a public call and one in a company release. The earlier one was reversed, so reports that he would not return are out of date.",
   "gains": "Said by Nvidia's board chair on a public call, carried by WUSF public radio, and then by Nvidia's own release. What changed in six days, and who gains from each version of the story?",
   "use": "Check the date on any claim about who runs Nvidia. As of November 23 the company's own release says Jensen Huang is back, and that its committee's investigation continues.",
   "sources": [
    {
     "name": "WUSF",
     "date": "2026-11-17",
     "url": "https://www.wusf.org/2026-11-17/nvidia-board-says-it-does-not-intend-to-reinstate-jensen-huang-as-ceo"
    },
    {
     "name": "Nvidia",
     "date": "2026-11-23",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
    }
   ],
   "quotes": [
    {
     "source": "WUSF",
     "quote": "board chair Harvey Jones said on the company's earnings call on Tuesday afternoon.",
     "url": "https://www.wusf.org/2026-11-17/nvidia-board-says-it-does-not-intend-to-reinstate-jensen-huang-as-ceo"
    },
    {
     "source": "WUSF",
     "quote": "The Nvidia board unanimously accepted his resignation and does not intend to reinstate Jensen as CEO.",
     "url": "https://www.wusf.org/2026-11-17/nvidia-board-says-it-does-not-intend-to-reinstate-jensen-huang-as-ceo"
    },
    {
     "source": "Nvidia",
     "quote": "The Board of Directors voted unanimously to reinstate Mr. Huang",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
    },
    {
     "source": "Nvidia",
     "quote": "November 23, 2026",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director"
    },
    {
     "source": "Nvidia",
     "quote": "investigation will proceed to conclusion.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director",
     "about": "the board committee's investigation"
    }
   ],
   "date_label": "Nov 17",
   "derived": [
    "November 17 to November 23 is six days; the 17 and the 23 are the dates of the two statements"
   ]
  },
  {
   "id": "nvda-export-committee-nov17",
   "date": "2026-11-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia's board set up a standing committee to oversee national security and export-control rules, with its own outside experts. Nvidia's release says it meets at least quarterly.",
   "why": "Context, zero points. A governance step in the company's own name. It does not change spending, sales or debt.",
   "gains": "Said by Nvidia's board chair, in a company release. Who gains when oversight is announced the same week as a leadership change, and what would the committee have to show to matter?",
   "use": "When a company adds oversight, look for what the new body can actually decide and report.",
   "sources": [
    {
     "name": "Nvidia Newsroom",
     "date": "2026-11-17",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-of-directors-establishes-national-security-and-export-control-oversight-committee"
    }
   ],
   "quotes": [
    {
     "source": "Nvidia Newsroom",
     "quote": "the Board of Directors has established the National Security and Export Control Oversight Committee, a new standing committee responsible for board-level oversight of the company’s national security policies, export control compliance and global trade risk management.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-of-directors-establishes-national-security-and-export-control-oversight-committee"
    },
    {
     "source": "Nvidia Newsroom",
     "quote": "It will meet at least quarterly, including with management and in executive session.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-of-directors-establishes-national-security-and-export-control-oversight-committee"
    },
    {
     "source": "Nvidia Newsroom",
     "quote": "The decision to create this new committee reflects the Board’s further commitment to enhance its engagement with relevant government stakeholders",
     "url": "https://nvidianews.nvidia.com/news/nvidia-board-of-directors-establishes-national-security-and-export-control-oversight-committee"
    }
   ],
   "date_label": "Nov 17"
  },
  {
   "id": "fed-barr-off-books",
   "date": "2026-11-16",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "A Federal Reserve governor said the debt on the books of the seven largest AI firms is expected to pass 800 billion dollars by year's end. He said the Fed's stability report estimates the largest possible value of the big cloud firms' other promises, such as leases and guarantees kept off the books, at more than 3 trillion dollars.",
   "why": "Context, zero points. A ceiling and a warning, not a dated event. It is read on the lending row, leaning closer, because it is the central bank counting what sits off the books.",
   "gains": "Said by Federal Reserve Governor Michael Barr in a speech in Milan. A regulator's job is to warn early. Who gains if lenders slow down now, and who gains if they keep going?",
   "use": "Off the books does not mean off the hook. Leases and guarantees are promises to pay, and this is the Federal Reserve's own estimate of the most they could come to.",
   "sources": [
    {
     "name": "Federal Reserve",
     "date": "2026-11-16",
     "url": "https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm"
    }
   ],
   "quotes": [
    {
     "source": "Federal Reserve",
     "quote": "On-balance-sheet debt of the seven largest AI firms has been growing significantly in 2026 and is expected to exceed $800 billion before year's end.",
     "url": "https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm"
    },
    {
     "source": "Federal Reserve",
     "quote": "their other obligations, such as long-term contracts, lease commitments, and residual value guarantees, have grown even more rapidly.",
     "url": "https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm",
     "about": "the hyperscaler firms, the biggest cloud companies"
    },
    {
     "source": "Federal Reserve",
     "quote": "The FSR estimates that the potential maximum nominal value of these types of obligations, or off-balance-sheet liabilities, now exceeds $3 trillion.",
     "url": "https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm",
     "about": "the same firms; FSR is the Federal Reserve's Financial Stability Report"
    },
    {
     "source": "Federal Reserve",
     "quote": "brings to mind the growth of debt in the telecom investment cycle of the late 1990s and early 2000s.",
     "url": "https://www.federalreserve.gov/newsevents/speech/barr20261116a.htm",
     "about": "the growth of debt at these firms"
    }
   ],
   "short": "Fed: ceiling on off-books AI promises is over 3 trillion",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "trump-huang-return-remark",
   "date": "2026-11-16",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "President Trump told reporters he would not mind seeing Jensen Huang return as Nvidia's chief executive. The Treasury Secretary was reported to want an outside successor.",
   "why": "Context, zero points. An official's remark, and a second report from Bloomberg through another outlet. Neither is a company action.",
   "gains": "Said by President Trump to reporters, as relayed by The Next Web from The Hill. Who gains when the White House weighs in on a company's chief, and does the board have to answer to anyone else?",
   "use": "Keep what an official says apart from what a board does. Only the board's own filing decides the job.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-11-17",
     "url": "https://thenextweb.com/news/trump-backs-jensen-huangs-return-as-nvidia-board-reportedly-says-no"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "Donald Trump said on Monday he would not mind seeing Jensen Huang reinstated as Nvidia’s chief executive.",
     "url": "https://thenextweb.com/news/trump-backs-jensen-huangs-return-as-nvidia-board-reportedly-says-no"
    },
    {
     "source": "The Next Web",
     "quote": "Bessent has urged the board to look outside the company for its next leader, according to Bloomberg.",
     "url": "https://thenextweb.com/news/trump-backs-jensen-huangs-return-as-nvidia-board-reportedly-says-no"
    }
   ],
   "date_label": "Nov 16"
  },
  {
   "id": "bis-remote-compute-rule-nov",
   "date": "2026-11-16",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The Commerce Department now requires a licence to ship advanced AI chips to Singapore, Malaysia, Thailand, Indonesia and Brazil. The department said it aims to close a route around existing US limits.",
   "why": "Context, zero points. A government rule, not a company order or sales report. It narrows where chips can go.",
   "gains": "Said by the Commerce Department, as relayed by The Next Web. Who gains when a rule closes a route around earlier limits, and which sellers and buyers does it touch?",
   "use": "Export rules change who can buy. Watch which companies mention them in their next reports.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-11-17",
     "url": "https://thenextweb.com/news/trump-backs-jensen-huangs-return-as-nvidia-board-reportedly-says-no"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "Companies now need a licence to ship advanced AI chips to Singapore, Malaysia, Thailand, Indonesia and Brazil.",
     "url": "https://thenextweb.com/news/trump-backs-jensen-huangs-return-as-nvidia-board-reportedly-says-no"
    },
    {
     "source": "The Next Web",
     "quote": "It aims to close a route around existing US limits, the department said.",
     "url": "https://thenextweb.com/news/trump-backs-jensen-huangs-return-as-nvidia-board-reportedly-says-no"
    }
   ],
   "date_label": "Nov 16"
  },
  {
   "id": "oracle-insure-vs-rating",
   "date": "2026-11-13",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Moody's and Fitch both kept Oracle two steps above junk. In the same week the cost of insuring Oracle's debt was around 305 basis points, about level with an index of single B borrowers, which sit well below that line.",
   "why": "Context, zero points. A price and an unchanged rating, neither of which scores. It is listed because the gap between what a rating says and what lenders charge is what this row reads.",
   "gains": "Said by IFR, a bond trade paper. The rating firms and the insurance market are describing the same company. Who gains if the rating is right, who gains if the price is right, and which one has to move?",
   "use": "When a rating and a price disagree, note the date and watch which one moves.",
   "sources": [
    {
     "name": "IFR",
     "date": "2026-11-13",
     "url": "https://www.ifre.com/topic-codes/2509450/cds-market-flashes-warning-on-ai-ratings-downgrades"
    }
   ],
   "quotes": [
    {
     "source": "IFR",
     "quote": "Now, Oracle CDS trades at around 305bp, just inside the equivalent Single B rated index.",
     "url": "https://www.ifre.com/topic-codes/2509450/cds-market-flashes-warning-on-ai-ratings-downgrades"
    },
    {
     "source": "IFR",
     "quote": "On Monday, Moody's affirmed Oracle's Baa2 rating but with a negative outlook and Fitch held its BBB rating with a stable outlook",
     "url": "https://www.ifre.com/topic-codes/2509450/cds-market-flashes-warning-on-ai-ratings-downgrades"
    },
    {
     "source": "IFR",
     "quote": "two notches above junk in both cases.",
     "url": "https://www.ifre.com/topic-codes/2509450/cds-market-flashes-warning-on-ai-ratings-downgrades"
    },
    {
     "source": "IFR",
     "quote": "IFR 2658 - 7 Nov 2026 - 13 Nov 2026",
     "url": "https://www.ifre.com/topic-codes/2509450/cds-market-flashes-warning-on-ai-ratings-downgrades"
    }
   ],
   "date_label": "Week of Nov 7",
   "short": "Oracle debt insurance near 305, level with single B borrowers",
   "signal": "insure",
   "lean": "closer"
  },
  {
   "id": "insider-sales-on-plans",
   "date": "2026-11-13",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "CoreWeave's chief executive and Palantir's chief technology officer both reported selling shares this autumn. Both filings say the sales ran under trading plans adopted earlier: CoreWeave's in November 2025, Palantir's in August 2026.",
   "why": "Context, zero points. A sale under a plan set in advance is routine. Only an open-market sale or purchase outside a plan would score, and it would always be small.",
   "gains": "Said by the executives' own filings with the Securities and Exchange Commission. A plan is set before the news is known. When was each plan set, and did the selling speed up or stay the same?",
   "use": "Before reading meaning into an insider sale, check the footnote for a preset plan and the date it was adopted.",
   "sources": [
    {
     "name": "SEC filing, CoreWeave",
     "date": "2026-10-01",
     "url": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000437/xslF345X06/form4.xml"
    },
    {
     "name": "SEC filing, Palantir",
     "date": "2026-11-13",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000017/xslF345X06/wk-form4_1794618004.xml"
    }
   ],
   "quotes": [
    {
     "source": "SEC filing, CoreWeave",
     "quote": "The reported transaction represents a sale effected pursuant to a Rule 10b5-1 trading plan adopted by the reporting person on November 20, 2025.",
     "url": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000437/xslF345X06/form4.xml",
     "about": "Michael Intrator, chief executive"
    },
    {
     "source": "SEC filing, Palantir",
     "quote": "pursuant to a preexisting Rule 10b5-1 trading plan",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000017/xslF345X06/wk-form4_1794618004.xml",
     "about": "Shyam Sankar, chief technology officer"
    },
    {
     "source": "SEC filing, Palantir",
     "quote": "entered into on August 10, 2026.",
     "url": "https://www.sec.gov/Archives/edgar/data/1321655/000182415926000017/xslF345X06/wk-form4_1794618004.xml",
     "about": "the Palantir trading plan"
    }
   ],
   "date_label": "Filed by Nov 13",
   "short": "Insider sales at CoreWeave and Palantir ran on preset plans",
   "signal": "insiders",
   "lean": "none"
  },
  {
   "id": "nvda-chief-resigns",
   "date": "2026-11-12",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia fell 14 percent at first after its chief executive, Jensen Huang, resigned, then halved the loss the same day. The next Monday the Nasdaq fell 2.5 percent as Nvidia sank again.",
   "why": "Context, zero points. A share price reacting to a change at the top. The report of a regulator's review cites unnamed people, so it waits.",
   "gains": "Said by news service market recaps, with the report of a regulator's review from the Wall Street Journal by way of Reuters. That report cites unnamed people. Who gains from each version before the company or a regulator confirms one?",
   "use": "A sudden exit at the top is a fact. A report that cites unnamed people is a lead until someone puts a name to it.",
   "sources": [
    {
     "name": "News services (La Nacion), Nov 12",
     "date": "2026-11-13",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-11122026-nid12112026/"
    },
    {
     "name": "News services (La Nacion), Nov 16",
     "date": "2026-11-17",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-monday-11162026-nid16112026/"
    },
    {
     "name": "Reuters (The Star)",
     "date": "2026-11-18",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/11/18/nvidia-facing-sec-probe-after-huang039s-resignation-wsj-reports"
    }
   ],
   "quotes": [
    {
     "source": "News services (La Nacion), Nov 12",
     "quote": "Nvidia's stock initially plunged 14% following the resignation of its CEO, Jensen Huang.",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-11122026-nid12112026/"
    },
    {
     "source": "News services (La Nacion), Nov 12",
     "quote": "But it quickly halved its loss",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-thursday-11122026-nid12112026/"
    },
    {
     "source": "News services (La Nacion), Nov 16",
     "quote": "The Nasdaq composite fell 626.52 points, or 2.5%, to 24,509.76.",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-monday-11162026-nid16112026/"
    },
    {
     "source": "News services (La Nacion), Nov 16",
     "quote": "Nvidia sank again following last week's resignation of its CEO, Jensen Huang.",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-monday-11162026-nid16112026/"
    },
    {
     "source": "Reuters (The Star)",
     "quote": "The US Securities and Exchange Commission is probing Nvidia after Jensen Huang's resignation as CEO last week, the Wall Street Journal reported on Tuesday, citing people familiar with the matter.",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/11/18/nvidia-facing-sec-probe-after-huang039s-resignation-wsj-reports"
    }
   ],
   "date_label": "Nov 12",
   "kind": "drop",
   "short": "Nvidia fell 14 percent at first after its chief resigned"
  },
  {
   "id": "coreweave-eases-nov12",
   "date": "2026-11-12",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "CoreWeave's notes due in 2031 rose 0.3 points to 82.25 percent of face value on Thursday morning, and the cost of insuring its debt dropped, Bloomberg data showed.",
   "why": "Context, zero points. A price moving the other way is still a price. It is read on the cost-to-insure row, leaning further, and it counts for exactly as little as the rises do.",
   "gains": "Said by Stocktwits from Bloomberg data. One morning's reading. Who gains from calling the worry over, and does the price hold after the next report?",
   "use": "Give an easing the same weight you give a jump. One day in either direction is a reading, not a trend.",
   "sources": [
    {
     "name": "Stocktwits",
     "date": "2026-11-12",
     "url": "https://stocktwits.com/news-articles/markets/equity/core-weave-s-bonds-signal-cooling-investor-angst-on-elevated-debt-load/cNGC3QVR9Oc"
    }
   ],
   "quotes": [
    {
     "source": "Stocktwits",
     "quote": "The company's 9.75% notes due in 2031 rose 0.3 percentage points to 82.25% of the face value on Thursday morning, Bloomberg data showed.",
     "url": "https://stocktwits.com/news-articles/markets/equity/core-weave-s-bonds-signal-cooling-investor-angst-on-elevated-debt-load/cNGC3QVR9Oc"
    },
    {
     "source": "Stocktwits",
     "quote": "the cost of insuring the company's debt against default experienced a significant drop, Bloomberg data showed.",
     "url": "https://stocktwits.com/news-articles/markets/equity/core-weave-s-bonds-signal-cooling-investor-angst-on-elevated-debt-load/cNGC3QVR9Oc"
    }
   ],
   "short": "CoreWeave bonds rose and its debt insurance cost dropped",
   "signal": "insure",
   "lean": "further"
  },
  {
   "id": "nvda-interim-ceo-release",
   "date": "2026-11-12",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia's own release on the change at the top says the board is starting a search for a permanent chief executive and appointed Harvey Jones as its first-ever board chair. It says the company expects operations, customer commitments and its product plans to continue without interruption.",
   "why": "Context, zero points. A leadership change in the company's own name does not fit any spending, sales or debt rule.",
   "gains": "Said by Nvidia, in its own release. Who gains when a change at the top is told as calm continuity, and what questions does that leave open?",
   "use": "Read the company's own release next to the press reports and compare what each one says.",
   "sources": [
    {
     "name": "Nvidia Newsroom",
     "date": "2026-11-12",
     "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
    }
   ],
   "quotes": [
    {
     "source": "Nvidia Newsroom",
     "quote": "The Board is initiating a search for a permanent Chief Executive Officer and will consider internal and external candidates.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
    },
    {
     "source": "Nvidia Newsroom",
     "quote": "The Board of Directors appointed Harvey C. Jones as its first-ever Chair of the Board.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
    },
    {
     "source": "Nvidia Newsroom",
     "quote": "we expect the company’s operations, customer commitments and product roadmap to continue without interruption.",
     "url": "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition"
    }
   ],
   "date_label": "Nov 12"
  },
  {
   "id": "nebius-capex-raise-nov",
   "date": "2026-11-12",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nebius raised its 2026 spending forecast to about 27 billion dollars from a range of 20 billion to 25 billion. In the same report it said delays at outside data centers pushed some sales into next year.",
   "why": "Context, zero points. The one source on file is a trade site's summary, not Nebius's own release, and the spending rule wants the raise in the company's own name. It would score with the company's own words.",
   "gains": "Said by Securities.io, a trade site, summarising Nebius's quarterly results. Who gains when a company spends more while some of its sales slip a few months, and who carries the gap?",
   "use": "Read spending and sales side by side. A raise in one with a delay in the other is worth a second look.",
   "sources": [
    {
     "name": "Securities.io",
     "date": "2026-11-12",
     "url": "https://www.securities.io/nebius-raises-capex-to-27-billion-as-capacity-delays-shift-revenue/"
    }
   ],
   "quotes": [
    {
     "source": "Securities.io",
     "quote": "Nebius raised 2026 capital spending to roughly $27 billion while pushing some revenue into 2027.",
     "url": "https://www.securities.io/nebius-raises-capex-to-27-billion-as-capacity-delays-shift-revenue/"
    },
    {
     "source": "Securities.io",
     "quote": "raised its 2026 capital-expenditure forecast to approximately $27 billion from $20 billion to $25 billion.",
     "url": "https://www.securities.io/nebius-raises-capex-to-27-billion-as-capacity-delays-shift-revenue/"
    },
    {
     "source": "Securities.io",
     "quote": "delays at third-party facilities push some expected revenue into the first half of 2027",
     "url": "https://www.securities.io/nebius-raises-capex-to-27-billion-as-capacity-delays-shift-revenue/"
    }
   ],
   "date_label": "Nov 12",
   "derived": [
    "Raise measured against the top of the old range: 27 billion minus 25 billion is 2 billion dollars, small."
   ]
  },
  {
   "id": "spacex-74b-campuses-nov12",
   "date": "2026-11-12",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "SpaceX said it plans to invest more than 74 billion dollars in two AI computing campuses: more than 24 billion at its Starbase site in South Texas and about 50 billion in Cochise County, Arizona.",
   "why": "Context, zero points. This is a new plan, not a raise of a spending plan SpaceX had already given, and the spending-raised rule scores only a raise. It is listed so the size of the build-out is on the record.",
   "gains": "Said by SpaceX in its own release, as reported by StockAnalysis. SpaceX presented the plan as good for the towns near the sites. Who gains from a large headline number, and over how many years will it be spent?",
   "use": "Set the 74 billion next to what SpaceX already spends: 16.4 billion dollars on capital projects in its third quarter.",
   "sources": [
    {
     "name": "StockAnalysis",
     "date": "2026-11-13",
     "url": "https://stockanalysis.com/news/spacex-74-billion-data-centers-texas-arizona/"
    }
   ],
   "quotes": [
    {
     "source": "StockAnalysis",
     "quote": "said on Thursday that it plans to invest more than $74B in two AI supercomputing campuses in Texas and Arizona.",
     "url": "https://stockanalysis.com/news/spacex-74-billion-data-centers-texas-arizona/",
     "about": "SpaceX, on November 12"
    },
    {
     "source": "StockAnalysis",
     "quote": "The company expects to spend more than $24B at its Starbase site in South Texas.",
     "url": "https://stockanalysis.com/news/spacex-74-billion-data-centers-texas-arizona/",
     "about": "SpaceX"
    },
    {
     "source": "StockAnalysis",
     "quote": "About $50B goes to Cochise County, a rural part of Arizona east of Tucson.",
     "url": "https://stockanalysis.com/news/spacex-74-billion-data-centers-texas-arizona/"
    },
    {
     "source": "StockAnalysis",
     "quote": "SpaceX presented the plan as good for the towns around the sites.",
     "url": "https://stockanalysis.com/news/spacex-74-billion-data-centers-texas-arizona/"
    },
    {
     "source": "StockAnalysis",
     "quote": "It spent $16.4B on capital projects in the quarter",
     "url": "https://stockanalysis.com/news/spacex-74-billion-data-centers-texas-arizona/",
     "about": "SpaceX, in its third quarter"
    }
   ]
  },
  {
   "id": "openai-q3-revenue",
   "date": "2026-11-10",
   "status": "watching",
   "rule": "revenue",
   "size": "small",
   "text": "Bloomberg reports, from unnamed people, that OpenAI's sales reached 10 billion dollars in the three months to September, up nearly 50 percent from the quarter before and almost three times a year earlier.",
   "why": "Watching, zero points. The numbers come from people familiar with the matter after an investor call, which is an unnamed source. The rise is under 10 billion, so it would be small if confirmed.",
   "gains": "Said by unnamed people after a private investor call, reported by Bloomberg. Who gains when a private company's best number travels without its full accounts? Why this way and not a filing?",
   "use": "Treat a leaked number as a lead. It counts here when the company puts its name on it.",
   "sources": [
    {
     "name": "Bloomberg",
     "date": "2026-11-11",
     "url": "https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion"
    }
   ],
   "quotes": [
    {
     "source": "Bloomberg",
     "quote": "OpenAI's quarterly revenue hit $10 billion for the first time in the three months ending in September.",
     "url": "https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion"
    },
    {
     "source": "Bloomberg",
     "quote": "increased nearly 50% from the prior quarter and almost threefold from the same period a year earlier.",
     "url": "https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion",
     "about": "OpenAI's quarterly revenue"
    },
    {
     "source": "Bloomberg",
     "quote": "according to people familiar with the matter",
     "url": "https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion"
    },
    {
     "source": "Bloomberg",
     "quote": "The financial details were shared with investors during a call on Tuesday.",
     "url": "https://news.bloombergtax.com/private-equity/openai-third-quarter-revenue-soars-nearly-50-to-10-billion"
    }
   ]
  },
  {
   "id": "nvda-order-cut-report",
   "date": "2026-11-10",
   "status": "watching",
   "rule": "chips",
   "size": "small",
   "text": "A Taiwan paper reported Nvidia may slow its chip orders. Industry sources in the same report said orders and capacity are unchanged for now.",
   "why": "Watching, zero points. Unnamed sources, not confirmed by Nvidia or its chip maker, and no dollar figure, so it would be small if confirmed.",
   "gains": "Said by a Taiwan paper citing unnamed supply sources, while others in the same report say nothing changed. Who gains if this spreads before anyone confirms it?",
   "use": "An unconfirmed report is a question, not an answer. Wait for the buyer or the maker to say it.",
   "sources": [
    {
     "name": "TrendForce (citing Commercial Times)",
     "date": "2026-11-10",
     "url": "https://www.trendforce.com/news/?p=66399"
    }
   ],
   "quotes": [
    {
     "source": "TrendForce (citing Commercial Times)",
     "quote": "NVIDIA may slow chip orders",
     "url": "https://www.trendforce.com/news/?p=66399"
    },
    {
     "source": "TrendForce (citing Commercial Times)",
     "quote": "industry sources say orders and production capacity remain unchanged for now.",
     "url": "https://www.trendforce.com/news/?p=66399"
    }
   ]
  },
  {
   "id": "coreweave-paid-down",
   "date": "2026-11-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "CoreWeave's chief executive said the company has paid down more than 4 billion dollars of debt from customer contract cash, as planned, and will not sell unsecured bonds at current rates. It paid 846 million dollars in interest in the quarter.",
   "why": "Context, zero points. A payment made on schedule is what a borrower is supposed to do, so it does not score. It is read on the borrowers row, leaning further.",
   "gains": "Said by CoreWeave's chief executive, Michael Intrator, with its results. A company describes its own debt in its own words. Does the next filing show the same number?",
   "use": "Paying on time is the baseline, not a bonus. The thing to watch is whether the payments keep coming from customers and not from new loans.",
   "sources": [
    {
     "name": "Constellation Research",
     "date": "2026-11-10",
     "url": "https://www.constellationr.com/insights/news/coreweaves-q3-shows-revenue-surge-ceo-aims-allay-debt-worries"
    }
   ],
   "quotes": [
    {
     "source": "Constellation Research",
     "quote": "The cash flow from those contracts pays interest and repays the principal over the contract term,",
     "url": "https://www.constellationr.com/insights/news/coreweaves-q3-shows-revenue-surge-ceo-aims-allay-debt-worries",
     "about": "CoreWeave's loans matched to customer contracts, in Michael Intrator's words"
    },
    {
     "source": "Constellation Research",
     "quote": "As planned, we have already paid down more than 4 billion of debt through this mechanism.",
     "url": "https://www.constellationr.com/insights/news/coreweaves-q3-shows-revenue-surge-ceo-aims-allay-debt-worries",
     "about": "Michael Intrator, CoreWeave's chief executive"
    },
    {
     "source": "Constellation Research",
     "quote": "we will not use the unsecured debt market to fund our business at current yields",
     "url": "https://www.constellationr.com/insights/news/coreweaves-q3-shows-revenue-surge-ceo-aims-allay-debt-worries",
     "about": "Michael Intrator, on CoreWeave's borrowing"
    },
    {
     "source": "Constellation Research",
     "quote": "In the third quarter, CoreWeave paid $846 million in interest.",
     "url": "https://www.constellationr.com/insights/news/coreweaves-q3-shows-revenue-surge-ceo-aims-allay-debt-worries"
    }
   ],
   "short": "CoreWeave says it paid down over 4 billion of debt, as planned",
   "signal": "paying",
   "lean": "further"
  },
  {
   "id": "tsmc-oct-sales",
   "date": "2026-11-10",
   "status": "scored",
   "rule": "orders",
   "size": "small",
   "text": "TSMC's October sales were up 59.7 percent from a year earlier and 14.7 percent from September, by the company's own data. Analysts tied it to demand for AI.",
   "why": "A chip maker reporting its own sales rising. No dollar change is stated in the quote, so small.",
   "gains": "Said by TSMC's monthly sales data, as carried by Taiwan's Central News Agency. Does one strong month say what the buyers will order next year?",
   "use": "Watch whether the monthly sales line keeps rising in the next two reports.",
   "sources": [
    {
     "name": "Focus Taiwan",
     "date": "2026-11-10",
     "url": "https://focustaiwan.tw/business/202611100014"
    }
   ],
   "quotes": [
    {
     "source": "Focus Taiwan",
     "quote": "posted consolidated sales of NT$586.89 billion (US$17.81 billion), up 59.7 percent from a year earlier and 14.7 percent from September, according to company data.",
     "url": "https://focustaiwan.tw/business/202611100014",
     "about": "TSMC's October sales"
    },
    {
     "source": "Focus Taiwan",
     "quote": "analysts attributed the growth to strong global demand for artificial intelligence (AI) applications.",
     "url": "https://focustaiwan.tw/business/202611100014",
     "about": "the rise in TSMC's October sales"
    }
   ],
   "date_label": "Nov 10",
   "rail": "TSMC's October sales rose from a year earlier, by the company's own data",
   "event": "tsmc-sales-2026-10"
  },
  {
   "id": "crwv-capex-raised-nov",
   "date": "2026-11-10",
   "status": "scored",
   "rule": "kept",
   "size": "small",
   "text": "CoreWeave raised the low end of its 2026 capital spending range, so the plan is now 37 to 39 billion dollars instead of 35 to 39 billion. It said it expects to deliver to customers sooner than planned.",
   "why": "A cloud company raising its spending plan in its own release. The raise is 2 billion dollars on the low end, which is small.",
   "gains": "Said by CoreWeave in its own results release. Who gains when a spending raise is framed as delivering sooner, and what is paying for it?",
   "use": "Read a raised spending plan next to the company's debt and interest cost, not alone.",
   "sources": [
    {
     "name": "CoreWeave release (Investing News Network)",
     "date": "2026-11-10",
     "url": "https://investingnews.com/coreweave-reports-strong-third-quarter-2026-results/"
    }
   ],
   "quotes": [
    {
     "source": "CoreWeave release (Investing News Network)",
     "quote": "We now expect full year 2026 capital expenditures of $37 billion to $39 billion, raising the low end of our prior guidance range of $35 billion to $39 billion.",
     "url": "https://investingnews.com/coreweave-reports-strong-third-quarter-2026-results/"
    },
    {
     "source": "CoreWeave release (Investing News Network)",
     "quote": "This is as a result of our expectation to deploy infrastructure and deliver it to customers sooner than planned.",
     "url": "https://investingnews.com/coreweave-reports-strong-third-quarter-2026-results/"
    },
    {
     "source": "CoreWeave release (Investing News Network)",
     "quote": "The Essential Cloud for AI",
     "url": "https://investingnews.com/coreweave-reports-strong-third-quarter-2026-results/",
     "about": "how CoreWeave describes itself in the release"
    }
   ],
   "date_label": "Nov 10",
   "rail": "CoreWeave raised the low end of its 2026 spending range",
   "derived": [
    "Low end moved from 35 billion to 37 billion dollars: a raise of 2 billion dollars, under 10 billion, so small."
   ],
   "event": "coreweave-capex-guidance-2026-11"
  },
  {
   "id": "crwv-q3-revenue",
   "date": "2026-11-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "CoreWeave reported third-quarter sales of 3.66 billion dollars, up 168 percent from 1.37 billion a year earlier.",
   "why": "Context, zero points. The figure is CoreWeave's total sales, and the paying-customers rule counts sales from AI use by people and businesses. Listed so the results season is complete.",
   "gains": "Said by CoreWeave, relayed by a tech trade site. Who gains when sales growth leads the story, and who are the customers behind it?",
   "use": "Read the sales line next to the interest line before judging the quarter.",
   "sources": [
    {
     "name": "Pulse 2",
     "date": "2026-11-11",
     "url": "https://pulse2.com/coreweave-record-q3-revenue-reaches-3-66-billion-as-backlog-grows-to-132-5-billion/"
    }
   ],
   "quotes": [
    {
     "source": "Pulse 2",
     "quote": "CoreWeave reported record third-quarter 2026 revenue of $3.66 billion, up 168% from $1.37 billion a year earlier",
     "url": "https://pulse2.com/coreweave-record-q3-revenue-reaches-3-66-billion-as-backlog-grows-to-132-5-billion/"
    }
   ],
   "date_label": "Nov 10"
  },
  {
   "id": "akamai-sp-junk-nov9",
   "date": "2026-11-09",
   "status": "scored",
   "rule": "downgrade",
   "size": "big",
   "text": "S&P cut Akamai's credit rating to BB+ from BBB-, from the lowest investment grade into junk, and Moody's cut it one notch to Baa3, the lowest investment grade, both on the same day. Both pointed to higher borrowing in 2027. Akamai was selling 2.5 billion dollars of convertible bonds to pay for its cloud build-out, which includes an 11.6 billion dollar computing deal with Anthropic, after its bank lenders agreed to let it take on the extra debt.",
   "why": "A rating firm cut an AI borrower's rating across the line between investment grade and junk, so it is big. Moody's cut on the same day for the same borrowing, so the two cuts are one event, sized on the larger move and scored once. The bond sale and the bank waivers that came with it are part of the same event and are not scored again.",
   "gains": "Said by S&P and Moody's, as reported by IFR. Who gains when a borrower keeps raising money as its rating falls: the banks that sell the bonds, the buyers paid 1 percent, or the AI lab the computing is for?",
   "use": "Find the line between investment grade and junk on a rating chart. Watch whether other AI cloud borrowers that fund build-outs with convertible bonds get the same treatment.",
   "sources": [
    {
     "name": "IFR",
     "date": "2026-11-14",
     "url": "https://www.ifre.com/equities/2512575/akamais-convertible-addiction-leads-to-another-us2.5bn-hit"
    }
   ],
   "quotes": [
    {
     "source": "IFR",
     "quote": "S&P moved it into junk territory at BB+ from BBB",
     "url": "https://www.ifre.com/equities/2512575/akamais-convertible-addiction-leads-to-another-us2.5bn-hit",
     "about": "Akamai"
    },
    {
     "source": "IFR",
     "quote": "cut it one notch to the lowest investment-grade rating of Baa3",
     "url": "https://www.ifre.com/equities/2512575/akamais-convertible-addiction-leads-to-another-us2.5bn-hit",
     "about": "Moody's, on Akamai"
    },
    {
     "source": "IFR",
     "quote": "both downgraded Akamai on Monday due to elevated leverage in 2027",
     "url": "https://www.ifre.com/equities/2512575/akamais-convertible-addiction-leads-to-another-us2.5bn-hit",
     "about": "Moody's and S&P"
    },
    {
     "source": "IFR",
     "quote": "Akamai Technologies raised US$2.5bn on Monday from the two-part sale of convertible bonds to fund the continued buildout of its cloud infrastructure business, after gaining waivers from bank lenders to take on the extra debt and despite being downgraded by two ratings agencies.",
     "url": "https://www.ifre.com/equities/2512575/akamais-convertible-addiction-leads-to-another-us2.5bn-hit"
    },
    {
     "source": "IFR",
     "quote": "including to support an US$11.6bn compute offtake agreement signed in September with Anthropic",
     "url": "https://www.ifre.com/equities/2512575/akamais-convertible-addiction-leads-to-another-us2.5bn-hit",
     "about": "Akamai's planned capex"
    },
    {
     "source": "IFR",
     "quote": "The two-year CB launched at US$1.1bn and priced at a 1% coupon",
     "url": "https://www.ifre.com/equities/2512575/akamais-convertible-addiction-leads-to-another-us2.5bn-hit",
     "about": "Akamai's convertible bonds"
    }
   ],
   "rail": "S&P cut Akamai's rating into junk over debt for its AI cloud build-out",
   "event": "akamai-ratings-2026-11"
  },
  {
   "id": "coreweave-yield-16",
   "date": "2026-11-06",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On November 6 lenders were asking more than 16 percent a year to hold CoreWeave's 2032 bonds, and the price of insuring its debt had jumped.",
   "why": "Context, zero points. A bond price is still a price. It is read on the cost-to-insure row, leaning closer.",
   "gains": "Said by CNBC. CNBC points to incoming governors who may slow or cancel data centers. Who earns more when a loan looks riskier? Is the risk in the company, or in the politics around it?",
   "use": "A lender's asking rate is a public risk score. The higher it climbs, the more risk lenders see.",
   "sources": [
    {
     "name": "CNBC",
     "date": "2026-11-06",
     "url": "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html"
    }
   ],
   "quotes": [
    {
     "source": "CNBC",
     "quote": "Published Fri, Nov 6 2026 12:02 PM EST",
     "url": "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html"
    },
    {
     "source": "CNBC",
     "quote": "The yield on its 2032 bond with a 9.625% coupon has climbed above 16%.",
     "url": "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html",
     "about": "CoreWeave"
    },
    {
     "source": "CNBC",
     "quote": "five-year credit default swaps spiked above 1,289 basis points on Thursday",
     "url": "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html",
     "about": "the cost of insuring CoreWeave's debt"
    },
    {
     "source": "CNBC",
     "quote": "at least some data center spending will be delayed or scrapped under incoming Democratic governors.",
     "url": "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html"
    }
   ],
   "short": "CoreWeave 2032 bond yield climbed above 16 percent",
   "signal": "insure",
   "lean": "closer"
  },
  {
   "id": "nov5-market-fall",
   "date": "2026-11-05",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The Nasdaq fell 5.5 percent on November 5, its worst day in over a year, and the S&P 500 fell 4.4 percent. Nvidia fell 9.3 percent, leaving it down for the year, on worries that building of AI data centers may slow.",
   "why": "Context, zero points. A price move on a worry, with no confirmed cut behind it. Prices alone do not score.",
   "gains": "Said by the wire services. The reason they gave is a worry, not an event. Who gains from a big one-day number? What was actually cancelled that day?",
   "use": "Separate the move from the cause. The reports gave a worry as the reason, not a confirmed cut.",
   "sources": [
    {
     "name": "AP (Scripps News)",
     "date": "2026-11-05",
     "url": "https://www.scrippsnews.com/politics/economy/a-wipeout-for-ai-stocks-sends-wall-street-reeling"
    },
    {
     "name": "International Business Times",
     "date": "2026-11-06",
     "url": "https://www.ibtimes.com/tech-stocks-ai-spending-fears-market-selloff-3809480"
    },
    {
     "name": "Latin Times",
     "date": "2026-11-18",
     "url": "https://www.latintimes.com/wall-streets-ai-bet-faces-reckoning-nasdaq-correction-deepens-after-nvidia-fallout-601517"
    }
   ],
   "quotes": [
    {
     "source": "Latin Times",
     "quote": "On November 5",
     "url": "https://www.latintimes.com/wall-streets-ai-bet-faces-reckoning-nasdaq-correction-deepens-after-nvidia-fallout-601517"
    },
    {
     "source": "Latin Times",
     "quote": "5.5% in its worst single session in over a year.",
     "url": "https://www.latintimes.com/wall-streets-ai-bet-faces-reckoning-nasdaq-correction-deepens-after-nvidia-fallout-601517",
     "about": "the Nasdaq, on November 5"
    },
    {
     "source": "AP (Scripps News)",
     "quote": "The S&P 500 fell 4.4% for its worst day since",
     "url": "https://www.scrippsnews.com/politics/economy/a-wipeout-for-ai-stocks-sends-wall-street-reeling"
    },
    {
     "source": "AP (Scripps News)",
     "quote": "Nvidia, the chip company that quickly became the face of the AI boom, fell 9.3% and was by far the heaviest weight on the S&P 500.",
     "url": "https://www.scrippsnews.com/politics/economy/a-wipeout-for-ai-stocks-sends-wall-street-reeling"
    },
    {
     "source": "International Business Times",
     "quote": "wiping out their remaining gains for 2026.",
     "url": "https://www.ibtimes.com/tech-stocks-ai-spending-fears-market-selloff-3809480",
     "about": "Nvidia's shares"
    },
    {
     "source": "AP (Scripps News)",
     "quote": "worries that the construction of further AI data centers may slow",
     "url": "https://www.scrippsnews.com/politics/economy/a-wipeout-for-ai-stocks-sends-wall-street-reeling"
    }
   ],
   "kind": "drop",
   "short": "Nasdaq fell 5.5 percent; S&P 500 fell 4.4 percent"
  },
  {
   "id": "meta-bond-nov4",
   "date": "2026-11-04",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Meta raised 15 billion dollars in a five-part bond sale to pay for AI building. Buyers put in orders for as much as 58 billion dollars, about 3.9 times what Meta asked for.",
   "why": "Context, zero points. It belongs to the same week's wave of big tech bond sales, which is already scored once on November 2, and one event scores once. It is read on the lending row and leans neither way: more borrowing on one side, eager lenders on the other.",
   "gains": "Said by Techeconomy, a tech trade site, citing a regulatory filing. Lenders lined up for this one. Who earns from each new bond, and what does eager lending tell you: strength, or easy money?",
   "use": "Strong demand for a bond says lenders trust this borrower today. It does not tell you what the borrowed money will bring in.",
   "sources": [
    {
     "name": "Techeconomy",
     "date": "2026-11-04",
     "url": "https://techeconomy.ng/meta-15-billion-bond-sale-ai-expansion"
    },
    {
     "name": "Bloomberg (The Star)",
     "date": "2026-11-04",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales"
    }
   ],
   "quotes": [
    {
     "source": "Techeconomy",
     "quote": "Meta Platforms has raised $15 billion through a five-part US dollar bond sale, adding to the funds it is seeking for its expanding artificial intelligence infrastructure.",
     "url": "https://techeconomy.ng/meta-15-billion-bond-sale-ai-expansion"
    },
    {
     "source": "Techeconomy",
     "quote": "Investors placed orders worth as much as $58 billion for the offering, about 3.9 times the amount Meta planned to raise.",
     "url": "https://techeconomy.ng/meta-15-billion-bond-sale-ai-expansion"
    },
    {
     "source": "Techeconomy",
     "quote": "According to a regulatory filing, the offering includes",
     "url": "https://techeconomy.ng/meta-15-billion-bond-sale-ai-expansion"
    },
    {
     "source": "Bloomberg (The Star)",
     "quote": "Oracle Corp sold US$10bil of bonds on Monday alongside selling an equal amount of equity, while Meta Platforms Inc is eyeing at least US$20bil from a potential debt offering",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales",
     "about": "the same week's wave of bond sales, scored on November 2"
    }
   ],
   "derived": [
    "November 2: the Monday of the bond sales already scored (see that fact)"
   ],
   "short": "Meta raised 15 billion in bonds; orders reached 58 billion",
   "signal": "papers",
   "lean": "none"
  },
  {
   "id": "amd-q3-datacenter",
   "date": "2026-11-03",
   "status": "scored",
   "rule": "orders",
   "size": "small",
   "text": "AMD said its data center sales nearly doubled from a year earlier in the third quarter, with the chief executive saying demand for its AI chips and server chips keeps strengthening.",
   "why": "A chip maker reporting sales growth in its own name. The data center rise in dollars is under 10 billion, so it is small.",
   "gains": "Said by AMD's chief executive, Lisa Su, in the company's own release. Who gains when the best segment leads the headline, and what do the other segments show?",
   "use": "Compare this with the Nvidia and Micron sales rows to see whether chip sales are rising everywhere or in a few places.",
   "sources": [
    {
     "name": "Jon Peddie Research",
     "date": "2026-11-04",
     "url": "https://www.jonpeddie.com/news/amd-reports-third-quarter-revenue-of-13-4-billion-up-45-y-y/"
    }
   ],
   "quotes": [
    {
     "source": "Jon Peddie Research",
     "quote": "Data Center segment sales nearly doubled year over year",
     "url": "https://www.jonpeddie.com/news/amd-reports-third-quarter-revenue-of-13-4-billion-up-45-y-y/",
     "about": "AMD, quoting its chief executive Lisa Su"
    },
    {
     "source": "Jon Peddie Research",
     "quote": "Demand for our Instinct and Epyc products continued to strengthen",
     "url": "https://www.jonpeddie.com/news/amd-reports-third-quarter-revenue-of-13-4-billion-up-45-y-y/",
     "about": "AMD chief executive Lisa Su"
    }
   ],
   "date_label": "Nov 3",
   "rail": "AMD said data center segment sales nearly doubled from a year earlier",
   "event": "amd-datacenter-sales-2026-11"
  },
  {
   "id": "big-tech-bond-week",
   "date": "2026-11-02",
   "status": "scored",
   "rule": "debt",
   "size": "medium",
   "text": "Oracle sold 10 billion dollars of bonds paying up to 8.65 percent and Alphabet 6 billion euros on one Monday, and Microsoft sold 25 billion.",
   "why": "Tens of billions borrowed for AI building in these sales: 10 to 100 billion is medium.",
   "gains": "Said by the companies' own bond sales, reported by Bloomberg. Who earns from each new bond: the banks, the lenders, the raters? Who pays if the demand comes late?",
   "use": "Debt has to be repaid whether or not the customers show up. Watch the interest lenders ask for: it is their read of the risk.",
   "sources": [
    {
     "name": "Bloomberg (The Star)",
     "date": "2026-11-04",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales"
    },
    {
     "name": "24/7 Wall St.",
     "date": "2026-11-03",
     "url": "https://247wallst.com/investing/2026/11/03/big-tech-just-tried-to-borrow-more-than-35-billion-in-a-single-day/"
    }
   ],
   "quotes": [
    {
     "source": "Bloomberg (The Star)",
     "quote": "Oracle Corp sold US$10bil of bonds on Monday.",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales"
    },
    {
     "source": "Bloomberg (The Star)",
     "quote": "Microsoft Corp sold US$25bil of bonds, its first US offering since 2017.",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales"
    },
    {
     "source": "Bloomberg (The Star)",
     "quote": "Alphabet ended up paying up to draw investors to its €6bil (US$6.73bil) offering",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "coupons from 7.000% to 8.650%",
     "url": "https://247wallst.com/investing/2026/11/03/big-tech-just-tried-to-borrow-more-than-35-billion-in-a-single-day/",
     "about": "Oracle's bonds"
    },
    {
     "source": "Bloomberg (The Star)",
     "quote": "pushing ahead with plans to raise money for investments related to artificial intelligence",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales"
    },
    {
     "source": "Bloomberg (The Star)",
     "quote": "Companies have borrowed more than US$330bil from US high-grade corporate bonds to fund AI investments this year",
     "url": "https://www.thestar.com.my/business/business-news/2026/11/04/ai-sparks-new-wave-of-big-tech-bond-sales"
    },
    {
     "source": "24/7 Wall St.",
     "quote": "three of the biggest AI spenders came to the bond market at once",
     "url": "https://247wallst.com/investing/2026/11/03/big-tech-just-tried-to-borrow-more-than-35-billion-in-a-single-day/"
    }
   ],
   "rail": "Oracle, Alphabet and Microsoft sold tens of billions of dollars in bonds to pay for AI building",
   "event": "bond-wave-2026-11-w1"
  },
  {
   "id": "pltr-q3-us-commercial",
   "date": "2026-11-02",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Palantir's US commercial sales rose 148 percent from a year earlier to 984 million dollars in the third quarter, passing its US government sales for the first time. Its chief executive tied the growth to demand for enterprise AI.",
   "why": "Context, zero points. Palantir's chief executive ties the growth to demand for enterprise AI, but the figure is for all US commercial sales, and the paying-customers rule counts sales from AI use.",
   "gains": "Said by Palantir's chief executive, as relayed by Beinsure. Who gains when a letter to shareholders links the growth to AI, and how much of it is AI?",
   "use": "Ask how much of a company's growth it says comes from AI, and whether the figure is audited.",
   "sources": [
    {
     "name": "Beinsure",
     "date": "2026-11-06",
     "url": "https://beinsure.com/news/palantir-revenue-surges-as-us-commercial-grows/"
    }
   ],
   "quotes": [
    {
     "source": "Beinsure",
     "quote": "US commercial revenue surged 148% to $984 mn, exceeding US government revenue for the first time in the company’s history.",
     "url": "https://beinsure.com/news/palantir-revenue-surges-as-us-commercial-grows/"
    },
    {
     "source": "Beinsure",
     "quote": "CEO Alex Karp attributed the expansion to demand for enterprise AI",
     "url": "https://beinsure.com/news/palantir-revenue-surges-as-us-commercial-grows/"
    }
   ],
   "date_label": "Nov 2"
  },
  {
   "id": "sp-meta-outlook",
   "date": "2026-10-30",
   "status": "scored",
   "rule": "downgrade",
   "size": "small",
   "text": "S&P lowered its outlook on Meta's credit rating to negative from stable, citing its spending, its data center leases and doubt about earning the AI money back. S&P says Meta's debt measure has gone from 0.1 toward 1.0, the level at which the rating could be cut.",
   "why": "A rating firm lowering its outlook on an AI borrower. An outlook change is small. The rating stays where it is for now.",
   "gains": "Said by S&P, a credit rating firm. Who gains when a warning arrives as an outlook instead of a cut, and why now?",
   "use": "A lease is a promise to pay, like a loan. When a company's leases grow, read them next to its borrowing.",
   "sources": [
    {
     "name": "Alliance News (VZ)",
     "date": "2026-11-02",
     "url": "https://www.vermoegenszentrum.ch/en/stock-exchange-and-markets/news/sp-global-cuts-meta-platforms-ratings-outlook-negative"
    }
   ],
   "quotes": [
    {
     "source": "Alliance News (VZ)",
     "quote": "S&P Global Ratings on Friday lowers its outlook on Meta's credit rating to 'negative' from 'stable'",
     "url": "https://www.vermoegenszentrum.ch/en/stock-exchange-and-markets/news/sp-global-cuts-meta-platforms-ratings-outlook-negative"
    },
    {
     "source": "Alliance News (VZ)",
     "quote": "citing Meta's high capital expenditure, lease obligations for data centres, and concerns about Meta's ability to monetise its high spending on artificial intelligence.",
     "url": "https://www.vermoegenszentrum.ch/en/stock-exchange-and-markets/news/sp-global-cuts-meta-platforms-ratings-outlook-negative"
    },
    {
     "source": "Alliance News (VZ)",
     "quote": "threatens to push debt leverage above the downgrade threshold for its current AA- rating as early as next year",
     "url": "https://www.vermoegenszentrum.ch/en/stock-exchange-and-markets/news/sp-global-cuts-meta-platforms-ratings-outlook-negative"
    },
    {
     "source": "Alliance News (VZ)",
     "quote": "S&P says, noting that Meta's debt leverage has leapt from 0.1x as recently as last year toward the AA- downgrade threshold of 1.0x.",
     "url": "https://www.vermoegenszentrum.ch/en/stock-exchange-and-markets/news/sp-global-cuts-meta-platforms-ratings-outlook-negative"
    }
   ],
   "date_label": "Oct 30",
   "rail": "S&P lowered its outlook on Meta's credit rating to negative from stable",
   "event": "meta-outlook-sp-2026-10"
  },
  {
   "id": "amzn-msft-spending-kept",
   "date": "2026-10-29",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Amazon kept its 2026 capital spending plan at about 220 billion dollars. Microsoft put its own at about 170 billion.",
   "why": "Context, zero points. Amazon kept its plan, and the Microsoft figure is a level, not a change, so neither scores. A raise would score, and so would a cut.",
   "gains": "Said by the companies on their results calls. Who gains when a big spender says nothing has changed? Is the plan paid from sales, or from borrowing?",
   "use": "A kept plan means the money is still flowing today. Read it next to the debt fact: how it is paid for matters as much as the size.",
   "sources": [
    {
     "name": "Fortune",
     "date": "2026-10-30",
     "url": "https://fortune.com/2026/10/30/why-big-tech-earnings-are-a-crucial-report-card-for-the-ai-boom-and-its-future/"
    }
   ],
   "quotes": [
    {
     "source": "Fortune",
     "quote": "On Thursday, Amazon reiterated that it expects its 2026 capital expenditures to be about $220 billion.",
     "url": "https://fortune.com/2026/10/30/why-big-tech-earnings-are-a-crucial-report-card-for-the-ai-boom-and-its-future/"
    },
    {
     "source": "Fortune",
     "quote": "Microsoft Chief Financial Officer Amy Hood said in a call with analysts that 2026 calendar-year spending on capital expenditures would reach about $170 billion",
     "url": "https://fortune.com/2026/10/30/why-big-tech-earnings-are-a-crucial-report-card-for-the-ai-boom-and-its-future/"
    }
   ]
  },
  {
   "id": "aws-q3-growth",
   "date": "2026-10-29",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Amazon said AWS sales grew 39 percent from a year earlier to 46.0 billion dollars in the third quarter, its fastest growth in nearly five years.",
   "why": "Context, zero points. The figure is for cloud sales as a whole, and the paying-customers rule counts sales from AI use. It is listed so the cloud picture is complete.",
   "gains": "Said by Amazon in its own release. Who gains when cloud growth leads the headline, and how much of it is AI use?",
   "use": "Cloud growth is a sign people are paying for the computing. Check how much of it Amazon says is AI.",
   "sources": [
    {
     "name": "Amazon release",
     "date": "2026-10-29",
     "url": "https://aboutamazon.com/news/company-news/amazon-earnings-q3-2026-report"
    }
   ],
   "quotes": [
    {
     "source": "Amazon release",
     "quote": "AWS segment sales increased 39% year-over-year to $46.0 billion.",
     "url": "https://aboutamazon.com/news/company-news/amazon-earnings-q3-2026-report"
    },
    {
     "source": "Amazon release",
     "quote": "AWS net sales increased 39.3%—its fastest growth in nearly five years",
     "url": "https://aboutamazon.com/news/company-news/amazon-earnings-q3-2026-report"
    }
   ],
   "date_label": "Oct 29"
  },
  {
   "id": "anthropic-texas-bond-delay",
   "date": "2026-10-29",
   "status": "watching",
   "rule": "debt",
   "size": "small",
   "text": "Bloomberg reports that a 5 billion to 7 billion dollar bond sale, meant to refinance a Texas data center campus leased to Anthropic, has been put off. The reason given is a state review of the power grid, not weak demand for AI.",
   "why": "Watching, zero points. It is a report by Bloomberg, passed on by other sites, with no bank or company on record. If confirmed it is borrowing under 10 billion dollars, so small.",
   "gains": "Said by Bloomberg, passed on by Crypto Briefing. Who gains when a delay is put down to a state review instead of buyer doubt, and could it be both?",
   "use": "When a bond sale slips, ask who is left holding the loan in the meantime.",
   "sources": [
    {
     "name": "Crypto Briefing",
     "date": "2026-10-29",
     "url": "https://cryptobriefing.com/texas-grid-audit-stalls-5b-7b-bond-sale-for-anthropic-data-center/"
    }
   ],
   "quotes": [
    {
     "source": "Crypto Briefing",
     "quote": "a grid audit by Texas state authorities, rather than investor demand for artificial intelligence, is delaying a significant refinancing effort",
     "url": "https://cryptobriefing.com/texas-grid-audit-stalls-5b-7b-bond-sale-for-anthropic-data-center/"
    },
    {
     "source": "Crypto Briefing",
     "quote": "The delay impacts a planned $5 billion to $7 billion bond sale intended to refinance the campus developed by Nexus Data Centers.",
     "url": "https://cryptobriefing.com/texas-grid-audit-stalls-5b-7b-bond-sale-for-anthropic-data-center/"
    }
   ],
   "date_label": "Oct 29"
  },
  {
   "id": "goog-cloud-q3-rev",
   "date": "2026-10-28",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Alphabet said Google Cloud sales were 30.71 billion dollars in the July to September quarter, against 15.16 billion a year earlier. Its chief executive credited demand for AI infrastructure and AI products.",
   "why": "Context, zero points. Alphabet's chief executive credits AI demand, but the figure is for Google Cloud as a whole, and the paying-customers rule counts sales from AI use. Amazon's and Microsoft's cloud figures are listed at zero for the same reason.",
   "gains": "Said by Alphabet's chief executive in the company's own earnings statement. Who gains when the best-looking number leads the release, and what do the other lines say?",
   "use": "Check whether a headline growth number comes from paying customers or from something else.",
   "sources": [
    {
     "name": "9to5Google",
     "date": "2026-10-28",
     "url": "https://9to5google.com/2026/10/28/alphabet-q3-2026-earnings/"
    }
   ],
   "quotes": [
    {
     "source": "9to5Google",
     "quote": "Cloud reported $30.71 billion (compared to $15.16 billion).",
     "url": "https://9to5google.com/2026/10/28/alphabet-q3-2026-earnings/"
    },
    {
     "source": "9to5Google",
     "quote": "Google Cloud revenues grew 103%, powered by huge demand for our AI infrastructure and AI solutions.",
     "url": "https://9to5google.com/2026/10/28/alphabet-q3-2026-earnings/"
    }
   ],
   "date_label": "Oct 28"
  },
  {
   "id": "skhynix-q3-sales",
   "date": "2026-10-28",
   "status": "scored",
   "rule": "orders",
   "size": "small",
   "text": "SK hynix reported third-quarter sales of 104.6 trillion won and said its AI memory is sold out through 2029.",
   "why": "A memory maker reporting its own sales rising sharply. The source gives won, not dollars, so it is sized small.",
   "gains": "Said by SK hynix, reported by the Korea Times. A maker saying its output is sold out is also a sales message; who else confirms the orders?",
   "use": "Check whether the buyers of these chips report spending that matches.",
   "sources": [
    {
     "name": "Korea Times",
     "date": "2026-10-28",
     "url": "https://www.koreatimes.co.kr/business/companies/20261028/sk-hynix-logs-record-q3-operating-profit-of-628-bil"
    }
   ],
   "quotes": [
    {
     "source": "Korea Times",
     "quote": "Third-quarter revenue rose 328 percent year-on-year",
     "url": "https://www.koreatimes.co.kr/business/companies/20261028/sk-hynix-logs-record-q3-operating-profit-of-628-bil"
    },
    {
     "source": "Korea Times",
     "quote": "third-quarter revenue of 104.6 trillion won",
     "url": "https://www.koreatimes.co.kr/business/companies/20261028/sk-hynix-logs-record-q3-operating-profit-of-628-bil"
    },
    {
     "source": "Korea Times",
     "quote": "SK hynix said its HBM products for AI accelerators and other DRAM products are sold out through 2029",
     "url": "https://www.koreatimes.co.kr/business/companies/20261028/sk-hynix-logs-record-q3-operating-profit-of-628-bil"
    }
   ],
   "date_label": "Oct 28",
   "rail": "SK hynix reported third-quarter sales up from a year earlier and said its AI memory is sold out",
   "event": "skhynix-sales-2026-10"
  },
  {
   "id": "msft-free-cash-q1",
   "date": "2026-10-28",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Microsoft generated 18.6 billion dollars of free cash flow in the quarter to September, about 10 billion more than analysts expected.",
   "why": "Context, zero points. A reading on the lending row that leans away from a pop: free cash flow is the cash a company has left after its capital spending. It is listed at zero because the cash rule wants the accounts to say what paid for the building, and Alphabet's cash result in the same week, which leans the other way, is at zero too.",
   "gains": "Said by Reuters, reporting Microsoft's results. Who gains when one quarter's cash figure is read as proof, and how long can it last if capital spending keeps rising?",
   "use": "Compare this with Alphabet's negative cash flow in the same week to see which company needs outside money.",
   "sources": [
    {
     "name": "Reuters via The Standard",
     "date": "2026-10-29",
     "url": "https://www.thestandard.com.hk/finance/article/346844/Microsofts-cloud-growth-cash-flow-offer-respite-from-AI-spending-fears"
    }
   ],
   "quotes": [
    {
     "source": "Reuters via The Standard",
     "quote": "generated US$18.6 billion in free cash flow in its fiscal first quarter ended September",
     "url": "https://www.thestandard.com.hk/finance/article/346844/Microsofts-cloud-growth-cash-flow-offer-respite-from-AI-spending-fears"
    },
    {
     "source": "Reuters via The Standard",
     "quote": "some US$10 billion more than analysts expected",
     "url": "https://www.thestandard.com.hk/finance/article/346844/Microsofts-cloud-growth-cash-flow-offer-respite-from-AI-spending-fears"
    }
   ],
   "date_label": "Oct 28",
   "short": "Microsoft generated 18.6 billion of free cash flow",
   "signal": "papers",
   "lean": "further"
  },
  {
   "id": "alphabet-fcf-negative",
   "date": "2026-10-28",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Alphabet reported negative free cash flow of 9.07 billion dollars in the third quarter as its capital spending jumped. Reuters says heavy AI spending has squeezed the free cash flow of Alphabet and Meta and raised their reliance on borrowing.",
   "why": "Context, zero points. It is the other side of the Microsoft cash result: spending ran ahead of cash made. Scoring here would need a borrowing event in the company's own name.",
   "gains": "Said by Reuters, reporting Alphabet's results. Who gains when spending outruns cash, and how will the gap be funded?",
   "use": "Look up whether a company's cash flow after building costs is positive or negative before comparing AI spenders.",
   "sources": [
    {
     "name": "Reuters via The Standard",
     "date": "2026-10-29",
     "url": "https://www.thestandard.com.hk/finance/article/346844/Microsofts-cloud-growth-cash-flow-offer-respite-from-AI-spending-fears"
    }
   ],
   "quotes": [
    {
     "source": "Reuters via The Standard",
     "quote": "Alphabet reported negative free cash flow of US$9.07 billion in the third quarter as capital spending jumped",
     "url": "https://www.thestandard.com.hk/finance/article/346844/Microsofts-cloud-growth-cash-flow-offer-respite-from-AI-spending-fears"
    },
    {
     "source": "Reuters via The Standard",
     "quote": "whose heavy AI investments have squeezed free cash flow and increased their reliance on borrowing",
     "url": "https://www.thestandard.com.hk/finance/article/346844/Microsofts-cloud-growth-cash-flow-offer-respite-from-AI-spending-fears"
    }
   ],
   "date_label": "Oct 28",
   "short": "Alphabet's free cash flow was negative 9.07 billion",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "msft-azure-q1",
   "date": "2026-10-28",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Microsoft's Azure cloud business grew 48 percent in the quarter to September, ahead of what analysts expected, Fortune reported.",
   "why": "Context, zero points. The figure is for cloud sales as a whole, and the paying-customers rule counts sales from AI use. It is listed so the cloud picture is complete.",
   "gains": "Said by Microsoft and reported by Fortune. Who gains when one growth number leads the story, and what does Microsoft say is AI and what is not?",
   "use": "Look for how much of cloud growth each company says comes from AI.",
   "sources": [
    {
     "name": "Fortune",
     "date": "2026-10-28",
     "url": "https://fortune.com/2026/10/28/microsofts-cloud-growth-accelerates-and-so-too-does-the-spending/"
    }
   ],
   "quotes": [
    {
     "source": "Fortune",
     "quote": "Its Azure cloud business grew by 48%, ahead of analyst estimates",
     "url": "https://fortune.com/2026/10/28/microsofts-cloud-growth-accelerates-and-so-too-does-the-spending/"
    }
   ],
   "date_label": "Oct 28"
  },
  {
   "id": "goog-capex-unchanged-oct28",
   "date": "2026-10-28",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Alphabet's finance chief said its 2026 capital spending range of 195 to 205 billion dollars is unchanged. She said spending should rise significantly in 2027, with details on the next call.",
   "why": "Context, zero points. A plan left unchanged scores nothing, and the 2027 line is a forecast.",
   "gains": "Said by Alphabet's finance chief on the earnings call. Who gains when this year's number holds while next year's is left open, and when will the figure come?",
   "use": "Mark the Q4 call as the date to check the 2027 number.",
   "sources": [
    {
     "name": "Alphabet call transcript (Singju Post)",
     "date": "2026-10-28",
     "url": "https://singjupost.com/alphabet-googl-q3-2026-earnings-call-transcript/"
    }
   ],
   "quotes": [
    {
     "source": "Alphabet call transcript (Singju Post)",
     "quote": "our full year 2026 CapEx guidance range of $195 billion to $205 billion remain unchanged",
     "url": "https://singjupost.com/alphabet-googl-q3-2026-earnings-call-transcript/"
    },
    {
     "source": "Alphabet call transcript (Singju Post)",
     "quote": "We continue to expect our CapEx to increase significantly in 2027 and we’ll provide further details on our Q4 call.",
     "url": "https://singjupost.com/alphabet-googl-q3-2026-earnings-call-transcript/"
    }
   ],
   "date_label": "Oct 28"
  },
  {
   "id": "ant-paying-revenue",
   "date": "2026-10-26",
   "status": "scored",
   "rule": "revenue",
   "size": "medium",
   "text": "Anthropic's sales were 16.3 billion dollars in the first half of 2026, up about 1,300 percent in a year. It reported a net loss of 80.7 billion dollars for the same half, largely from a rise in the value of bonds that convert into its shares. Its commitments are about 900 billion.",
   "why": "Sales rose by about 15 billion dollars in a year: 10 to 100 billion is medium.",
   "gains": "Said by Anthropic's own filing, written for people deciding whether to buy its shares. Its big cloud suppliers are also its investors and its customers. Who gains from a growth story as the shares go on sale? Are sales growing as fast as the bills?",
   "use": "Hold the numbers side by side yourself: 16.3 billion dollars of sales in half a year, an 80.7 billion loss, and about 900 billion committed.",
   "sources": [
    {
     "name": "NPR",
     "date": "2026-11-19",
     "url": "https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo"
    },
    {
     "name": "Reuters (Khaleej Times)",
     "date": "2026-10-26",
     "url": "https://www.khaleejtimes.com/business/anthropics-ipo-filing-shows-explosive-growth-risks-and-staggering-costs"
    },
    {
     "name": "TechCrunch, Nov 19",
     "date": "2026-11-19",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    },
    {
     "name": "Fortune",
     "date": "2026-10-26",
     "url": "https://fortune.com/2026/10/26/anthropics-s1-ipo-reveals-the-inner-workings-of-its-fast-evolving-compute-strategy/"
    }
   ],
   "quotes": [
    {
     "source": "NPR",
     "quote": "revenue in the first half of the year skyrocketed 1,300% at $16.3 billion.",
     "url": "https://www.stlpr.org/npr/2026-11-19/investors-scramble-for-a-piece-of-ai-giant-anthropic-in-blockbuster-ipo"
    },
    {
     "source": "Reuters (Khaleej Times)",
     "quote": "Revenue in this period stood at about $16.3 billion.",
     "url": "https://www.khaleejtimes.com/business/anthropics-ipo-filing-shows-explosive-growth-risks-and-staggering-costs"
    },
    {
     "source": "Reuters (Khaleej Times)",
     "quote": "net loss in the first half of 2026 widened sharply to $80.7 billion.",
     "url": "https://www.khaleejtimes.com/business/anthropics-ipo-filing-shows-explosive-growth-risks-and-staggering-costs"
    },
    {
     "source": "TechCrunch, Nov 19",
     "quote": "Anthropic has already committed to spend $900 billion, primarily for compute and infrastructure, according to a regulatory filing.",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    },
    {
     "source": "Fortune",
     "quote": "They're also customers of Anthropic's products, using its models.",
     "url": "https://fortune.com/2026/10/26/anthropics-s1-ipo-reveals-the-inner-workings-of-its-fast-evolving-compute-strategy/",
     "about": "Amazon, Google and Microsoft"
    },
    {
     "source": "Reuters (Khaleej Times)",
     "quote": "largely due to a rise in the fair value of bonds convertible into company's shares.",
     "url": "https://www.khaleejtimes.com/business/anthropics-ipo-filing-shows-explosive-growth-risks-and-staggering-costs"
    },
    {
     "source": "TechCrunch, Nov 19",
     "quote": "These companies are not just investors; they're also Anthropic's biggest suppliers.",
     "url": "https://techcrunch.com/2026/11/19/anthropics-ipo-puts-ais-circular-financing-boom-to-the-test/"
    }
   ],
   "rail": "Anthropic's half-year sales were 16.3 billion dollars, up about 1,300 percent, with about 900 billion committed",
   "derived": [
    "about 15 billion rise: 16.3 billion is 14 times the year before, so the rise is about 15.1"
   ],
   "event": "anthropic-h1-sales-2026-10"
  },
  {
   "id": "meta-fall-after-q3",
   "date": "2026-10-22",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Meta's third-quarter sales rose 26 percent to 64.60 billion dollars, above what analysts expected. The next day its shares were trading down 7.22 percent, after it outlined plans to spend more on infrastructure for AI.",
   "why": "Context, zero points. A fall after results that beat on sales would fit the falls-on-good-news rule, but the price on file is a quote taken during the day, not a close, and the source says the profit figure could not be clearly compared with forecasts. When it is not clear, it waits at zero.",
   "gains": "Said by AP and Business Today. Who gains from reading a share fall as a verdict on AI spending, and what did the profit line show?",
   "use": "Look for the closing price and the profit line before reading a share price as one message.",
   "sources": [
    {
     "name": "AP via News4Jax",
     "date": "2026-10-21",
     "url": "https://www.news4jax.com/business/2026/10/21/meta-q3-revenue-tops-estimates-and-zuckerberg-says-muse-accounts-have-topped-10-million/"
    },
    {
     "name": "Business Today",
     "date": "2026-10-22",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22"
    }
   ],
   "quotes": [
    {
     "source": "AP via News4Jax",
     "quote": "above the $63.34 billion expected by Wall Street analysts.",
     "url": "https://www.news4jax.com/business/2026/10/21/meta-q3-revenue-tops-estimates-and-zuckerberg-says-muse-accounts-have-topped-10-million/",
     "about": "Meta's third-quarter sales"
    },
    {
     "source": "Business Today",
     "quote": "Meta's third-quarter revenue increased 26% year-on-year to $64.60 billion, exceeding analysts' expectations of $63.37 billion.",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22"
    },
    {
     "source": "Business Today",
     "quote": "Meta shares were trading at $647.16, down $50.36, or 7.22%",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22"
    },
    {
     "source": "Business Today",
     "quote": "The decline came after the company outlined plans to increase investment in infrastructure to support its AI ambitions.",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22"
    },
    {
     "source": "Business Today",
     "quote": "was not clearly comparable with the $5.75 forecast cited for the quarter",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22",
     "about": "Meta's earnings per share"
    }
   ],
   "date_label": "Oct 22",
   "kind": "drop",
   "short": "Meta traded down 7.22 percent the day after results"
  },
  {
   "id": "junk-bonds-37b",
   "date": "2026-10-22",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Data center builders and new cloud firms have raised 37 billion dollars in junk bonds this year. Average yields on these bonds climbed to nearly 10 percent in a single week.",
   "why": "Context, zero points. A running total and a yield move, from a Forbes analysis summarised by Dealroom.",
   "gains": "Said by Dealroom, summarising Forbes. Who gains when junk-rated borrowers fund the build-out, and what do higher yields say about who will lend next?",
   "use": "Keep the year's total on hand and see whether it keeps growing or stalls.",
   "sources": [
    {
     "name": "Dealroom",
     "date": "2026-10-22",
     "url": "https://dealroom.co/news/165143-data-center-junk-bonds-hit-37b-in-2026-nearly-half-of-all-issuance/"
    }
   ],
   "quotes": [
    {
     "source": "Dealroom",
     "quote": "raised $37 billion in junk bonds to finance US data centers this year",
     "url": "https://dealroom.co/news/165143-data-center-junk-bonds-hit-37b-in-2026-nearly-half-of-all-issuance/"
    },
    {
     "source": "Dealroom",
     "quote": "Average yields on these bonds climbed to nearly 10% in a single week",
     "url": "https://dealroom.co/news/165143-data-center-junk-bonds-hit-37b-in-2026-nearly-half-of-all-issuance/"
    }
   ],
   "date_label": "Oct 22",
   "short": "Data center junk bonds reached 37 billion this year",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "meta-cds-record-oct22",
   "date": "2026-10-22",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The cost of insuring Meta's debt against default touched an all-time high on a Thursday, the day it raised the low end of its yearly spending forecast. Five-year contracts widened 7.6 basis points to 114.79.",
   "why": "Context, zero points. A price for insuring debt is a reading, not a company event. It leans closer because lenders asked for more to carry Meta's debt that day.",
   "gains": "Said by Reuters, citing Markit data. A price for insurance is set by traders who may hold positions of their own. Who gains if the number is read as a warning, and what did the same contract cost a month earlier?",
   "use": "Look up the same reading a week later. One day's high is a starting point, not a trend.",
   "sources": [
    {
     "name": "Reuters (via WHTC)",
     "date": "2026-10-22",
     "url": "https://whtc.com/2026/10/22/metas-credit-risk-indicator-jumps-to-record-high-after-results/"
    }
   ],
   "quotes": [
    {
     "source": "Reuters (via WHTC)",
     "quote": "The cost of insuring Meta Platforms’ debt against default touched an all-time high on Thursday",
     "url": "https://whtc.com/2026/10/22/metas-credit-risk-indicator-jumps-to-record-high-after-results/"
    },
    {
     "source": "Reuters (via WHTC)",
     "quote": "five-year credit default swaps widened 7.6 basis points to a record high of 114.79 bps",
     "url": "https://whtc.com/2026/10/22/metas-credit-risk-indicator-jumps-to-record-high-after-results/"
    }
   ],
   "date_label": "Oct 22",
   "short": "Cost of insuring Meta's debt hit a record, 114.79 points",
   "signal": "insure",
   "lean": "closer"
  },
  {
   "id": "meta-capex-low-end",
   "date": "2026-10-21",
   "status": "scored",
   "rule": "kept",
   "size": "small",
   "text": "Meta lifted the bottom of its yearly spending range to 135 billion dollars from 130 billion, leaving the top at 145 billion.",
   "why": "A company raising its spending plan in its own results, and the source ties the spending to AI. The raise is 5 billion on the low end, so small.",
   "gains": "Said by Meta, reported by Business Today. Who gains from a plan that moves up at the bottom only, and what does the top number say?",
   "use": "When a range moves, note which end moved.",
   "sources": [
    {
     "name": "Business Today",
     "date": "2026-10-22",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22"
    }
   ],
   "quotes": [
    {
     "source": "Business Today",
     "quote": "Meta expects full-year capital expenditure (capex) of $135 billion to $145 billion, raising the lower end of its earlier forecast from $130 billion while retaining the upper limit.",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22"
    },
    {
     "source": "Business Today",
     "quote": "the company outlined plans to increase investment in infrastructure to support its AI ambitions.",
     "url": "https://businesstoday.in/markets/stocks/story/meta-shares-slide-7-as-ai-spending-push-drives-capex-higher-free-cash-flow-turns-negative-563170-2026-10-22",
     "about": "Meta's spending plans"
    }
   ],
   "date_label": "Oct 21",
   "rail": "Meta raised the low end of its yearly capital spending range",
   "event": "meta-capex-raise-2026-10"
  },
  {
   "id": "elice-debut-oct20",
   "date": "2026-10-20",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Elice, a South Korean AI cloud firm, fell 32 percent on its first day on the Kosdaq market, even though its sale was oversubscribed 408 times by retail buyers. It had priced at the top of its range.",
   "why": "Context, zero points. A first-day price move does not score. It is a new AI listing ending its first day well under its asking price.",
   "gains": "Said by Crypto Briefing, citing Bloomberg. When almost every order is filled with demand many times the supply, who gains from selling into the first day's price?",
   "use": "Heavy demand for a sale does not tell you how the shares will trade afterwards.",
   "sources": [
    {
     "name": "Crypto Briefing",
     "date": "2026-10-20",
     "url": "https://cryptobriefing.com/elice-ipo-slump-ai-valuations/"
    }
   ],
   "quotes": [
    {
     "source": "Crypto Briefing",
     "quote": "Shares of South Korean AI infrastructure firm Elice Group plunged 32% in their Kosdaq debut on October 20",
     "url": "https://cryptobriefing.com/elice-ipo-slump-ai-valuations/"
    },
    {
     "source": "Crypto Briefing",
     "quote": "The retail subscription was 408 times oversubscribed",
     "url": "https://cryptobriefing.com/elice-ipo-slump-ai-valuations/"
    },
    {
     "source": "Crypto Briefing",
     "quote": "Elice priced its shares at 90,500 won, the top of its indicative range",
     "url": "https://cryptobriefing.com/elice-ipo-slump-ai-valuations/"
    }
   ],
   "date_label": "Oct 20",
   "kind": "drop",
   "short": "Elice fell 32 percent on debut despite huge demand"
  },
  {
   "id": "oct15-ai-chip-slide",
   "date": "2026-10-15",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Twenty of the most valuable AI and chip stocks worldwide lost more than 1 trillion dollars of value in the week to October 15. CNBC tied it to worry that higher borrowing costs could weigh on AI spending. The Nasdaq ended that week down 4.5 percent.",
   "why": "Context, zero points. A price move tied to a worry about the cost of borrowing. It is listed to show the slide was already under way in the middle of October.",
   "gains": "Said by CNBC's markets desk. The reason it gave is a worry about borrowing costs. Who gains when a fall is pinned on one cause, and what was actually cancelled that week?",
   "use": "Note the date: this fall was reported on October 15.",
   "sources": [
    {
     "name": "CNBC",
     "date": "2026-10-15",
     "url": "https://www.cnbc.com/2026/10/15/sk-hynix-samsung-softbank-stocks-asia-tech-rout-ai-funding-worries.html"
    },
    {
     "name": "News services (La Nacion)",
     "date": "2026-10-16",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-10162026-nid16102026/"
    }
   ],
   "quotes": [
    {
     "source": "CNBC",
     "quote": "Collectively, 20 of the most valuable global AI and semiconductor stocks have shed more than $1 trillion in value so far this week.",
     "url": "https://www.cnbc.com/2026/10/15/sk-hynix-samsung-softbank-stocks-asia-tech-rout-ai-funding-worries.html"
    },
    {
     "source": "CNBC",
     "quote": "investors grew increasingly concerned that higher borrowing costs could weigh on the massive capital spending",
     "url": "https://www.cnbc.com/2026/10/15/sk-hynix-samsung-softbank-stocks-asia-tech-rout-ai-funding-worries.html"
    },
    {
     "source": "CNBC",
     "quote": "Updated Thu, Oct 15 2026 4:33 PM EDT",
     "url": "https://www.cnbc.com/2026/10/15/sk-hynix-samsung-softbank-stocks-asia-tech-rout-ai-funding-worries.html"
    },
    {
     "source": "News services (La Nacion)",
     "quote": "The Nasdaq is down 1,226.14 points, or 4.5%.",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-10162026-nid16102026/",
     "about": "the week ending October 16"
    },
    {
     "source": "News services (La Nacion)",
     "quote": "Both posted their worst week since June.",
     "url": "https://www.lanacion.com.ar/usa/how-major-us-stock-indexes-fared-friday-10162026-nid16102026/",
     "about": "the S&P 500 and the Nasdaq"
    }
   ],
   "kind": "drop",
   "short": "20 AI and chip stocks lost over 1 trillion dollars in a week"
  },
  {
   "id": "insure-cost-oct15",
   "date": "2026-10-15",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The yearly cost of insuring Oracle's debt for five years stood at 288 basis points, up from 260 a week earlier. SoftBank's rose 24 basis points to 424, and CoreWeave's passed 1,000.",
   "why": "Context, zero points. The cost of insuring a debt is a price, and prices do not score. It is read on the cost-to-insure row, leaning closer.",
   "gains": "Said by Reuters from S&P and LSEG data. A basis point is one hundredth of a percent. Who sells this insurance, who buys it, and does a higher price mean more risk or just more buyers?",
   "use": "This is what lenders pay to insure a debt against default. Compare it with the rating: when the two disagree, ask which one moved first.",
   "sources": [
    {
     "name": "Reuters (Business Day)",
     "date": "2026-10-15",
     "url": "https://www.businessday.co.za/world/international-companies/2026-10-15-ai-credit-fears-push-tech-default-insurance-to-record-highs/"
    }
   ],
   "quotes": [
    {
     "source": "Reuters (Business Day)",
     "quote": "Five-year credit default swap spreads at cloud computing giant Oracle were quoted at 288 basis points on Thursday by S&P Global Market Intelligence.",
     "url": "https://www.businessday.co.za/world/international-companies/2026-10-15-ai-credit-fears-push-tech-default-insurance-to-record-highs/"
    },
    {
     "source": "Reuters (Business Day)",
     "quote": "up from 260 bps a week earlier",
     "url": "https://www.businessday.co.za/world/international-companies/2026-10-15-ai-credit-fears-push-tech-default-insurance-to-record-highs/"
    },
    {
     "source": "Reuters (Business Day)",
     "quote": "Five-year spreads for AI investor SoftBank widened 24 bps to 424 bps.",
     "url": "https://www.businessday.co.za/world/international-companies/2026-10-15-ai-credit-fears-push-tech-default-insurance-to-record-highs/"
    },
    {
     "source": "Reuters (Business Day)",
     "quote": "Data-centre operator CoreWeave's CDS has blown out past 1,000 bps, S&P LSEG data showed.",
     "url": "https://www.businessday.co.za/world/international-companies/2026-10-15-ai-credit-fears-push-tech-default-insurance-to-record-highs/"
    }
   ],
   "short": "Oracle debt insurance at 288 basis points, up from 260 in a week",
   "signal": "insure",
   "lean": "closer"
  },
  {
   "id": "cerebras-below-ipo",
   "date": "2026-10-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Cerebras shares traded between 164 and 177 dollars in early October, below the 185 dollars they were first sold at. The company's lockup, the period when early holders may not sell, ended on October 1.",
   "why": "Context, zero points. A share price move does not score. It shows a big AI listing trading under its asking price five months on.",
   "gains": "Said by Crypto Briefing, a news site. Who gains when early holders can sell after a lockup ends, and does that explain the move or only coincide with it?",
   "use": "Check when a new listing's lockup ends. More shares can come to market that day.",
   "sources": [
    {
     "name": "Crypto Briefing",
     "date": "2026-10-10",
     "url": "https://cryptobriefing.com/cerebras-shares-fall-below-ipo-price/"
    }
   ],
   "quotes": [
    {
     "source": "Crypto Briefing",
     "quote": "By early October 2026, shares were changing hands between $164 and $177",
     "url": "https://cryptobriefing.com/cerebras-shares-fall-below-ipo-price/"
    },
    {
     "source": "Crypto Briefing",
     "quote": "The AI chip designer priced its initial public offering at $185 per share.",
     "url": "https://cryptobriefing.com/cerebras-shares-fall-below-ipo-price/"
    },
    {
     "source": "Crypto Briefing",
     "quote": "The company’s lockup period expired on October 1, 2026",
     "url": "https://cryptobriefing.com/cerebras-shares-fall-below-ipo-price/"
    }
   ],
   "date_label": "Oct 10",
   "kind": "drop",
   "short": "Cerebras traded under its 185 dollar IPO price"
  },
  {
   "id": "firmus-ipo-pulled",
   "date": "2026-10-09",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia-backed Firmus pulled its planned Australian stock market listing after failing to win enough investor support. It had sought as much as 5.5 billion dollars at a 30 billion dollar value, nearly triple its value less than three months earlier.",
   "why": "Context, zero points. A canceled listing is not a spending cut or missed payment, so no rule fits. It shows a data center firm unable to raise money at its asking value.",
   "gains": "Said by the Daily Tribune, a Philippine news outlet. The firm blamed market conditions. Who gains from a listing at triple the last value, and what did buyers see that sellers did not?",
   "use": "Compare what a company asked for with what the market would give, and note the gap.",
   "sources": [
    {
     "name": "Daily Tribune",
     "date": "2026-10-09",
     "url": "https://tribune.net.ph/2026/10/09/nvidia-backed-firmus-scraps-55-b-ipo"
    }
   ],
   "quotes": [
    {
     "source": "Daily Tribune",
     "quote": "Firmus had sought to raise as much as $5.5 billion in an initial public offering (IPO) that would have valued the company at $30 billion, nearly triple its $10.5-billion valuation less than three months earlier.",
     "url": "https://tribune.net.ph/2026/10/09/nvidia-backed-firmus-scraps-55-b-ipo"
    },
    {
     "source": "Daily Tribune",
     "quote": "The proposed listing struggled to attract firm commitments from institutional investors",
     "url": "https://tribune.net.ph/2026/10/09/nvidia-backed-firmus-scraps-55-b-ipo"
    }
   ],
   "date_label": "Oct 9"
  },
  {
   "id": "oct6-record-close",
   "date": "2026-10-06",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The S&P 500 and the Nasdaq both hit record highs on this day. It is the peak the later slide is measured from.",
   "why": "Context, zero points. Share prices alone do not score. It marks the top that the later falls on this page are measured from.",
   "gains": "Said by Reuters, a news wire, via Khaleej Times. Who gains from calling a record, and what was priced in at the top?",
   "use": "Keep this date. Later falls on the meter are measured from it.",
   "sources": [
    {
     "name": "Khaleej Times (Reuters)",
     "date": "2026-10-06",
     "url": "https://www.khaleejtimes.com/business/sp-500-nasdaq-hit-record-highs-as-treasury-yields-stall-oil-slips"
    }
   ],
   "quotes": [
    {
     "source": "Khaleej Times (Reuters)",
     "quote": "The benchmark S&P 500 and the Nasdaq hit record highs on Tuesday",
     "url": "https://www.khaleejtimes.com/business/sp-500-nasdaq-hit-record-highs-as-treasury-yields-stall-oil-slips"
    }
   ],
   "date_label": "Oct 6",
   "kind": "bounce",
   "short": "S&P 500 and Nasdaq hit record highs"
  },
  {
   "id": "boe-fpc-sep30",
   "date": "2026-09-30",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The Bank of England's Financial Policy Committee said AI investment is increasingly being funded through debt and private credit. The same report put global AI-related debt issuance above 450 billion dollars.",
   "why": "Context, zero points. A central bank warning is an official's remark, not an event that moves the score.",
   "gains": "Said by the Bank of England committee, reported by an Indian news agency. Who gains when a regulator names a risk before it shows up, and what would it take for the warning to be wrong?",
   "use": "Read the central bank's own wording and note which risks it lists and which it does not.",
   "sources": [
    {
     "name": "NewKerala",
     "date": "2026-09-30",
     "url": "https://www.newkerala.com/news/a/bank-england-says-ai-investment-boom-raises-financial-448.htm"
    }
   ],
   "quotes": [
    {
     "source": "NewKerala",
     "quote": "increasingly being funded through debt and private credit",
     "url": "https://www.newkerala.com/news/a/bank-england-says-ai-investment-boom-raises-financial-448.htm"
    },
    {
     "source": "NewKerala",
     "quote": "Global AI-related debt issuance has already topped USD 450 billion",
     "url": "https://www.newkerala.com/news/a/bank-england-says-ai-investment-boom-raises-financial-448.htm"
    }
   ],
   "date_label": "Sep 30",
   "short": "Bank of England: AI increasingly funded by debt",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "micron-fy26-q4-sales",
   "date": "2026-09-30",
   "status": "scored",
   "rule": "orders",
   "size": "medium",
   "text": "Micron reported fourth-quarter sales of 54.23 billion dollars, against 11.32 billion a year earlier.",
   "why": "A chip maker reporting sales growth in its own results. The dollar rise puts it at medium (see the arithmetic).",
   "gains": "Said by Micron, as relayed by Unite.AI. Who gains when a memory shortage lifts prices as well as volume, and how long does that last?",
   "use": "Notice that sales can rise from price as well as from more chips sold.",
   "sources": [
    {
     "name": "Unite.AI",
     "date": "2026-09-30",
     "url": "https://www.unite.ai/micron-posts-record-revenue-and-earnings-for-fiscal-2026/"
    }
   ],
   "quotes": [
    {
     "source": "Unite.AI",
     "quote": "Fourth-quarter revenue rose from $41.46 billion in the prior quarter and $11.32 billion in the same period a year earlier.",
     "url": "https://www.unite.ai/micron-posts-record-revenue-and-earnings-for-fiscal-2026/"
    },
    {
     "source": "Unite.AI",
     "quote": "posting quarterly revenue of $54.23 billion",
     "url": "https://www.unite.ai/micron-posts-record-revenue-and-earnings-for-fiscal-2026/"
    }
   ],
   "date_label": "Sep 30",
   "rail": "Micron reported quarterly sales several times larger than a year earlier",
   "derived": [
    "54.23 billion minus 11.32 billion is 42.91 billion dollars, between 10 and 100 billion, so medium."
   ],
   "event": "micron-sales-2026-09"
  },
  {
   "id": "oracle-delay-notice",
   "date": "2026-09-24",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Oracle sent a force majeure notice, a formal claim that events outside its control affect a contract, on a New Mexico data center campus partly funded by an 18 billion dollar loan from about 20 banks. Bloomberg reported the notice is not a default. Oracle said such notices are commonplace and do not by themselves establish a delay.",
   "why": "Context, zero points. The notice is not a default on the loan, so the missed-payment rule does not apply. It is read on the borrowers row because it concerns a bank-funded site, and it leans neither way.",
   "gains": "Said by Bloomberg, with statements from Oracle and its partner Blue Owl. Oracle says the notice does not by itself establish a delay, and Blue Owl says the financial commitments are unchanged. Who gains from that reading, and what would a real delay look like in the next filing?",
   "use": "A notice is not a default. Watch for the next step: a changed date, a changed payment, or nothing at all.",
   "sources": [
    {
     "name": "Bloomberg (Insurance Journal)",
     "date": "2026-09-25",
     "url": "https://www.insurancejournal.com/news/west/2026/09/25/886812.htm"
    }
   ],
   "quotes": [
    {
     "source": "Bloomberg (Insurance Journal)",
     "quote": "Oracle Cites 'Force Majeure' on Controversial New Mexico Data Center",
     "url": "https://www.insurancejournal.com/news/west/2026/09/25/886812.htm"
    },
    {
     "source": "Bloomberg (Insurance Journal)",
     "quote": "A group of about 20 banks provided an $18 billion loan to help fund the construction of the data center campus",
     "url": "https://www.insurancejournal.com/news/west/2026/09/25/886812.htm"
    },
    {
     "source": "Bloomberg (Insurance Journal)",
     "quote": "The notice from Oracle does not constitute an event of default on the financing agreement",
     "url": "https://www.insurancejournal.com/news/west/2026/09/25/886812.htm"
    },
    {
     "source": "Bloomberg (Insurance Journal)",
     "quote": "Force-majeure notices are commonplace in developments of this scale and are often used to preserve contractual rights,",
     "url": "https://www.insurancejournal.com/news/west/2026/09/25/886812.htm",
     "about": "a spokesperson for Oracle"
    },
    {
     "source": "Bloomberg (Insurance Journal)",
     "quote": "They do not, by themselves, establish a project delay or change delivery expectations.",
     "url": "https://www.insurancejournal.com/news/west/2026/09/25/886812.htm",
     "about": "the same Oracle spokesperson, on such notices"
    },
    {
     "source": "Bloomberg (Insurance Journal)",
     "quote": "This notice does not change the financial commitments to this multiyear project,",
     "url": "https://www.insurancejournal.com/news/west/2026/09/25/886812.htm",
     "about": "a Blue Owl spokesman"
    }
   ],
   "date_label": "Sep 24",
   "short": "Oracle sent a force majeure notice on an 18 billion loan site",
   "signal": "paying",
   "lean": "none"
  },
  {
   "id": "sep17-tech-rally",
   "date": "2026-09-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The Nasdaq Composite gained 1.69 percent in a broad rally led by tech, with all three major indexes closing sharply higher.",
   "why": "Context, zero points. A rise in index prices, not tied to any company's results.",
   "gains": "Said by a regional paper carrying wire copy. Who gains when one good day gets noticed, and what is the trend around it?",
   "use": "Set a good day beside the bad ones. Both are part of the picture.",
   "sources": [
    {
     "name": "Wire copy (Tribune)",
     "date": "2026-09-18",
     "url": "https://www.newstribune.com/news/2026/sep/18/tech-leads-wall-street-to-higher-close-as-oil/"
    }
   ],
   "quotes": [
    {
     "source": "Wire copy (Tribune)",
     "quote": "All three major US stock indexes closed sharply higher, driven by a broad, tech-led rally that put the Nasdaq out front.",
     "url": "https://www.newstribune.com/news/2026/sep/18/tech-leads-wall-street-to-higher-close-as-oil/"
    },
    {
     "source": "Wire copy (Tribune)",
     "quote": "the Nasdaq Composite gained 439.87 points, or 1.69 percent, to 26,418.30",
     "url": "https://www.newstribune.com/news/2026/sep/18/tech-leads-wall-street-to-higher-close-as-oil/"
    }
   ],
   "date_label": "Sep 17",
   "kind": "bounce",
   "short": "Nasdaq rose 1.69 percent in a tech-led rally"
  },
  {
   "id": "orcl-q1-oci-sales",
   "date": "2026-09-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Oracle said its cloud infrastructure sales rose 121 percent to 7.4 billion dollars in its fiscal first quarter. It said it booked more than 30 billion dollars of new AI cloud contracts, lifting its contracted future sales to 664 billion dollars.",
   "why": "Context, zero points. The figure is for Oracle's cloud infrastructure sales as a whole, and the paying-customers rule counts sales from AI use. Signed contracts are future sales, not reported sales.",
   "gains": "Said by Oracle in its own release. Who gains when contracted future sales are placed next to quarterly sales, and how much of that backlog turns into cash?",
   "use": "Keep reported sales and signed contracts in separate columns when you read these results.",
   "sources": [
    {
     "name": "Oracle release",
     "date": "2026-09-10",
     "url": "https://www.oracle.com/tw/news/announcement/q1fy27-earnings-release-2026-09-10/"
    }
   ],
   "quotes": [
    {
     "source": "Oracle release",
     "quote": "Q1 Cloud Infra (IaaS) Revenue up 121% in USD and up 120% in constant currency to $7.4 billion.",
     "url": "https://www.oracle.com/tw/news/announcement/q1fy27-earnings-release-2026-09-10/"
    },
    {
     "source": "Oracle release",
     "quote": "Oracle booked more than $30 billion of additional AI cloud contracts in Q1 increasing its RPO to $664 billion.",
     "url": "https://www.oracle.com/tw/news/announcement/q1fy27-earnings-release-2026-09-10/"
    }
   ],
   "date_label": "Sep 10"
  },
  {
   "id": "bis-head-ai-debt-sep10",
   "date": "2026-09-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The head of the Bank for International Settlements said the AI boom is increasingly paid for with debt and private credit instead of company earnings, and that much of the funding is opaque and interconnected.",
   "why": "Context, zero points. An official's remark is a warning, not an event that moves a rule. It leans closer because it flags the funding style, not the technology.",
   "gains": "Said by Pablo Hernandez de Cos of the BIS, reported by Reuters and Bloomberg. Who gains if a warning is early, and what would count as proof it was right or wrong?",
   "use": "Notice the word private. Debt outside public markets is harder for anyone, including you, to see.",
   "sources": [
    {
     "name": "Reuters (via The Star)",
     "date": "2026-09-10",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/09/10/ai-boom-poses-new-financial-stability-risks-bis-head-says"
    },
    {
     "name": "Insurance Journal (Bloomberg)",
     "date": "2026-09-11",
     "url": "https://www.insurancejournal.com/news/international/2026/09/11/884738.htm"
    }
   ],
   "quotes": [
    {
     "source": "Reuters (via The Star)",
     "quote": "the AI boom was increasingly being financed through debt and private credit rather than corporate earnings",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/09/10/ai-boom-poses-new-financial-stability-risks-bis-head-says"
    },
    {
     "source": "Reuters (via The Star)",
     "quote": "much of the funding remained \"opaque and interconnected\"",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/09/10/ai-boom-poses-new-financial-stability-risks-bis-head-says"
    },
    {
     "source": "Insurance Journal (Bloomberg)",
     "quote": "capital spending outpaces cashflow at such companies, prompting them to rely on debt and private credit.",
     "url": "https://www.insurancejournal.com/news/international/2026/09/11/884738.htm"
    }
   ],
   "date_label": "Sep 10",
   "short": "BIS head: AI boom is leaning on debt and private credit",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "avgo-ai-chip-sales",
   "date": "2026-09-02",
   "status": "scored",
   "rule": "orders",
   "size": "medium",
   "text": "Broadcom said its AI chip sales were 16.7 billion dollars in its latest quarter, up 221 percent from a year earlier.",
   "why": "A chip maker reporting its own AI chip sales rising. Working back from the stated growth, the rise is about 11.5 billion dollars, so medium.",
   "gains": "Said by Broadcom, through the Xinhua news agency. Who gains when a chip maker's own sales are read as proof of its customers' demand, and are the customers' own sales growing as fast?",
   "use": "Compare a chip maker's growth with the sales its customers report.",
   "sources": [
    {
     "name": "The Star (Xinhua)",
     "date": "2026-09-03",
     "url": "https://www.thestar.com.my/news/world/2026/09/03/broadcom-q3-revenue-jumps-86-pct-on-strong-ai-demand"
    }
   ],
   "quotes": [
    {
     "source": "The Star (Xinhua)",
     "quote": "AI semiconductor revenue surged 221 percent year on year and 54 percent quarter on quarter to 16.7 billion dollars.",
     "url": "https://www.thestar.com.my/news/world/2026/09/03/broadcom-q3-revenue-jumps-86-pct-on-strong-ai-demand"
    }
   ],
   "date_label": "Sep 2",
   "rail": "Broadcom's AI chip sales more than tripled from a year earlier",
   "derived": [
    "16.7 billion divided by 3.21 is about 5.2 billion a year earlier; 16.7 minus 5.2 is about 11.5 billion, between 10 and 100 billion."
   ],
   "event": "broadcom-ai-chips-2026-09"
  },
  {
   "id": "nvda-aug27-jump",
   "date": "2026-08-27",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia's share price rose 8.74 percent the day after it released its results.",
   "why": "Context, zero points. A price move, and it came right after the company's own report.",
   "gains": "Said by Herald Corp, a Korean business paper. Who gains when a price jump is read as proof, and what does the next quarter show?",
   "use": "Compare this rise with the later fall from the record. Both are real days.",
   "sources": [
    {
     "name": "Herald Corp",
     "date": "2026-08-28",
     "url": "https://biz.heraldcorp.com/article/10855133"
    }
   ],
   "quotes": [
    {
     "source": "Herald Corp",
     "quote": "Nvidia's share price surged 8.74% on Thursday (local time), the day after the company released its latest earnings",
     "url": "https://biz.heraldcorp.com/article/10855133"
    }
   ],
   "date_label": "Aug 27",
   "kind": "bounce",
   "short": "Nvidia rose 8.74 percent the day after its results"
  },
  {
   "id": "nvda-q2-fy27-sales",
   "date": "2026-08-26",
   "status": "scored",
   "rule": "orders",
   "size": "medium",
   "text": "Nvidia reported sales of 96.2 billion dollars for its second quarter, up 106 percent from a year earlier. Data center sales were 89.0 billion dollars, up 117 percent.",
   "why": "A chip maker reporting sales growth in its own name. The dollar rise is in the tens of billions, so medium (see the arithmetic).",
   "gains": "Said by Nvidia in its own results release. Who gains when the release also carries the line that compute is revenue, and who is buying the chips?",
   "use": "Set this August quarter beside the November one to see the pace of the rise.",
   "sources": [
    {
     "name": "Nvidia release",
     "date": "2026-08-26",
     "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2027"
    }
   ],
   "quotes": [
    {
     "source": "Nvidia release",
     "quote": "Revenue of $96.2 billion, up 106% from a year ago",
     "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2027"
    },
    {
     "source": "Nvidia release",
     "quote": "Data Center revenue of $89.0 billion, up 117% from a year ago",
     "url": "https://nvidianews.nvidia.com/news/nvidia-announces-financial-results-for-second-quarter-fiscal-2027"
    }
   ],
   "date_label": "Aug 26",
   "rail": "Nvidia reported sales up 106 percent from a year earlier",
   "derived": [
    "96.2 billion divided by 2.06 is about 46.7 billion a year earlier; the rise is about 49.5 billion dollars, between 10 and 100 billion, so medium."
   ],
   "event": "nvidia-sales-2026-08"
  },
  {
   "id": "nvda-ohio-guarantee-aug",
   "date": "2026-08-17",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Nvidia agreed to stand behind up to 105 billion dollars for an OpenAI data center campus in Ohio, and is to be the exclusive chip supplier for its first phase. It had been considering a guarantee of roughly 250 billion dollars.",
   "why": "Context, zero points. The source gives a ceiling (up to), not a measured amount, and the meter sizes a fact on the change it reports. It is read on the supplier row, the same way as the guarantee total disclosed in November.",
   "gains": "Said by Fortune, citing Nvidia's own filing. Who gains when a chip maker's promise makes its customer's project easier to fund, and who carries the risk if the customer cannot pay?",
   "use": "When a supplier backs a customer's debt, ask how much of the supplier's sales depend on that customer.",
   "sources": [
    {
     "name": "Fortune",
     "date": "2026-08-18",
     "url": "https://fortune.com/2026/08/18/openai-data-center-deal-with-nvidia-comes-in-145-billion-lower-than-reportedsignaling-concerns-of-artificial-demand-for-chips/"
    }
   ],
   "quotes": [
    {
     "source": "Fortune",
     "quote": "Nvidia is guaranteeing up to $105 billion for OpenAI’s planned data center campus in Pike County, Ohio",
     "url": "https://fortune.com/2026/08/18/openai-data-center-deal-with-nvidia-comes-in-145-billion-lower-than-reportedsignaling-concerns-of-artificial-demand-for-chips/"
    },
    {
     "source": "Fortune",
     "quote": "Nvidia will be the exclusive chip provider for the initial phase.",
     "url": "https://fortune.com/2026/08/18/openai-data-center-deal-with-nvidia-comes-in-145-billion-lower-than-reportedsignaling-concerns-of-artificial-demand-for-chips/"
    },
    {
     "source": "Fortune",
     "quote": "coming in lower than the roughly $250 billion guarantee it was considering",
     "url": "https://fortune.com/2026/08/18/openai-data-center-deal-with-nvidia-comes-in-145-billion-lower-than-reportedsignaling-concerns-of-artificial-demand-for-chips/"
    }
   ],
   "date_label": "Aug 17",
   "short": "Nvidia to back up to 105 billion for OpenAI Ohio site",
   "signal": "vendor",
   "lean": "closer"
  },
  {
   "id": "aws-calvert-withdrawn",
   "date": "2026-08-04",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Amazon Web Services withdrew its application for a data center campus beside a nuclear plant in Calvert County, Maryland. A spokesperson said Amazon decided not to go ahead with the site at this time, and the county moved toward a six-month pause on new projects.",
   "why": "Context, zero points. The source calls it a proposed site, so it is not clear that a spending commitment was cancelled, and when it is not clear it waits at zero. Listed because a cloud company stepped back from a site in its own spokesperson's words.",
   "gains": "Said by an Amazon spokesperson to Data Center Knowledge. Who gains when a pull-back is described as priorities instead of local pushback, and could it be both?",
   "use": "One site dropped is not a trend. Look for whether the same company announces a new site elsewhere.",
   "sources": [
    {
     "name": "Data Center Knowledge",
     "date": "2026-08-11",
     "url": "https://www.datacenterknowledge.com/data-center-site-selection/aws-data-center-withdrawal-signals-growing-political-community-challenges"
    }
   ],
   "quotes": [
    {
     "source": "Data Center Knowledge",
     "quote": "After careful evaluation, Amazon has decided not to move forward with the proposed site development in Calvert County at this time",
     "url": "https://www.datacenterknowledge.com/data-center-site-selection/aws-data-center-withdrawal-signals-growing-political-community-challenges"
    },
    {
     "source": "Data Center Knowledge",
     "quote": "Amazon Web Services (AWS) has withdrawn its application for a proposed 2.5 million-square-foot data center project in Calvert County, Maryland.",
     "url": "https://www.datacenterknowledge.com/data-center-site-selection/aws-data-center-withdrawal-signals-growing-political-community-challenges"
    },
    {
     "source": "Data Center Knowledge",
     "quote": "Calvert County officials are now preparing to consider a six-month moratorium on new data center projects.",
     "url": "https://www.datacenterknowledge.com/data-center-site-selection/aws-data-center-withdrawal-signals-growing-political-community-challenges"
    }
   ],
   "date_label": "Aug 4"
  },
  {
   "id": "meta-bond-weak-demand",
   "date": "2026-08-03",
   "status": "scored",
   "rule": "debt",
   "size": "medium",
   "text": "A 12.5 billion dollar bond for a Meta data center venture with BlackRock drew only 20 billion of orders and priced at a yield of 7.5 percent.",
   "why": "Data center debt meeting weak demand: medium. Older than 60 days, so it has faded to zero. The date is the week of IFR's first August issue.",
   "gains": "Said by a bond trade paper. Who gains when lenders ask for more interest? Was this one deal, or a sign that lenders are getting careful?",
   "use": "Lenders are paid to be careful. When they ask for more, they are telling you how risky they think it is.",
   "sources": [
    {
     "name": "IFR",
     "date": "2026-08-07",
     "url": "https://www.ifre.com/bonds/2463746/bond-market-begins-to-question-ai-boom-as-beignet-sequel-falls-flat"
    }
   ],
   "quotes": [
    {
     "source": "IFR",
     "quote": "US$12.547bn bond was issued in conjunction with BlackRock to finance the construction of a data centre joint venture",
     "url": "https://www.ifre.com/bonds/2463746/bond-market-begins-to-question-ai-boom-as-beignet-sequel-falls-flat"
    },
    {
     "source": "IFR",
     "quote": "received just US$20bn of orders",
     "url": "https://www.ifre.com/bonds/2463746/bond-market-begins-to-question-ai-boom-as-beignet-sequel-falls-flat"
    },
    {
     "source": "IFR",
     "quote": "priced on Monday at a yield of 7.50%.",
     "url": "https://www.ifre.com/bonds/2463746/bond-market-begins-to-question-ai-boom-as-beignet-sequel-falls-flat"
    },
    {
     "source": "IFR",
     "quote": "Meta Platforms attracted only lukewarm interest",
     "url": "https://www.ifre.com/bonds/2463746/bond-market-begins-to-question-ai-boom-as-beignet-sequel-falls-flat"
    }
   ],
   "date_label": "Aug 2026",
   "rail": "A Meta data center bond drew weak demand and priced at 7.5 percent",
   "derived": [
    "12.5 billion: rounded from 12.547"
   ],
   "event": "meta-venture-bond-2026-08"
  },
  {
   "id": "msft-jul30-jump",
   "date": "2026-07-30",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Microsoft's shares rose as much as 17 percent on July 30, the week of its results, the largest one-day gain in nearly 20 years. It had gone into the results down nearly 30 percent from its high.",
   "why": "Context, zero points. Results were good and the shares rose, which is the expected reaction and fits no rule. It is listed because it is a large move up after months of doubt.",
   "gains": "Said by Fortune. Who gains when one good quarter is read as proof that AI spending pays, and what would the next quarter have to show?",
   "use": "One strong report can lift doubt fast. Look at whether the next report backs it up.",
   "sources": [
    {
     "name": "Fortune",
     "date": "2026-07-30",
     "url": "https://fortune.com/2026/07/30/microsoft-stock-biggest-one-day-gain-since-2008-480-billion-market-value-cloud-growth/"
    }
   ],
   "quotes": [
    {
     "source": "Fortune",
     "quote": "Microsoft stock prices surged as much as 17% on Thursday to above $455, the largest single-day gain in nearly 20 years.",
     "url": "https://fortune.com/2026/07/30/microsoft-stock-biggest-one-day-gain-since-2008-480-billion-market-value-cloud-growth/"
    },
    {
     "source": "Fortune",
     "quote": "Microsoft went into earnings this week with its stock down nearly 30% from an October 2025 high of $555",
     "url": "https://fortune.com/2026/07/30/microsoft-stock-biggest-one-day-gain-since-2008-480-billion-market-value-cloud-growth/"
    }
   ],
   "date_label": "Jul 30",
   "derived": [
    "July 30 is the date of the move"
   ],
   "kind": "bounce",
   "short": "Microsoft rose as much as 17 percent after its results"
  },
  {
   "id": "equinix-capex-raise-jul",
   "date": "2026-07-29",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Equinix, the largest data center company, raised its 2026 spending outlook to as much as 6 billion dollars from 3.8 billion, and its yearly spending for 2027 to 2029 to 5 billion to 7 billion dollars. Its chief executive called it the largest single guidance raise in the company's history.",
   "why": "Context, zero points. Equinix rents data center space to cloud and AI firms; it is not a lab or a cloud company, which is what the spending rule names. Listed because a landlord raising its building plan shows what its customers are asking for.",
   "gains": "Said by Equinix on its earnings call, as reported by Bisnow. Who gains when a company announces it will spend more because demand is clear, and who carries the cost if demand slows?",
   "use": "A landlord raising its plan tells you what its customers are asking for. Check whether those customers are signing leases or only asking.",
   "sources": [
    {
     "name": "Bisnow",
     "date": "2026-07-30",
     "url": "https://www.bisnow.com/news/national/data-center-capital-markets/equinix-ramps-up-expansion-plans-amid-shift-in-ai-boom-135637"
    }
   ],
   "quotes": [
    {
     "source": "Bisnow",
     "quote": "For 2026, Equinix’s projected annual capex leapt from a prior outlook of $3.8B to as much as $6B.",
     "url": "https://www.bisnow.com/news/national/data-center-capital-markets/equinix-ramps-up-expansion-plans-amid-shift-in-ai-boom-135637"
    },
    {
     "source": "Bisnow",
     "quote": "Annual capex for 2027 to 2029 is now predicted at $5B to $7B",
     "url": "https://www.bisnow.com/news/national/data-center-capital-markets/equinix-ramps-up-expansion-plans-amid-shift-in-ai-boom-135637"
    },
    {
     "source": "Bisnow",
     "quote": "the largest single guidance raise in the history of our company",
     "url": "https://www.bisnow.com/news/national/data-center-capital-markets/equinix-ramps-up-expansion-plans-amid-shift-in-ai-boom-135637"
    }
   ],
   "date_label": "Jul 29",
   "derived": [
    "Raise for 2026: 6 billion minus 3.8 billion is 2.2 billion dollars, small."
   ]
  },
  {
   "id": "prime-pure-bonds-jul",
   "date": "2026-07-24",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "A credit news service says Prime Data Centers and Pure DC both struggled to get their bond deals done. One deal was pulled in mid-July before it sold, and Pure abandoned 1 billion euros of unsecured bonds. A third developer, Polar, did sell its bond.",
   "why": "Context, zero points. A trade paper's account, with no reason on record from the companies. It leans closer because two developers struggled to borrow this way; a third did not.",
   "gains": "Said by 9fin, a credit news service. Who gains when a deal that did not happen is the story, and what replaced the bonds?",
   "use": "When a bond is pulled, ask where the money came from instead. A bank loan is still debt.",
   "sources": [
    {
     "name": "9fin",
     "date": "2026-07-24",
     "url": "https://9fin.com/insights/pure-dcs-europes-data-centre-bond-market"
    }
   ],
   "quotes": [
    {
     "source": "9fin",
     "quote": "Prime and Pure both struggled to get their deals done.",
     "url": "https://9fin.com/insights/pure-dcs-europes-data-centre-bond-market"
    },
    {
     "source": "9fin",
     "quote": "was pulled in mid-July before it got away",
     "url": "https://9fin.com/insights/pure-dcs-europes-data-centre-bond-market"
    },
    {
     "source": "9fin",
     "quote": "Oaktree -backed Pure which has abandoned €1bn of unsecured bonds",
     "url": "https://9fin.com/insights/pure-dcs-europes-data-centre-bond-market"
    },
    {
     "source": "9fin",
     "quote": "Polar, the first mover, managed to clear the market",
     "url": "https://9fin.com/insights/pure-dcs-europes-data-centre-bond-market"
    }
   ],
   "date_label": "Jul 24",
   "derived": [
    "9fin is the name of the credit news service"
   ],
   "short": "Two European data center bond deals struggled",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "spacex-below-ipo-jul15",
   "date": "2026-07-15",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "In mid-July SpaceX, which absorbed xAI, saw its shares fall below their 135 dollar offering price during the day, then close just above it. Reuters tied it partly to worry about debt-funded AI spending.",
   "why": "Context, zero points. A share price move, and prices alone do not score.",
   "gains": "Said by Reuters, through The Star. Who gains when a big listing is retold as a story of cooling, and what changed in the business itself?",
   "use": "Check where a new listing trades a month later, not only on the first day.",
   "sources": [
    {
     "name": "Reuters via The Star",
     "date": "2026-07-16",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/07/16/spacex-shares-slide-below-ipo-price-as-blistering-rally-unravels"
    }
   ],
   "quotes": [
    {
     "source": "Reuters via The Star",
     "quote": "The shares slid 0.6% to close at $135.27, after falling as low as $132.28 — below the $135 IPO price",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/07/16/spacex-shares-slide-below-ipo-price-as-blistering-rally-unravels"
    },
    {
     "source": "Reuters via The Star",
     "quote": "The about-face in SpaceX reflects in part investor concern over debt-funded AI spending",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/07/16/spacex-shares-slide-below-ipo-price-as-blistering-rally-unravels"
    },
    {
     "source": "Reuters via The Star",
     "quote": "profit-taking, valuation reassessment and the unwinding of extremely bullish positioning",
     "url": "https://www.thestar.com.my/tech/tech-news/2026/07/16/spacex-shares-slide-below-ipo-price-as-blistering-rally-unravels"
    }
   ],
   "date_label": "Jul 15",
   "kind": "drop",
   "short": "SpaceX dipped below its 135 dollar listing price in July"
  },
  {
   "id": "oracle-sp-bbb-minus",
   "date": "2026-07-09",
   "status": "scored",
   "rule": "downgrade",
   "size": "medium",
   "text": "S&P cut Oracle's credit rating to BBB-, one notch above junk. Moody's also has a negative outlook on the company.",
   "why": "A rating firm cut the rating itself, not just the outlook, so it is medium. The rating stays inside investment grade, so it is not big.",
   "gains": "Said by S&P, a credit rating firm, as reported by The Next Web. Who gains when a cut stops one step short of junk, and what would the next step do to Oracle's borrowing cost?",
   "use": "Find the line between investment grade and junk on a rating chart, and see how close Oracle now sits to it.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-07-16",
     "url": "https://thenextweb.com/news/oracle-sp-downgrade-ai-spending-junk-risk"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "S&P downgraded Oracle to BBB- on July 9, placing the company one notch above junk status",
     "url": "https://thenextweb.com/news/oracle-sp-downgrade-ai-spending-junk-risk"
    },
    {
     "source": "The Next Web",
     "quote": "Moody’s has also placed a negative outlook on the company",
     "url": "https://thenextweb.com/news/oracle-sp-downgrade-ai-spending-junk-risk"
    }
   ],
   "date_label": "Jul 9",
   "rail": "S&P cut Oracle's credit rating to BBB-, one notch above junk",
   "event": "oracle-rating-sp-2026-07"
  },
  {
   "id": "coreweave-insure-jun",
   "date": "2026-06-11",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The cost of insuring CoreWeave's debt for five years fell to as low as 4.52 percentage points in early June, from a peak of 8.81 in December 2025, a fall of 49 percent.",
   "why": "Context, zero points. The cost of insuring debt is a price, not a company event. It is listed because the insurance price fell at that time.",
   "gains": "Said by The Next Web, reporting bond market data. Who gains when insurance prices fall, and does a lower price mean lower risk or only a calmer month?",
   "use": "Check the latest CoreWeave insurance price against this June figure to see which way lenders have moved since.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-06-11",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "CoreWeave’s credit default swap spreads fell 49% from their December peak.",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    },
    {
     "source": "The Next Web",
     "quote": "fell to as low as 4.52 percentage points earlier this month, down from a peak of 8.81 percentage points in December 2025",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    }
   ],
   "date_label": "Jun",
   "short": "CoreWeave debt insurance fell 49 percent from its December peak",
   "signal": "insure",
   "lean": "further"
  },
  {
   "id": "nvda-sp-upgrade-jun",
   "date": "2026-06-11",
   "status": "scored",
   "rule": "upgrade",
   "size": "medium",
   "text": "S&P Global Ratings raised Nvidia's long-term credit rating one step, to AA from AA-, and raised the ratings on all its debt. The outlook stays stable.",
   "why": "A rating firm raising the rating on an AI borrower. A one-step change of rating is medium; it did not cross the line between investment grade and below it. It is the other side of the Moody's outlook change already on file.",
   "gains": "Said by S&P, a credit rating firm, as reported by Stocktwits and TMGM. Who gains when a rating firm praises a supplier whose customers are borrowing heavily, and does the rating look at the customers' debt?",
   "use": "Ratings can move both ways in the same year. Check the date of each one before comparing them.",
   "sources": [
    {
     "name": "Stocktwits",
     "date": "2026-06-11",
     "url": "https://stocktwits.com/news-articles/markets/equity/nvidia-ai-boom-to-drive-nvda-higher-sp-global-lifts-rating-sees-500b-revenue-path/cZKc2NGR7PG"
    },
    {
     "name": "TMGM",
     "date": "2026-06-15",
     "url": "https://www.tmgm.com/en/analysis/market-news/sp-upgrades-nvidia-rating-on-strong-ai-demand"
    }
   ],
   "quotes": [
    {
     "source": "Stocktwits",
     "quote": "S&P Global Ratings has upgraded Nvidia (NVDA) to ‘AA’ from ‘AA-’",
     "url": "https://stocktwits.com/news-articles/markets/equity/nvidia-ai-boom-to-drive-nvda-higher-sp-global-lifts-rating-sees-500b-revenue-path/cZKc2NGR7PG"
    },
    {
     "source": "Stocktwits",
     "quote": "The firm also raised all issue-level ratings on the company’s debt",
     "url": "https://stocktwits.com/news-articles/markets/equity/nvidia-ai-boom-to-drive-nvda-higher-sp-global-lifts-rating-sees-500b-revenue-path/cZKc2NGR7PG"
    },
    {
     "source": "Stocktwits",
     "quote": "The outlook remains stable",
     "url": "https://stocktwits.com/news-articles/markets/equity/nvidia-ai-boom-to-drive-nvda-higher-sp-global-lifts-rating-sees-500b-revenue-path/cZKc2NGR7PG"
    },
    {
     "source": "TMGM",
     "quote": "S&P Global Ratings has upgraded Nvidia ’s long-term issuer credit rating from “AA-” to “AA”",
     "url": "https://www.tmgm.com/en/analysis/market-news/sp-upgrades-nvidia-rating-on-strong-ai-demand"
    }
   ],
   "date_label": "Jun 11",
   "rail": "S&P raised Nvidia's credit rating to AA from AA-",
   "event": "nvidia-rating-sp-2026-06"
  },
  {
   "id": "applied-digital-bond-jun",
   "date": "2026-06-09",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "A unit of Applied Digital raised 1.59 billion dollars in a junk bond sale to pay for a data center building in North Dakota that will supply computing capacity to CoreWeave. The bonds were priced to yield 7 percent, and buyers wanted five times the amount on offer.",
   "why": "Data center building paid for with borrowed money, so it scores toward a pop. It is small, under 10 billion dollars. Strong demand is noted in the text but the rule is about the borrowing.",
   "gains": "Said by The Next Web, a tech news site, reporting the bond sale. The source notes the money behind these bonds comes from one customer. Who gains from lending against a single contract, and what happens if that customer cannot pay?",
   "use": "Compare this 7 percent with the 10 percent lenders asked before, and see how their mood changed.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-06-11",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "An Applied Digital subsidiary raised $1.59 billion in the high-yield bond market on Tuesday",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    },
    {
     "source": "The Next Web",
     "quote": "The bonds were priced to yield 7%, a steep drop from the 10% investors demanded",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    },
    {
     "source": "The Next Web",
     "quote": "The offering attracted five times its size in demand.",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    },
    {
     "source": "The Next Web",
     "quote": "to fund a fourth building at its Polaris Forge 1 campus in North Dakota, which will provide 150 megawatts of computing capacity for CoreWeave under a 15-year contract.",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    },
    {
     "source": "The Next Web",
     "quote": "if CoreWeave’s financial position deteriorates, the revenue stream underpinning these bonds would be directly affected.",
     "url": "https://thenextweb.com/news/coreweave-credit-rebound-applied-digital-junk-bond-data-center"
    }
   ],
   "date_label": "Jun 9",
   "rail": "An Applied Digital unit borrowed in the junk bond market to build for CoreWeave",
   "event": "applied-digital-bond-2026-06"
  },
  {
   "id": "jun9-ai-reversal",
   "date": "2026-06-09",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "On Tuesday AI and chip shares swung from early gains to losses. The S&P 500 ended down 0.3 percent after a midday low of 2.3 percent down, and the Nasdaq fell 1 percent.",
   "why": "Context, zero points. A one-day price move that did not come right after a company's results. Prices alone do not score.",
   "gains": "Said by The Associated Press. Who gains from a day's swing being told as a story about AI, and what else moved that day?",
   "use": "Look at how far a day's move was from the high to the low, not only the close.",
   "sources": [
    {
     "name": "AP via WTOP",
     "date": "2026-06-09",
     "url": "https://wtop.com/news/2026/06/how-major-us-stock-indexes-fared-tuesday-6-9-2026/"
    }
   ],
   "quotes": [
    {
     "source": "AP via WTOP",
     "quote": "The S&P 500 fell 0.3% Tuesday after careening between an early gain of 1% and a midday loss of 2.3%.",
     "url": "https://wtop.com/news/2026/06/how-major-us-stock-indexes-fared-tuesday-6-9-2026/"
    },
    {
     "source": "AP via WTOP",
     "quote": "Indexes swung lower after companies selling computer chips, memory and other building blocks of the AI boom broke from early gains to losses.",
     "url": "https://wtop.com/news/2026/06/how-major-us-stock-indexes-fared-tuesday-6-9-2026/"
    }
   ],
   "date_label": "Jun 9",
   "kind": "drop",
   "short": "Nasdaq fell 1 percent as AI stocks reversed"
  },
  {
   "id": "cerebras-debut-may",
   "date": "2026-05-13",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Cerebras priced its shares at 185 dollars. It opened at 350 dollars and closed its first day at 311.07, up 68 percent.",
   "why": "Context, zero points. A first-day price move does not score. The rule for new shares needs them to stay above the asking price for a full week, and this source covers one day.",
   "gains": "Said by SiliconANGLE, a tech news site. Who gains when the first-day price runs far above the asking price, and what matters more, day one or day thirty?",
   "use": "Look at where a new listing trades a month later, not on its first morning.",
   "sources": [
    {
     "name": "SiliconANGLE",
     "date": "2026-05-13",
     "url": "https://siliconangle.com/2026/05/13/cerebras-stock-almost-doubles-initial-offering-price-biggest-tech-ipo-years-raised-55b/"
    }
   ],
   "quotes": [
    {
     "source": "SiliconANGLE",
     "quote": "the price eased back to close at $311.07 a share, still up 68% on the day",
     "url": "https://siliconangle.com/2026/05/13/cerebras-stock-almost-doubles-initial-offering-price-biggest-tech-ipo-years-raised-55b/"
    },
    {
     "source": "SiliconANGLE",
     "quote": "opened trading as a public company at $350 a share",
     "url": "https://siliconangle.com/2026/05/13/cerebras-stock-almost-doubles-initial-offering-price-biggest-tech-ipo-years-raised-55b/"
    },
    {
     "source": "SiliconANGLE",
     "quote": "Wednesday’s pricing of its stock at $185 per share",
     "url": "https://siliconangle.com/2026/05/13/cerebras-stock-almost-doubles-initial-offering-price-biggest-tech-ipo-years-raised-55b/"
    }
   ],
   "date_label": "May 13",
   "kind": "bounce",
   "short": "Cerebras closed day one up 68 percent on its 185 price"
  },
  {
   "id": "nvda-equity-bets-may",
   "date": "2026-05-10",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "By CNBC's count, Nvidia committed more than 40 billion dollars to AI company stakes in the first four months of 2026, 30 billion of it into OpenAI. Nvidia's chief financial officer said it invests where it needs capacity built around its chips.",
   "why": "Context, zero points. It is a running total tallied by a news outlet from filings, not a single reported event. It is listed because the investor is also the chip supplier.",
   "gains": "Said by The Next Web, citing CNBC, and Nvidia's chief financial officer on an earnings call. Who gains when the company that sells the chips also funds the buyers, and how much of the later sales return that money?",
   "use": "When you see a chip maker's name on a customer's investor list, check how big that customer's orders are.",
   "sources": [
    {
     "name": "The Next Web",
     "date": "2026-05-10",
     "url": "https://thenextweb.com/news/nvidia-40bn-ai-equity-investments-2026"
    }
   ],
   "quotes": [
    {
     "source": "The Next Web",
     "quote": "NVIDIA has committed more than $40 billion to AI equity investments in the first four months of 2026, CNBC reported",
     "url": "https://thenextweb.com/news/nvidia-40bn-ai-equity-investments-2026"
    },
    {
     "source": "The Next Web",
     "quote": "$30bn went to OpenAI",
     "url": "https://thenextweb.com/news/nvidia-40bn-ai-equity-investments-2026"
    },
    {
     "source": "The Next Web",
     "quote": "invests where it sees a need to ensure that compute capacity is being built around its hardware.",
     "url": "https://thenextweb.com/news/nvidia-40bn-ai-equity-investments-2026"
    }
   ],
   "date_label": "May 10",
   "short": "Nvidia put over 40 billion dollars into AI customers by April",
   "signal": "vendor",
   "lean": "closer"
  },
  {
   "id": "apr-nasdaq-best-month",
   "date": "2026-04-30",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The Nasdaq Composite gained more than 15 percent in April, its best month since April 2020, and the S&P 500 gained 10 percent. Alphabet's shares rose nearly 34 percent in the month.",
   "why": "Context, zero points. A month of price moves, partly after company results, does not fit any scoring rule. It shows how far prices had climbed before the autumn falls.",
   "gains": "Said by Stocktwits, a market news site. Who gains when a month is retold as the best in years, and what would a similar month look like seen from the autumn?",
   "use": "Put this month next to the November falls to see the size of the swing in one year.",
   "sources": [
    {
     "name": "Stocktwits",
     "date": "2026-05-01",
     "url": "https://stocktwits.com/news-articles/markets/equity/nasdaq-composite-best-month-6-years-big-tech-surge-fuels-rally/cZQVQ3nReek"
    }
   ],
   "quotes": [
    {
     "source": "Stocktwits",
     "quote": "The Nasdaq Composite index gained more than 15% in April 2026, registering its best month since April 2020, while the S&P 500 index ended the month with gains of 10%",
     "url": "https://stocktwits.com/news-articles/markets/equity/nasdaq-composite-best-month-6-years-big-tech-surge-fuels-rally/cZQVQ3nReek"
    },
    {
     "source": "Stocktwits",
     "quote": "Alphabet’s Class A shares surged nearly 34% last month",
     "url": "https://stocktwits.com/news-articles/markets/equity/nasdaq-composite-best-month-6-years-big-tech-surge-fuels-rally/cZQVQ3nReek"
    }
   ],
   "date_label": "April",
   "kind": "bounce",
   "short": "Nasdaq rose over 15 percent in April, best month since 2020"
  },
  {
   "id": "hut8-river-bend-bond",
   "date": "2026-04-30",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "Hut 8 closed a 3.25 billion dollar bond sale to pay for building a data center at its River Bend site. Its release says the order book was significantly oversubscribed.",
   "why": "Data center building paid for with borrowed money, stated in the company's own release. It is under 10 billion dollars, so small. The release says the order book was well oversubscribed, which is a point for the other side, but the rule scores the borrowing.",
   "gains": "Said by Hut 8, the borrower, in its own press release. Who gains when a borrower announces its own bond as a landmark, and what are the buyers relying on?",
   "use": "When a data center is built on a bond, ask who pays it back and from what income.",
   "sources": [
    {
     "name": "Hut 8 (PR Newswire)",
     "date": "2026-04-30",
     "url": "https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project"
    }
   ],
   "quotes": [
    {
     "source": "Hut 8 (PR Newswire)",
     "quote": "today announced the closing of a $3.25 billion offering (the \"Offering\") of 6.192% senior secured notes due 2042",
     "url": "https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project"
    },
    {
     "source": "Hut 8 (PR Newswire)",
     "quote": "finance the development and construction of a turnkey data center with 245 megawatts of critical IT capacity",
     "url": "https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project"
    },
    {
     "source": "Hut 8 (PR Newswire)",
     "quote": "The order book — which was significantly oversubscribed and priced inside initial price talk",
     "url": "https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project"
    },
    {
     "source": "Hut 8 (PR Newswire)",
     "quote": "Hut 8 has secured investment-grade ratings on a construction-stage data center bond",
     "url": "https://finviz.com/news/349710/hut-8-closes-325-billion-of-investment-grade-senior-secured-notes-in-landmark-financing-for-river-bend-data-center-project"
    }
   ],
   "date_label": "Apr 30",
   "rail": "Hut 8 closed a bond sale to pay for building a data center",
   "event": "hut8-river-bend-bond-2026-04"
  },
  {
   "id": "meridian-arc-bond-apr",
   "date": "2026-04-17",
   "status": "scored",
   "rule": "debt",
   "size": "small",
   "text": "Meridian Arc, a venture of Next Frontier and Fluidstack, sold 5.7 billion dollars of bonds paying 6.25 percent to build an AI data center campus in Indiana. Google stands behind the payments.",
   "why": "Data center building paid for with borrowed money, as described by the law firms that advised on the deal. Under 10 billion dollars, so small. Google backing the lease is also a link between supplier and borrower.",
   "gains": "Said by the law firms that advised on the deal, Cahill and Latham. A law firm announces a deal it worked on. Who gains from calling it the largest of its kind, and who is paid if it is repaid?",
   "use": "Notice who stands behind a borrower. A bigger name behind it changes the price, not the size of the debt.",
   "sources": [
    {
     "name": "Cahill",
     "date": "2026-04-17",
     "url": "https://www.cahill.com/news/firm-news/2026-04-17-cahill-represents-initial-purchaser-in-meridian-arc-holdco-57-billion-high-yield-bond-offering"
    },
    {
     "name": "Latham",
     "date": "2026-04-20",
     "url": "https://www.lw.com/en/news/2026/04/latham-advises-on-meridian-arc-holdco-senior-secured-notes-offering-to-finance-ai-data-center"
    }
   ],
   "quotes": [
    {
     "source": "Cahill",
     "quote": "Meridian Arc HoldCo LLC’s $5.7 billion offering of 6.25% five-year senior secured notes to finance the development of AI-focused data center facilities in Sullivan County, Indiana.",
     "url": "https://www.cahill.com/news/firm-news/2026-04-17-cahill-represents-initial-purchaser-in-meridian-arc-holdco-57-billion-high-yield-bond-offering"
    },
    {
     "source": "Cahill",
     "quote": "with obligations supported by Google",
     "url": "https://www.cahill.com/news/firm-news/2026-04-17-cahill-represents-initial-purchaser-in-meridian-arc-holdco-57-billion-high-yield-bond-offering"
    },
    {
     "source": "Latham",
     "quote": "has priced an offering of US$5.7 billion aggregate principal amount of its 6.25% senior secured notes due 2031",
     "url": "https://www.lw.com/en/news/2026/04/latham-advises-on-meridian-arc-holdco-senior-secured-notes-offering-to-finance-ai-data-center"
    }
   ],
   "date_label": "Apr 17",
   "rail": "Meridian Arc sold bonds to build an Indiana AI data center",
   "event": "meridian-arc-bond-2026-04"
  },
  {
   "id": "openai-abilene-cancel",
   "date": "2026-04-15",
   "status": "scored",
   "rule": "cut",
   "size": "small",
   "text": "OpenAI and Oracle cancelled an 800 megawatt expansion in Abilene, Texas. Bisnow put it down to financing challenges and a changed demand forecast. OpenAI also dropped its Norway site and paused one in the UK.",
   "why": "A lab cutting a spending commitment. No dollar figure in the source, so small. Older than 60 days, so it has faded to zero.",
   "gains": "Said by a property trade paper. Microsoft and Google took over two of the sites. Was it a retreat, or the same money moving elsewhere?",
   "use": "A cancelled site is not a cancelled industry. Check whether the total spending went down or just moved.",
   "sources": [
    {
     "name": "Bisnow",
     "date": "2026-04-15",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147"
    }
   ],
   "quotes": [
    {
     "source": "Bisnow",
     "quote": "due to financing challenges and changes to OpenAI's demand forecast",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147",
     "about": "why the Abilene expansion was cancelled, in Bisnow's words"
    },
    {
     "source": "Bisnow",
     "quote": "800-megawatt expansion of the flagship Stargate data center campus in Abilene, Texas",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147"
    },
    {
     "source": "Bisnow",
     "quote": "OpenAI is abandoning plans for its Stargate data center in Norway",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147"
    },
    {
     "source": "Bisnow",
     "quote": "the Narvik site is being leased to Microsoft instead",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147",
     "about": "the Norway site"
    },
    {
     "source": "Bisnow",
     "quote": "will now be leased to Google.",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147",
     "about": "the West London site"
    },
    {
     "source": "Bisnow",
     "quote": "OpenAI announced last week that it was pausing a Stargate project in the UK",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147"
    },
    {
     "source": "Bisnow",
     "quote": "Last month, OpenAI and Oracle confirmed they had canceled plans",
     "url": "https://www.bisnow.com/news/national/data-center-development/openai-pausing-stargate-projects-3-countries-key-execs-depart-134147"
    }
   ],
   "date_label": "Reported Apr 15",
   "rail": "OpenAI and Oracle cancelled an 800 megawatt expansion in Texas",
   "event": "openai-abilene-cancel-2026-04"
  },
  {
   "id": "blue-owl-caps-apr",
   "date": "2026-04-02",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "Blue Owl limited withdrawals to 5 percent at two of its funds after investors asked to pull 22 percent from one and 41 percent from a technology-focused fund.",
   "why": "Context, zero points. A private credit lender limiting withdrawals is a warning about that market, but neither fund is itself an AI borrower missing a payment.",
   "gains": "Said by Bisnow, citing the Wall Street Journal and Blue Owl's investor letter. Who gains when a fund slows exits, and what does it mean for the data center loans such lenders fund?",
   "use": "Note which lenders fund data centers and whether they keep letting investors out.",
   "sources": [
    {
     "name": "Bisnow",
     "date": "2026-04-03",
     "url": "https://www.bisnow.com/national/news/capital-markets/blue-owl-caps-redemptions-after-investors-sought-54b-across-two-funds-133973"
    }
   ],
   "quotes": [
    {
     "source": "Bisnow",
     "quote": "limited withdrawals to 5% on Thursday",
     "url": "https://www.bisnow.com/national/news/capital-markets/blue-owl-caps-redemptions-after-investors-sought-54b-across-two-funds-133973"
    },
    {
     "source": "Bisnow",
     "quote": "Investors asked to pull 22% out of Blue Owl Capital",
     "url": "https://www.bisnow.com/national/news/capital-markets/blue-owl-caps-redemptions-after-investors-sought-54b-across-two-funds-133973"
    },
    {
     "source": "Bisnow",
     "quote": "41% out of the technology-focused Blue Owl Technology Income Corp fund",
     "url": "https://www.bisnow.com/national/news/capital-markets/blue-owl-caps-redemptions-after-investors-sought-54b-across-two-funds-133973"
    }
   ],
   "date_label": "Apr 2",
   "short": "Blue Owl limited withdrawals at two funds",
   "signal": "papers",
   "lean": "closer"
  },
  {
   "id": "nvda-feb26-fall-on-beat",
   "date": "2026-02-26",
   "status": "scored",
   "rule": "goodnews",
   "size": "medium",
   "text": "Nvidia's shares fell 5.5 percent the day after it reported a quarter of profit growth that beat what analysts expected.",
   "why": "A stock falling right after good results is the closer-to-a-pop rule. A fall of 5.5 percent is medium, between 5 and 15 percent.",
   "gains": "Said by the Associated Press, a news wire. Who gains when a good report is followed by a fall, and is it about this company or the whole trade?",
   "use": "Note whether a stock rises or falls on good news. It shows how much hope is already in the price.",
   "sources": [
    {
     "name": "AP via ClickOrlando",
     "date": "2026-02-26",
     "url": "https://www.clickorlando.com/business/2026/02/26/asian-shares-mostly-rise-after-nvidia-earnings-beat-expectations/"
    }
   ],
   "quotes": [
    {
     "source": "AP via ClickOrlando",
     "quote": "Its stock sank 5.5% for its worst loss since April.",
     "url": "https://www.clickorlando.com/business/2026/02/26/asian-shares-mostly-rise-after-nvidia-earnings-beat-expectations/"
    },
    {
     "source": "AP via ClickOrlando",
     "quote": "reported another stellar quarter of profit growth that breezed past analysts' expectations.",
     "url": "https://www.clickorlando.com/business/2026/02/26/asian-shares-mostly-rise-after-nvidia-earnings-beat-expectations/"
    }
   ],
   "date_label": "Feb 26",
   "rail": "Nvidia fell the day after a quarter that beat expectations",
   "event": "nvidia-goodnews-2026-02"
  },
  {
   "id": "fractal-debut-feb16",
   "date": "2026-02-16",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "India's Fractal Analytics listed below its issue price and slid further in the afternoon. It had cut the size of its share sale by more than 40 percent.",
   "why": "Context, zero points. New shares below their asking price on day one is the opposite of the demand rule, and a sale size cut is the company's own step, not a spending cut.",
   "gains": "Said by TechCrunch. Who gains when a smaller sale is told as caution, and was this about AI or about the software selloff that week?",
   "use": "When a listing is cut in size before it opens, treat that as a signal about price, and watch the first week.",
   "sources": [
    {
     "name": "TechCrunch",
     "date": "2026-02-16",
     "url": "https://techcrunch.com/2026/02/16/fractal-analytics-muted-ipo-debut-signals-persistent-ai-fears-in-india/"
    }
   ],
   "quotes": [
    {
     "source": "TechCrunch",
     "quote": "Fractal listed at ₹876 per share on Monday, below its issue price of ₹900, and then slid further in afternoon trading.",
     "url": "https://techcrunch.com/2026/02/16/fractal-analytics-muted-ipo-debut-signals-persistent-ai-fears-in-india/"
    },
    {
     "source": "TechCrunch",
     "quote": "cutting the IPO size by more than 40%",
     "url": "https://techcrunch.com/2026/02/16/fractal-analytics-muted-ipo-debut-signals-persistent-ai-fears-in-india/"
    }
   ],
   "date_label": "Feb 16",
   "kind": "drop",
   "short": "Fractal Analytics listed below its issue price in India"
  },
  {
   "id": "feb12-ai-loser-selloff",
   "date": "2026-02-12",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "US stocks fell as buyers looked for firms that AI might hurt. The S&P 500 fell 1.6 percent and the Nasdaq 2 percent. AppLovin fell 19.7 percent even after beating profit forecasts.",
   "why": "Context, zero points. A broad price move tied to worry about AI taking business from software firms, not about AI spending. AppLovin is an ad firm, so it is not scored under the good-news rule.",
   "gains": "Said by The Associated Press. Who gains when a fall is explained by one theme, and what else moved these stocks that day?",
   "use": "AI can move prices for firms that sell nothing AI-related. Ask which side of the story a company is on.",
   "sources": [
    {
     "name": "AP via ADN",
     "date": "2026-02-12",
     "url": "https://www.adn.com/business-economy/2026/02/12/stocks-drop-sharply-as-investors-hunt-for-companies-that-will-be-hurt-by-ai/"
    }
   ],
   "quotes": [
    {
     "source": "AP via ADN",
     "quote": "The S&P 500 sank 1.6% for its second-worst day since Thanksgiving",
     "url": "https://www.adn.com/business-economy/2026/02/12/stocks-drop-sharply-as-investors-hunt-for-companies-that-will-be-hurt-by-ai/"
    },
    {
     "source": "AP via ADN",
     "quote": "the Nasdaq composite fell 2%.",
     "url": "https://www.adn.com/business-economy/2026/02/12/stocks-drop-sharply-as-investors-hunt-for-companies-that-will-be-hurt-by-ai/"
    },
    {
     "source": "AP via ADN",
     "quote": "AppLovin lost nearly a fifth of its value and tumbled 19.7%, even though it reported a stronger profit for the latest quarter than analysts expected.",
     "url": "https://www.adn.com/business-economy/2026/02/12/stocks-drop-sharply-as-investors-hunt-for-companies-that-will-be-hurt-by-ai/"
    }
   ],
   "date_label": "Feb 12",
   "kind": "drop",
   "short": "S&P 500 fell 1.6 percent on worry AI hurts software firms"
  },
  {
   "id": "oracle-feb-bond",
   "date": "2026-02-02",
   "status": "scored",
   "rule": "debt",
   "size": "medium",
   "text": "Oracle sold about 25 billion dollars of bonds on a Monday, with buyers putting in orders for as many as 126 billion dollars. Its statement said it does not expect to sell more debt in 2026.",
   "why": "Data center spending paid for with borrowed money, in Oracle's own announcement as reported by Bloomberg. It is between 10 and 100 billion dollars, so medium. The record demand is a point for the other side, but the rule scores the borrowing.",
   "gains": "Said by Oracle in its statement, as reported by Bloomberg through The Star. Who gains when a borrower pairs a big bond with a share sale, and did later bond sales stay as promised?",
   "use": "Check a company's statement about future borrowing against what it does later in the year. Oracle sold 10 billion dollars more on November 2, which is on this page.",
   "sources": [
    {
     "name": "Bloomberg (via The Star)",
     "date": "2026-02-04",
     "url": "https://www.thestar.com.my/business/business-news/2026/02/04/oracle-us25bil-bond-frenzy-helps-ease-fears"
    }
   ],
   "quotes": [
    {
     "source": "Bloomberg (via The Star)",
     "quote": "On Monday, those fears appeared to dim after the software giant garnered record demand for a US$25bil bond sale.",
     "url": "https://www.thestar.com.my/business/business-news/2026/02/04/oracle-us25bil-bond-frenzy-helps-ease-fears"
    },
    {
     "source": "Bloomberg (via The Star)",
     "quote": "Investors placed orders for as many as US$126bil of Oracle bonds on Monday",
     "url": "https://www.thestar.com.my/business/business-news/2026/02/04/oracle-us25bil-bond-frenzy-helps-ease-fears"
    },
    {
     "source": "Bloomberg (via The Star)",
     "quote": "The company doesn’t expect to sell more debt in 2026, according to its statement.",
     "url": "https://www.thestar.com.my/business/business-news/2026/02/04/oracle-us25bil-bond-frenzy-helps-ease-fears"
    },
    {
     "source": "Bloomberg (via The Star)",
     "quote": "as it funds big investments in data centres",
     "url": "https://www.thestar.com.my/business/business-news/2026/02/04/oracle-us25bil-bond-frenzy-helps-ease-fears",
     "about": "Oracle"
    }
   ],
   "date_label": "Feb 2",
   "rail": "Oracle sold a very large bond, with record orders, as it funds data centers",
   "derived": [
    "10 billion on November 2: see the fact dated November 2 (Oracle sold 10 billion dollars of bonds)"
   ],
   "event": "oracle-bond-2026-02"
  },
  {
   "id": "bis-h200-rule-jan",
   "date": "2026-01-13",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "The US Commerce Department changed its policy so that licenses to ship chips like Nvidia's H200 and AMD's MI325X to China and Macau get a more favorable review. The same summary notes a 25 percent duty on some advanced chips.",
   "why": "Context, zero points. A government rule change is not a reported sales result. It opens a market for chip makers, and no orders are reported here.",
   "gains": "Said by Covington, a law firm summarizing the rule. Who gains from a looser license policy, and how many orders actually follow?",
   "use": "A permission is not a purchase. Look for the maker reporting China sales before treating this as demand.",
   "sources": [
    {
     "name": "Covington",
     "date": "2026-01-20",
     "url": "https://www.cov.com/en/news-and-insights/insights/2026/01/us-commerce-department-revises-license-review-policy-for-exports-of-certain-advanced-computing-commodities-to-china-and-macau"
    }
   ],
   "quotes": [
    {
     "source": "Covington",
     "quote": "implements a more favorable license application review policy for exports from the United States of certain advanced computing commodities, including NVIDIA H200 and AMD MI325X chips, to China and Macau",
     "url": "https://www.cov.com/en/news-and-insights/insights/2026/01/us-commerce-department-revises-license-review-policy-for-exports-of-certain-advanced-computing-commodities-to-china-and-macau"
    },
    {
     "source": "Covington",
     "quote": "imposing a 25 percent ad valorem duty rate",
     "url": "https://www.cov.com/en/news-and-insights/insights/2026/01/us-commerce-department-revises-license-review-policy-for-exports-of-certain-advanced-computing-commodities-to-china-and-macau"
    }
   ],
   "date_label": "Jan 13"
  },
  {
   "id": "zhipu-debut-jan8",
   "date": "2026-01-08",
   "status": "context",
   "rule": null,
   "size": null,
   "text": "China's Zhipu AI opened above its offering price in Hong Kong, dipped below it, then traded 8.43 percent higher in the morning of its first day.",
   "why": "Context, zero points. The new-shares rule needs a full week above the asking price, and this page covers only the first morning.",
   "gains": "Said by Caixin, a Chinese business magazine. Who gains from a strong first morning, and where was the price a week later?",
   "use": "A first-day price is a start. Look for the price a week later before calling a listing a hit.",
   "sources": [
    {
     "name": "Caixin Global",
     "date": "2026-01-08",
     "url": "https://www.caixinglobal.com/2026-01-08/chinas-zhipu-ai-jumps-in-hong-kong-debut-102401610.html"
    }
   ],
   "quotes": [
    {
     "source": "Caixin Global",
     "quote": "overcame an initial dip below its offering price of HK$116.20 to trade up 8.43% at HK$126 per share as of Thursday morning.",
     "url": "https://www.caixinglobal.com/2026-01-08/chinas-zhipu-ai-jumps-in-hong-kong-debut-102401610.html"
    }
   ],
   "date_label": "Jan 8",
   "kind": "bounce",
   "short": "Zhipu AI rose in its Hong Kong debut, week not checked"
  }
 ],
 "playbook": {
  "title": "What the funds that saw 2008 coming were watching",
  "intro": "Before the 2008 financial crisis a few investors read the loans themselves instead of trusting the ratings. This is what they tracked, in their own words and in the official record, and where the same question sits for AI today. It is a way of looking, not a call on what happens next.",
  "entries": [
   {
    "then": "Michael Burry read the bond prospectuses themselves, loan terms and all, and watched lenders loosen their standards. His rule was to watch the lenders, not the borrowers.",
    "sources": [
     {
      "name": "Vanity Fair",
      "date": "2010-04",
      "url": "https://www.vanityfair.com/news/2010/04/wall-street-excerpt-201004"
     },
     {
      "name": "The New York Times (archived copy)",
      "date": "2010-04-03",
      "url": "https://web.archive.org/web/20100410204945/http://www.nytimes.com/2010/04/04/opinion/04burry.html"
     }
    ],
    "quotes": [
     {
      "source": "Vanity Fair",
      "quote": "Burry spent the end of 2004 and early 2005 scanning hundreds and actually reading dozens of the prospectuses",
      "url": "https://www.vanityfair.com/news/2010/04/wall-street-excerpt-201004"
     },
     {
      "source": "Vanity Fair",
      "quote": "What you want to watch are the lenders, not the borrowers",
      "url": "https://www.vanityfair.com/news/2010/04/wall-street-excerpt-201004",
      "about": "Michael Burry, quoted in the article"
     },
     {
      "source": "The New York Times (archived copy)",
      "quote": "I had begun to worry about the housing market back in 2003, when lenders first resurrected interest-only mortgages",
      "url": "https://web.archive.org/web/20100410204945/http://www.nytimes.com/2010/04/04/opinion/04burry.html",
      "about": "Michael Burry, in his own words"
     }
    ],
    "id": "papers",
    "label": "READ THE LOAN PAPERS",
    "who": "Michael Burry, Scion Capital",
    "now": "Who lends to the AI build-out, how much and on what terms: bonds, private loans, and promises kept off a company's own books.",
    "rules": [
     "debt",
     "cash"
    ],
    "signal": "papers"
   },
   {
    "then": "John Paulson's team tracked tens of thousands of mortgages and concluded it was getting harder for lenders to collect. He told Congress they had looked at the loans behind the bonds.",
    "sources": [
     {
      "name": "The Wall Street Journal (archived copy)",
      "date": "2008-01-15",
      "url": "https://web.archive.org/web/20080118132149/http://online.wsj.com/public/article/SB120036645057290423.html"
     },
     {
      "name": "U.S. House hearing record",
      "date": "2008-11-13",
      "url": "https://www.govinfo.gov/content/pkg/CHRG-110hhrg56582/html/CHRG-110hhrg56582.htm"
     }
    ],
    "quotes": [
     {
      "source": "The Wall Street Journal (archived copy)",
      "quote": "he had his team begin tracking tens of thousands of mortgages",
      "url": "https://web.archive.org/web/20080118132149/http://online.wsj.com/public/article/SB120036645057290423.html"
     },
     {
      "source": "The Wall Street Journal (archived copy)",
      "quote": "They concluded it was getting harder for lenders to collect.",
      "url": "https://web.archive.org/web/20080118132149/http://online.wsj.com/public/article/SB120036645057290423.html"
     },
     {
      "source": "U.S. House hearing record",
      "quote": "The reason we had this opinion was we looked at the underlying collateral of these securities.",
      "url": "https://www.govinfo.gov/content/pkg/CHRG-110hhrg56582/html/CHRG-110hhrg56582.htm",
      "about": "John Paulson's testimony"
     }
    ],
    "id": "paying",
    "label": "ARE THE BORROWERS PAYING",
    "who": "John Paulson, Paulson & Co.",
    "now": "Missed payments, defaults and broken loan terms at the companies borrowing to build, and on the other side debt repaid ahead of schedule.",
    "rules": [
     "missed",
     "repaid"
    ],
    "signal": "paying"
   },
   {
    "then": "The ABX index, which priced insurance on subprime mortgage bonds, fell more than 23 percent in February 2007, meaning that insurance was getting dearer. The mass rating cuts came in July, five months later.",
    "sources": [
     {
      "name": "U.S. Senate investigations report",
      "date": "2011-04-13",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf"
     },
     {
      "name": "BIS Quarterly Review",
      "date": "2008-09-01",
      "url": "https://www.bis.org/publ/qtrpdf/r_qt0809h.htm"
     }
    ],
    "quotes": [
     {
      "source": "U.S. Senate investigations report",
      "quote": "In February 2007, the ABX Index fell from a high of $0.90 early in the month",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf"
     },
     {
      "source": "U.S. Senate investigations report",
      "quote": "indicating a drop of more than 23%",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf",
      "about": "the ABX index, February 2007"
     },
     {
      "source": "BIS Quarterly Review",
      "quote": "The ABX family of indices has become a key barometer of subprime mortgage market conditions",
      "url": "https://www.bis.org/publ/qtrpdf/r_qt0809h.htm"
     },
     {
      "source": "U.S. Senate investigations report",
      "quote": "On July 10, S&P placed on credit watch the ratings of 612 subprime RMBS",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf",
      "about": "July 2007, five months after the index fell"
     },
     {
      "source": "U.S. Senate investigations report",
      "quote": "Moody's downgraded 399 subprime RMBS",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf",
      "about": "later the same day, July 10"
     }
    ],
    "id": "price",
    "label": "THE PRICE OF INSURANCE MOVED FIRST",
    "who": "The ABX index of mortgage bond insurance",
    "now": "What lenders charge to lend to, or to insure the debt of, the big AI borrowers. It is a price, so it is listed at zero points with the way it leans.",
    "rules": [],
    "signal": "insure"
   },
   {
    "then": "On July 10, 2007, S&P put 612 subprime mortgage bonds on watch and Moody's cut 399. A Senate report calls the cuts the first mass downgrades in U.S. history. On the S&P call an investor asked why it had not been done many months ago.",
    "sources": [
     {
      "name": "U.S. Senate investigations report",
      "date": "2011-04-13",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf"
     },
     {
      "name": "Financial Crisis Inquiry Report",
      "date": "2011-01",
      "url": "https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf"
     },
     {
      "name": "Federal Reserve History",
      "date": "2013-11-22",
      "url": "https://www.federalreservehistory.org/essays/subprime-mortgage-crisis"
     }
    ],
    "quotes": [
     {
      "source": "U.S. Senate investigations report",
      "quote": "On July 10, S&P placed on credit watch the ratings of 612 subprime RMBS",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf"
     },
     {
      "source": "U.S. Senate investigations report",
      "quote": "Moody's downgraded 399 subprime RMBS",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf",
      "about": "later the same day, July 10"
     },
     {
      "source": "U.S. Senate investigations report",
      "quote": "the first mass downgrades in U.S. history",
      "url": "https://www.hsgac.senate.gov/wp-content/uploads/imo/media/doc/PSI%20REPORT%20-%20Wall%20Street%20&%20the%20Financial%20Crisis-Anatomy%20of%20a%20Financial%20Collapse%20(FINAL%205-10-11).pdf",
      "about": "the July 2007 downgrades"
     },
     {
      "source": "Financial Crisis Inquiry Report",
      "quote": "why didn't you do this many, many months ago",
      "url": "https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf",
      "about": "an investor on the S&P call"
     },
     {
      "source": "Federal Reserve History",
      "quote": "Shortly thereafter, large numbers of PMBS and PMBS-backed securities were downgraded to high risk",
      "url": "https://www.federalreservehistory.org/essays/subprime-mortgage-crisis"
     }
    ],
    "id": "ratings",
    "label": "WHEN THE RATINGS MOVED",
    "who": "Moody's and S&P, July 2007",
    "now": "Rating cuts and raises on the AI borrowers. A cut can confirm what lenders already saw, so each one is read next to the insurance price.",
    "rules": [
     "downgrade",
     "upgrade"
    ],
    "signal": "ratings",
    "derived": [
     "2007: the year of the July 10 downgrades, as dated in the Senate report"
    ]
   },
   {
    "then": "The official inquiry found the borrowing was often hidden, in derivatives and in entities kept off the balance sheet. Gregory Zuckerman, who wrote the book on Paulson's trade, said too many financial giants still had exposure to the risky mortgages on their books.",
    "sources": [
     {
      "name": "Financial Crisis Inquiry Report",
      "date": "2011-01",
      "url": "https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf"
     },
     {
      "name": "NPR",
      "date": "2009-11-06",
      "url": "https://www.npr.org/transcripts/120183535"
     }
    ],
    "quotes": [
     {
      "source": "Financial Crisis Inquiry Report",
      "quote": "the leverage was often hidden",
      "url": "https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf",
      "about": "the Commission's conclusions on borrowing in the financial system"
     },
     {
      "source": "Financial Crisis Inquiry Report",
      "quote": "in derivatives positions, in off-balance-sheet entities",
      "url": "https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf",
      "about": "the Commission's conclusions on borrowing in the financial system"
     },
     {
      "source": "NPR",
      "quote": "too many financial giants still have exposure to these risky mortgages on their books",
      "url": "https://www.npr.org/transcripts/120183535",
      "about": "Gregory Zuckerman, author of the book on Paulson's trade"
     }
    ],
    "id": "hidden",
    "label": "WHO REALLY HOLDS THE RISK",
    "who": "The Financial Crisis Inquiry Commission",
    "now": "Suppliers that invest in, lend to or stand behind their own customers, and debt raised through ventures that sit off a company's own books.",
    "rules": [
     "circular",
     "debt"
    ],
    "signal": "vendor"
   },
   {
    "then": "Paulson's research told him home prices were flattening. The Financial Crisis Inquiry Report records the view that if prices merely stayed flat, losses would reach the BBB-rated slices of the bonds. Prices did not have to fall. They only had to stop rising.",
    "sources": [
     {
      "name": "The Wall Street Journal (archived copy)",
      "date": "2008-01-15",
      "url": "https://web.archive.org/web/20080118132149/http://online.wsj.com/public/article/SB120036645057290423.html"
     },
     {
      "name": "Financial Crisis Inquiry Report",
      "date": "2011-01",
      "url": "https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf"
     }
    ],
    "quotes": [
     {
      "source": "The Wall Street Journal (archived copy)",
      "quote": "Mr. Paulson's research told him home prices were flattening.",
      "url": "https://web.archive.org/web/20080118132149/http://online.wsj.com/public/article/SB120036645057290423.html"
     },
     {
      "source": "Financial Crisis Inquiry Report",
      "quote": "if home prices remained flat, losses would wipe out the BBB-rated tranches",
      "url": "https://www.govinfo.gov/content/pkg/GPO-FCIC/pdf/GPO-FCIC.pdf",
      "about": "the report's account of the bet against BBB-rated mortgage bonds"
     }
    ],
    "id": "flat",
    "label": "FLAT WAS ENOUGH",
    "who": "John Paulson's research, as the record tells it",
    "now": "Whether sales from paying AI customers keep growing as fast as the spending promised against them. The question is whether growth slows, not only whether sales fall.",
    "rules": [
     "revenue",
     "miss"
    ]
   },
   {
    "then": "This row is not from the 2008 funds. A later study of people who worked in mortgage finance found they did not exhibit awareness of the problems in housing.",
    "sources": [
     {
      "name": "American Economic Review",
      "date": "2014-09",
      "url": "https://www.aeaweb.org/articles?id=10.1257/aer.104.9.2797"
     }
    ],
    "quotes": [
     {
      "source": "American Economic Review",
      "quote": "did not exhibit awareness of problems in overall housing markets",
      "url": "https://www.aeaweb.org/articles?id=10.1257/aer.104.9.2797",
      "about": "people working in mortgage securitization, in the study's summary"
     }
    ],
    "id": "insiders",
    "label": "INSIDERS: NOT A 2008 SIGNAL",
    "who": "A study of mortgage insiders, American Economic Review",
    "now": "Insider sales and purchases are tracked because people ask about them, always small, and read with care: the people inside can be as wrong as anyone.",
    "rules": [
     "insell",
     "inbuy"
    ],
    "signal": "insiders",
    "derived": [
     "2008: the year of the financial crisis this playbook refers to"
    ]
   }
  ],
  "caution": {
   "then": "History, not a prediction. Paulson's first bets lost money, Burry's investors pressed him until he sold, and an economist at the New York Fed said the same bet placed a year earlier would likely have lost everything.",
   "sources": [
    {
     "name": "New York Fed, Liberty Street Economics",
     "date": "2016-04-01",
     "url": "https://libertystreeteconomics.newyorkfed.org/2016/04/hey-economist-what-did-you-make-of-the-big-short"
    },
    {
     "name": "The Wall Street Journal (archived copy)",
     "date": "2008-01-15",
     "url": "https://web.archive.org/web/20080118132149/http://online.wsj.com/public/article/SB120036645057290423.html"
    },
    {
     "name": "The New York Times (archived copy)",
     "date": "2010-04-03",
     "url": "https://web.archive.org/web/20100410204945/http://www.nytimes.com/2010/04/04/opinion/04burry.html"
    }
   ],
   "quotes": [
    {
     "source": "New York Fed, Liberty Street Economics",
     "quote": "If the protagonists had placed their bets a year earlier",
     "url": "https://libertystreeteconomics.newyorkfed.org/2016/04/hey-economist-what-did-you-make-of-the-big-short",
     "about": "the investors in the film The Big Short, in a New York Fed economist's words"
    },
    {
     "source": "New York Fed, Liberty Street Economics",
     "quote": "they would likely have lost all their money to subprime bulls",
     "url": "https://libertystreeteconomics.newyorkfed.org/2016/04/hey-economist-what-did-you-make-of-the-big-short",
     "about": "the investors in the film The Big Short, in a New York Fed economist's words"
    },
    {
     "source": "New York Fed, Liberty Street Economics",
     "quote": "you will only benefit from your knowledge if you get the timing exactly right",
     "url": "https://libertystreeteconomics.newyorkfed.org/2016/04/hey-economist-what-did-you-make-of-the-big-short",
     "about": "the investors in the film The Big Short, in a New York Fed economist's words"
    },
    {
     "source": "New York Fed, Liberty Street Economics",
     "quote": "many people who were pessimistic about the housing market simply stayed on the sidelines",
     "url": "https://libertystreeteconomics.newyorkfed.org/2016/04/hey-economist-what-did-you-make-of-the-big-short",
     "about": "the investors in the film The Big Short, in a New York Fed economist's words"
    },
    {
     "source": "The Wall Street Journal (archived copy)",
     "quote": "His bets at first were losers.",
     "url": "https://web.archive.org/web/20080118132149/http://online.wsj.com/public/article/SB120036645057290423.html",
     "about": "John Paulson"
    },
    {
     "source": "The New York Times (archived copy)",
     "quote": "During 2007, under constant pressure from my investors, I liquidated most of our credit default swaps",
     "url": "https://web.archive.org/web/20100410204945/http://www.nytimes.com/2010/04/04/opinion/04burry.html",
     "about": "Michael Burry, in his own words"
    }
   ],
   "label": "KEEP IN MIND"
  }
 }
};
