export const researchSources = {
  usuExtension: {
    label: "Utah State University Extension",
    url: "https://extension.usu.edu/yardandgarden/research/onions-in-the-garden",
    takeaway:
      "Onions prefer full sun, fertile well-drained soil, regular moisture, and shallow-root care.",
  },
  unhExtension: {
    label: "UNH Extension",
    url: "https://extension.unh.edu/resource/growing-vegetables-containers-fact-sheet",
    takeaway:
      "Container vegetables need drainage, lightweight mix, enough direct sun, and frequent watering.",
  },
  umdExtension: {
    label: "University of Maryland Extension",
    url: "https://extension.umd.edu/resource/growing-onions-home-garden",
    takeaway:
      "Green onions can be harvested when tops reach about 6 inches; bulb growth depends on water and day length.",
  },
  osuExtension: {
    label: "Oregon State University Extension",
    url: "https://extension.oregonstate.edu/es/imported-publication/onions-bunching",
    takeaway:
      "Bunching onions are green onions, scallions, or spring onions; cut leaves regrow several times.",
  },
  yatesAustralia: {
    label: "Yates Australia",
    url: "https://www.yates.com.au/how-to-grow/spring-onion/",
    takeaway:
      "Australian spring onions are commonly green onions; pots should be at least 200 mm wide and deep.",
  },
  bunningsAustralia: {
    label: "Bunnings Australia",
    url: "https://www.bunnings.com.au/diy-advice/garden/planting-and-growing/how-to-grow-spring-onion",
    takeaway:
      "Spring onions suit pots, sun, regular water, quality potting mix, and repeat sowing every 3-4 weeks.",
  },
  onionsAustralia: {
    label: "Onions Australia",
    url: "https://www.onionsaustralia.org.au/aboutonions/onion-types/",
    takeaway:
      "Australian brown onion varieties are short-day, intermediate-day, or early long-day crops with region-specific planting windows.",
  },
  udExtension: {
    label: "University of Delaware Extension",
    url: "https://www.udel.edu/academics/colleges/canr/cooperative-extension/fact-sheets/onions/",
    takeaway:
      "Onion bulbing is triggered by day length; short, intermediate, and long-day types bulb at different hour thresholds.",
  },
  usdaContainer: {
    label: "USDA People's Garden",
    url: "https://www.usda.gov/about-usda/general-information/initiatives-and-highlighted-programs/peoples-garden/gardening-advice/container-gardening",
    takeaway:
      "Balcony containers can grow food when the container is food-safe, drained, watered, and matched to sun exposure.",
  },
  umdSelfWatering: {
    label: "University of Maryland Extension",
    url: "https://www.extension.umd.edu/resource/self-watering-containers",
    takeaway:
      "Self-watering containers use a reservoir below the growing medium and can conserve water and nutrients.",
  },
  osuContainer: {
    label: "Oregon State University Extension",
    url: "https://extension.oregonstate.edu/catalog/em-9544-container-gardening-basics",
    takeaway:
      "Container plantings can use spiky, mounding, and trailing layers, plus worm castings and drainage-conscious potting soil.",
  },
  kentuckyWicking: {
    label: "University of Kentucky Extension",
    url: "https://publications.ca.uky.edu/files/AEN157.pdf",
    takeaway:
      "Wicking containers water from the bottom up through capillary action and suit gardeners with limited space.",
  },
} as const;

export type ResearchSourceId = keyof typeof researchSources;
