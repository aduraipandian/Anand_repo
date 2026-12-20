export const lesson = {
  title: "Who finishes with more?",
  question:
    "Person A invests Rs 1,00,000 a month from age 20 to 30, then stops. Person B invests Rs 1,00,000 a month from age 30 to 60. Who has more money at 60?",
  assumptions:
    "Rs 1,00,000 at the end of each month, a constant 12% yearly return compounded monthly, and no tax, fees, or inflation.",
  answerA: "about Rs 82.70 crore",
  answerB: "about Rs 34.95 crore",
  depositedA: "Rs 1.20 crore",
  depositedB: "Rs 3.60 crore",
  atThirty: "about Rs 2.30 crore",
  caveat:
    "Person B finishes ahead if the yearly return stays below about 6.1%. At a 0% return, Person B wins because Person B deposited more. The 12% figure is an illustration, not a promise.",
  smallerAmounts:
    "The same race happens at Rs 5,000, Rs 10,000, or Rs 25,000 a month. Only the size of the totals changes.",
};

export const carouselSlides = [
  {
    image: "/images/rupee/hero.jpg",
    alt: "A person thinking about money",
    kicker: "Slide 1 of 7",
    title: "The question",
    body: lesson.question,
  },
  {
    image: "/images/rupee/start-early.jpg",
    alt: "A young person adds coins to a jar",
    kicker: "Slide 2 of 7",
    title: "Person A starts early",
    body: "From age 20 to 30, Person A invests Rs 1,00,000 every month. Total deposited: Rs 1.20 crore.",
  },
  {
    image: "/images/rupee/stops-growing.jpg",
    alt: "A person rests while the coin stack keeps growing",
    kicker: "Slide 3 of 7",
    title: "Person A stops",
    body: "At 30, the 12% illustration puts Person A at about Rs 2.30 crore. No new deposits. The money keeps growing.",
  },
  {
    image: "/images/rupee/start-late.jpg",
    alt: "A person starts later and adds coins",
    kicker: "Slide 4 of 7",
    title: "Person B starts later",
    body: "From age 30 to 60, Person B invests Rs 1,00,000 every month. Total deposited: Rs 3.60 crore.",
  },
  {
    image: "/images/rupee/totals.jpg",
    alt: "A tall coin stack beside a shorter coin stack",
    kicker: "Slide 5 of 7",
    title: "The totals at 60",
    body: "Person A: about Rs 82.70 crore. Person B: about Rs 34.95 crore. Person A finishes with more.",
  },
  {
    image: "/images/rupee/totals.jpg",
    alt: "The taller stack belongs to the person who started early and then stopped",
    kicker: "Slide 6 of 7",
    title: "Why the early start wins",
    body: "Person A saved for 10 years. Person B saved for 30. The early money had 30 extra years to grow. Time did more work than the extra deposits.",
  },
  {
    image: "/images/rupee/hero.jpg",
    alt: "A person thinking through the caveat",
    kicker: "Slide 7 of 7",
    title: "The caveat",
    body: lesson.caveat,
  },
] as const;

export const videoFrames = [
  {
    image: "/images/rupee/hero.jpg",
    alt: "A person thinking about money",
    line: "Who has more money at 60?",
  },
  {
    image: "/images/rupee/start-early.jpg",
    alt: "A young person adding coins",
    line: "Person A invests from 20 to 30, then stops.",
  },
  {
    image: "/images/rupee/stops-growing.jpg",
    alt: "A person resting beside a growing coin stack",
    line: "The money keeps growing.",
  },
  {
    image: "/images/rupee/start-late.jpg",
    alt: "A person starting later and adding coins",
    line: "Person B invests from 30 to 60.",
  },
  {
    image: "/images/rupee/totals.jpg",
    alt: "A tall coin stack beside a shorter coin stack",
    line: "At 12%, Person A finishes with about Rs 82.70 crore. Person B with about Rs 34.95 crore.",
  },
  {
    image: "/images/rupee/hero.jpg",
    alt: "A person thinking through the caveat",
    line: "Below about 6.1% a year, Person B finishes ahead. Illustration, not a promise.",
  },
] as const;
