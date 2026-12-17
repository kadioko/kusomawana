import type { Topic } from "@/lib/types";

/** More of Joshua's accounting: the routine books, the year-end adjustments, and inventory. */
export const joshuaPractice: Topic[] = [
  {
    slug: "day-books-and-cash-book",
    title: "Day books and the cash book",
    description:
      "Where each routine transaction is recorded first, and how the totals reach the ledger at the month end.",
    emoji: "📚",
    difficulty: "intermediate",
    note: {
      title: "Books of original entry in practice",
      intro:
        "Businesses record routine transactions in special books before they reach the ledger. Writing each invoice straight into the ledger would take forever. Day books and the cash book collect the transactions, and their totals are posted once a month.",
      sections: [
        {
          title: "The sales and purchases day books",
          paragraphs: [
            "The sales day book lists every credit sale invoice. At the month end its total is posted as Dr Debtors and Cr Sales. Each customer's own account is updated line by line.",
            "The purchases day book works the same way for credit purchases: at the month end, Dr Purchases and Cr Creditors for the total.",
            "Example: credit sales invoices in March total £8,000. The month-end posting is Dr Debtors £8,000 / Cr Sales £8,000.",
          ],
        },
        {
          title: "The returns day books",
          paragraphs: [
            "Goods returned by customers go in the sales returns day book. The posting is Dr Sales returns and Cr Debtors.",
            "Goods returned to suppliers go in the purchases returns day book. The posting is Dr Creditors and Cr Purchases returns.",
          ],
        },
        {
          title: "The cash book and discounts",
          paragraphs: [
            "The cash book records all money in and out through the bank and the till. The debit side holds receipts, and the credit side holds payments. Each entry also has a matching entry in the ledger.",
            "Discount allowed is given to customers for paying early. It is an expense: Dr Discount allowed and Cr Debtors. Discount received comes from suppliers and is income: Dr Creditors and Cr Discount received.",
            "The discount columns of the cash book are not part of the cash or bank balance. Their totals are posted to the discount accounts instead.",
          ],
        },
        {
          title: "Where the journal fits",
          paragraphs: [
            "Anything that does not come from a day book or the cash book goes in the journal. That includes depreciation, bad debts, corrections and opening entries.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: day books and the cash book",
      description: "Find the right book, and post the month-end totals correctly.",
      questions: [
        {
          id: "db-1",
          prompt: "Where are credit sales recorded first?",
          options: ["The cash book", "The sales day book", "The purchases returns day book", "Only the journal"],
          correctIndex: 1,
          explanation: "Credit sale invoices are listed in the sales day book, then the total is posted to the ledger.",
        },
        {
          id: "db-2",
          prompt: "Credit sales in March total £8,000. What is the month-end posting?",
          options: [
            "Dr Sales £8,000 / Cr Debtors £8,000",
            "Dr Debtors £8,000 / Cr Sales £8,000",
            "Dr Bank £8,000 / Cr Sales £8,000",
            "Dr Purchases £8,000 / Cr Creditors £8,000",
          ],
          correctIndex: 1,
          explanation: "Debtors increase with a debit, and sales (income) increase with a credit.",
        },
        {
          id: "db-3",
          prompt: "A customer returns goods worth £300 bought on credit. Which entry is correct?",
          options: [
            "Dr Sales returns £300 / Cr Debtors £300",
            "Dr Debtors £300 / Cr Sales returns £300",
            "Dr Purchases returns £300 / Cr Creditors £300",
            "Dr Bank £300 / Cr Sales returns £300",
          ],
          correctIndex: 0,
          explanation: "Sales returns are a debit (they reduce sales), and the customer's debt is reduced by a credit.",
        },
        {
          id: "db-4",
          prompt: "The business gives a customer discount allowed of £20. Which entry is correct?",
          options: [
            "Dr Discount allowed £20 / Cr Debtors £20",
            "Dr Debtors £20 / Cr Discount allowed £20",
            "Dr Discount received £20 / Cr Creditors £20",
            "Dr Bank £20 / Cr Discount allowed £20",
          ],
          correctIndex: 0,
          explanation: "Discount allowed is an expense, so it is debited. The customer's debt falls, so debtors are credited.",
        },
        {
          id: "db-5",
          prompt: "Which side of the cash book records money coming in?",
          options: ["The credit side", "The debit side", "The journal side", "The balance sheet side"],
          correctIndex: 1,
          explanation: "Money coming in increases the bank or cash, which is an asset, so it is a debit.",
        },
        {
          id: "db-6",
          prompt: "Where is depreciation recorded?",
          options: ["The sales day book", "The cash book", "The journal", "The purchases returns day book"],
          correctIndex: 2,
          explanation: "Depreciation is a non-routine adjustment, so it goes in the journal.",
        },
      ],
    },
    flashcards: [
      { id: "db-f1", front: "What is the month-end posting for credit sales?", back: "Dr Debtors / Cr Sales, for the total of the sales day book." },
      { id: "db-f2", front: "What does the sales returns day book record?", back: "Goods returned by customers." },
      { id: "db-f3", front: "What is the month-end posting for supplier returns?", back: "Dr Creditors / Cr Purchases returns." },
      { id: "db-f4", front: "What does the cash book record?", back: "All money in and out through the bank and the till." },
      { id: "db-f5", front: "Which side of the cash book holds receipts?", back: "The debit side." },
      { id: "db-f6", front: "What is discount allowed?", back: "A discount given to a customer for paying early. It is an expense." },
      { id: "db-f7", front: "What is discount received?", back: "A discount a supplier gives for paying early. It is income." },
      { id: "db-f8", front: "What goes in the journal?", back: "Non-routine items such as depreciation, bad debts, corrections and opening entries." },
    ],
  },
  {
    slug: "accruals-and-prepayments",
    title: "Accruals and prepayments: matching the year",
    description:
      "Charge each expense and each income to the year it belongs to, even when the money moves at a different time.",
    emoji: "🗓️",
    difficulty: "intermediate",
    note: {
      title: "Accruals and prepayments",
      intro:
        "Accounting follows the matching principle: the costs and income of a year belong to that year, whether or not the cash has moved. Accruals and prepayments are the adjustments that make this work.",
      sections: [
        {
          title: "The matching principle",
          paragraphs: [
            "Money and accounting periods rarely line up. A bill may be paid in January for the months before. Accruals and prepayments correct the figures, so each year shows only its own expenses and income.",
            "Expense = amount paid + accrued (owing) − prepaid (paid in advance).",
          ],
        },
        {
          title: "Accrued expenses",
          paragraphs: [
            "An accrual is an expense that has been used in the year but not yet paid. It is a current liability. Example: electricity paid in the year is £400, and £120 is owing at the year end. The electricity expense is £520. The adjustment is Dr Electricity £120 / Cr Accruals £120.",
          ],
        },
        {
          title: "Prepaid expenses",
          paragraphs: [
            "A prepayment is an expense paid this year for a later period. It is a current asset, because it will give a benefit in the future. Example: insurance of £1,200 is paid, and £300 of it relates to next year. The insurance expense for this year is £900. The adjustment is Dr Prepayments £300 / Cr Insurance £300.",
          ],
        },
        {
          title: "Income works the same way",
          paragraphs: [
            "Rent receivable that is owed by a tenant at the year end is accrued income. It is a current asset: Dr Accrued income / Cr Rent received.",
            "Rent received before it has been earned is rent received in advance. It is a current liability, because the business still owes the service.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: accruals and prepayments",
      description: "Match each expense and income to the right year.",
      questions: [
        {
          id: "ap-1",
          prompt: "Electricity paid is £400 and £120 is owing at the year end. What is the income statement charge?",
          options: ["£400", "£280", "£520", "£120"],
          correctIndex: 2,
          explanation: "Expense = paid + accrued = £400 + £120 = £520.",
        },
        {
          id: "ap-2",
          prompt: "Insurance of £1,200 is paid, and £300 relates to next year. What is this year's charge?",
          options: ["£1,200", "£900", "£1,500", "£300"],
          correctIndex: 1,
          explanation: "£1,200 − £300 prepaid = £900.",
        },
        {
          id: "ap-3",
          prompt: "An accrual is best described as:",
          options: [
            "An expense used in the year but not yet paid, which is a current liability",
            "Cash received in advance",
            "A non-current asset",
            "Money the owner takes out of the business",
          ],
          correctIndex: 0,
          explanation: "The expense belongs to this year, but the bill has not been paid, so the business owes it.",
        },
        {
          id: "ap-4",
          prompt: "A prepayment is:",
          options: [
            "A liability",
            "An expense paid in advance for next year, which is a current asset",
            "Sales that have not been invoiced",
            "A drawing",
          ],
          correctIndex: 1,
          explanation: "Paid in advance, so it gives a future benefit. That makes it an asset.",
        },
        {
          id: "ap-5",
          prompt: "Which entry records an accrued electricity bill of £120 at the year end?",
          options: [
            "Dr Accruals £120 / Cr Electricity £120",
            "Dr Electricity £120 / Cr Accruals £120",
            "Dr Bank £120 / Cr Electricity £120",
            "Dr Electricity £120 / Cr Bank £120",
          ],
          correctIndex: 1,
          explanation: "The expense goes up with a debit, and the liability (accruals) goes up with a credit.",
        },
        {
          id: "ap-6",
          prompt: "Rent of £600 is received in advance from a tenant for next year. How is it treated at the year end?",
          options: [
            "As income for this year",
            "As a current liability, called rent received in advance",
            "As a prepayment asset",
            "As drawings",
          ],
          correctIndex: 1,
          explanation: "The money has been received, but the service has not been given yet, so the business owes it.",
        },
      ],
    },
    flashcards: [
      { id: "ap-f1", front: "What is the matching principle?", back: "Costs and income belong to the year they relate to, whether or not the cash has moved." },
      { id: "ap-f2", front: "What is an accrual?", back: "An expense used in the year but not yet paid at the year end. It is a current liability." },
      { id: "ap-f3", front: "What is a prepayment?", back: "An expense paid in advance for a future period. It is a current asset." },
      { id: "ap-f4", front: "Entry for an accrual", back: "Dr Expense / Cr Accruals." },
      { id: "ap-f5", front: "Entry for a prepayment", back: "Dr Prepayments / Cr Expense." },
      { id: "ap-f6", front: "What is accrued income?", back: "Income earned in the year but not yet received. It is a current asset." },
      { id: "ap-f7", front: "What is rent received in advance?", back: "Money received before it is earned. It is a current liability." },
      { id: "ap-f8", front: "Expense formula", back: "Amount paid + accrued (owing) − prepaid (paid in advance)." },
    ],
  },
  {
    slug: "bad-debts-and-provisions",
    title: "Bad debts and doubtful debts",
    description:
      "When customers do not pay: write off the debts that are lost, and estimate the ones that might be.",
    emoji: "💸",
    difficulty: "intermediate",
    note: {
      title: "Bad debts and the provision for doubtful debts",
      intro:
        "Some customers never pay. Accounting handles this in two steps. A bad debt is written off when it is certain to be lost. A provision for doubtful debts is an estimate of the debts that might go bad, so debtors are not shown higher than they are really worth.",
      sections: [
        {
          title: "Writing off a bad debt",
          paragraphs: [
            "When a debt is certain to be lost, write it off: Dr Bad debts expense and Cr Debtors. The customer's account is cleared, and the loss goes to the income statement. Example: a customer owing £250 goes out of business. The entry is Dr Bad debts £250 / Cr Debtors £250.",
            "If a debt that was written off is later paid, reverse the write-off first: Dr Debtors and Cr Bad debts recovered. Bad debts recovered is income. Then record the cash as normal.",
          ],
        },
        {
          title: "Providing for doubtful debts",
          paragraphs: [
            "A provision is an estimate of debts that may not be paid. Example: debtors are £10,000, and the business estimates that 5% may not be paid. The provision is £500.",
            "Each year the provision is adjusted to the new estimate. If the existing provision is £300 and the new one should be £500, increase it by £200: Dr Income statement (expense) £200 and Cr Provision for doubtful debts £200. If the provision needs to fall, the entry goes the other way and creates income.",
          ],
        },
        {
          title: "Showing debtors in the balance sheet",
          paragraphs: [
            "Debtors are shown less the provision. With debtors of £10,000 and a provision of £500, the balance sheet shows £9,500. This is the net realisable value of the debtors. The provision is a deduction from debtors, not a liability.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: bad debts and provisions",
      description: "Write off debts that are lost, and provide for debts that might be.",
      questions: [
        {
          id: "bd-1",
          prompt: "A customer owing £250 is certain not to pay. What is the entry?",
          options: [
            "Dr Bad debts £250 / Cr Debtors £250",
            "Dr Debtors £250 / Cr Bad debts £250",
            "Dr Bank £250 / Cr Debtors £250",
            "Dr Sales £250 / Cr Debtors £250",
          ],
          correctIndex: 0,
          explanation: "The loss is an expense (debit), and the debtor is cleared (credit).",
        },
        {
          id: "bd-2",
          prompt: "Debtors are £10,000 and a provision of 5% is needed. What is the provision?",
          options: ["£50", "£500", "£5,000", "£950"],
          correctIndex: 1,
          explanation: "5% of £10,000 = £500.",
        },
        {
          id: "bd-3",
          prompt: "The existing provision is £300 and the new provision should be £500. What is the adjustment?",
          options: [
            "Dr Provision £200 / Cr Income statement £200",
            "Dr Income statement £200 / Cr Provision for doubtful debts £200",
            "Dr Debtors £200 / Cr Provision £200",
            "No adjustment is needed",
          ],
          correctIndex: 1,
          explanation: "The provision rises by £200, which is an expense (debit) and a credit to the provision.",
        },
        {
          id: "bd-4",
          prompt: "A debt written off last year is now paid in full. Which account is credited as income when it is reinstated?",
          options: ["Bad debts recovered", "Bad debts expense", "Provision for doubtful debts", "Drawings"],
          correctIndex: 0,
          explanation: "A recovered debt is income, so it is credited to bad debts recovered.",
        },
        {
          id: "bd-5",
          prompt: "How are debtors shown in the balance sheet?",
          options: [
            "At their full value, as a liability",
            "Less the provision for doubtful debts",
            "As drawings",
            "Only in the cash book",
          ],
          correctIndex: 1,
          explanation: "Debtors are shown net of the provision, because not all of them are expected to be paid.",
        },
        {
          id: "bd-6",
          prompt: "Why is the provision a deduction from debtors, rather than a liability?",
          options: [
            "It is money owed to the bank",
            "It reduces the value of debtors, because it estimates the amount that may never be collected",
            "It is paid to the owner",
            "It is an expense for next year",
          ],
          correctIndex: 1,
          explanation: "The provision is an estimate of the debtors that will not be collected, so it reduces their value.",
        },
      ],
    },
    flashcards: [
      { id: "bd-f1", front: "What is a bad debt?", back: "A debt that is certain not to be paid." },
      { id: "bd-f2", front: "Entry to write off a bad debt", back: "Dr Bad debts expense / Cr Debtors." },
      { id: "bd-f3", front: "What is a provision for doubtful debts?", back: "An estimate of debts that may not be paid. It reduces the value of debtors." },
      { id: "bd-f4", front: "Provision example", back: "5% of debtors of £10,000 gives a provision of £500." },
      { id: "bd-f5", front: "Entry to increase the provision", back: "Dr Income statement (expense) / Cr Provision for doubtful debts." },
      { id: "bd-f6", front: "Entry to decrease the provision", back: "Dr Provision for doubtful debts / Cr Income statement (income)." },
      { id: "bd-f7", front: "What are bad debts recovered?", back: "Money received for a debt that was written off earlier. It is income." },
      { id: "bd-f8", front: "How are debtors shown in the balance sheet?", back: "Trade debtors less the provision for doubtful debts. This is the net realisable value." },
    ],
  },
  {
    slug: "inventory-valuation",
    title: "Inventory valuation: FIFO and AVCO",
    description:
      "Which goods were sold, and what did they cost? Work it out with first in, first out, and with average cost.",
    emoji: "📦",
    difficulty: "intermediate",
    note: {
      title: "Valuing inventory",
      intro:
        "When goods are bought at different prices, the cost of goods sold depends on which goods leave first. Inventory is valued at the lower of cost and net realisable value, and the method you choose changes the figures.",
      sections: [
        {
          title: "Lower of cost and net realisable value",
          paragraphs: [
            "Inventory appears in the balance sheet at the lower of cost and net realisable value (NRV). NRV is the expected selling price less the costs of selling the goods. Example: the cost of some goods is £1,500, but their NRV is £1,200. They are valued at £1,200.",
          ],
        },
        {
          title: "First in, first out (FIFO)",
          paragraphs: [
            "FIFO assumes the oldest goods are sold first, so closing inventory is made of the most recent purchases. Example: 100 units are bought at £2 (£200), then 100 units at £3 (£300). 120 units are sold. The cost of those 120 units is 100 × £2 + 20 × £3 = £260. The closing inventory is 80 units at £3 = £240. Check: £500 − £240 = £260.",
          ],
        },
        {
          title: "Average cost (AVCO)",
          paragraphs: [
            "AVCO uses the average cost of all the units in stock. The same 200 units cost £500 in total, so the average is £2.50 per unit. The 120 units sold cost 120 × £2.50 = £300, and the closing inventory of 80 units is 80 × £2.50 = £200. Check: £500 − £200 = £300.",
            "In this example the sale happens after both purchases, so one average is enough. If sales happen between purchases, recalculate the average after each purchase.",
          ],
        },
        {
          title: "Which method, and why it matters",
          paragraphs: [
            "The method changes the cost of sales, the profit and the closing inventory. In the example, FIFO gives a cost of sales of £260 and AVCO gives £300. When prices are rising, FIFO charges older, cheaper costs to cost of sales, so it reports a higher profit.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: inventory valuation",
      description: "Cost the goods sold, and value the closing stock, using FIFO and AVCO.",
      questions: [
        {
          id: "iv-1",
          prompt: "Inventory is valued at:",
          options: [
            "The selling price",
            "The lower of cost and net realisable value",
            "The higher of cost and selling price",
            "Whatever the owner decides",
          ],
          correctIndex: 1,
          explanation: "The lower of cost and NRV keeps stock from being shown above what it can realistically be sold for.",
        },
        {
          id: "iv-2",
          prompt: "Using FIFO, 120 units are sold from 100 units at £2 and 100 units at £3. What is the cost of the 120 units sold?",
          options: ["£240", "£260", "£300", "£280"],
          correctIndex: 1,
          explanation: "FIFO uses the oldest goods first: 100 × £2 + 20 × £3 = £260.",
        },
        {
          id: "iv-3",
          prompt: "Using AVCO with 200 units costing £500 in total, what is the value of the 80 units left?",
          options: ["£200", "£240", "£260", "£300"],
          correctIndex: 0,
          explanation: "The average cost is £500 ÷ 200 = £2.50. 80 units × £2.50 = £200.",
        },
        {
          id: "iv-4",
          prompt: "Net realisable value is:",
          options: [
            "The original cost",
            "The expected selling price less the costs of selling",
            "The price paid for the last delivery",
            "The replacement cost of the stock",
          ],
          correctIndex: 1,
          explanation: "NRV is what the goods can realistically be sold for, after the costs of selling them.",
        },
        {
          id: "iv-5",
          prompt: "When prices are rising, which method usually gives the higher reported profit?",
          options: ["FIFO", "AVCO", "Both always give the same profit", "Neither method affects profit"],
          correctIndex: 0,
          explanation:
            "FIFO charges the older, cheaper costs to cost of sales, so cost of sales is lower and profit is higher.",
        },
        {
          id: "iv-6",
          prompt: "Which statement about closing inventory under FIFO is correct?",
          options: [
            "It is valued at the oldest prices",
            "It is valued at the most recent purchase prices",
            "It is always zero",
            "It is valued at a simple average of all prices",
          ],
          correctIndex: 1,
          explanation: "FIFO leaves the newest goods in stock, so the closing inventory is valued at recent prices.",
        },
      ],
    },
    flashcards: [
      { id: "iv-f1", front: "What is FIFO?", back: "First in, first out: the oldest goods are sold first." },
      { id: "iv-f2", front: "What is AVCO?", back: "Average cost: one weighted average cost is used for all the units in stock." },
      { id: "iv-f3", front: "What is net realisable value?", back: "The expected selling price less the costs of selling the goods." },
      { id: "iv-f4", front: "How is inventory valued?", back: "At the lower of cost and net realisable value." },
      { id: "iv-f5", front: "Under FIFO, closing inventory is valued at:", back: "The most recent purchase prices." },
      { id: "iv-f6", front: "AVCO average cost per unit", back: "Total cost of the units in stock ÷ number of units in stock." },
      { id: "iv-f7", front: "When prices rise, which method gives the higher profit?", back: "FIFO, because older, cheaper costs go to cost of sales." },
      { id: "iv-f8", front: "Why does the choice of method matter?", back: "It changes the cost of sales, the profit and the closing inventory." },
    ],
  },
];
