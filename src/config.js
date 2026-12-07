// ✨ Personalize everything here ✨
// Tip: you can also add ?to=Name to the URL (e.g. yoursite.vercel.app/?to=Ananya)
// and the name will appear in the opening and the letter.

const urlName =
  typeof window !== "undefined"
    ? new URLSearchParams(window.location.search).get("to")
    : null;

export const config = {
  // Her / his name. Leave "" to keep it unnamed.
  partnerName: urlName || "",

  // Your name, shown as the letter signature. Leave "" to just sign "Yours, always".
  yourName: "",

  // Optional background song: drop an mp3 into /public (e.g. public/our-song.mp3)
  // and set this to "/our-song.mp3". It starts when the envelope is opened.
  music: "",

  opening: {
    line: "Hey, I have something special to tell you...",
    button: "Open Your Surprise ❤️",
  },

  letter: {
    // Wrap words in *asterisks* to write them in the handwritten font.
    greeting: "My love,",
    paragraphs: [
      "Some people come into our lives unexpectedly and make everything more beautiful.",
      "You became *one of the most special parts* of my life.",
      "Every smile, every conversation, and every little moment with you means more than words can explain.",
    ],
    closing: "And today, I have one very special question for you...",
    button: "There's One More Thing...",
  },

  question: "Will You Marry Me?",

  yes: {
    button: "YES, I WILL!",
    headline: "YOU JUST MADE ME THE HAPPIEST PERSON ALIVE! ❤️",
    subline: "Forever starts with you.",
  },

  // Messages that appear each time "No" is chased / tapped.
  noMessages: [
    "Are you sure? 🥺",
    "Think about it one more time… 💭",
    "Pretty please? 🌹",
    "My heart just skipped a beat 💔",
    "That button seems a little shy 😉",
    "I'll wait forever, you know ⏳",
    "Is that your final answer? 🥹",
    "Okay… the Yes button is right there ❤️",
  ],
};
