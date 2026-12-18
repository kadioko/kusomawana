import type { Topic } from "@/lib/types";

/** Kadioko's money and life track: surviving with what school does not teach, making money, and keeping it. */
export const kadiokoLife: Topic[] = [
  {
    slug: "money-basics",
    title: "Money basics: where your money goes",
    description: "Track every shilling, use a simple budget, and read your money like a business's cash flow.",
    emoji: "💰",
    difficulty: "intro",
    note: {
      title: "Money basics: where your money goes",
      intro:
        "Most people do not run out of money because they earn too little. They run out because they never looked at where it goes. You do not need to be an accountant to use the tools: track every shilling and read the numbers.",
      sections: [
        {
          title: "Track every shilling",
          paragraphs: [
            "Write down every income and expense for one month, including the small things such as airtime, transport and snacks. Small spending adds up fast: 2,000 TZS a day is 60,000 TZS a month.",
            "Sort the list into categories, such as food, transport, data and fun. The biggest category is usually where the easiest savings are.",
          ],
        },
        {
          title: "Use a simple budget",
          paragraphs: [
            "Try the 50/30/20 rule as a starting point: about 50 percent for needs, 30 percent for wants, and 20 percent for savings and debt. Change the numbers to fit real life, but keep the savings part.",
            "Pay yourself first. Move your savings out on the day you are paid, before you spend anything, so saving does not depend on willpower.",
          ],
        },
        {
          title: "Read your money like a business",
          paragraphs: [
            "Your money works like a business. Income is money in, expenses are money out, and what is left is your profit. If expenses are bigger than income, you have a cash-flow problem, just like a shop that cannot pay its suppliers.",
            "Check your cash flow every month. Is more coming in than going out? If not, which expense do you need to cut first?",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: money basics",
      description: "Tracking, the 50/30/20 rule, paying yourself first and cash flow.",
      questions: [
        {
          id: "jl-mb-1",
          prompt: "What is the first step of a basic budget?",
          options: [
            "Track every income and expense for a month",
            "Buy the most expensive phone you can find",
            "Borrow money to start a business",
            "Ignore small spending",
          ],
          correctIndex: 0,
          explanation: "You cannot plan money you have not measured. Tracking one month shows where it really goes.",
        },
        {
          id: "jl-mb-2",
          prompt: "In the 50/30/20 rule, what share goes to savings and debt?",
          options: ["50 percent", "30 percent", "20 percent", "0 percent"],
          correctIndex: 2,
          explanation: "50 percent is for needs, 30 percent for wants, and 20 percent for savings and debt.",
        },
        {
          id: "jl-mb-3",
          prompt: "Spending 2,000 TZS a day on small things is about how much in a 30-day month?",
          options: ["20,000 TZS", "60,000 TZS", "6,000 TZS", "200,000 TZS"],
          correctIndex: 1,
          explanation: "2,000 × 30 = 60,000 TZS.",
        },
        {
          id: "jl-mb-4",
          prompt: "If your expenses are bigger than your income, what problem do you have?",
          options: ["A profit", "A cash-flow problem", "A tax refund", "Extra savings"],
          correctIndex: 1,
          explanation: "Money going out faster than it comes in is a cash-flow problem, the same issue a struggling shop faces.",
        },
        {
          id: "jl-mb-5",
          prompt: "What does 'pay yourself first' mean?",
          options: [
            "Move savings out as soon as you are paid, before spending",
            "Skip the budget entirely",
            "Borrow from your savings",
            "Pay your tax before anyone else",
          ],
          correctIndex: 0,
          explanation: "Saving first makes it automatic, so it does not depend on what is left at the end of the month.",
        },
      ],
    },
    flashcards: [
      { id: "jl-mb-f1", front: "What is a budget?", back: "A plan for how your income will be spent, saved and borrowed." },
      { id: "jl-mb-f2", front: "What is the 50/30/20 rule?", back: "About 50% needs, 30% wants and 20% savings and debt. It is a starting point you can adjust." },
      { id: "jl-mb-f3", front: "What is cash flow?", back: "The money coming in and going out over time. Good cash flow means bills are paid on time." },
      { id: "jl-mb-f4", front: "What does 'pay yourself first' mean?", back: "Move savings out as soon as you are paid, before spending anything." },
      { id: "jl-mb-f5", front: "Why track small expenses?", back: "Small daily spending adds up to a large amount each month." },
      { id: "jl-mb-f6", front: "What is personal profit?", back: "What is left of your income after every expense has been paid." },
    ],
  },
  {
    slug: "compound-growth",
    title: "Compound growth: why starting early wins",
    description: "How interest earns interest, the formula behind it, and the rule of 72.",
    emoji: "🌱",
    difficulty: "intro",
    note: {
      title: "Compound growth: why starting early wins",
      intro:
        "Compound growth is why money left alone can grow into a lot more money. It is also why a small habit started early can beat a bigger one started late.",
      sections: [
        {
          title: "Interest on interest",
          paragraphs: [
            "When interest is earned and left in, the next interest is earned on a bigger amount. Each year builds on the last, so the growth speeds up.",
            "This works for savings, and it works against you on debt, which is why a loan that is not repaid grows too.",
          ],
        },
        {
          title: "The formula",
          paragraphs: [
            "The final amount is A = P(1 + r)^t. P is the starting amount, r is the yearly rate as a decimal, and t is the number of years. For example, 100,000 TZS at 10 percent a year becomes about 259,374 TZS after 10 years, because 1.1^10 is about 2.5937.",
            "The figures are examples only. Real returns change, and no savings product can promise a fixed return unless it is written into a contract.",
          ],
        },
        {
          title: "The rule of 72",
          paragraphs: [
            "Divide 72 by the yearly rate to estimate how many years it takes for money to double. At 8 percent a year, money doubles in about 9 years, because 72 ÷ 8 = 9.",
            "Use the rule to check any claim quickly. If someone says your money will double in 2 months, the rule shows the yearly rate would be over 400 percent, which is a warning sign.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: compound growth",
      description: "Interest on interest, the formula and the rule of 72.",
      questions: [
        {
          id: "jl-cg-1",
          prompt: "What is compound interest?",
          options: [
            "Interest earned only on the starting amount",
            "Interest earned on previous interest as well",
            "A fee charged by banks for opening an account",
            "Money kept under a mattress",
          ],
          correctIndex: 1,
          explanation: "Compound interest is earned on the total, which includes the interest already added.",
        },
        {
          id: "jl-cg-2",
          prompt: "Using the rule of 72, about how many years does money take to double at 8 percent a year?",
          options: ["72 years", "8 years", "9 years", "12 years"],
          correctIndex: 2,
          explanation: "72 ÷ 8 = 9 years.",
        },
        {
          id: "jl-cg-3",
          prompt: "In A = P(1 + r)^t, what does t stand for?",
          options: ["The tax rate", "The number of years", "The total amount", "The time of day"],
          correctIndex: 1,
          explanation: "t is the number of years, and r is the yearly rate as a decimal.",
        },
        {
          id: "jl-cg-4",
          prompt: "100,000 TZS grows at 10 percent a year for 10 years. Roughly how much is it worth at the end?",
          options: ["200,000 TZS", "259,000 TZS", "150,000 TZS", "1,000,000 TZS"],
          correctIndex: 1,
          explanation: "100,000 × 1.1^10 is about 259,374 TZS.",
        },
        {
          id: "jl-cg-5",
          prompt: "Why does starting early matter so much?",
          options: [
            "Because interest has more years to compound",
            "Because banks give bonuses to young savers",
            "Because money loses value after age 25",
            "Because tax is lower for young people",
          ],
          correctIndex: 0,
          explanation: "The longer money compounds, the more each year's growth has to build on.",
        },
      ],
    },
    flashcards: [
      { id: "jl-cg-f1", front: "What is compound growth?", back: "Growth where each period's returns are added to the amount, so the next growth is worked out on the bigger total." },
      { id: "jl-cg-f2", front: "What is the formula A = P(1 + r)^t?", back: "A is the final amount, P the starting amount, r the rate as a decimal, and t the number of years." },
      { id: "jl-cg-f3", front: "What is the rule of 72?", back: "Divide 72 by the yearly rate to estimate the years needed to double the money." },
      { id: "jl-cg-f4", front: "Why is starting early powerful?", back: "More years give compounding more time to build on the growth." },
      { id: "jl-cg-f5", front: "What is 10% as a decimal?", back: "0.10, so 1 + r is 1.10." },
      { id: "jl-cg-f6", front: "What is a warning sign for growth promises?", back: "Guaranteed, very high returns. High returns come with high risk." },
    ],
  },
  {
    slug: "first-income",
    title: "Earning your first income",
    description: "Turn the skills you already have into paid work, price it fairly and protect the money you earn.",
    emoji: "💼",
    difficulty: "intro",
    note: {
      title: "Earning your first income",
      intro:
        "School teaches you to answer questions, not to find people who will pay for the answer. Your first income comes from spotting a problem that someone has and solving it for them.",
      sections: [
        {
          title: "Start with skills you already have",
          paragraphs: [
            "Think about what you already do well. You might help a small shop keep its records, teach a skill, or fix things for neighbours. Explain what you will deliver, and agree a fair fixed fee before you start.",
            "A clear, small service is easier to sell than a vague promise to help with anything.",
          ],
        },
        {
          title: "Find the people who need it",
          paragraphs: [
            "Look around your family, school and community. A tailor, a food seller or a salon may need someone to organise their daily sales and costs.",
            "Ask questions and listen before you offer anything. Then propose one small, useful service with a clear price.",
          ],
        },
        {
          title: "Protect the money you earn",
          paragraphs: [
            "Keep a record of every payment, even a small one. Keep business money separate from personal spending so you can see whether the work really makes a profit.",
            "Save part of the first payment before you spend it. That way your first income becomes your first savings, not just a treat.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: your first income",
      description: "Finding paid work, fixed fees, records and saving.",
      questions: [
        {
          id: "jl-fi-1",
          prompt: "What is a good first step to earning money?",
          options: [
            "Wait until you finish school",
            "Find a skill you already have that someone needs",
            "Borrow money to buy stock",
            "Pay someone to hire you",
          ],
          correctIndex: 1,
          explanation: "Your existing skills, matched to a real need, are the fastest route to a first paying client.",
        },
        {
          id: "jl-fi-2",
          prompt: "Why keep a record of every payment, even small ones?",
          options: [
            "So you can see what really comes in and goes out",
            "Because records are only for big companies",
            "So you never have to save",
            "Because only large payments count as income",
          ],
          correctIndex: 0,
          explanation: "Records let you check whether the work pays, which is the whole point of earning.",
        },
        {
          id: "jl-fi-3",
          prompt: "What should you do with part of your first payment?",
          options: ["Spend all of it to celebrate", "Save part of it before spending", "Give it all away", "Lend it to a stranger"],
          correctIndex: 1,
          explanation: "Saving first turns your first income into the start of a savings habit.",
        },
        {
          id: "jl-fi-4",
          prompt: "What does charging a fair fixed fee mean?",
          options: [
            "Charging whatever the client can pay, always",
            "Agreeing a clear price for a clear piece of work",
            "Never charging anyone",
            "Charging only after the work is forgotten",
          ],
          correctIndex: 1,
          explanation: "A fixed fee for a defined job means both sides know the price before the work starts.",
        },
        {
          id: "jl-fi-5",
          prompt: "Why keep business money separate from personal spending?",
          options: [
            "So you can see whether the work actually makes a profit",
            "Because the law forbids using personal money",
            "So that the money grows faster",
            "Because banks do not allow it",
          ],
          correctIndex: 0,
          explanation: "Mixing the two hides whether the work is profitable.",
        },
      ],
    },
    flashcards: [
      { id: "jl-fi-f1", front: "What is a side hustle?", back: "Paid work you do alongside your studies or your main job." },
      { id: "jl-fi-f2", front: "What makes a service sellable?", back: "It solves a clear problem for someone who is willing to pay for the solution." },
      { id: "jl-fi-f3", front: "What is bookkeeping?", back: "Recording money in and out so you know how a business is doing." },
      { id: "jl-fi-f4", front: "What is a fixed fee?", back: "One agreed price for one clearly described piece of work." },
      { id: "jl-fi-f5", front: "Why keep payment records?", back: "They prove what came in and went out, and show whether you are making a profit." },
      { id: "jl-fi-f6", front: "What should happen to your first income?", back: "Save part of it first, then spend the rest on purpose." },
    ],
  },
  {
    slug: "billionaire-playbook",
    title: "The billionaire playbook: the honest version",
    description: "How large fortunes are actually built: ownership, solving problems at scale, and patience.",
    emoji: "💎",
    difficulty: "intermediate",
    note: {
      title: "The billionaire playbook: the honest version",
      intro:
        "Billionaires are rare, and most did not get rich by luck alone. Looking honestly at how wealth is built shows what you can copy today, and what is only a headline.",
      sections: [
        {
          title: "Own things that earn money",
          paragraphs: [
            "Wealth usually comes from owning something that produces income: a business, shares in companies, land, or a product that people use every day. A salary pays for living. Ownership can keep paying you.",
            "You do not need to own a huge company to start. Owning a small business, or a share of one, is the same idea at a smaller size.",
          ],
        },
        {
          title: "Solve a problem at scale",
          paragraphs: [
            "Large fortunes often come from solving one problem for many people at a low cost per person. Ask: who has this problem every week, and how could one solution reach thousands of them?",
            "A product that saves people time or money is easier to sell than one that only looks nice.",
          ],
        },
        {
          title: "Reinvest, control costs and stay patient",
          paragraphs: [
            "Builders keep spending below their income, reinvest the surplus, and give compounding years to work. Most wealth is built slowly.",
            "A business that makes a steady profit each month is worth more over time than a quick win that disappears. Be wary of anyone promising the second kind.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: the billionaire playbook",
      description: "Ownership, scale, reinvestment and realistic expectations.",
      questions: [
        {
          id: "jl-bp-1",
          prompt: "According to this lesson, what usually creates wealth?",
          options: [
            "Owning things that produce income",
            "Spending more than you earn",
            "Buying things that lose value",
            "Waiting for a lottery win",
          ],
          correctIndex: 0,
          explanation: "Ownership of income-producing things is the common thread in large fortunes.",
        },
        {
          id: "jl-bp-2",
          prompt: "What is the key difference between a salary and ownership?",
          options: [
            "A salary pays for living, while ownership can keep paying you",
            "They are exactly the same",
            "A salary is always worth more",
            "Ownership is only for governments",
          ],
          correctIndex: 0,
          explanation: "A salary stops when the work stops. A share in something productive can keep producing income.",
        },
        {
          id: "jl-bp-3",
          prompt: "Large fortunes often come from:",
          options: [
            "Solving a problem for many people at a low cost each",
            "Selling one expensive item once",
            "Borrowing without a plan",
            "Avoiding all risk",
          ],
          correctIndex: 0,
          explanation: "When each customer costs little to serve, growth can be very large.",
        },
        {
          id: "jl-bp-4",
          prompt: "Which habit helps wealth grow?",
          options: [
            "Spending the surplus each month",
            "Reinvesting the surplus and staying patient",
            "Quitting after the first year",
            "Borrowing to buy luxuries",
          ],
          correctIndex: 1,
          explanation: "Reinvesting the surplus lets the growth build, and patience lets compounding work.",
        },
        {
          id: "jl-bp-5",
          prompt: "Which claim is the most realistic?",
          options: [
            "Anyone can become a billionaire in a year",
            "Steady profit and patience usually beat one fast win that disappears",
            "Spending more than you earn makes you rich",
            "Guaranteed returns are always safe",
          ],
          correctIndex: 1,
          explanation: "Slow, steady building is how most real wealth grows. Guaranteed or instant riches are usually a warning sign.",
        },
      ],
    },
    flashcards: [
      { id: "jl-bp-f1", front: "What is ownership in money terms?", back: "Holding something that produces income for you, such as a business or shares." },
      { id: "jl-bp-f2", front: "What is a salary?", back: "Money paid for your time or work. It pays for living and stops when the work stops." },
      { id: "jl-bp-f3", front: "What does 'scale' mean?", back: "Serving many customers without the cost growing as fast as the number of customers." },
      { id: "jl-bp-f4", front: "What does reinvest mean?", back: "Putting profit back into the business or investment so that it can grow." },
      { id: "jl-bp-f5", front: "Why does patience matter in building wealth?", back: "Compounding needs years to work, and steady habits beat quick gambles." },
      { id: "jl-bp-f6", front: "What is a red flag for a get-rich-quick claim?", back: "Guaranteed high returns with little or no risk." },
    ],
  },
  {
    slug: "survival-and-scams",
    title: "Survival skills and money traps school skips",
    description: "Spot scams, read contracts before you sign, and build an emergency fund.",
    emoji: "🧯",
    difficulty: "intro",
    note: {
      title: "Survival skills and money traps school skips",
      intro:
        "School rarely teaches how to rent a room, read a contract, spot a scam or handle an emergency. These skills protect your money and your health, and they are much easier to learn before you need them.",
      sections: [
        {
          title: "Money traps to avoid",
          paragraphs: [
            "Watch for promises of very high returns, pressure to pay now, requests for your mobile money PIN or password, and schemes where you earn by recruiting others.",
            "A request for your PIN is always a scam, even when the person claims to be from a bank. No real bank or mobile money service needs your PIN.",
          ],
        },
        {
          title: "Read before you sign",
          paragraphs: [
            "Before you rent a room or sign a loan, read the whole agreement. Check the amount, the due dates, the penalties and who keeps your deposit.",
            "If you do not understand a clause, ask someone you trust to read it with you. Do not sign anything you have not understood.",
          ],
        },
        {
          title: "Everyday survival",
          paragraphs: [
            "Learn basic first aid, how to cook a simple meal cheaply, and how to keep your important phone numbers and documents in one safe place.",
            "Keep an emergency fund. Many people aim for three to six months of basic living costs, so an unexpected bill does not force them into a bad loan.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: survival and scams",
      description: "Scam signs, reading contracts, emergency funds and basic safety.",
      questions: [
        {
          id: "jl-ss-1",
          prompt: "Which request is a scam sign?",
          options: [
            "A bank asks you to visit a branch",
            "Someone asks for your mobile money PIN",
            "A shop asks for payment at the till",
            "A friend asks to meet for lunch",
          ],
          correctIndex: 1,
          explanation: "No real bank or mobile money service needs your PIN. Never share it.",
        },
        {
          id: "jl-ss-2",
          prompt: "What is a common warning sign of an investment scam?",
          options: [
            "Clear, written terms",
            "Guaranteed, very high returns with little risk",
            "A registered office address",
            "Time to read the paperwork",
          ],
          correctIndex: 1,
          explanation: "Guaranteed high returns with little risk do not exist. Walk away.",
        },
        {
          id: "jl-ss-3",
          prompt: "Before signing a rental or a loan agreement, you should:",
          options: [
            "Sign quickly to keep the room",
            "Read the full agreement and check the amounts and penalties",
            "Hand over all your money first",
            "Skip any clause you do not like",
          ],
          correctIndex: 1,
          explanation: "The full agreement shows what you are really agreeing to.",
        },
        {
          id: "jl-ss-4",
          prompt: "What is an emergency fund?",
          options: [
            "Money saved for unexpected costs",
            "A loan from a friend",
            "A fund for buying gifts",
            "Money paid to the tax authority",
          ],
          correctIndex: 0,
          explanation: "An emergency fund covers sudden costs, such as illness or a repair, without borrowing.",
        },
        {
          id: "jl-ss-5",
          prompt: "How much basic living cost do many people aim to keep in an emergency fund?",
          options: ["One day", "Three to six months", "Five years", "Nothing, if you earn well"],
          correctIndex: 1,
          explanation: "Three to six months of basic costs is a common target, because unexpected bills often arrive together.",
        },
      ],
    },
    flashcards: [
      { id: "jl-ss-f1", front: "What is a PIN for in mobile money?", back: "A secret code only you should know. Never share it, even with someone who claims to be from a bank." },
      { id: "jl-ss-f2", front: "What is a red flag for a scam?", back: "Pressure to act now, guaranteed high returns, or requests for your PIN or password." },
      { id: "jl-ss-f3", front: "Why read a contract before signing?", back: "It shows the amounts, due dates, penalties and what you agree to." },
      { id: "jl-ss-f4", front: "What is an emergency fund?", back: "Savings kept for unexpected costs such as illness or a sudden repair." },
      { id: "jl-ss-f5", front: "What is a common emergency fund target?", back: "Around three to six months of basic living costs." },
      { id: "jl-ss-f6", front: "What is first aid?", back: "Immediate basic care for an injury or illness, given before professional help arrives." },
    ],
  },
  {
    slug: "investing-basics",
    title: "Investing basics: making money work for you",
    description: "Return, risk and time, spreading risk with diversification, and how to check an investment before you put money in.",
    emoji: "📊",
    difficulty: "intermediate",
    note: {
      title: "Investing basics: making money work for you",
      intro:
        "Saving keeps money safe. Investing lets it grow, but it can also fall. Before you invest anything, learn the three things every investment trades off: return, risk and time.",
      sections: [
        {
          title: "Return, risk and time",
          paragraphs: [
            "Return is what you earn. Risk is how far the value can fall. Time is how long you can leave the money alone. Higher expected return usually comes with higher risk.",
            "Short timeframes make risk more dangerous, because you may need the money before it recovers.",
          ],
        },
        {
          title: "Spread the risk",
          paragraphs: [
            "Diversification means not putting every shilling in one place. A mix of a savings account, shares in several companies and a fund that holds many shares reduces the damage if one investment fails.",
            "Diversification does not remove risk. It spreads it, so one bad result does not wipe you out.",
          ],
        },
        {
          title: "Check before you invest",
          paragraphs: [
            "Before you buy any product, write down how it earns money, what could make its value fall, and how you would get your money out. If you cannot explain it in two sentences, do not invest in it yet.",
            "In Tanzania, check that a seller or fund is licensed by the Capital Markets and Securities Authority before you hand over money.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: investing basics",
      description: "Return, risk, diversification and checking an investment.",
      questions: [
        {
          id: "kd-ib-1",
          prompt: "What does 'return' mean in investing?",
          options: [
            "The money you earn on an investment",
            "The money you spend to buy it",
            "The time you wait before selling",
            "The fee you pay the bank",
          ],
          correctIndex: 0,
          explanation: "Return is the gain or income from an investment, usually shown as a percentage.",
        },
        {
          id: "kd-ib-2",
          prompt: "Why is diversification useful?",
          options: [
            "It spreads risk so one failure does less damage",
            "It guarantees a profit",
            "It removes all risk",
            "It avoids paying tax",
          ],
          correctIndex: 0,
          explanation: "Spreading money across investments reduces the damage from any one of them failing.",
        },
        {
          id: "kd-ib-3",
          prompt: "Generally, what comes with a higher expected return?",
          options: ["Lower risk", "Higher risk", "No risk at all", "A shorter time to think"],
          correctIndex: 1,
          explanation: "Higher expected returns usually require accepting more risk. Be wary of any promise that avoids this trade-off.",
        },
        {
          id: "kd-ib-4",
          prompt: "Before you invest, what should you be able to do?",
          options: [
            "Explain how the investment earns money in two sentences",
            "Promise yourself a fixed profit",
            "Borrow more to buy more",
            "Ask a friend which product to buy",
          ],
          correctIndex: 0,
          explanation: "If you cannot explain how it earns money, you cannot judge its risk.",
        },
        {
          id: "kd-ib-5",
          prompt: "What is a sensible check before investing with a seller?",
          options: [
            "Check they are licensed by the regulator",
            "Check how many followers they have",
            "Pay a deposit into a personal account",
            "Ask them to guarantee a profit",
          ],
          correctIndex: 0,
          explanation: "A licensed seller is accountable to a regulator. Social media popularity is not evidence of safety.",
        },
      ],
    },
    flashcards: [
      { id: "kd-ib-f1", front: "What is investing?", back: "Putting money into something with the expectation that it will grow or produce income." },
      { id: "kd-ib-f2", front: "What is return?", back: "The gain or income earned from an investment, usually shown as a percentage." },
      { id: "kd-ib-f3", front: "What is risk?", back: "How far the value of an investment can fall, and how likely that is." },
      { id: "kd-ib-f4", front: "What is diversification?", back: "Spreading money across different investments so that one failure does not sink everything." },
      { id: "kd-ib-f5", front: "What is a fund?", back: "A pooled investment that holds many shares or assets and is bought as one product." },
      { id: "kd-ib-f6", front: "What should you check before investing?", back: "How it earns money, what could make it fall, and whether the seller is licensed." },
    ],
  },
  {
    slug: "keeping-your-wealth",
    title: "Keeping your wealth: tax, insurance and protection",
    description: "Pay the right tax, protect against shocks with insurance, and review your money every year.",
    emoji: "🔒",
    difficulty: "intermediate",
    note: {
      title: "Keeping your wealth: tax, insurance and protection",
      intro:
        "Making money is only half the job. Wealth is kept by paying the right tax, protecting what you have against shocks, and reviewing your money regularly.",
      sections: [
        {
          title: "Tax",
          paragraphs: [
            "Governments collect tax on income and on business profits. In Tanzania, the Tanzania Revenue Authority (TRA) manages tax, and you usually need a Tax Identification Number (TIN) to earn income or run a business officially.",
            "Keep receipts and records of your income and costs. They prove what you earned and what you spent, and they protect you if your figures are ever questioned.",
          ],
        },
        {
          title: "Insurance and protection",
          paragraphs: [
            "Insurance transfers a large risk to a company in exchange for a regular premium. Health cover, property cover and cover for your income can stop one bad event from wiping out your savings.",
            "Read what a policy excludes before you buy it. Exclusions are the things it will not pay for, and they matter as much as the cover itself.",
          ],
        },
        {
          title: "Review every year",
          paragraphs: [
            "Once a year, check your income, expenses, debts, savings and investments. Are debts shrinking? Are savings growing? Does each product still fit your goals?",
            "Small yearly reviews stop small leaks from becoming big losses.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: keeping your wealth",
      description: "Tax, insurance, exclusions and the yearly money review.",
      questions: [
        {
          id: "kd-kw-1",
          prompt: "Who manages tax collection in Tanzania?",
          options: [
            "The Tanzania Revenue Authority (TRA)",
            "The Ministry of Health",
            "The bank in your area",
            "The mobile money company",
          ],
          correctIndex: 0,
          explanation: "The Tanzania Revenue Authority manages tax collection.",
        },
        {
          id: "kd-kw-2",
          prompt: "What is a TIN?",
          options: ["A Tax Identification Number", "A bank loan", "An investment return", "A type of insurance"],
          correctIndex: 0,
          explanation: "A TIN is a Tax Identification Number, used to identify you when you pay tax.",
        },
        {
          id: "kd-kw-3",
          prompt: "What does insurance do?",
          options: [
            "Transfers a large risk to a company for a regular premium",
            "Guarantees you never lose money",
            "Removes the need for savings",
            "Pays your tax for you",
          ],
          correctIndex: 0,
          explanation: "You pay a regular premium so that a large, unexpected loss is covered by the insurer.",
        },
        {
          id: "kd-kw-4",
          prompt: "Why read what an insurance policy excludes?",
          options: [
            "Because exclusions say what will not be paid",
            "Because exclusions lower the premium automatically",
            "Because all policies cover everything",
            "Because exclusions only apply to companies",
          ],
          correctIndex: 0,
          explanation: "An exclusion is a cost you would still carry yourself, so you need to know it before the claim happens.",
        },
        {
          id: "kd-kw-5",
          prompt: "What is a good yearly money review?",
          options: [
            "Check income, expenses, debts, savings and whether goals still fit",
            "Ignore it until something goes wrong",
            "Only check the bank balance",
            "Only look at investments that rose last year",
          ],
          correctIndex: 0,
          explanation: "A full review shows the leaks and the growth, so you can act on both.",
        },
      ],
    },
    flashcards: [
      { id: "kd-kw-f1", front: "What is a TIN?", back: "A Tax Identification Number, issued through the Tanzania Revenue Authority." },
      { id: "kd-kw-f2", front: "What is a premium?", back: "The regular amount you pay to keep an insurance policy in force." },
      { id: "kd-kw-f3", front: "What is an exclusion?", back: "Something a policy specifically does not cover." },
      { id: "kd-kw-f4", front: "Why keep receipts?", back: "They prove your income and costs, and protect you if your figures are questioned." },
      { id: "kd-kw-f5", front: "What is an annual money review?", back: "A yearly check of income, expenses, debts, savings and goals." },
      { id: "kd-kw-f6", front: "What is protection in personal finance?", back: "Plans such as insurance and an emergency fund that stop one event wrecking your finances." },
    ],
  },
];
