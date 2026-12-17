import type { Topic } from "@/lib/types";

/** Joshua's Year 12 accounting topics (sole trader). They come with the app for Joshua on every device. */
export const joshuaTopics: Topic[] = [
  {
    slug: "double-entry-and-the-journal",
    title: "Double entry and the journal",
    description:
      "Every transaction has a debit and a credit. Learn the rules, then record each transaction in the right book.",
    emoji: "📒",
    difficulty: "intro",
    note: {
      title: "Double entry and the journal",
      intro:
        "Every business transaction affects at least two accounts. Double-entry bookkeeping records both effects: one account is debited and another is credited by the same amount. This keeps the books balanced and makes mistakes easier to find.",
      sections: [
        {
          title: "The debit and credit rules",
          paragraphs: [
            "Every account belongs to a type: asset, liability, capital, income, expense, drawings or contra-asset. Each type increases on one side and decreases on the other. Learn the rules once, then apply them to every transaction.",
            "Assets (bank, cash, debtors, inventory, motor vehicles) increase with a **debit** and decrease with a **credit**.",
            "Liabilities (creditors, loans, accruals) and capital increase with a **credit** and decrease with a **debit**. Income, such as sales, also increases with a credit.",
            "Expenses (rent, wages, insurance), purchases and drawings increase with a **debit**. Drawings reduce capital, so when the owner takes money out, drawings are debited.",
            "Accumulated depreciation is a contra-asset. It increases with a credit and decreases with a debit.",
          ],
        },
        {
          title: "Recording a transaction",
          paragraphs: [
            "Before you write anything, write the entry as 'Dr [account] / Cr [account]'. For each account ask: does it increase or decrease? Then apply the rules. The debit and the credit must always be equal.",
            "Example: a business pays £1,200 rent in cash. Rent is an expense, so it increases with a debit. Cash is an asset that decreases, so it is credited. Entry: **Dr Rent £1,200 / Cr Cash £1,200**.",
            "Example: a customer pays £2,000 into the bank to clear their debt. Bank increases (debit) and debtors decrease (credit). The sale was recorded when it happened, so no new sale is recorded. Entry: **Dr Bank £2,000 / Cr Debtors £2,000**.",
          ],
        },
        {
          title: "Books of original entry",
          paragraphs: [
            "Transactions go first into the book for their type. Credit sales go in the sales day book, credit purchases in the purchases day book, and returns in their own returns day books. Money in and out, through the bank and the till, goes in the cash book.",
            "Non-routine items, such as depreciation, bad debts, corrections and opening entries, go in the journal. The totals from the day books and the cash book are then posted to the ledger.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: double entry and the journal",
      description: "Check the debit and credit rules and the books of original entry.",
      questions: [
        {
          id: "de-1",
          prompt: "A business pays £1,200 rent in cash. Which entry is correct?",
          options: [
            "Dr Rent £1,200 / Cr Cash £1,200",
            "Dr Cash £1,200 / Cr Rent £1,200",
            "Dr Rent £1,200 / Cr Bank £1,200",
            "Dr Bank £1,200 / Cr Rent £1,200",
          ],
          correctIndex: 0,
          explanation:
            "Rent is an expense, so it increases with a debit. Cash is an asset that decreases, so it is credited.",
        },
        {
          id: "de-2",
          prompt: "A customer pays £2,000 into the bank to clear their debt. Which entry is correct?",
          options: [
            "Dr Bank £2,000 / Cr Debtors £2,000",
            "Dr Debtors £2,000 / Cr Bank £2,000",
            "Dr Bank £2,000 / Cr Sales £2,000",
            "Dr Sales £2,000 / Cr Debtors £2,000",
          ],
          correctIndex: 0,
          explanation:
            "Bank increases (debit) and debtors decrease (credit). The sale was recorded when it happened, so there is no new sale.",
        },
        {
          id: "de-3",
          prompt: "The owner puts £5,000 of their own cash into the business bank account. Which entry is correct?",
          options: [
            "Dr Bank £5,000 / Cr Capital £5,000",
            "Dr Capital £5,000 / Cr Bank £5,000",
            "Dr Drawings £5,000 / Cr Bank £5,000",
            "Dr Bank £5,000 / Cr Sales £5,000",
          ],
          correctIndex: 0,
          explanation: "Bank increases (debit) and capital increases (credit).",
        },
        {
          id: "de-4",
          prompt: "Goods are bought on credit for resale for £3,000. Which entry is correct?",
          options: [
            "Dr Purchases £3,000 / Cr Creditors £3,000",
            "Dr Creditors £3,000 / Cr Purchases £3,000",
            "Dr Bank £3,000 / Cr Purchases £3,000",
            "Dr Purchases £3,000 / Cr Bank £3,000",
          ],
          correctIndex: 0,
          explanation:
            "Purchases increase with a debit. Creditors (the amount owed to the supplier) increase with a credit.",
        },
        {
          id: "de-5",
          prompt: "Which book is used to record credit sales (invoices sent to customers)?",
          options: ["Sales day book", "Purchases day book", "Cash book", "Purchases returns day book"],
          correctIndex: 0,
          explanation: "Credit sales go in the sales day book, and its totals are then posted to the ledger.",
        },
        {
          id: "de-6",
          prompt: "Which of these is recorded in the journal rather than in a day book or the cash book?",
          options: [
            "A credit sale to a customer",
            "Depreciation for the year",
            "Cash paid to a supplier",
            "Goods returned by a customer",
          ],
          correctIndex: 1,
          explanation:
            "Depreciation is a non-routine adjustment, so it goes in the journal. The other three use the sales day book, the cash book and the sales returns day book.",
        },
      ],
    },
    flashcards: [
      { id: "de-f1", front: "Rule for an asset (such as bank) when it increases?", back: "Debit. It decreases with a credit." },
      { id: "de-f2", front: "Rule for a liability (such as creditors) when it increases?", back: "Credit. It decreases with a debit." },
      { id: "de-f3", front: "Which side increases an expense such as rent?", back: "Debit." },
      { id: "de-f4", front: "Which side increases income such as sales?", back: "Credit." },
      { id: "de-f5", front: "Which side increases drawings?", back: "Debit. The owner takes money out, which reduces capital." },
      { id: "de-f6", front: "How many entries does every transaction have?", back: "At least two: one debit and one credit, of the same amount." },
      { id: "de-f7", front: "Which book records credit sales?", back: "The sales day book (invoices sent to customers)." },
      { id: "de-f8", front: "Which book records money in and out through the bank and the till?", back: "The cash book." },
      { id: "de-f9", front: "Which book records depreciation, corrections and opening entries?", back: "The journal." },
    ],
  },
  {
    slug: "ledgers-and-trial-balance",
    title: "Ledgers and the trial balance",
    description:
      "Post transactions to ledger accounts, balance them off, and check the books with a trial balance.",
    emoji: "📊",
    difficulty: "intro",
    note: {
      title: "Ledgers and the trial balance",
      intro:
        "A ledger collects every transaction for one account. Balancing each account and listing the balances in a trial balance is the check that the double entry has been done correctly.",
      sections: [
        {
          title: "Ledger accounts",
          paragraphs: [
            "Each account has its own page in the ledger, drawn as a T: debits on the left and credits on the right. Post each entry from the day books, the cash book and the journal to the matching debit and credit side of the right accounts.",
            "To balance an account, total each side, find the difference, and carry that difference down on the side with the larger total. The balance is a debit or a credit depending on that side.",
            "Example: the debtors account has debits of £4,000 (credit sales) and credits of £2,500 (cash received from customers). The difference is £1,500 on the debit side, which is what customers still owe.",
          ],
        },
        {
          title: "The trial balance",
          paragraphs: [
            "A trial balance lists every account and its balance. Debit balances go in the debit column and credit balances go in the credit column. If the double entry is correct, the two column totals agree.",
            "Assets, expenses and drawings usually have debit balances. Liabilities, capital and income usually have credit balances. Accumulated depreciation is a contra-asset, so it has a credit balance.",
            "If the totals do not agree, there is a mistake: one side of an entry is missing, or an amount was posted wrongly. Find it by checking each balance against the books.",
          ],
        },
        {
          title: "What a trial balance cannot find",
          paragraphs: [
            "A trial balance only finds errors that leave the debits and credits unequal. It will not find: a transaction left out completely; a transaction posted to the wrong account of the same type (for example, rent posted to insurance); both sides of a transaction reversed; and compensating errors, where two mistakes cancel each other out.",
            "So equal totals give confidence, not proof. Check the source documents as well.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: ledgers and the trial balance",
      description: "Balance ledger accounts and understand what the trial balance can and cannot show.",
      questions: [
        {
          id: "lt-1",
          prompt: "Which error will a trial balance NOT detect?",
          options: [
            "Only one side of a transaction has been recorded",
            "A figure has been transposed on one side only",
            "Two errors that exactly cancel each other out",
          ],
          correctIndex: 2,
          explanation: "Compensating errors leave the two columns equal, so the trial balance still agrees.",
        },
        {
          id: "lt-2",
          prompt: "A trial balance has total debits of £33,500 and total credits of £33,500. What does this prove?",
          options: [
            "That there are no errors at all",
            "That the double entry is arithmetically balanced, but errors can still remain",
            "That depreciation has been recorded",
            "That the closing inventory is correct",
          ],
          correctIndex: 1,
          explanation:
            "Equal totals show that the debits and credits balance. A transaction left out, or posted to the wrong account of the same type, would still leave the totals equal.",
        },
        {
          id: "lt-3",
          prompt: "Rent of £900 is paid but is posted to insurance expense instead of rent expense. Will the trial balance agree?",
          options: [
            "No, the totals will differ by £900",
            "Yes, both accounts are expenses, so the debits and credits still agree",
            "No, because rent is an asset",
            "Yes, but only if the bank account is also wrong",
          ],
          correctIndex: 1,
          explanation:
            "Both accounts are expense accounts with debit balances, so the totals still agree. This is an error the trial balance cannot find.",
        },
        {
          id: "lt-4",
          prompt: "The debtors account has debits of £4,000 and credits of £2,500. What balance is carried down?",
          options: ["£1,500 credit", "£6,500 debit", "£1,500 debit", "£2,500 debit"],
          correctIndex: 2,
          explanation: "£4,000 − £2,500 = £1,500 on the debit side. Debtors are an asset, so this is a debit balance.",
        },
        {
          id: "lt-5",
          prompt: "Which account normally has a credit balance in the trial balance?",
          options: ["Bank", "Drawings", "Creditors", "Motor vehicles"],
          correctIndex: 2,
          explanation:
            "Creditors are liabilities (amounts owed to suppliers). They increase with a credit, so they have a credit balance.",
        },
      ],
    },
    flashcards: [
      { id: "lt-f1", front: "What is a ledger?", back: "The book of accounts, where every transaction is recorded for each account." },
      { id: "lt-f2", front: "What is a T-account?", back: "A ledger account drawn as a T, with debits on the left and credits on the right." },
      { id: "lt-f3", front: "How do you balance off a ledger account?", back: "Total each side, take the difference, and carry it down on the side with the larger total." },
      { id: "lt-f4", front: "What is a trial balance?", back: "A list of every account's balance, with debit and credit columns that should total the same." },
      { id: "lt-f5", front: "What does a trial balance check?", back: "That total debits equal total credits. It catches errors that leave them unequal." },
      { id: "lt-f6", front: "Name two errors a trial balance will NOT find.", back: "A transaction left out completely, or one posted to the wrong account of the same type." },
      { id: "lt-f7", front: "What is a compensating error?", back: "Two mistakes that exactly cancel each other, so the trial balance still agrees." },
      { id: "lt-f8", front: "Which balances usually appear as debit balances?", back: "Assets, expenses and drawings." },
    ],
  },
  {
    slug: "final-accounts",
    title: "Final accounts",
    description:
      "Prepare a trading account, an income statement and a balance sheet, including the year-end adjustments.",
    emoji: "🧾",
    difficulty: "intermediate",
    note: {
      title: "Final accounts for a sole trader",
      intro:
        "Final accounts show how well the business traded (the trading account and income statement) and what it owned and owed at the year end (the balance sheet). They are built from the trial balance, plus the year-end adjustments.",
      sections: [
        {
          title: "Trading account and gross profit",
          paragraphs: [
            "Cost of sales = opening inventory + purchases − purchases returns − closing inventory. Closing inventory is not in the trial balance. It is counted at the year end and deducted here.",
            "Gross profit = sales − sales returns − cost of sales.",
            "Example: sales £50,000, opening inventory £4,000, purchases £30,000 and closing inventory £6,000. Cost of sales = £4,000 + £30,000 − £6,000 = £28,000. Gross profit = £50,000 − £28,000 = £22,000.",
          ],
        },
        {
          title: "Income statement and net profit",
          paragraphs: [
            "Net profit = gross profit + other income − expenses. If the expenses are larger, the result is a net loss.",
            "Each expense is charged at the amount that belongs to this year: amount paid + accrued (owing) − prepaid (paid in advance).",
            "Example: electricity paid is £400 and £120 is owing at the year end. Charge = £400 + £120 = £520. Insurance paid is £1,200, of which £300 relates to next year. Charge = £1,200 − £300 = £900.",
          ],
        },
        {
          title: "Balance sheet and capital",
          paragraphs: [
            "The balance sheet lists non-current assets (such as motor vehicles, shown at net book value), current assets (inventory, debtors, prepayments, bank and cash) and current liabilities (creditors and accruals).",
            "Closing capital = opening capital + net profit − drawings. Drawings are not an expense. They reduce capital, so they are deducted from capital in the balance sheet.",
            "Check: net assets must equal closing capital. If they do not, look for a missing adjustment or an error in the trial balance.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: final accounts",
      description: "Work out gross profit, expenses with accruals and prepayments, drawings and the balance sheet.",
      questions: [
        {
          id: "fa-1",
          prompt: "Sales £50,000, opening inventory £4,000, purchases £30,000, closing inventory £6,000. What is the gross profit?",
          options: ["£20,000", "£22,000", "£24,000", "£28,000"],
          correctIndex: 1,
          explanation: "Cost of sales = £4,000 + £30,000 − £6,000 = £28,000. Gross profit = £50,000 − £28,000 = £22,000.",
        },
        {
          id: "fa-2",
          prompt: "Electricity paid in the year is £400. £120 is owing at the year end. What is the charge to the income statement?",
          options: ["£400", "£280", "£520", "£120"],
          correctIndex: 2,
          explanation: "Expense = paid + accrued = £400 + £120 = £520.",
        },
        {
          id: "fa-3",
          prompt: "Insurance paid in the year is £1,200, of which £300 relates to next year. What is the income statement charge?",
          options: ["£1,200", "£900", "£1,500", "£300"],
          correctIndex: 1,
          explanation: "£1,200 − £300 prepaid = £900.",
        },
        {
          id: "fa-4",
          prompt: "How are drawings shown in the financial statements?",
          options: [
            "As an expense in the income statement",
            "Deducted from capital in the balance sheet",
            "Added to capital in the balance sheet",
            "As a current asset",
          ],
          correctIndex: 1,
          explanation: "Drawings reduce the owner's capital, so they are deducted from capital in the balance sheet.",
        },
        {
          id: "fa-5",
          prompt: "Which of these is a non-current asset?",
          options: ["Debtors", "Motor vehicles", "Prepayments", "Bank"],
          correctIndex: 1,
          explanation: "Motor vehicles are kept for more than one year. Debtors, prepayments and the bank are current assets.",
        },
        {
          id: "fa-6",
          prompt: "A prepayment at the year end is best described as:",
          options: [
            "A liability",
            "An expense added to the income statement",
            "A current asset in the balance sheet",
            "A deduction from capital",
          ],
          correctIndex: 2,
          explanation: "Money paid in advance is an asset, because it will give a future benefit.",
        },
      ],
    },
    flashcards: [
      { id: "fa-f1", front: "Formula: cost of sales", back: "Opening inventory + purchases − purchases returns − closing inventory." },
      { id: "fa-f2", front: "Formula: gross profit", back: "Sales − sales returns − cost of sales." },
      { id: "fa-f3", front: "Formula: net profit", back: "Gross profit + other income − expenses (a net loss if the result is negative)." },
      { id: "fa-f4", front: "How is an expense in the income statement worked out?", back: "Amount paid + accrued (owing) − prepaid (paid in advance)." },
      { id: "fa-f5", front: "Where does closing inventory appear?", back: "Deducted in the trading account, and as a current asset in the balance sheet." },
      { id: "fa-f6", front: "What is an accrual?", back: "An expense used in the year but not yet paid at the year end. It is a current liability." },
      { id: "fa-f7", front: "What is a prepayment?", back: "An expense paid in advance for next year. It is a current asset." },
      { id: "fa-f8", front: "Formula: closing capital", back: "Opening capital + net profit − drawings." },
    ],
  },
  {
    slug: "depreciation",
    title: "Depreciation",
    description:
      "Spread the cost of a non-current asset over its useful life, using straight-line or reducing-balance depreciation.",
    emoji: "📉",
    difficulty: "intermediate",
    note: {
      title: "Depreciation of non-current assets",
      intro:
        "Depreciation spreads the cost of a non-current asset, such as a motor vehicle or equipment, over the years it is used. It is an expense in the income statement and reduces the asset's value in the balance sheet.",
      sections: [
        {
          title: "Why depreciate?",
          paragraphs: [
            "A non-current asset is used for more than one year. The cost is charged to the years that benefit from the asset, rather than all in the year of purchase. This is the matching principle.",
            "Depreciation is an adjustment recorded in the journal at the year end: Dr Depreciation expense / Cr Accumulated depreciation. It does not involve cash.",
          ],
        },
        {
          title: "Straight-line method",
          paragraphs: [
            "Straight-line depreciation charges the same amount each year: (cost − residual value) ÷ useful life.",
            "Example: a machine costs £10,000, has a residual value of £1,000 and a useful life of 5 years. The charge each year = (£10,000 − £1,000) ÷ 5 = £1,800.",
          ],
        },
        {
          title: "Reducing-balance method",
          paragraphs: [
            "Reducing-balance depreciation charges a fixed percentage of the net book value at the start of each year, so the charge gets smaller each year.",
            "Example: a motor vehicle costs £8,000 and is depreciated at 25% a year. Year 1: 25% × £8,000 = £2,000, so the net book value (NBV) is £6,000. Year 2: 25% × £6,000 = £1,500.",
            "Net book value = cost − accumulated depreciation.",
          ],
        },
        {
          title: "Selling an asset",
          paragraphs: [
            "When an asset is sold, compare the sale proceeds with its net book value. Profit on disposal = proceeds − NBV. If the proceeds are less than the NBV, the difference is a loss on disposal.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: depreciation",
      description: "Calculate straight-line and reducing-balance charges, net book value and profit on disposal.",
      questions: [
        {
          id: "dp-1",
          prompt: "A machine costs £10,000, has a residual value of £1,000 and a useful life of 5 years. What is the straight-line depreciation each year?",
          options: ["£2,000", "£1,800", "£1,000", "£9,000"],
          correctIndex: 1,
          explanation: "(£10,000 − £1,000) ÷ 5 = £1,800.",
        },
        {
          id: "dp-2",
          prompt: "A motor vehicle costs £8,000 and is depreciated at 25% a year on the reducing balance. What is the charge in year 2?",
          options: ["£2,000", "£1,500", "£1,800", "£6,000"],
          correctIndex: 1,
          explanation: "Year 1: 25% × £8,000 = £2,000, so NBV = £6,000. Year 2: 25% × £6,000 = £1,500.",
        },
        {
          id: "dp-3",
          prompt: "A computer costs £3,000, has no residual value and a useful life of 3 years. What is the annual straight-line charge?",
          options: ["£1,000", "£3,000", "£900", "£1,500"],
          correctIndex: 0,
          explanation: "(£3,000 − £0) ÷ 3 = £1,000.",
        },
        {
          id: "dp-4",
          prompt: "A machine has a cost of £20,000 and accumulated depreciation of £12,000. What is its net book value?",
          options: ["£8,000", "£12,000", "£32,000", "£20,000"],
          correctIndex: 0,
          explanation: "NBV = cost − accumulated depreciation = £20,000 − £12,000 = £8,000.",
        },
        {
          id: "dp-5",
          prompt: "Which statement about the reducing-balance method is correct?",
          options: [
            "It charges the same amount every year",
            "The charge gets smaller each year",
            "It is always higher than straight-line in every year",
            "It applies to land only",
          ],
          correctIndex: 1,
          explanation:
            "The same percentage is applied to a net book value that falls each year, so the charge falls too.",
        },
        {
          id: "dp-6",
          prompt: "A motor vehicle with an NBV of £6,000 is sold for £7,500. What is the profit on disposal?",
          options: ["£1,500 loss", "£1,500 profit", "£13,500 profit", "£6,000 profit"],
          correctIndex: 1,
          explanation: "Profit on disposal = proceeds − NBV = £7,500 − £6,000 = £1,500 profit.",
        },
      ],
    },
    flashcards: [
      { id: "dp-f1", front: "Why do we depreciate non-current assets?", back: "To spread the cost over the years the asset is used (the matching principle)." },
      { id: "dp-f2", front: "Formula: straight-line depreciation", back: "(Cost − residual value) ÷ useful life." },
      { id: "dp-f3", front: "Formula: reducing-balance depreciation", back: "Net book value at the start of the year × the rate." },
      { id: "dp-f4", front: "What is residual value?", back: "The estimated value of the asset at the end of its useful life." },
      { id: "dp-f5", front: "Formula: net book value", back: "Cost − accumulated depreciation." },
      { id: "dp-f6", front: "Which method gives a smaller charge each year?", back: "Reducing balance." },
      { id: "dp-f7", front: "What is the double entry for the year-end depreciation charge?", back: "Dr Depreciation expense / Cr Accumulated depreciation." },
      { id: "dp-f8", front: "Profit or loss on disposal?", back: "Sale proceeds − net book value. It is a loss if the proceeds are lower." },
    ],
  },
  {
    slug: "bank-reconciliation",
    title: "Bank reconciliation",
    description:
      "Explain why the bank statement and the cash book differ, then adjust both to the same correct balance.",
    emoji: "🏦",
    difficulty: "intermediate",
    note: {
      title: "Bank reconciliation",
      intro:
        "The bank statement and the cash book rarely agree on the same date. A bank reconciliation explains each difference. Adjusting both records to the true figure lets you check that each one is correct.",
      sections: [
        {
          title: "Why the balances differ",
          paragraphs: [
            "Some differences are timing differences: an item has been recorded in the cash book but has not yet reached the bank, or the other way round. These need an adjustment to the bank statement balance only.",
            "Other items are missing from the cash book altogether, such as bank charges, direct debits, standing orders, bank interest and dishonoured cheques. These need recording in the cash book.",
          ],
        },
        {
          title: "Timing differences",
          paragraphs: [
            "Outstanding lodgements (paid into the bank and in the cash book, but not yet on the statement) are added to the bank statement balance.",
            "Unpresented cheques (written and recorded, but not yet cleared by the bank) are deducted from the bank statement balance.",
            "Adjusted bank balance = bank statement balance + outstanding lodgements − unpresented cheques.",
            "Example: the bank statement shows £3,000, unpresented cheques total £500 and outstanding lodgements total £200. Adjusted bank balance = £3,000 + £200 − £500 = £2,700.",
          ],
        },
        {
          title: "Items to record in the cash book",
          paragraphs: [
            "Bank charges of £40 appear on the statement but not in the cash book. The cash book balance is reduced by £40 (Dr Bank charges / Cr Bank). Interest received is the opposite: it increases the cash book.",
            "A dishonoured cheque (a customer's cheque the bank refuses) reduces the cash book and puts the debt back: Dr Debtors / Cr Bank.",
            "Adjusted cash book balance = balance per cash book + receipts not recorded − payments not recorded.",
          ],
        },
        {
          title: "Checking the answer",
          paragraphs: [
            "The two adjusted balances must agree. If they do not, check that each item was recorded once, with the correct amount and sign, and that the statement and the cash book cover the same period.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: bank reconciliation",
      description: "Adjust the bank statement and the cash book to the correct balance.",
      questions: [
        {
          id: "br-1",
          prompt: "The bank statement balance is £3,000. Unpresented cheques total £500 and outstanding lodgements total £200. What is the adjusted bank balance?",
          options: ["£3,500", "£2,700", "£2,500", "£3,300"],
          correctIndex: 1,
          explanation: "Adjusted bank = £3,000 + £200 lodgements − £500 unpresented cheques = £2,700.",
        },
        {
          id: "br-2",
          prompt: "Bank charges of £40 appear on the bank statement but not in the cash book. What is the correct adjustment?",
          options: [
            "Deduct £40 from the cash book balance",
            "Add £40 to the cash book balance",
            "Deduct £40 from the bank statement balance",
            "Make no adjustment until next year",
          ],
          correctIndex: 0,
          explanation:
            "The cash book has not recorded the charge yet, so its balance is reduced by £40 (Dr Bank charges / Cr Bank).",
        },
        {
          id: "br-3",
          prompt: "Which item is added to the bank statement balance when reconciling?",
          options: ["Unpresented cheques", "Outstanding lodgements", "Bank charges", "Dishonoured cheques"],
          correctIndex: 1,
          explanation:
            "Outstanding lodgements have been paid in but have not yet reached the statement, so they are added. Unpresented cheques are deducted.",
        },
        {
          id: "br-4",
          prompt: "A cheque for £250 was written and recorded in the cash book but has not yet been presented to the bank. What is the reconciling adjustment?",
          options: [
            "Deduct £250 from the bank statement balance",
            "Add £250 to the bank statement balance",
            "Deduct £250 from the cash book balance",
            "Make no adjustment at all",
          ],
          correctIndex: 0,
          explanation:
            "This is an unpresented cheque. The bank has not yet paid it, so it is deducted from the bank statement balance.",
        },
        {
          id: "br-5",
          prompt: "The bank has credited interest of £60 that is not recorded in the cash book. What is the adjustment to the cash book?",
          options: [
            "Deduct £60 from the cash book",
            "Add £60 to the cash book",
            "Add £60 to the bank statement",
            "Deduct £60 from the bank statement",
          ],
          correctIndex: 1,
          explanation:
            "The bank has received money the business has not recorded, so the cash book is increased by £60 (Dr Bank / Cr Interest received).",
        },
      ],
    },
    flashcards: [
      { id: "br-f1", front: "What is a bank reconciliation?", back: "A statement that explains why the bank statement and the cash book balances differ." },
      { id: "br-f2", front: "What is an outstanding lodgement?", back: "Money paid into the bank and recorded in the cash book, but not yet on the bank statement." },
      { id: "br-f3", front: "What is an unpresented cheque?", back: "A cheque written and recorded, but not yet cleared by the bank." },
      { id: "br-f4", front: "Which way do outstanding lodgements adjust the bank statement?", back: "They are added." },
      { id: "br-f5", front: "Which way do unpresented cheques adjust the bank statement?", back: "They are deducted." },
      { id: "br-f6", front: "Which items are recorded in the cash book?", back: "Bank charges, direct debits, standing orders, bank interest and dishonoured cheques, when not yet recorded." },
      { id: "br-f7", front: "What is a dishonoured cheque?", back: "A customer's cheque that the bank refuses to pay. The cash book is reduced and the debt is restored (Dr Debtors / Cr Bank)." },
      { id: "br-f8", front: "Formula: adjusted cash book balance", back: "Balance per cash book + receipts not recorded − payments not recorded." },
    ],
  },
];
