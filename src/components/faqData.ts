// FAQ answers shown on the page AND published as FAQPage structured data (see app/page.tsx).
// Keep every answer true to the shipped game: search engines and AI assistants quote these verbatim.
import { ON_PLAY_STORE } from "@/lib/site";

export const FAQS = [
  {
    q: "What is Copycat Crowd?",
    a: "Copycat Crowd is a free 3D multiplayer party game for Android. Each round one player is the Leader and records a sequence of moves; everyone else watches the replay and has to copy the moves in the same order before time runs out. Up to 7 players share a room, and the player with the most points at the end wins.",
  },
  ...(ON_PLAY_STORE
    ? []
    : [{ q: "When can I play Copycat Crowd?", a: "Copycat Crowd is not on Google Play yet. It is being tested on Android now and will be released there once testing is finished and Google has approved it." }]),
  {
    q: "How do moves work in Copycat Crowd?",
    a: "The Leader creates a sequence of moves (for example Jump, Spin, Crouch, Wave and Lean Left/Right). The game replays it, then every other player taps the same moves back in order. You get 2.5 seconds plus 1.3 seconds per move to copy the sequence. A wrong move knocks you out of that round, and sequences get longer as the match goes on.",
  },
  {
    q: "How many players can play together?",
    a: "Up to 7 players in one room: you and 6 friends. Create a private room and share the room code, or join a public room. If seats are empty, bots fill them so the match can start right away.",
  },
  {
    q: "What are Move Packs?",
    a: "Move Packs change which moves can appear in a match. The Classic pack has the standard moves; other packs add themed moves such as martial arts or Rock-Paper-Scissors. VIP members can create Premium rooms with custom Move Packs and longer sequences, and everyone in a Premium room earns 50% more coins.",
  },
  {
    q: "How does the Community Market work?",
    a: "The Community Market lets players list spare cosmetic items and buy items from other players using Crystals, so you can find the look you want and trade away duplicates.",
  },
  {
    q: "Is Copycat Crowd pay-to-win?",
    a: "No. Items are cosmetic (heroes, auras, toppers, charms and titles) or give small coin bonuses. Winning a match depends only on your memory and speed.",
  },
  {
    q: "Is Copycat Crowd free?",
    a: "Yes, it is free to play. Optional in-app purchases include Crystal packs and a VIP monthly subscription (10 Crystals a day, double match coins, a free Neon Crate every week and Premium rooms). The subscription can be cancelled any time in Google Play.",
  },
  {
    q: "What happens if my opponent disconnects in the last 1v1?",
    a: "If only two players are left and your opponent leaves or disconnects, you are awarded the win and its rewards immediately.",
  },
  {
    q: "Do I need an account to play?",
    a: "No. You start playing instantly as a guest. To keep your coins, Crystals and items if you change or reset your phone, save your progress with an email and password, then log in on your new device.",
  },
];
