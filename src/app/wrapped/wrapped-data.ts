// 2026 photo journal — captions are verbatim from Acre's own recap pages.
// Do not reword these. `images` filenames match the Google Drive names exactly;
// drop each month's files into public/wrapped/<month>/ keeping those names.

export interface Moment {
  images: string[]
  caption: string
}

export interface MonthBlock {
  key: string
  label: string
  year: string
  blurb: string
  moments: Moment[]
}

const img = (month: string, ...names: string[]) => names.map((n) => `/wrapped/${month}/${n}.png`)

export const WRAPPED_MONTHS: MonthBlock[] = [
  {
    key: "september",
    label: "September",
    year: "2026",
    blurb:
      "A truly wild and productive month: led the flood-defying Codebase Chula Hackathon, shipped my CardMart thesis site and marketing portfolio, hosted my first dev workshop, dove into the Colosseum Hackathon — and closed out 90 commits.",
    moments: [
      { images: img("september", "september-01"), caption: "Team 1 : New shirt Edition" },
      { images: img("september", "september-02"), caption: "Team 1 : Content @Chula" },
      { images: img("september", "september-03"), caption: "Briefed Merchandise for Codebase Chula Edition" },
      { images: img("september", "september-04"), caption: "Spent most of my time around campus — way too many people in the library." },
      { images: img("september", "september-05"), caption: "Visited this great restaurant here in Bangkok and enjoyed some amazing food." },
      { images: img("september", "september-06"), caption: "Received my very first TCG card from my professor" },
      { images: img("september", "september-07"), caption: "Event Lead for the Codebase Chula Hackathon — despite Bangkok floods, 30 showed up and 10 projects shipped." },
      { images: img("september", "september-08"), caption: "Built my thesis website: CardMart : An Onchain TradingView for TCGs" },
      { images: img("september", "september-09-a", "september-09-b"), caption: "Launched my marketing portfolio website. Please hire me if you're hiring a marketer!" },
      { images: img("september", "september-10"), caption: "Hosted first developer workshop Successfully brought in 18 people on September 5th for a great session." },
      { images: img("september", "september-11"), caption: "Joined the Colosseum Hackathon — my second hackathon." },
      { images: img("september", "september-12"), caption: "Another wild, productive month of building." },
    ],
  },
  {
    key: "october",
    label: "October",
    year: "2026",
    blurb:
      "First calls and visits with Team1 and Superteam Thailand, led Team1 × Kasetsart and organized Team1 × Thammasat, ran every merch brief, shipped more of CardMart, and spoke at Bitkub dressed as Harry Potter for Halloween.",
    moments: [
      { images: img("october", "october-01"), caption: "First visit SuperteamTH" },
      { images: img("october", "october-02"), caption: "First community call with Team1" },
      { images: img("october", "october-03"), caption: "Team1 pants design by Frogwell" },
      { images: img("october", "october-04"), caption: "AcreLabs now features custom cards — design your own card layout on the platform." },
      { images: img("october", "october-05"), caption: "Visited Superteam Thailand open house" },
      { images: img("october", "october-06"), caption: "Team1 Thailand poster: Thanks to everyone who stayed with us!" },
      { images: img("october", "october-07"), caption: "Handled all merch briefs & orders: pants, shirts, totes, stickers, and more." },
      { images: img("october", "october-08"), caption: "Led the Team1 x Kasetsart event, where more than 20 students joined." },
      { images: img("october", "october-09"), caption: "Built most of CardMart's features: UI, auctions, payments, and rewards." },
      { images: img("october", "october-10"), caption: "Attended the Solana ecosystem call at the Superteam Thailand event." },
      { images: img("october", "october-11"), caption: "Organized the Team1 × Thammasat event and taught core concepts." },
      { images: img("october", "october-12"), caption: "Panel speaker at Bitkub — dressed as Harry Potter for Halloween." },
    ],
  },
  {
    key: "november",
    label: "November",
    year: "2026",
    blurb:
      "Became a SuperteamTH member, hosted Loy Krathong and badminton events, made my first ever kratong, co-hosted the Crypto Quiz, picked up MagicBlock and Superteam merch, and made a whole pile of graphics along the way.",
    moments: [
      { images: img("november", "november-01"), caption: "Received MagicBlock merch" },
      { images: img("november", "november-02"), caption: "Hosted a Loy Krathong event" },
      { images: img("november", "november-03"), caption: "Received SuperteamTH jersey" },
      { images: img("november", "november-04"), caption: "Hosted a badminton event" },
      { images: img("november", "november-05"), caption: "Joined BBW and a couple of other events" },
      { images: img("november", "november-06"), caption: "Watch.dot @Superteam HQ" },
      { images: img("november", "november-07"), caption: "Enjoyed Member Day with Superteam" },
      { images: img("november", "november-08"), caption: "Celebrated Loy Krathong together — what a night." },
      { images: img("november", "november-09"), caption: "Made limited-edition Yant stickers for SuperteamTH" },
      { images: img("november", "november-10-a", "november-10-b", "november-10-c"), caption: "Wrote posts about the Superteam ecosystem — Earn, Talent, and more." },
      { images: img("november", "november-11"), caption: "Joined the Breakpoint watch party by Tractor & Jenny" },
      { images: img("november", "november-12"), caption: "Made my first ever Kratong" },
      { images: img("november", "november-13"), caption: "Co hosted Superteam Crypto Quiz" },
      { images: img("november", "november-14"), caption: "Made a meme about Moe and unicorn" },
      { images: img("november", "november-15"), caption: "Attended a card event that was really helpful for my thesis" },
      { images: img("november", "november-16"), caption: "Became SuperteamTH member" },
      { images: img("november", "november-17"), caption: "Designed graphic for member-related content" },
      { images: img("november", "november-18-a", "november-18-b", "november-18-c", "november-18-d"), caption: "Created a bunch of graphics for SuperteamTH — some brainrot, some just for fun." },
      { images: img("november", "november-19-a", "november-19-b"), caption: "Created another graphic about Superteam" },
    ],
  },
]

export const WRAPPED_TOTAL = WRAPPED_MONTHS.reduce((n, m) => n + m.moments.length, 0)
