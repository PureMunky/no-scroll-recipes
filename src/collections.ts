// Curated, hand-ordered recipe collections (holidays, themes). Each becomes /collections/<slug>/.
// Recipe ids are file names in src/content/recipes; the build fails if one doesn't exist.

export interface Collection {
  slug: string;
  title: string;
  emoji: string;
  description: string;            // meta description + card text
  intro?: string;
  plan?: { when: string; what: string }[];   // optional game-plan timeline
  sections: { heading: string; recipes: string[] }[];
  featured?: boolean;             // show a banner on the home page
  // Optional window for the banner, as "YYYY-MM-DD" (inclusive, visitor's local date).
  // Lets a seasonal banner hand over to the next one without a redeploy.
  featuredFrom?: string;
  featuredUntil?: string;
}

export const COLLECTIONS: Collection[] = [
  {
    slug: "super-bowl",
    title: "Super Bowl Party Food",
    emoji: "🏈",
    description: "An ad-free game day menu: wings, nachos, hot dips, sliders, two kinds of chili and desserts you can make ahead. Straight to the ingredients.",
    intro: "Everything for the big game, with nothing between you and the ingredient list. Pick two dips, one big pot and something crisp from the oven. Most of it gets made the day before, so you can actually watch.",
    featured: true,
    featuredFrom: "2027-01-02",
    featuredUntil: "2027-02-14",
    plan: [
      { when: "Up to a week before", what: "Make the buckeyes and refrigerate them. Bake the pretzel bites and freeze them unsalted." },
      { when: "2 days before", what: "Cook the chili and refrigerate it. Mix the ranch dip. Make the coleslaw dressing." },
      { when: "The day before", what: "Coat the wings and leave them uncovered in the fridge. Assemble the Buffalo chicken dip and the sliders. Fill the poppers. Bake and scoop the potato skins. Bake the brownies." },
      { when: "Game day morning", what: "Start the pulled pork, 8 hours before you want to eat. Layer the seven-layer dip. Brown the nacho beef and shred the cheese." },
      { when: "90 minutes before kickoff", what: "Bake the wings first, then finish the poppers and potato skins. Warm the chili. Make the queso and keep it in a small slow cooker." },
      { when: "30 minutes before kickoff", what: "Bake the sliders and the Buffalo chicken dip. Mash the guacamole. Put out the cold dips." },
      { when: "Halftime", what: "Nachos in the oven, 8 minutes. Bring out dessert. Anything cold that's been out 2 hours goes back in the fridge." },
    ],
    sections: [
      { heading: "Wings & hot snacks", recipes: ["crispy-baked-buffalo-wings", "loaded-sheet-pan-nachos", "loaded-potato-skins", "baked-jalapeno-poppers", "soft-pretzel-bites", "pigs-in-a-blanket", "cocktail-meatballs"] },
      { heading: "Dips", recipes: ["buffalo-chicken-dip", "white-queso-dip", "seven-layer-dip", "buttermilk-ranch-dip", "chunky-guacamole", "fresh-pico-de-gallo", "hot-spinach-artichoke-dip", "texas-caviar"] },
      { heading: "Chili, sliders & sandwiches", recipes: ["white-chicken-chili", "beef-chili", "ham-and-cheese-sliders", "slow-cooker-pulled-pork", "creamy-coleslaw", "skillet-cornbread"] },
      { heading: "Sweets for the second half", recipes: ["peanut-butter-buckeyes", "fudgy-brownies", "chocolate-chip-cookies", "crispy-rice-treats"] },
    ],
  },
  {
    slug: "new-years",
    title: "New Year's Eve & New Year's Day",
    emoji: "🥂",
    description: "An ad-free New Year's menu: party bites and a sparkling punch for the countdown, then the lucky New Year's Day dinner and brunch. Straight to the ingredients.",
    intro: "Snacks for midnight and the good-luck dinner the next day, with nothing between you and the ingredient list. Black-eyed peas for coins, greens for dollars, pork because the pig roots forward. Almost all of it gets made the day before.",
    featured: true,
    featuredFrom: "2026-12-26",
    featuredUntil: "2027-01-01",
    plan: [
      { when: "2–3 days before", what: "Make the cheese ball (roll it in nuts the day of). Shop for the peas, greens and pork." },
      { when: "Dec 30", what: "Bake the meatballs and refrigerate. Make the Texas caviar and the cocktail sauce. Freeze an ice ring for the punch." },
      { when: "New Year's Eve afternoon", what: "Cook the pork and sauerkraut and the collards for tomorrow. Poach the shrimp. Assemble the spinach dip and roll the pigs in a blanket." },
      { when: "When guests arrive", what: "Warm the meatballs in a slow cooker. Bake the dip and the pigs in a blanket. Mix the punch, adding the soda last." },
      { when: "Before midnight", what: "Dip the strawberries and chill them 15 minutes. Pour the bubbles." },
      { when: "New Year's Day", what: "Dutch baby for brunch. Simmer the Hoppin' John, bake the cornbread, and reheat the pork and greens for dinner." },
    ],
    sections: [
      { heading: "Party bites", recipes: ["hot-spinach-artichoke-dip", "cocktail-meatballs", "pigs-in-a-blanket", "classic-shrimp-cocktail", "cheddar-pecan-cheese-ball", "classic-deviled-eggs", "chunky-guacamole", "smooth-hummus", "stovetop-popcorn"] },
      { heading: "Midnight sweets & drinks", recipes: ["chocolate-dipped-strawberries", "fudgy-brownies", "sparkling-cranberry-punch"] },
      { heading: "New Year's Day brunch", recipes: ["dutch-baby-pancake", "buttermilk-waffles", "soft-scrambled-eggs", "make-ahead-breakfast-burritos"] },
      { heading: "The lucky dinner", recipes: ["hoppin-john", "southern-collard-greens", "skillet-cornbread", "pork-and-sauerkraut", "garlic-mashed-potatoes", "texas-caviar", "hearty-lentil-soup"] },
    ],
  },
  {
    slug: "christmas",
    title: "Christmas Dinner & Cookies",
    emoji: "🎄",
    description: "An ad-free Christmas menu: glazed ham or prime rib, sides, Christmas morning breakfast, cookies, candy and holiday drinks. Straight to the ingredients.",
    intro: "Christmas dinner, Christmas morning and the cookie tray, with nothing between you and the ingredient list. The cookies, bark and breakfast all get made ahead, so the day itself is mostly the roast.",
    featured: true,
    featuredUntil: "2026-12-25",
    plan: [
      { when: "1–2 weeks before", what: "Bake the cookies and make the peppermint bark. Snowballs keep in a tin; sugar and gingerbread cookies freeze uniced for a month." },
      { when: "2–3 days before", what: "Salt the prime rib and refrigerate it uncovered. Make the scalloped potatoes and refrigerate. Make the eggnog." },
      { when: "Christmas Eve", what: "Assemble the breakfast casserole and the cinnamon rolls and refrigerate both overnight. Cut the root vegetables." },
      { when: "Christmas morning", what: "Bake the cinnamon rolls and casserole while presents get opened. Warm the hot chocolate." },
      { when: "Afternoon", what: "Ham or prime rib in the oven. Reheat the potatoes and roast the vegetables while the meat rests." },
    ],
    sections: [
      { heading: "The main", recipes: ["brown-sugar-glazed-ham", "garlic-herb-prime-rib"] },
      { heading: "Sides", recipes: ["creamy-scalloped-potatoes", "roasted-root-vegetables", "garlic-mashed-potatoes", "maple-balsamic-brussels-sprouts", "honey-glazed-carrots", "soft-dinner-rolls"] },
      { heading: "Christmas morning", recipes: ["overnight-cinnamon-rolls", "christmas-morning-breakfast-casserole", "classic-french-toast"] },
      { heading: "Cookies & candy", recipes: ["cut-out-sugar-cookies", "soft-gingerbread-cookies", "snowball-cookies", "peppermint-bark", "chocolate-chip-cookies"] },
      { heading: "To drink", recipes: ["rich-hot-chocolate", "homemade-eggnog", "mulled-apple-cider"] },
    ],
  },
  {
    slug: "thanksgiving",
    title: "Thanksgiving Dinner",
    emoji: "🦃",
    description: "A complete, ad-free Thanksgiving menu: turkey, gravy, stuffing, sides, pies and leftovers — every recipe straight to the ingredients.",
    intro: "Everything for the big meal, with nothing between you and the ingredient list. Most of the sides and both pies can be made ahead, so the day itself is mostly the turkey.",
    plan: [
      { when: "4–5 days before", what: "Move a frozen turkey to the fridge to thaw — 24 hours for every 4–5 lb." },
      { when: "2–3 days before", what: "Dry-brine the turkey. Make pie dough and cranberry sauce." },
      { when: "1 day before", what: "Bake the pies. Assemble the stuffing and sweet potato casserole. Shape the rolls and refrigerate." },
      { when: "Morning of", what: "Turkey in the oven. Take the make-ahead dishes out of the fridge." },
      { when: "While the turkey rests", what: "Bake the casseroles and rolls, make the gravy, glaze the carrots." },
    ],
    sections: [
      { heading: "The turkey", recipes: ["dry-brined-roast-turkey", "herb-roasted-turkey-breast", "pan-drippings-turkey-gravy"] },
      { heading: "Sides", recipes: ["classic-herb-stuffing", "garlic-mashed-potatoes", "green-bean-casserole-from-scratch", "pecan-sweet-potato-casserole", "homemade-cranberry-sauce", "maple-balsamic-brussels-sprouts", "honey-glazed-carrots", "soft-dinner-rolls", "skillet-cornbread"] },
      { heading: "Pies & dessert", recipes: ["all-butter-pie-crust", "classic-pumpkin-pie", "classic-pecan-pie", "apple-crisp"] },
      { heading: "To drink", recipes: ["mulled-apple-cider"] },
      { heading: "Leftovers", recipes: ["turkey-cranberry-melt", "leftover-turkey-rice-soup"] },
    ],
  },
  {
    slug: "weeknight-dinners",
    title: "30-Minute Weeknight Dinners",
    emoji: "⏱️",
    description: "Fast weeknight dinners that land on the table in 30 minutes or less. No ads, no scrolling.",
    intro: "Dinners for the nights you get home late. Every one is 30 minutes or less, start to finish.",
    sections: [
      { heading: "Chicken", recipes: ["weeknight-chicken-tacos", "chicken-broccoli-stir-fry", "teriyaki-chicken", "chicken-fajitas", "lemon-chicken-orzo"] },
      { heading: "Pasta & grains", recipes: ["one-pot-tomato-pasta", "shrimp-scampi", "fried-rice", "stovetop-mac-and-cheese"] },
      { heading: "Meat & fish", recipes: ["garlic-butter-salmon", "beef-and-broccoli", "pan-seared-pork-chops", "smash-burgers", "sloppy-joes"] },
      { heading: "Meatless", recipes: ["crispy-sheet-pan-gnocchi", "black-bean-soup", "shakshuka"] },
    ],
  },
];
