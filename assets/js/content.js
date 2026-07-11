/*
 * STEAMPOINT — CENTRAL CONTENT CONFIGURATION
 * ------------------------------------------
 * Edit site copy, categories, products, downloads, images, and links here.
 *
 * Important fields:
 * - id: unique identifier without spaces
 * - categoryId: must match an existing category id
 * - available: set to false to disable opening, purchasing, or downloading
 * - image: relative path to an image in this project
 * - downloadUrl: HTTPS URL used only when available is true
 */

window.STEAMPOINT_CONTENT = {
  site: {
    name: "SteamPoint",
    shortName: "SP",
    description: "Digital products, useful downloads, and community content in one place.",
    discordUrl: "https://discord.com/",
    contactEmail: "hello@steampoint.example",
    currency: "USD",
    locale: "en-US"
  },

  homepage: {
    eyebrow: "Your digital hub",
    title: "Everything You Need,",
    titleAccent: "All in One Place",
    description: "SteamPoint is your all-in-one platform for discovering digital products, useful downloads, and everything you need in one place.",
    trustNote: "One platform • Clear navigation • Community support",
    aboutEyebrow: "Why SteamPoint",
    aboutTitle: "One place. More possibilities.",
    aboutText: "SteamPoint brings products, downloads, and community content together in a simple experience designed to help you find what you need without unnecessary searching.",
    stats: [
      { value: "1", label: "market category" },
      { value: "18", label: "download categories" },
      { value: "24/7", label: "access to the platform" }
    ]
  },

  productCategories: [
    {
      id: "accounts",
      name: "Accounts",
      description: "Account listings and related digital offers.",
      icon: "users"
    }
  ],

  products: [
    {
      id: "steam-account",
      categoryId: "accounts",
      name: "Steam Account",
      shortDescription: "This listing is currently unavailable.",
      description: "Steam Account listings are not available at this time. Check back later for updates.",
      available: false,
      price: null,
      image: "assets/images/product-server.svg",
      badge: "UNAVAILABLE",
      features: ["Listing unavailable", "Purchasing disabled"],
      info: { "Status": "Unavailable", "Delivery": "Disabled" }
    }
  ],

  downloadCategories: [
    { id: "action", name: "Action", description: "Action-focused downloads.", icon: "spark" },
    { id: "adventure", name: "Adventure", description: "Adventure-focused downloads.", icon: "spark" },
    { id: "anime", name: "Anime", description: "Anime-inspired downloads.", icon: "image" },
    { id: "building", name: "Building", description: "Building and construction downloads.", icon: "archive" },
    { id: "first-person", name: "First Person", description: "First-person downloads.", icon: "spark" },
    { id: "horror", name: "Horror", description: "Horror-themed downloads.", icon: "archive" },
    { id: "indie", name: "Indie", description: "Independent and experimental downloads.", icon: "spark" },
    { id: "multiplayer", name: "Multiplayer", description: "Multiplayer-focused downloads.", icon: "users" },
    { id: "open-world", name: "Open World", description: "Open-world downloads.", icon: "archive" },
    { id: "racing", name: "Racing", description: "Racing-focused downloads.", icon: "spark" },
    { id: "role-playing", name: "Role-Playing", description: "Role-playing downloads.", icon: "users" },
    { id: "sci-fi", name: "Sci-Fi", description: "Science-fiction downloads.", icon: "spark" },
    { id: "shooters", name: "Shooters", description: "Shooter-focused downloads.", icon: "spark" },
    { id: "simulation", name: "Simulation", description: "Simulation downloads.", icon: "archive" },
    { id: "sports", name: "Sports", description: "Sports-focused downloads.", icon: "users" },
    { id: "strategy", name: "Strategy", description: "Strategy-focused downloads.", icon: "archive" },
    { id: "survival", name: "Survival", description: "Survival-focused downloads.", icon: "spark" },
    { id: "vr", name: "VR", description: "Virtual reality downloads.", icon: "image" }
  ],

  downloads: [
    {
      id: "coming-soon",
      categoryId: "action",
      name: "Coming Soon",
      shortDescription: "A new download is being prepared and is not available yet.",
      description: "This download is currently unavailable. The card is ready for updated information and a custom image when the content is released.",
      available: false,
      sizeLabel: "—",
      sizeBytes: 0,
      image: "assets/images/placeholder-download.svg",
      downloadUrl: "",
      addedAt: "2026-07-11",
      downloadCount: 0,
      fileType: "FILE",
      contents: ["More information coming soon"]
    }
  ]
};
