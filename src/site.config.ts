import type { NavigationLinks, SiteConfig } from "./types";

export const siteConfig = {
  // used in astro.config.ts
  url: "https://starter.ulubit.com",

  // Meta property, found in src/components/BaseHead.astro
	brand: {
    name: "UluBit Astro Starter",
    shortName: "UluBit",
    tagline: "Web systems that make businesses easier to run."
  },

  // Used to construct the meta title property found in src/components/BaseHead.astro
  title: "A simple Astro starter",
  // Used as the default description meta property
  description: "An open-source Astro template based on UluBit's project structure, design foundations, UI components and development conventions.",

  // HTML lang property, found in src/layouts/BaseLayout.astro
  lang: "en-US",
	// found in src/utils/date.ts.
  ogLocale: "en_US",

	date: {
    locale: "en-US",
	
    options: {
      day: "numeric",
			month: "short",
			year: "numeric",
		},
	},
  
  contact: {
    email: "example@example.com",
    
    phone: {
      value: "15555555555",
      display: "+1 555-555-5555"
    }
  },
  
  address: {
    street: "222 Jl. Buana Sari",
    city: "Uluwatu",
    region: "Bali",
    postalCode: "80361",
    country: "ID"
  },
  
  socials: {
    github: {
      label: "GitHub",
      url: "https://github.com/ulubit",
      handle: "github"
    },
  },

  author: "UluBit",

	// Developer info
	dev: 'UluBit',
	devUrl: "https://ulubit.com",

} as const satisfies SiteConfig;

// Used to generate links, currently used in Navigation.astro.
export const navigationLinks = [
	{
		path: "/about/",
		title: "About",
	},
	{
		path: "/contact/",
		title: "Contact",
	},
] as const satisfies NavigationLinks