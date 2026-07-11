/*
 * STEAMPOINT – CENTRÁLNÍ OBSAH WEBU
 * ---------------------------------
 * Tento soubor je jediné místo, kde měníš texty, Discord odkaz,
 * kategorie, produkty a soubory ke stažení.
 *
 * Důležité formáty:
 * - id: unikátní krátký identifikátor bez mezer a diakritiky
 * - categoryId: musí odpovídat id existující kategorie
 * - price: celé číslo v Kč
 * - sizeBytes: skutečná velikost v bajtech, používá se pro řazení
 * - sizeLabel: text zobrazený návštěvníkům, např. "286 GB"
 * - image: relativní cesta k obrázku nebo logu
 * - downloadUrl: HTTPS odkaz na externí úložiště
 */

window.STEAMPOINT_CONTENT = {
  site: {
    name: "SteamPoint",
    shortName: "SP",
    description: "Digitální produkty, užitečné soubory a komunita na jednom místě.",
    discordUrl: "https://discord.com/",
    contactEmail: "hello@steampoint.example",
    currency: "CZK",
    locale: "cs-CZ"
  },

  homepage: {
    eyebrow: "Digitální obsah bez zbytečných oklik",
    title: "Vše pro tvůj další",
    titleAccent: "digitální projekt.",
    description: "SteamPoint je moderní platforma pro digitální produkty, užitečné soubory a komunitní obsah. Procházej nabídku, stahuj soubory a připoj se k naší komunitě.",
    trustNote: "Okamžitý přístup • Přehledná nabídka • Komunitní podpora",
    aboutEyebrow: "Proč SteamPoint",
    aboutTitle: "Jedno místo. Spousta možností.",
    aboutText: "Vybíráme praktické digitální nástroje, kreativní balíčky a velké archivy tak, aby ses rychle dostal k tomu, co potřebuješ. Bez složitého hledání a s komunitou na dosah.",
    stats: [
      { value: "6+", label: "digitálních produktů" },
      { value: "300 GB", label: "podporovaná velikost" },
      { value: "24/7", label: "přístup k obsahu" }
    ]
  },

  productCategories: [
    {
      id: "ui-kits",
      name: "UI balíčky",
      description: "Moderní prvky a rozhraní pro weby, aplikace a herní projekty.",
      icon: "layout"
    },
    {
      id: "stream-assets",
      name: "Stream grafika",
      description: "Vizuální balíčky, animace a upozornění pro tvůj stream.",
      icon: "broadcast"
    },
    {
      id: "community-tools",
      name: "Community nástroje",
      description: "Šablony a nástroje pro Discord servery a online komunity.",
      icon: "users"
    }
  ],

  products: [
    {
      id: "neon-interface",
      categoryId: "ui-kits",
      name: "Neon Interface Kit",
      shortDescription: "Kompletní sada tmavých UI komponent s modrými neonovými akcenty.",
      description: "Neon Interface Kit obsahuje více než 120 připravených komponent pro dashboardy, landing pages a digitální obchody. Všechny prvky jsou přehledně pojmenované, responzivní a snadno upravitelné pro vlastní značku.",
      price: 349,
      image: "assets/images/product-neon.svg",
      badge: "Bestseller",
      features: ["120+ komponent", "Desktop i mobil", "Figma a SVG zdroje", "Komerční licence"],
      info: { "Formát": "FIG, SVG, PNG", "Verze": "2.4", "Aktualizace": "Zdarma", "Doručení": "Digitálně" }
    },
    {
      id: "command-deck",
      categoryId: "ui-kits",
      name: "Command Deck",
      shortDescription: "Modulární administrační dashboard pro data, projekty a týmy.",
      description: "Command Deck je rozsáhlý návrhový systém pro moderní administrační rozhraní. Obsahuje grafy, tabulky, filtry, formuláře i stavové komponenty, které lze kombinovat do vlastních obrazovek.",
      price: 499,
      image: "assets/images/product-command.svg",
      badge: "Novinka",
      features: ["48 dashboard obrazovek", "Auto-layout komponenty", "Světlá i tmavá varianta", "Design tokeny"],
      info: { "Formát": "FIG, PDF", "Verze": "1.1", "Aktualizace": "Zdarma", "Doručení": "Digitálně" }
    },
    {
      id: "pulse-alerts",
      categoryId: "stream-assets",
      name: "Pulse Alerts",
      shortDescription: "Energické animované alerty a přechody pro streamery.",
      description: "Pulse Alerts dodá streamu jednotný vizuální rytmus. Balíček nabízí upozornění na follow, sub, donation i raid, několik přechodů a zvukové varianty připravené pro běžné streamovací aplikace.",
      price: 229,
      image: "assets/images/product-pulse.svg",
      badge: "Top hodnocení",
      features: ["18 animovaných alertů", "WebM s průhledností", "Zvukové varianty", "OBS kompatibilita"],
      info: { "Formát": "WebM, WAV", "Rozlišení": "1080p", "FPS": "60", "Doručení": "Digitálně" }
    },
    {
      id: "motion-badges",
      categoryId: "stream-assets",
      name: "Motion Badges",
      shortDescription: "Sada animovaných odznaků, emotes a panelů pro komunitu.",
      description: "Motion Badges obsahuje škálovatelnou sadu komunitních odznaků v několika barevných úrovních. Součástí jsou animované emotes, profilové rámečky a editovatelné zdroje pro vlastní varianty.",
      price: 189,
      image: "assets/images/product-motion.svg",
      badge: "Výhodná sada",
      features: ["36 odznaků", "12 animovaných emotes", "Editovatelné zdroje", "Twitch a Discord rozměry"],
      info: { "Formát": "GIF, PNG, PSD", "Varianty": "6 barev", "Licence": "Komerční", "Doručení": "Digitálně" }
    },
    {
      id: "profile-forge",
      categoryId: "community-tools",
      name: "Profile Forge",
      shortDescription: "Šablony bannerů, avatarů a vizuálů pro jednotnou identitu.",
      description: "Profile Forge ti pomůže během chvíle vytvořit profesionální identitu komunity. Vrstvené šablony obsahují bezpečné zóny pro nejběžnější platformy a chytré objekty pro rychlou výměnu obsahu.",
      price: 279,
      image: "assets/images/product-forge.svg",
      badge: "Oblíbené",
      features: ["55 šablon", "Chytré objekty", "Návod k úpravě", "Sociální sítě i Discord"],
      info: { "Formát": "PSD, PNG", "Rozlišení": "Až 4K", "Licence": "Komerční", "Doručení": "Digitálně" }
    },
    {
      id: "server-starter",
      categoryId: "community-tools",
      name: "Server Starter Pro",
      shortDescription: "Kompletní startovací sada pro přehledný komunitní Discord server.",
      description: "Server Starter Pro kombinuje promyšlenou strukturu kanálů, role, pravidla, onboarding texty a grafické prvky. Balíček slouží jako rychlý základ, který si upravíš podle zaměření své komunity.",
      price: 599,
      image: "assets/images/product-server.svg",
      badge: "Kompletní balíček",
      features: ["Struktura 40+ kanálů", "Role a oprávnění", "Onboarding texty", "Grafický mini-kit"],
      info: { "Formát": "PDF, TXT, PNG", "Jazyk": "CZ / EN", "Licence": "1 server", "Doručení": "Digitálně" }
    }
  ],

  downloadCategories: [
    { id: "starter-resources", name: "Startovací zdroje", description: "Praktické šablony a základní materiály.", icon: "spark" },
    { id: "graphics-media", name: "Grafika a média", description: "Textury, audio, videa a kreativní zdroje.", icon: "image" },
    { id: "large-archives", name: "Velké archivy", description: "Rozsáhlé kolekce uložené externě.", icon: "archive" }
  ],

  downloads: [
    {
      id: "creator-starter-pack",
      categoryId: "starter-resources",
      name: "Creator Starter Pack",
      shortDescription: "Výběr šablon, checklistů a ikon pro rozjezd digitálního projektu.",
      description: "Přehledný startovací balíček pro tvůrce. Najdeš v něm plánovací šablony, publikační checklisty, základní ikony a organizovanou strukturu složek, kterou můžeš rovnou použít ve vlastním projektu.",
      sizeLabel: "3,4 GB",
      sizeBytes: 3650722202,
      image: "assets/images/file-starter.svg",
      downloadUrl: "https://example.com/",
      addedAt: "2026-07-04",
      downloadCount: 1840,
      fileType: "ZIP",
      contents: ["Šablony projektů", "120 SVG ikon", "Checklisty v PDF", "Ukázková struktura složek"]
    },
    {
      id: "texture-vault",
      categoryId: "graphics-media",
      name: "Texture Vault",
      shortDescription: "Velká kolekce moderních textur, povrchů a gradientů ve vysokém rozlišení.",
      description: "Texture Vault nabízí pečlivě tříděnou knihovnu abstraktních, industriálních i organických textur. Materiály jsou připravené pro grafiku, 3D náhledy, stream overlaye i webové pozadí.",
      sizeLabel: "28,6 GB",
      sizeBytes: 30709016166,
      image: "assets/images/file-textures.svg",
      downloadUrl: "https://example.com/",
      addedAt: "2026-06-19",
      downloadCount: 2714,
      fileType: "ZIP",
      contents: ["800+ textur", "2K a 4K rozlišení", "JPG, PNG a WEBP", "Katalog náhledů"]
    },
    {
      id: "audio-pulse-library",
      categoryId: "graphics-media",
      name: "Audio Pulse Library",
      shortDescription: "Zvukové efekty, krátké smyčky a přechody pro digitální obsah.",
      description: "Audio Pulse Library je zvuková banka určená pro streamy, video, hry a aplikace. Každý soubor je označen podle nálady, délky a použití, takže vhodný efekt najdeš bez dlouhého hledání.",
      sizeLabel: "12,8 GB",
      sizeBytes: 13743895347,
      image: "assets/images/file-audio.svg",
      downloadUrl: "https://example.com/",
      addedAt: "2026-05-28",
      downloadCount: 3218,
      fileType: "ZIP",
      contents: ["1 400+ efektů", "WAV a MP3", "Tematické kolekce", "CSV katalog"]
    },
    {
      id: "mega-resource-archive",
      categoryId: "large-archives",
      name: "Mega Resource Archive",
      shortDescription: "Rozsáhlý archiv kreativních podkladů od ikon po video overlaye.",
      description: "Mega Resource Archive spojuje několik velkých kolekcí do jednoho přehledně indexovaného balíku. Samotný archiv je kvůli velikosti uložen na externím úložišti; SteamPoint uchovává pouze bezpečný odkaz a metadata.",
      sizeLabel: "286 GB",
      sizeBytes: 307090161664,
      image: "assets/images/file-mega.svg",
      downloadUrl: "https://example.com/",
      addedAt: "2026-07-08",
      downloadCount: 948,
      fileType: "7Z",
      contents: ["Grafické podklady", "Video overlaye", "Zvukové banky", "Prohledávatelný index"]
    },
    {
      id: "web-template-pack",
      categoryId: "starter-resources",
      name: "Web Template Pack",
      shortDescription: "Lehké HTML šablony pro rychlé spuštění landing page nebo portfolia.",
      description: "Sada statických webových šablon bez složitých závislostí. Každá šablona má responzivní layout, přehlednou strukturu a dokumentaci, takže ji snadno upravíš i nasadíš na běžný hosting.",
      sizeLabel: "940 MB",
      sizeBytes: 985661440,
      image: "assets/images/file-web.svg",
      downloadUrl: "https://example.com/",
      addedAt: "2026-06-30",
      downloadCount: 1627,
      fileType: "ZIP",
      contents: ["8 responzivních šablon", "Zdrojové HTML a CSS", "Lokální fonty a ikony", "Dokumentace"]
    },
    {
      id: "cinematic-overlays",
      categoryId: "large-archives",
      name: "Cinematic Overlays",
      shortDescription: "Kolekce filmových světel, částic a atmosférických video vrstev.",
      description: "Cinematic Overlays obsahuje video prvky pro trailery, stream scény a kreativní prezentace. Náhledový katalog umožňuje vybrat konkrétní záběr dříve, než začneš stahovat velký archiv.",
      sizeLabel: "74,2 GB",
      sizeBytes: 79671656448,
      image: "assets/images/file-cinematic.svg",
      downloadUrl: "https://example.com/",
      addedAt: "2026-04-15",
      downloadCount: 1376,
      fileType: "ZIP",
      contents: ["240 video overlayů", "4K ProRes a MP4", "Náhledový katalog", "Licence k použití"]
    }
  ]
};
