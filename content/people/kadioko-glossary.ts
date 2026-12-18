import type { GlossaryTerm } from "@/lib/types";

/**
 * Key words for Kadioko's money topics, with a Kiswahili equivalent. Shown on each topic's notes page.
 * The Kiswahili terms are the everyday words for these ideas. A Kiswahili-speaking teacher should check them.
 */
export const kadiokoGlossary: Record<string, GlossaryTerm[]> = {
  "money-basics": [
    { term: "Budget", sw: "Bajeti" },
    { term: "Income", sw: "Mapato" },
    { term: "Expenses", sw: "Matumizi" },
    { term: "Cash flow", sw: "Mtiririko wa fedha" },
    { term: "Savings", sw: "Akiba" },
  ],
  "compound-growth": [
    { term: "Interest", sw: "Riba" },
    { term: "Savings", sw: "Akiba" },
    { term: "Investment", sw: "Uwekezaji" },
    { term: "Growth", sw: "Ukuaji" },
  ],
  "first-income": [
    { term: "Income", sw: "Mapato" },
    { term: "Business", sw: "Biashara" },
    { term: "Customer", sw: "Mteja" },
    { term: "Price", sw: "Bei" },
    { term: "Cost", sw: "Gharama" },
    { term: "Profit", sw: "Faida" },
  ],
  "billionaire-playbook": [
    { term: "Wealth", sw: "Utajiri" },
    { term: "Asset", sw: "Mali" },
    { term: "Debt", sw: "Deni" },
    { term: "Capital", sw: "Mtaji" },
    { term: "Business", sw: "Biashara" },
  ],
  "survival-and-scams": [
    { term: "Scam", sw: "Utapeli" },
    { term: "Fake", sw: "Bandia" },
    { term: "Emergency fund", sw: "Akiba ya dharura" },
    { term: "Savings", sw: "Akiba" },
  ],
  "investing-basics": [
    { term: "Investment", sw: "Uwekezaji" },
    { term: "Risk", sw: "Hatari" },
    { term: "Return", sw: "Faida" },
    { term: "Inflation", sw: "Mfumuko wa bei" },
    { term: "Stock", sw: "Hisa" },
  ],
  "keeping-your-wealth": [
    { term: "Tax", sw: "Kodi" },
    { term: "Insurance", sw: "Bima" },
    { term: "Premium", sw: "Malipo ya bima" },
    { term: "Debt", sw: "Deni" },
    { term: "Savings", sw: "Akiba" },
  ],
  "mobile-money-safety": [
    { term: "PIN", sw: "Namba ya siri" },
    { term: "SIM card", sw: "Laini ya simu" },
    { term: "Scam", sw: "Utapeli" },
    { term: "Fraud", sw: "Udanganyifu" },
    { term: "Transaction", sw: "Muamala" },
    { term: "Mobile money", sw: "Pesa za simu" },
  ],
};
