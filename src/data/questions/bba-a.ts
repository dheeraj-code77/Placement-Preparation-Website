import type { SeedModule } from "./types"

export const modules: SeedModule[] = [
  {
    slug: "bba-fundamentals",
    title: "Management Fundamentals",
    description: "Planning, organising, management thought, business environment and decision-making.",
    questions: [
      {
        text: "A mid-sized apparel retailer imports most of its fabric. The government announces a sharp cut in import duty on such fabric, which will lower the retailer's input costs. In the retailer's SWOT analysis, this development is best classified as:",
        options: [
          "A strength, because it improves the retailer's cost position",
          "A threat, because rival retailers gain the same duty cut",
          "An opportunity, because it is a favourable external factor beyond the retailer's control",
          "A weakness, because it reveals the retailer's dependence on imported fabric",
        ],
        correct: 2,
        explanation:
          "SWOT separates internal factors from external ones: strengths and weaknesses are internal to the firm, while opportunities and threats are external. The duty cut originates outside the firm and is favourable, so it is an opportunity. Strength is the tempting label because lower costs feel like an internal gain, but the firm's own capabilities did not produce the change. Rivals also benefiting does not convert a favourable factor into a threat.",
        difficulty: "ADVANCED",
      },
      {
        text: "A brand manager earns well, has job security and gets along with her supervisor, yet she reports that the work has become monotonous and she sees no path to bigger roles. Following Herzberg's two-factor theory, which action is most likely to raise her motivation?",
        options: [
          "Give her an across-the-board pay revision",
          "Redesign her job to add challenge, variety and a clear growth path",
          "Organise more team outings to deepen interpersonal warmth",
          "Relax leave and benefit policies further",
        ],
        correct: 1,
        explanation:
          "Herzberg separates hygiene factors, such as pay, policies, supervision and work relations, which only prevent dissatisfaction, from motivators, such as the work itself, responsibility, recognition and growth, which actually create satisfaction. Her complaints sit squarely in the motivator zone, so pay, policy or relationship changes will not help. Job enrichment with stretch assignments and a visible growth path directly supplies the missing motivators.",
        difficulty: "EXPERT",
      },
      {
        text: "A regional sales head delegates territory target-setting to a team lead and also transfers the authority to approve local discounts. When one territory then badly misses its monthly number, who is ultimately answerable to top management for the miss?",
        options: [
          "The regional sales head, because accountability for results cannot be delegated",
          "The team lead alone, since the task and authority were handed over",
          "The territory manager who missed the number, since the targets were set locally",
          "The team lead and the regional head equally, because delegation splits accountability down the middle",
        ],
        correct: 0,
        explanation:
          "Delegation transfers the authority to act and creates responsibility for performing the task, but ultimate accountability for outcomes stays with the delegating manager. The regional head therefore remains answerable to top management even though the team lead did the work. The 'split equally' option is tempting, but accountability for the result is not divisible the way the task itself is.",
        difficulty: "ADVANCED",
      },
      {
        text: "A consumer electronics company began with a single television line run by one national sales team and a common engineering group. It now runs four product lines, televisions, refrigerators, washing machines and air conditioners, each needing its own engineering, marketing and service approach. Which structure best fits the company now?",
        options: [
          "Functional structure, keeping one engineering head and one marketing head for all products",
          "Simple structure, with the CEO personally directing every product line",
          "Matrix structure, giving every employee two permanent bosses",
          "Divisional structure, with each product line run as a semi-autonomous unit having its own functions",
        ],
        correct: 3,
        explanation:
          "When product variety grows and each line needs distinct technical and go-to-market support, a product divisional structure aligns accountability, budgets and speed with each business. A single functional structure forces shared engineering and marketing to serve conflicting priorities across four lines, and CEO-level personal control cannot scale. A matrix fits situations with dual demands such as projects plus functions, not stable, separable product businesses.",
        difficulty: "ADVANCED",
      },
      {
        text: "A consulting firm finds that each partner directly supervises about 22 analysts. Project reviews run late, and analysts complain of vague, infrequent feedback. Which step follows most directly from span-of-control principles?",
        options: [
          "Widen every partner's span further to flatten the firm and cut overhead",
          "Introduce engagement managers so that each supervisor oversees fewer analysts",
          "Drop the formal review step to free up partner time",
          "Rotate analysts among partners monthly so everyone is supervised equally",
        ],
        correct: 1,
        explanation:
          "Complex knowledge work needs close coaching and feedback, and a 22-person span is too wide for that quality of supervision. Adding a layer of engagement managers narrows the effective span and restores review cadence. Widening spans further would aggravate the exact problem reported, and deleting reviews confuses the symptom with the cause.",
        difficulty: "ADVANCED",
      },
      {
        text: "A fitness-app company studies its environment: the share of desk-bound sedentary jobs keeps rising and the population is ageing, so more people want guided home workouts. In a PESTLE scan, these two trends are best classified under:",
        options: [
          "Technological, because the company sells a digital product",
          "Political, because the trends appear in government statistics",
          "Social, because they are demographic and lifestyle shifts in society",
          "Economic, because desk jobs raise household incomes",
        ],
        correct: 2,
        explanation:
          "PESTLE treats demographic composition and lifestyle change as social factors, since they describe how the people in a society live and age. The app being digital is a product fact, not the environmental driver being scanned. Income effects, where relevant, would be economic, but the trends described here are behavioural and demographic.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A founder must choose a logistics vendor within two days. She shortlists three providers she already knows, compares only their published rates, and signs the cheapest without surveying the wider market or weighing delivery reliability. Her decision process best illustrates:",
        options: [
          "Bounded rationality, because limited time and information lead to satisficing rather than optimising",
          "Escalation of commitment, because she will stick to the vendor despite setbacks",
          "Groupthink, because she ignored her team's opinions",
          "Fully rational decision-making, because she minimised the price paid",
        ],
        correct: 0,
        explanation:
          "Simon's bounded rationality holds that decision-makers face time, information and cognitive limits, so they satisfice with a good-enough option from a partial set rather than optimise across all alternatives and criteria. She considered only three vendors on a single attribute, which is satisficing. Calling it fully rational is tempting because price was minimised, but true optimisation would weigh all viable vendors on reliability as well as cost.",
        difficulty: "ADVANCED",
      },
      {
        text: "Over a quarter, a CEO spends much of her time meeting industry bodies and government officials to build relationships that will influence forthcoming e-waste rules. In Mintzberg's role framework, she is primarily performing the:",
        options: [
          "Leader role, because she is the firm's most senior motivator",
          "Disseminator role, because information flows out of her office",
          "Entrepreneur role, because she initiates change projects",
          "Liaison role, because she cultivates contacts outside her vertical chain of command",
        ],
        correct: 3,
        explanation:
          "The liaison role, one of Mintzberg's interpersonal roles, consists of maintaining a network of contacts who sit outside the manager's own chain of command. Meeting industry bodies and regulators is exactly this kind of external networking. Disseminator would involve passing external information to insiders, and the leader role concerns directing one's own subordinates.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "Which sequence correctly orders the management by objectives (MBO) cycle?",
        options: [
          "Appraise results first, then set joint goals, then review progress, then draft action plans",
          "Set goals jointly with subordinates, agree action plans, hold periodic progress reviews, then appraise results against the agreed goals",
          "Draft action plans at the top, cascade them down, review progress monthly, then raise the goals",
          "Review progress, set departmental goals, allocate rewards, then fix individual targets",
        ],
        correct: 1,
        explanation:
          "MBO begins with the superior and subordinate jointly setting verifiable goals, since participation creates commitment, and it ends with appraisal against those agreed goals. Action planning, periodic reviews and feedback sit between those steps in that order. The top-down cascade option is tempting in hierarchical firms, but it removes the joint goal-setting that defines MBO.",
        difficulty: "EXPERT",
      },
      {
        text: "A diversified FMCG firm declares it will become the most trusted nutrition company in India by the decade's end. Its infant-nutrition division plans entry into toddler health drinks, and the Kolkata branch prepares a one-time clearance sale schedule for March. These three plans are, in order:",
        options: [
          "Strategic, tactical and operational plans",
          "Mission, strategy and standing plans",
          "Tactical, strategic and operational plans",
          "Operational, tactical and strategic plans",
        ],
        correct: 0,
        explanation:
          "The company-wide, long-horizon direction is strategic, the division-level medium-term entry plan is tactical, and the branch's specific, short-term, one-time schedule is operational. Swapping strategic and tactical is tempting because the divisional plan feels large, but strategy covers the whole organisation's direction over years. A one-time clearance sale schedule is a single-use operational plan, not a standing plan like a permanent safety rule.",
        difficulty: "EXPERT",
      },
    ],
  },
  {
    slug: "bba-marketing",
    title: "Marketing Management",
    description: "Segmentation, marketing mix, branding, consumer behaviour and digital marketing.",
    questions: [
      {
        text: "A spice brand considers segmenting its market by personality type, but its analysts cannot reliably count how many buyers belong to each type or estimate the purchasing power of any type. Which essential criterion of useful segmentation does this base fail?",
        options: [
          "Substantiality, because the segments are too small to be profitable",
          "Measurability, because the size and purchasing power of the segments cannot be quantified",
          "Differentiability, because buyers of different personality types will not respond differently to the mix",
          "Accessibility, because the firm cannot reach the segments through any media plan",
        ],
        correct: 1,
        explanation:
          "A workable segmentation base must be measurable, meaning the size and buying power of each segment can be quantified, and this base fails precisely that test. Accessibility is the tempting neighbour, but it concerns whether segments can actually be reached and served, which is not the problem described. Differentiability and substantiality are separate tests about distinct responses and adequate size.",
        difficulty: "ADVANCED",
      },
      {
        text: "Evaluate this positioning statement: 'For busy urban professionals, Xpresso is the coffee machine that brews cafe-grade espresso in ninety seconds.' Judged against the classic positioning template, what is the statement's main defect?",
        options: [
          "It is already complete, because the target, category and benefit are all stated",
          "It omits the frame of reference, because no product category is named",
          "It gives no reason to believe, such as the technology that makes a ninety-second cafe-grade brew possible",
          "It has no point of difference, because every coffee machine claims speed and quality",
        ],
        correct: 2,
        explanation:
          "A complete positioning statement carries four parts: the target segment, the frame of reference, the point of difference, and reasons to believe that support the difference. The statement names busy urban professionals, coffee machines and a speed-plus-quality benefit, so it looks complete, but nothing substantiates the promise. The brewing technology that delivers the ninety-second result is the missing reason to believe, which is why option 0 is the tempting trap.",
        difficulty: "EXPERT",
      },
      {
        text: "A startup launches a premium men's grooming kit priced 40 percent above category leaders, packaged distinctively, sold only through the startup's own website, and promoted through heavy influencer tie-ups. Reviews praise the product, yet buyers repeatedly report they simply cannot find it in the places they shop. Which element of the mix is the weakest link?",
        options: [
          "Place, because a single owned channel limits availability and discovery",
          "Product, because the kit's quality trails rivals",
          "Price, because the premium over leaders is unjustified",
          "Promotion, because influencer activity cannot create awareness",
        ],
        correct: 0,
        explanation:
          "The complaint is availability, not quality, price sensitivity or awareness, which points squarely at the distribution decision. Strong reviews and influencer buzz suggest the product and promotion elements are working. The premium price is the tempting scapegoat, but buyers are saying they cannot get the product, not that it costs too much.",
        difficulty: "EXPERT",
      },
      {
        text: "Two years after launch, category sales of smart fitness bands are still growing but at a slowing rate, several me-too brands have entered, price wars have started and weak variants are being pruned. Which life-cycle stage is the category in, and what is the fitting strategy?",
        options: [
          "Growth, so invest aggressively in product development and distribution build-out",
          "Introduction, so build primary demand while prices still hold high",
          "Decline, so harvest the product and cut all marketing spend",
          "Maturity, so modify the market, the mix and the product while defending share",
        ],
        correct: 3,
        explanation:
          "Maturity shows decelerating but still positive category growth, competitor crowding, price competition and line rationalisation, all of which match this case. Growth would mean rapidly rising sales, and decline means falling absolute sales, which is not stated. The fitting response at maturity is defending share through market, mix and product modification rather than harvesting.",
        difficulty: "ADVANCED",
      },
      {
        text: "A new entrant prices its plant-based milk at par with dairy milk even though its product is somewhat better, aiming to grab share quickly in a market where buyers switch brands easily and large dairies can imitate the formula within months. Which pricing approach is this, and what is its main risk?",
        options: [
          "Market skimming, and the risk is leaving money on the table before rivals arrive",
          "Market penetration, and the risk is locking in thin margins if entrenched rivals simply match the price",
          "Price discrimination, and the risk is upsetting dairy buyers",
          "Cost-plus pricing, and the risk is ignoring what rivals charge",
        ],
        correct: 1,
        explanation:
          "Pricing low to win share quickly is penetration pricing, and it fits this market because low switching costs reward a cheaper offer. The risk is that easy imitation lets entrenched dairies match the price, erasing the advantage and leaving thin margins permanently. Skimming is the opposite play, launching high to harvest early adopters before competition arrives.",
        difficulty: "ADVANCED",
      },
      {
        text: "Soft-drink brand Fizzy first launches Fizzy Zero, a no-sugar variant of its cola, and a year later launches Fizzy Bubbles, a sparkling water sold under the same brand name. The second launch is best described as a:",
        options: [
          "Line extension, because the Fizzy brand name is retained",
          "Product modification, because the cola recipe was changed",
          "Brand extension, because the Fizzy name is applied to a different product category",
          "New brand, because sparkling water is a new category for the firm",
        ],
        correct: 2,
        explanation:
          "A line extension adds a variant within the existing category, which is what the no-sugar cola is to Fizzy's carbonated soft drink line. Carrying the same brand into a different product category, sparkling water, is a brand extension. Retaining the name tempts one to call it a line extension, but the category, not the brand name, decides the classification.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A commuter's ageing scooter keeps failing, so she reads reviews, watches comparison videos and shortlists three electric scooters. She then weighs the three models on range and price, test-rides two of them and picks one. Where does the weighing of shortlisted models on range and price fall in the buyer decision process?",
        options: [
          "Evaluation of alternatives, because she compares shortlisted options on her chosen criteria",
          "Information search, because the test rides generate still more information",
          "Purchase decision, because comparing is the act of choosing where to buy",
          "Problem recognition, because the failing scooter triggered the process",
        ],
        correct: 0,
        explanation:
          "Once options are shortlisted, judging them against attributes such as range and price is the evaluation of alternatives stage. The reading and video watching earlier were information search, which is the tempting mix-up here. The purchase decision stage is the later act of forming and executing the buying intention.",
        difficulty: "ADVANCED",
      },
      {
        text: "An online course's campaign logged 500,000 ad impressions, 25,000 clicks and 400 purchases in a month. Taking conversion rate as purchases divided by impressions, what were the click-through rate and the conversion rate?",
        options: [
          "Click-through rate 0.05 percent and conversion rate 0.08 percent",
          "Click-through rate 5 percent and conversion rate 0.8 percent",
          "Click-through rate 0.5 percent and conversion rate 0.008 percent",
          "Click-through rate 5 percent and conversion rate 0.08 percent",
        ],
        correct: 3,
        explanation:
          "Click-through rate = 25,000 / 500,000 = 0.05 = 5 percent. Conversion rate = 400 / 500,000 = 0.0008 = 0.08 percent. The 0.8 percent figure is the tempting decimal slip, and 0.05 percent misplaces the decimal the other way. Funnel metrics are judged stage by stage, so dividing purchases by clicks (1.6 percent) would answer a different question.",
        difficulty: "EXPERT",
      },
      {
        text: "A maker of industrial CNC spare parts serves about 200 factories across India. Orders are large, technically complex, and need on-site installation and calibration support. Which channel design fits best?",
        options: [
          "Intensive distribution through every general hardware store that will stock the parts",
          "A direct technical sales force, supported where needed by a few specialised industrial distributors",
          "Exclusive retail franchise counters in the shopping districts of major cities",
          "Selective listing on consumer marketplaces with no service layer attached",
        ],
        correct: 1,
        explanation:
          "Complex, high-value industrial goods with installation and calibration needs call for short, direct channels staffed by technically capable sellers. Intensive distribution suits low-priced convenience goods, and a marketplace listing without a service layer cannot handle the support requirement. The low cost of marketplaces makes the last option tempting, but the cost of failed installations far exceeds the channel saving.",
        difficulty: "ADVANCED",
      },
      {
        text: "A hotel guest books a room mainly to get a restful night before a job interview. In Kotler's levels of the product, the restful night is the core benefit, and the hotel's free airport shuttle and concierge are best labelled the:",
        options: [
          "Augmented product, because they deliver services beyond the basic room stay",
          "Actual product, because they are part of what the guest pays for",
          "Potential product, because they could become standard across the industry",
          "Core benefit, because convenience is what the guest really seeks",
        ],
        correct: 0,
        explanation:
          "The core benefit is the fundamental want being satisfied, here a restful night, while the actual product is the room itself with its beds and decor. Augmentation wraps extra services such as shuttles and concierge around the actual product to differentiate the offer. The potential product refers to what the offer could someday become, not the extras delivered today.",
        difficulty: "INTERMEDIATE",
      },
    ],
  },
  {
    slug: "bba-finance",
    title: "Finance & Accounting",
    description: "Accounting basics, ratios, time value of money, costing and working capital.",
    questions: [
      {
        text: "At year end a firm reports cash of Rs 100,000, trade receivables of Rs 150,000, prepaid expenses of Rs 50,000, inventory of Rs 200,000 and current liabilities of Rs 250,000. What are its current ratio and quick ratio?",
        options: [
          "Current ratio 2.0 and quick ratio 1.0",
          "Current ratio 2.0 and quick ratio 1.2",
          "Current ratio 1.8 and quick ratio 1.0",
          "Current ratio 2.2 and quick ratio 1.4",
        ],
        correct: 0,
        explanation:
          "Current assets = 100,000 + 150,000 + 50,000 + 200,000 = 500,000, so the current ratio = 500,000 / 250,000 = 2.0. Quick assets exclude inventory and prepaid expenses, leaving 100,000 + 150,000 = 250,000, so the quick ratio = 250,000 / 250,000 = 1.0. The 1.2 quick ratio is the tempting slip that deducts inventory but forgets that prepaid expenses also cannot be converted into cash quickly.",
        difficulty: "ADVANCED",
      },
      {
        text: "A firm sells a product at Rs 120 per unit with a variable cost of Rs 70 per unit and fixed costs of Rs 250,000 per period. What are its break-even volume and break-even sales value?",
        options: [
          "2,083 units and Rs 250,000",
          "3,571 units and Rs 428,571",
          "5,000 units and Rs 600,000",
          "5,000 units and Rs 350,000",
        ],
        correct: 2,
        explanation:
          "Contribution per unit = 120 - 70 = Rs 50, so break-even units = 250,000 / 50 = 5,000 units. Break-even sales = 5,000 x 120 = Rs 600,000. The 3,571 figure comes from wrongly dividing fixed cost by the variable cost (250,000 / 70), and Rs 350,000 values the break-even volume at variable cost (5,000 x 70) instead of at the selling price.",
        difficulty: "ADVANCED",
      },
      {
        text: "A retailer reports sales of Rs 900,000, cost of goods sold of Rs 540,000, operating expenses of Rs 180,000 and interest expense of Rs 30,000. What are its gross margin and operating margin?",
        options: [
          "Gross margin 40 percent and operating margin 20 percent",
          "Gross margin 60 percent and operating margin 20 percent",
          "Gross margin 40 percent and operating margin 16.7 percent",
          "Gross margin 40 percent and operating margin 30 percent",
        ],
        correct: 0,
        explanation:
          "Gross profit = 900,000 - 540,000 = 360,000, so gross margin = 360,000 / 900,000 = 40 percent. Operating profit = 360,000 - 180,000 = 180,000, so operating margin = 180,000 / 900,000 = 20 percent. The 60 percent figure confuses the cost ratio with the margin, and the 16.7 percent figure wrongly deducts interest, which is a financing cost, from operating profit.",
        difficulty: "ADVANCED",
      },
      {
        text: "A firm holds raw material for 30 days, production takes 25 days, finished goods sit for 15 days, receivables are collected in 40 days and suppliers are paid in 35 days. What is the firm's cash conversion cycle?",
        options: [
          "110 days",
          "75 days",
          "105 days",
          "65 days",
        ],
        correct: 1,
        explanation:
          "Inventory period = 30 + 25 + 15 = 70 days, so the gross operating cycle = 70 + 40 = 110 days. Cash conversion cycle = 110 - 35 days of supplier credit = 75 days. The tempting 110 days is the gross cycle before netting payables, and 65 days would miscount the inventory holding period.",
        difficulty: "EXPERT",
      },
      {
        text: "A deposit of Rs 50,000 earns 10 percent per annum for two years. How much more does the depositor earn with annual compounding than with simple interest?",
        options: [
          "Rs 1,000",
          "Rs 1,050",
          "Rs 500",
          "Rs 2,500",
        ],
        correct: 2,
        explanation:
          "With annual compounding the amount = 50,000 x 1.10 x 1.10 = Rs 60,500. With simple interest the amount = 50,000 + 50,000 x 0.10 x 2 = Rs 60,000. The Rs 500 difference is simply the second year's 10 percent interest earned on the first year's interest of Rs 5,000. Choosing Rs 1,050 usually comes from adding the year-one interest twice.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A project requires Rs 100,000 today and returns Rs 50,000 at the end of each of the next three years. At a discount rate of 10 percent per year, the project's net present value is closest to:",
        options: [
          "Rs 124,343",
          "Rs 50,000",
          "Rs 35,000",
          "Rs 24,343",
        ],
        correct: 3,
        explanation:
          "Present value of inflows = 50,000/1.10 + 50,000/1.10^2 + 50,000/1.10^3 = 45,455 + 41,322 + 37,566 = Rs 124,343. NPV = 124,343 - 100,000 = Rs 24,343. Rs 124,343 is the tempting figure that forgets to subtract the initial outlay, and Rs 50,000 takes the undiscounted total of 150,000 minus 100,000, ignoring the time value of money.",
        difficulty: "EXPERT",
      },
      {
        text: "A machine costs Rs 480,000, is expected to run for 8 years and should fetch Rs 40,000 as scrap. Under the straight-line method, what are the annual depreciation charge and the book value at the end of year 3?",
        options: [
          "Rs 55,000 per year and a book value of Rs 315,000",
          "Rs 60,000 per year and a book value of Rs 300,000",
          "Rs 55,000 per year and a book value of Rs 275,000",
          "Rs 60,000 per year and a book value of Rs 315,000",
        ],
        correct: 0,
        explanation:
          "Annual depreciation = (480,000 - 40,000) / 8 = 440,000 / 8 = Rs 55,000. Book value after 3 years = 480,000 - 3 x 55,000 = 480,000 - 165,000 = Rs 315,000. The Rs 60,000 charge comes from ignoring the scrap value, and Rs 275,000 wrongly deducts accumulated depreciation from the depreciable base of 440,000 rather than from the original cost.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A growing trading firm reports a healthy accounting profit this year yet repeatedly delays payments to suppliers. Inventory levels have swollen, customers get 60 days of credit and suppliers insist on immediate payment. What best explains the cash crunch?",
        options: [
          "The profit is fictitious and the accounts are window-dressed",
          "Accrual profit includes credit sales not yet collected, and growth is absorbing cash into inventory and receivables",
          "Cash profits are always lower because depreciation is added back",
          "Suppliers are overcharging the firm and squeezing margins",
        ],
        correct: 1,
        explanation:
          "Accrual profit books revenue when it is earned, not when cash arrives, so credit sales inflate profit while the cash sits in receivables. Rapid growth simultaneously ties up cash in swelling inventory while suppliers demand immediate payment, so a profitable firm can still run short of cash. Option 2 reverses the logic, because depreciation, a non-cash charge, is added back when computing cash flow, not deducted.",
        difficulty: "ADVANCED",
      },
      {
        text: "A company buys machinery worth Rs 500,000, paying Rs 200,000 in cash and taking a bank loan for the balance. How does this one transaction affect the accounting equation?",
        options: [
          "Assets rise by Rs 500,000 and liabilities rise by Rs 500,000",
          "Assets rise by Rs 300,000 and equity rises by Rs 300,000",
          "Assets and liabilities are both unchanged because cash left the business",
          "Assets rise by Rs 300,000, liabilities rise by Rs 300,000 and equity is unchanged",
        ],
        correct: 3,
        explanation:
          "Machinery, an asset, rises by 500,000 while cash, also an asset, falls by 200,000, so net assets rise by 300,000. The bank loan raises liabilities by exactly 300,000, so assets equal liabilities plus equity with equity untouched. Option 0 is the common error of counting the new machine but forgetting the cash outflow that partly funded it.",
        difficulty: "ADVANCED",
      },
      {
        text: "A firm's current ratio is 3.4 against a peer median of 1.8, but its quick ratio is only 0.9 against a peer median of 1.1, and its inventory turns over 3 times a year against a peer median of 8. What is the soundest conclusion?",
        options: [
          "The firm is exceptionally liquid and safely positioned",
          "The firm is overtrading and should borrow more short-term debt",
          "Liquidity is overstated because cash is locked in slow-moving stock, pointing to inventory and demand problems",
          "The firm deserves a higher valuation than peers because it holds more current assets",
        ],
        correct: 2,
        explanation:
          "The wide gap between the current and quick ratios is almost entirely inventory, and a 3x turnover shows that stock moves far slower than peers'. The headline liquidity is therefore not realisable at short notice and signals buying or demand problems rather than safety. Overtrading is the opposite profile, too little working capital for the sales level, not a surplus of slow stock.",
        difficulty: "EXPERT",
      },
    ],
  },
  {
    slug: "bba-hr",
    title: "Human Resource Management",
    description: "Recruitment, performance management, motivation theory and HR analytics.",
    questions: [
      {
        text: "A fintech must hire 40 entry-level verification associates for a new back office within six weeks. Which sourcing approach is most appropriate?",
        options: [
          "Engage a retained executive search firm for every one of the openings",
          "Run high-volume channels such as job boards, campus drives and walk-in recruitment events",
          "Poach experienced staff from a single competitor at premium salaries",
          "Rely only on employee referrals with no referral incentive",
        ],
        correct: 1,
        explanation:
          "High-volume, low-experience roles are best sourced through scalable channels that reach many applicants quickly, which is what job boards, campus drives and walk-ins provide. Retained search suits scarce senior talent and would be slow and costly for 40 junior seats. Referrals are cheap, but as the sole channel with no incentive they will not reliably fill the volume in six weeks.",
        difficulty: "ADVANCED",
      },
      {
        text: "At a firm, each interviewer asks whatever questions come to mind, and different panels rank the same candidates very differently. Which change should the firm make first?",
        options: [
          "Adopt structured interviews with the same job-related questions and anchored rating scales for all candidates",
          "Let interviews stay unstructured so that every interviewer can probe freely",
          "Add graphology and handwriting analysis for extra signal",
          "Keep the questions as they are and simply average more interviewers' scores",
        ],
        correct: 0,
        explanation:
          "Meta-analytic evidence shows structured interviews predict job performance far better than unstructured ones, because every candidate faces the same job-related questions and scoring anchors. Averaging more unstructured interviews, as in option 3, may smooth rater noise but cannot fix questions that lack job relevance. Free-form probing and graphology lower validity rather than raise it.",
        difficulty: "ADVANCED",
      },
      {
        text: "A new analyst reports on day one to find no laptop, no system access and her manager away on leave for a week. Which onboarding objective has been most directly missed?",
        options: [
          "Compliance, because her statutory joining formalities are incomplete",
          "Culture, because she has not met her team's seniors",
          "Role clarity and early productivity, because the tools and access needed to start work were absent",
          "Connection, because her manager was travelling",
        ],
        correct: 2,
        explanation:
          "The four Cs of onboarding are compliance, clarification of role and expectations, culture and connection. Missing equipment and access is squarely a clarification failure, because it blocks any early productivity even before coaching begins. Connection is a tempting label given the manager's absence, but the binding constraint described is the missing tools, not the missing relationship.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "An FMCG wants to appraise a delivery manager on how well she collaborates across functions, gathering ratings from peers, subordinates and internal clients rather than the reporting manager alone. Which method fits, and what must it guard against?",
        options: [
          "Management by objectives, guarding against goals being set unilaterally",
          "Graphic rating scales, guarding against central tendency",
          "Forced distribution, guarding against leniency among raters",
          "360-degree feedback, guarding against rater bias when colleagues rate people they work with daily",
        ],
        correct: 3,
        explanation:
          "Only 360-degree feedback systematically collects behavioural ratings from multiple sources around the person, which is exactly the stated need. Management by objectives is the tempting alternative, but it measures achievement of agreed goals, not cross-functional collaboration behaviour. The known risk in 360s is that familiar raters inflate or deflate scores out of friendship or friction, so the process must control that bias.",
        difficulty: "ADVANCED",
      },
      {
        text: "A diagnostics lab's error rate climbed right after a new sample-tracking system went live. Staff handled the old system expertly but now make data-entry mistakes on the new screens. What is the appropriate training response?",
        options: [
          "Skip training and instead tie pay to accuracy, since the staff are demonstrably capable",
          "Train staff on the new system's workflow and screens, since the gap appeared with the tool change",
          "Run general computer-literacy classes, since basic skills are weak",
          "Hold a team-building workshop, since the errors reflect communication breakdowns",
        ],
        correct: 1,
        explanation:
          "The performance gap appeared exactly when the tool changed, which points to a specific knowledge gap on the new workflow, so targeted system training is the fix. The staff's mastery of the old system rules out general computer illiteracy. A pay-for-accuracy plan treats a skill problem as a motivation problem, which the evidence does not support.",
        difficulty: "ADVANCED",
      },
      {
        text: "Sales reps complain that the new quarterly target is impossible for anyone to hit. Which component of Vroom's expectancy theory does an unreachable target damage most directly?",
        options: [
          "Expectancy, the belief that effort will translate into the required performance level",
          "Instrumentality, the belief that performance will be rewarded",
          "Valence, the value of the reward on offer",
          "Equity, the fairness of rewards across peers",
        ],
        correct: 0,
        explanation:
          "Expectancy is the effort-to-performance link, and a target seen as unreachable makes reps discount any amount of effort as a route to the outcome, collapsing motivation at the very first stage. Instrumentality and valence, the tempting swaps, concern whether performance is rewarded and how much that reward is valued, which the target's difficulty does not touch. Equity belongs to Adams' theory, not Vroom's.",
        difficulty: "EXPERT",
      },
      {
        text: "Two analysts joined the firm together on identical pay. One now carries nearly double the workload of the other for the same salary, and she has just learned that a new hire with a similar load earns 10 percent more. Per Adams' equity theory, which response is the theory's standard prediction?",
        options: [
          "She will increase her inputs even further to justify what she is paid",
          "She will feel grateful for her job security and stay motivated",
          "She will reduce her inputs, seek a raise, or quit in order to restore the balance",
          "She will ignore co-workers' pay and compare herself only with her own past self",
        ],
        correct: 2,
        explanation:
          "Equity theory says people compare their input-to-outcome ratio with referents and experience distress when the ratios are unequal, then act to restore balance by cutting inputs, negotiating higher outcomes, or exiting the exchange. Working harder, as in option 0, would widen the imbalance she already perceives. Comparing with referents is central to the theory, so ignoring others' pay contradicts it.",
        difficulty: "EXPERT",
      },
      {
        text: "Exit data at an IT services firm show exits clustering in the third year of tenure, mostly high performers leaving for 30 to 40 percent hikes at competitors, while engagement surveys show healthy satisfaction with managers and the work itself. What is the most likely diagnosis?",
        options: [
          "Supervisory problems are pushing people out of the firm",
          "Pay compression is driving out proven mid-tenure performers, since bands flatten after early appraisals while rivals bid up proven talent",
          "Weak onboarding is the cause, since new joiners resign within months",
          "High performers are bored because the work has become too easy",
        ],
        correct: 1,
        explanation:
          "Exits clustered at one tenure among high performers pulled away by large external hikes point to compensation, typically pay bands that flatten after the early years while market pay for proven staff keeps rising. The survey evidence on managers rules out the supervisory explanation. Boredom is possible in principle, but the pattern of pay-linked poaching makes compensation the stronger inference.",
        difficulty: "ADVANCED",
      },
      {
        text: "Soon after a contract is awarded, the vendor sends the procurement officer a festival gift of a premium smartphone. The company's code of conduct permits only token gifts of nominal value. What should the officer do?",
        options: [
          "Accept it, because the award decision is already made and cannot be influenced",
          "Accept it quietly, since the code is an internal document and not law",
          "Regift it to the team so that the benefit is shared",
          "Decline or return it per policy and report the gift attempt to the appropriate authority",
        ],
        correct: 3,
        explanation:
          "Post-award gifts still shape future decisions, because the officer will negotiate renewals and variations with the same vendor, so the code requires refusal plus disclosure. Quietly accepting it, even though the code is not statute, violates the employment standards the officer agreed to follow. Regifting does not remove the obligation or the conflict of interest.",
        difficulty: "INTERMEDIATE",
      },
      {
        text: "A founder-CEO of a logistics firm plans to step back in about five years. Which practice best reflects succession planning rather than mere replacement planning?",
        options: [
          "Assessing a pool of high-potential managers years ahead and rotating them through developmental assignments so several are ready",
          "Naming the current finance head as acting CEO if the incumbent resigns suddenly",
          "Beginning an external CEO search only once the top job actually falls vacant",
          "Promoting the longest-serving employee to the top role automatically",
        ],
        correct: 0,
        explanation:
          "Succession planning is a long-horizon pipeline activity that develops multiple viable candidates through assessed stretch assignments before any vacancy exists. Replacement planning, option 1, is the tempting confusion, but it only arranges short-term emergency cover for one specific seat. Starting a search after the vacancy opens, or promoting by seniority, leaves the firm with no prepared successor.",
        difficulty: "EXPERT",
      },
    ],
  },
]
