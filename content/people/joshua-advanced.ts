import type { Topic } from "@/lib/types";

/** Joshua's stretch topics: finding and correcting errors, control accounts, and reading the numbers. */
export const joshuaAdvanced: Topic[] = [
  {
    slug: "correcting-errors",
    title: "Correcting errors and suspense accounts",
    description:
      "Find the mistake, then put it right with a clear double entry. A suspense account holds the difference while you search.",
    emoji: "🔍",
    difficulty: "advanced",
    note: {
      title: "Correction of errors",
      intro:
        "Mistakes happen to every accountant. The skill is finding them, then correcting them with a clear double entry. Nothing is rubbed out. A correcting entry shows what went wrong and how it was fixed.",
      sections: [
        {
          title: "Types of error",
          paragraphs: [
            "An error of omission is a transaction left out completely. An error of commission is a transaction posted to the wrong account of the right type. An error of principle is a transaction posted to the wrong type of account, such as buying equipment posted to purchases. An error of original entry is the right accounts with the wrong amount. A compensating error is two mistakes that cancel each other out.",
            "Only one-sided errors, such as an amount posted to one side but not the other, make the trial balance disagree. The other types can all leave the totals equal, which is why a balanced trial balance is not proof of correct books.",
          ],
        },
        {
          title: "The suspense account",
          paragraphs: [
            "If the trial balance does not agree, put the difference into a suspense account so the totals match. Example: the credits in the trial balance exceed the debits by £120. A suspense account is opened with a debit balance of £120.",
            "Later you find that a £120 stationery payment was recorded in the cash book only, with no debit to stationery. The correction is Dr Stationery £120 / Cr Suspense £120. The suspense account is now zero, and the stationery expense is right.",
          ],
        },
        {
          title: "Correcting an error of principle",
          paragraphs: [
            "A motor vehicle bought for £8,000 was posted to purchases. Purchases are overstated by £8,000, and motor vehicles are understated by the same amount. The correction is Dr Motor vehicles £8,000 / Cr Purchases £8,000. Gross profit changes, because the purchases figure has been corrected.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: correcting errors",
      description: "Spot the type of error, then choose the correcting entry.",
      questions: [
        {
          id: "ce-1",
          prompt: "Which error still leaves the trial balance in agreement?",
          options: [
            "Only one side of a transaction has been recorded",
            "An amount posted to the wrong side only",
            "Buying equipment posted to purchases",
            "A missing debit only",
          ],
          correctIndex: 2,
          explanation:
            "Both sides are recorded, so the totals agree. The account type is wrong, which is an error of principle.",
        },
        {
          id: "ce-2",
          prompt: "The credits in a trial balance exceed the debits by £120. Where is the difference put temporarily?",
          options: [
            "A suspense account with a credit balance",
            "A suspense account with a debit balance",
            "The drawings account",
            "The bank account",
          ],
          correctIndex: 1,
          explanation: "A £120 debit balance in suspense is needed to make the debits equal the credits.",
        },
        {
          id: "ce-3",
          prompt: "A £120 stationery payment was recorded in the cash book only. Which correcting entry is right?",
          options: [
            "Dr Stationery £120 / Cr Suspense £120",
            "Dr Suspense £120 / Cr Stationery £120",
            "Dr Bank £120 / Cr Stationery £120",
            "Dr Stationery £120 / Cr Bank £120",
          ],
          correctIndex: 0,
          explanation:
            "The missing debit goes to stationery, and the suspense account is credited to clear its debit balance.",
        },
        {
          id: "ce-4",
          prompt: "A £8,000 motor vehicle purchase was recorded in purchases. Which entry corrects it?",
          options: [
            "Dr Purchases £8,000 / Cr Motor vehicles £8,000",
            "Dr Motor vehicles £8,000 / Cr Purchases £8,000",
            "Dr Bank £8,000 / Cr Motor vehicles £8,000",
            "Dr Drawings £8,000 / Cr Purchases £8,000",
          ],
          correctIndex: 1,
          explanation: "Motor vehicles should be debited, and purchases (wrongly debited) should be credited.",
        },
        {
          id: "ce-5",
          prompt: "Which error is an error of omission?",
          options: [
            "A payment recorded in the wrong account of the same type",
            "A transaction not recorded at all",
            "A correct entry with the wrong sign only",
            "A transposed figure in a balance",
          ],
          correctIndex: 1,
          explanation: "An omission means the transaction is missing completely.",
        },
        {
          id: "ce-6",
          prompt: "What is the purpose of a suspense account?",
          options: [
            "To store the owner's money",
            "To hold a trial balance difference temporarily, until the errors are found",
            "To record depreciation",
            "To replace the ledger",
          ],
          correctIndex: 1,
          explanation: "It is a holding account. It is cleared to zero once the errors are corrected.",
        },
      ],
    },
    flashcards: [
      { id: "ce-f1", front: "What is an error of omission?", back: "A transaction left out completely." },
      { id: "ce-f2", front: "What is an error of commission?", back: "A transaction posted to the wrong account of the right type." },
      { id: "ce-f3", front: "What is an error of principle?", back: "A transaction posted to the wrong type of account, such as equipment posted to purchases." },
      { id: "ce-f4", front: "What is a compensating error?", back: "Two errors that cancel each other out, so the trial balance still agrees." },
      { id: "ce-f5", front: "What is a suspense account?", back: "A temporary account that holds a trial balance difference until the errors are found." },
      { id: "ce-f6", front: "Which side is the suspense balance when credits exceed debits?", back: "Debit." },
      { id: "ce-f7", front: "Which errors can a trial balance not find?", back: "Omission, commission, principle and compensating errors." },
      { id: "ce-f8", front: "How do you correct an error?", back: "Post a correcting double entry. Never rub the original out." },
    ],
  },
  {
    slug: "control-accounts",
    title: "Control accounts: checking the ledgers",
    description:
      "A control account summarises a whole ledger, so you can check that its individual accounts add up.",
    emoji: "🎛️",
    difficulty: "advanced",
    note: {
      title: "Control accounts and the sales ledger",
      intro:
        "When a business has many customers, the sales ledger holds one account for each. A control account in the general ledger summarises all of them. Comparing the two is a powerful check that the detailed accounts are correct.",
      sections: [
        {
          title: "What a control account does",
          paragraphs: [
            "A sales ledger control account shows the total of all the debtors. It is built from the totals of the books: opening debtors, credit sales, cash received, returns, discounts and bad debts. Its closing balance should match the total of the individual debtor accounts.",
          ],
        },
        {
          title: "Preparing the control account",
          paragraphs: [
            "Start with the opening balance. Add credit sales. Deduct cash received from customers, sales returns, discount allowed and bad debts written off. The result is the closing debtors figure.",
            "Example: opening debtors are £4,000, credit sales are £20,000, cash received is £17,500, returns inwards are £500, discount allowed is £250, and bad debts written off are £300. Closing debtors = £4,000 + £20,000 − £17,500 − £500 − £250 − £300 = £5,450.",
          ],
        },
        {
          title: "Using it to find errors",
          paragraphs: [
            "If the control account balance differs from the total of the individual debtor accounts, look for a posting missed from a day book, an entry posted to the wrong customer, or a figure copied wrongly. The control account checks the ledger. It does not replace it.",
          ],
        },
        {
          title: "The purchases ledger",
          paragraphs: [
            "The purchases ledger control account works the same way for creditors. Start with opening creditors, add credit purchases, and deduct payments to suppliers, purchases returns and discount received. The result is the closing creditors figure.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: control accounts",
      description: "Build a control account, and use it to find errors.",
      questions: [
        {
          id: "cc-1",
          prompt: "What is a sales ledger control account?",
          options: [
            "A list of every supplier",
            "A summary of all the debtors, kept in the general ledger",
            "A copy of the cash book",
            "The balance sheet itself",
          ],
          correctIndex: 1,
          explanation: "It summarises the whole sales ledger in one account, so it can be checked against the detail.",
        },
        {
          id: "cc-2",
          prompt:
            "Opening debtors £4,000, credit sales £20,000, cash received £17,500, returns £500, discount allowed £250 and bad debts £300. What are the closing debtors?",
          options: ["£5,450", "£5,750", "£6,000", "£4,450"],
          correctIndex: 0,
          explanation: "£4,000 + £20,000 − £17,500 − £500 − £250 − £300 = £5,450.",
        },
        {
          id: "cc-3",
          prompt: "Which item reduces debtors in the sales ledger control account?",
          options: ["Credit sales", "Cash received from customers", "Opening debtors", "Purchases"],
          correctIndex: 1,
          explanation: "Cash received from customers pays off their debts, so debtors fall.",
        },
        {
          id: "cc-4",
          prompt:
            "The control account says £5,450 but the individual debtor accounts add up to £5,150. What should you do first?",
          options: [
            "Change the control account to £5,150",
            "Look for a posting that was missed, copied wrongly or posted to the wrong customer",
            "Ignore it, because the control account is always right",
            "Delete the sales ledger",
          ],
          correctIndex: 1,
          explanation:
            "A difference means there is a posting error somewhere. The control account is the check, so use it to find the error.",
        },
        {
          id: "cc-5",
          prompt: "In a purchases ledger control account, which item reduces creditors?",
          options: ["Credit purchases", "Payments to suppliers", "Sales", "Drawings"],
          correctIndex: 1,
          explanation: "Paying suppliers reduces what the business owes them, so creditors fall.",
        },
        {
          id: "cc-6",
          prompt: "Why is a control account useful?",
          options: [
            "It shows the owner's drawings",
            "It checks that the detailed ledger accounts add up correctly",
            "It replaces the trial balance",
            "It calculates depreciation",
          ],
          correctIndex: 1,
          explanation: "Comparing the control account with the detail is a strong check on the accuracy of the ledger.",
        },
      ],
    },
    flashcards: [
      { id: "cc-f1", front: "What is a control account?", back: "A summary account in the general ledger that totals a whole ledger of detailed accounts." },
      { id: "cc-f2", front: "What increases debtors in the sales ledger control account?", back: "Opening debtors and credit sales." },
      { id: "cc-f3", front: "What reduces debtors?", back: "Cash received, returns inwards, discount allowed and bad debts written off." },
      { id: "cc-f4", front: "What reduces creditors in the purchases ledger control account?", back: "Payments to suppliers, returns outwards and discount received." },
      { id: "cc-f5", front: "What should a control account be compared with?", back: "The total of the individual ledger accounts it summarises." },
      { id: "cc-f6", front: "If the control account and the detail do not agree, what do you do?", back: "Look for a missed, copied or wrongly posted entry." },
      { id: "cc-f7", front: "Closing debtors formula", back: "Opening debtors + credit sales − cash received − returns − discount allowed − bad debts." },
      { id: "cc-f8", front: "What is the main purpose of a control account?", back: "To check the accuracy of the detailed ledger." },
    ],
  },
  {
    slug: "ratio-analysis",
    title: "Ratios: reading the story behind the numbers",
    description:
      "Profit margins, liquidity and debtor days: how to tell whether a business is healthy, and why it matters.",
    emoji: "📈",
    difficulty: "intermediate",
    note: {
      title: "Ratio analysis",
      intro:
        "A profit of £12,500 means little on its own. Ratios compare one figure with another, so you can judge profitability, liquidity and efficiency. You can also compare a business with its own past, or with others in the same trade.",
      sections: [
        {
          title: "Profitability",
          paragraphs: [
            "Gross profit margin = (gross profit ÷ sales) × 100. Example: gross profit of £22,000 on sales of £50,000 gives 44%. This is the profit kept from each £1 of sales before expenses.",
            "Net profit margin = (net profit ÷ sales) × 100. In the same business, expenses of £9,500 leave a net profit of £12,500, which is 25% of sales. This shows how well the business controls its expenses.",
          ],
        },
        {
          title: "Liquidity",
          paragraphs: [
            "Current ratio = current assets ÷ current liabilities. Example: current assets of £15,000 and current liabilities of £6,000 give 2.5:1. It shows whether the business can pay its short-term bills.",
            "Acid test (quick ratio) = (current assets − inventory) ÷ current liabilities. Example: (£15,000 − £6,000) ÷ £6,000 = 1.5:1. Inventory is taken out because it may take a long time to turn into cash.",
          ],
        },
        {
          title: "Efficiency",
          paragraphs: [
            "Trade debtors collection period (in days) = trade debtors ÷ credit sales × 365. Example: debtors of £5,000 and credit sales of £50,000 give 36.5 days. Customers take about five weeks to pay.",
          ],
        },
        {
          title: "Reading ratios well",
          paragraphs: [
            "A ratio only means something in context. Compare it with last year's figure, with the business's targets, and with similar businesses. Then look for the story: why did the margin fall? Did debtors start taking longer to pay?",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: ratio analysis",
      description: "Calculate the key ratios, and say what they mean.",
      questions: [
        {
          id: "ra-1",
          prompt: "Sales are £50,000 and gross profit is £22,000. What is the gross profit margin?",
          options: ["22%", "44%", "50%", "28%"],
          correctIndex: 1,
          explanation: "22,000 ÷ 50,000 × 100 = 44%.",
        },
        {
          id: "ra-2",
          prompt: "Net profit is £12,500 on sales of £50,000. What is the net profit margin?",
          options: ["25%", "12.5%", "40%", "75%"],
          correctIndex: 0,
          explanation: "12,500 ÷ 50,000 × 100 = 25%.",
        },
        {
          id: "ra-3",
          prompt: "Current assets are £15,000 and current liabilities are £6,000. What is the current ratio?",
          options: ["2.5:1", "0.4:1", "1.5:1", "6:1"],
          correctIndex: 0,
          explanation: "15,000 ÷ 6,000 = 2.5, so 2.5:1.",
        },
        {
          id: "ra-4",
          prompt: "Current assets are £15,000, inventory is £6,000 and current liabilities are £6,000. What is the acid test?",
          options: ["2.5:1", "1.5:1", "0.6:1", "9:1"],
          correctIndex: 1,
          explanation: "(15,000 − 6,000) ÷ 6,000 = 1.5, so 1.5:1.",
        },
        {
          id: "ra-5",
          prompt: "Trade debtors are £5,000 and credit sales are £50,000. What is the debtors collection period?",
          options: ["36.5 days", "10 days", "365 days", "3.65 days"],
          correctIndex: 0,
          explanation: "5,000 ÷ 50,000 × 365 = 36.5 days.",
        },
        {
          id: "ra-6",
          prompt: "Why is inventory taken out of current assets in the acid test?",
          options: [
            "It is always worthless",
            "It may take a long time to turn into cash",
            "It is a liability",
            "It is only included in the current ratio",
          ],
          correctIndex: 1,
          explanation: "The acid test asks whether the business can pay its bills without selling stock first.",
        },
      ],
    },
    flashcards: [
      { id: "ra-f1", front: "Gross profit margin", back: "(Gross profit ÷ sales) × 100." },
      { id: "ra-f2", front: "Net profit margin", back: "(Net profit ÷ sales) × 100." },
      { id: "ra-f3", front: "Current ratio", back: "Current assets ÷ current liabilities." },
      { id: "ra-f4", front: "Acid test", back: "(Current assets − inventory) ÷ current liabilities." },
      { id: "ra-f5", front: "Debtors collection period", back: "Trade debtors ÷ credit sales × 365, giving days." },
      { id: "ra-f6", front: "What does a higher gross profit margin mean?", back: "More profit kept from each £1 of sales." },
      { id: "ra-f7", front: "Why compare ratios?", back: "A ratio means more when you compare it with last year, with targets, or with similar businesses." },
      { id: "ra-f8", front: "What does the current ratio tell you?", back: "Whether the business can pay its short-term bills." },
    ],
  },
];
