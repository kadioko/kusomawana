import type { Topic } from "@/lib/types";

/** Kadioko's mobile money safety topic. It sits alongside the survival and scams topic. */
export const kadiokoMobileMoney: Topic[] = [
  {
    slug: "mobile-money-safety",
    title: "Mobile money safety",
    description:
      "Keep your PIN and SIM safe, check every transfer before you confirm it, and spot the common scams before they cost you.",
    emoji: "🔐",
    difficulty: "intro",
    note: {
      title: "Protect your mobile money",
      intro:
        "Mobile money is fast and useful, and scammers know it. Most losses happen because someone gave away a PIN, sent money to the wrong number, or believed a message that was not what it claimed to be. A few habits prevent most of these losses.",
      sections: [
        {
          title: "Your PIN is yours alone",
          paragraphs: [
            "No real company or official will ever need your PIN. Anyone who asks for it, even someone who sounds official, is trying to take your money. Hang up, then contact your provider yourself using a number you already know.",
            "Do not write your PIN on your phone or share it with a friend or relative. Change it if you think someone has seen it, and avoid obvious numbers such as a birth year.",
          ],
        },
        {
          title: "Check before you confirm",
          paragraphs: [
            "Before you confirm a transfer, read the name and the number on the screen, and check the amount. Most wrong transfers happen because this check was skipped.",
            "If you send money to the wrong number, contact your provider straight away. Do not count on getting the money back, so the check before sending matters most.",
          ],
        },
        {
          title: "Spot the common scams",
          paragraphs: [
            "A message that says you have won a prize, but you must pay a fee first, is a scam. Real prizes do not ask you to pay to claim them.",
            "A message or call that says your SIM will be blocked unless you send your PIN is also a scam. A SIM swap is different: a criminal moves your number to their own SIM. If your phone suddenly loses signal and you cannot make calls, contact your provider at once.",
          ],
        },
        {
          title: "Keep a record",
          paragraphs: [
            "Keep the transaction messages and compare them each week with your money log. The messages show the amounts, the numbers and the times, which helps you spot a mistake or a fraud early.",
          ],
        },
      ],
    },
    quiz: {
      title: "Quiz: mobile money safety",
      description: "PINs, transfers, scams and records.",
      questions: [
        {
          id: "mm-1",
          prompt: "Someone calls, says they are from your mobile money company, and needs your PIN to fix your account. What do you do?",
          options: [
            "Give the PIN so the account can be fixed",
            "Hang up. A real company never asks for your PIN",
            "Give only the last two digits",
            "Ask them to call back tomorrow",
          ],
          correctIndex: 1,
          explanation: "No real company or official needs your PIN. Hang up and contact your provider yourself.",
        },
        {
          id: "mm-2",
          prompt: "Before you confirm a transfer, what should you check?",
          options: [
            "Nothing. The phone is always right",
            "The name and number on the screen, and the amount",
            "Only the time of day",
            "Whether the sender has a good photo",
          ],
          correctIndex: 1,
          explanation: "Read the name, the number and the amount before you confirm. Most wrong transfers happen when this check is skipped.",
        },
        {
          id: "mm-3",
          prompt: "A message says you have won a prize, but you must send a small fee first to claim it. What is it?",
          options: [
            "A bonus from a sponsor",
            "A scam",
            "A normal tax",
            "A reward you should claim quickly",
          ],
          correctIndex: 1,
          explanation: "Real prizes do not ask you to pay first. Asking for a fee before you receive money is the classic sign of a scam.",
        },
        {
          id: "mm-4",
          prompt: "Your phone suddenly loses signal and you cannot make calls. What should you do?",
          options: [
            "Wait for the battery to charge and do nothing",
            "Contact your provider at once, in case your SIM has been swapped",
            "Buy a new phone straight away",
            "Restart the phone and forget about it",
          ],
          correctIndex: 1,
          explanation: "A SIM swap moves your number to a criminal's SIM. Contact your provider at once, before your accounts can be reset.",
        },
        {
          id: "mm-5",
          prompt: "Why keep the transaction messages?",
          options: [
            "They are needed to renew your SIM",
            "They show the amounts, numbers and times, which helps you check records and report a problem",
            "They earn bonus points",
            "They are not useful after one day",
          ],
          correctIndex: 1,
          explanation: "The messages are your record. They help you find a mistake or a fraud quickly.",
        },
      ],
    },
    flashcards: [
      { id: "mm-f1", front: "What is a PIN?", back: "A personal secret number. Never share it, and no real company will ask for it." },
      { id: "mm-f2", front: "What should you check before you confirm a transfer?", back: "The name, the number and the amount on the screen." },
      { id: "mm-f3", front: "What is a SIM swap?", back: "A criminal moves your number to their own SIM, so they can receive your codes and reset your accounts." },
      { id: "mm-f4", front: "What is the sign of a prize scam?", back: "A request to pay a fee or send money before you can claim the prize." },
      { id: "mm-f5", front: "Your signal suddenly disappears. What now?", back: "Contact your provider at once, in case your SIM has been swapped." },
      { id: "mm-f6", front: "Why keep transaction messages?", back: "They show amounts, numbers and times, which you need to check records and report problems." },
    ],
  },
];
