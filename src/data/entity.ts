/**
 * Canonical entity data for the person Erik Rivera.
 *
 * This file is the SINGLE SOURCE OF TRUTH for every person-fact on this site.
 * No page, component, or meta tag may hard-code a name, job title, bio string,
 * or image URL — everything is derived from `ERIK` below.
 *
 * Three rules that keep the Knowledge Graph signals stable:
 *   1. `entityId` never changes. It is referenced (never redefined) by every page.
 *   2. `imageUrl` / `ogImageUrl` are PERMANENT URLs. Renaming either one breaks
 *      the image association Google has built up, and requires re-uploading the
 *      headshot on every off-site profile listed in `sameAs`.
 *   3. `shortBio` is byte-identical everywhere it appears: the visible first
 *      paragraph on the homepage, `<meta name="description">`, `og:description`,
 *      `twitter:description`, and `Person.description` in JSON-LD.
 */

export type VentureRole = 'Founder' | 'Co-Founder' | 'CEO' | 'Owner' | 'Investor';

export interface Venture {
  name: string;
  url?: string;
  /** Renders under "Founded / Operate", "Acquired", or "Investments" respectively. */
  kind: 'operating' | 'acquired' | 'investment';
  role: VentureRole;
  /** Year the company started: shown in the ventures list and emitted as foundingDate. Omit if unconfirmed. */
  established?: string;
  /** Optional qualifier shown in the visible ventures list. */
  note?: string;
  /** True for brands under OnePet: indented beneath it, and emits parentOrganization. */
  onePetBrand?: boolean;
  description?: string;
  /**
   * Pages that ARE this company (Wikidata, official social accounts, Crunchbase).
   * Verified against the company's own site or Wikidata. Never guess a handle:
   * a wrong sameAs merges two entities.
   */
  sameAs?: readonly string[];
}

/** A subject with a verified Wikidata item, or a bare string when none is linked. */
export interface Topic {
  name: string;
  sameAs?: string;
}

export interface SameAsProfile {
  /** Anchor text on the homepage. Google reads anchor text, so name the platform. */
  label: string;
  url: string;
}

export interface TimelineEntry {
  years: string;
  organization: string;
  role: string;
  url?: string;
  description: string;
}

export interface PressMention {
  title: string;
  publisher: string;
  url: string;
  /** For a PodcastEpisode, `publisher` is the name of the show. */
  type: 'NewsArticle' | 'Article' | 'PodcastEpisode';
  datePublished: string;
  /**
   * 'about' when Erik is a main subject (feeds Person.subjectOf), 'mentions'
   * when he is only named or quoted. Do not promote a quote to 'about'.
   */
  coverage: 'about' | 'mentions';
  /** `name` of the venture the piece covers; it must match an entry in `ventures`. */
  company: string;
  /** False when the company, like Erik, is only mentioned in a wider piece. */
  companyIsSubject: boolean;
  /** Set when the piece names him differently from this site. */
  creditedAs?: string;
}

const CANONICAL_URL = 'https://www.erikrivera.com/';

export const ERIK = {
  /** Full name: Person.name in JSON-LD and the homepage H1. */
  name: 'Erik Felipe Rivera',
  /** Everyday name used in titles, bios, captions, and the site name. */
  displayName: 'Erik Rivera',
  /** Person.alternateName; rendered in the "At a glance" block. */
  alternateNames: ['Erik Rivera', 'Erik Rivera Spalding', 'Erik Spalding'],
  givenName: 'Erik',
  additionalName: 'Felipe',
  familyName: 'Rivera',

  canonicalUrl: CANONICAL_URL,

  /** Stable entity node id. NEVER change this value. */
  entityId: 'https://www.erikrivera.com/#erik-rivera',
  websiteId: 'https://www.erikrivera.com/#website',

  /** ProfilePage.dateModified. Update when a fact in this file changes. */
  lastUpdated: '2026-12-23T00:00:00Z',

  /** <= 160 characters. Asserted by tests/schema.test.ts. */
  shortBio:
    'Erik Rivera is the CEO of OnePet, the pet wellness company behind CertaPet and Honest Paws. Naval Academy graduate and former Navy EOD officer.',

  longBio: [
    'Erik Rivera is an American entrepreneur and the CEO of OnePet, the pet wellness holding company behind CertaPet, Honest Paws, Vets Preferred, ServiceDogs.com, and Total Vet. He graduated from the United States Naval Academy and served as an Explosive Ordnance Disposal (EOD) officer in the U.S. Navy, leading teams in environments where clarity and precision were non-negotiable.',
    'After leaving the Navy he founded CertaPet and grew it into OnePet, a group of direct-to-consumer brands serving millions of pet owners across the United States. He also invests in internet businesses where strong fundamentals meet scalable distribution. In December 2026 he personally acquired Circufiber, a brand of socks for people with diabetes. He lives in San Juan, Puerto Rico.',
  ],

  /** Fixed by the entity PRD (FR-9). Disambiguates from the stand-up comedian. */
  disambiguatingDescription:
    'American entrepreneur; CEO of OnePet (CertaPet, Honest Paws); U.S. Naval Academy graduate and former Navy EOD officer. Not the comedian.',

  notToBeConfusedWith:
    'Erik Rivera the entrepreneur is not the stand-up comedian of the same name.',

  jobTitle: 'Chief Executive Officer',
  approvedTitleString: 'Erik Rivera, CEO of OnePet',

  worksFor: {
    '@id': 'https://one.pet/#organization',
    name: 'OnePet',
    url: 'https://one.pet',
    description:
      'Pet wellness holding company behind CertaPet, Honest Paws, Vets Preferred, ServiceDogs.com, and Total Vet.',
  },

  /** Rendered verbatim in the homepage "At a glance" block. */
  brands: ['CertaPet', 'Honest Paws', 'Vets Preferred', 'ServiceDogs.com', 'Total Vet'],

  alumniOf: {
    name: 'United States Naval Academy',
    url: 'https://www.usna.edu/',
    sameAs: [
      'https://en.wikipedia.org/wiki/United_States_Naval_Academy',
      'https://www.wikidata.org/wiki/Q559549',
    ],
  },

  military: {
    name: 'United States Navy',
    url: 'https://www.navy.mil/',
    sameAs: ['https://en.wikipedia.org/wiki/United_States_Navy', 'https://www.wikidata.org/wiki/Q11220'],
  },

  service: 'U.S. Navy EOD officer',
  serviceOccupation: 'Explosive Ordnance Disposal Officer, U.S. Navy',

  location: {
    label: 'San Juan, Puerto Rico',
    addressLocality: 'San Juan',
    addressRegion: 'PR',
    addressCountry: 'US',
    sameAs: ['https://en.wikipedia.org/wiki/San_Juan,_Puerto_Rico', 'https://www.wikidata.org/wiki/Q41211'],
  },

  nationality: 'United States',
  nationalitySameAs: 'https://www.wikidata.org/wiki/Q30',

  /**
   * PERMANENT asset URLs — see rule 2 above. Square image feeds Person.image;
   * the 1200x630 crop feeds og:image / twitter:image.
   */
  imageUrl: 'https://www.erikrivera.com/images/erik-rivera.jpg',
  imageWidth: 400,
  imageHeight: 400,
  ogImageUrl: 'https://www.erikrivera.com/images/erik-rivera-og.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  imageCaption: 'Erik Rivera, CEO of OnePet',

  twitterHandle: '@erikfrivera',

  /**
   * Only URLs that currently resolve to Erik's own profiles. Order here is the
   * order rendered on the homepage and emitted in JSON-LD `sameAs`.
   */
  profiles: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/erik-rivera/' },
    { label: 'X', url: 'https://x.com/erikfrivera' },
    { label: 'Instagram', url: 'https://www.instagram.com/erik.f.rivera/' },
    { label: 'Facebook', url: 'https://www.facebook.com/mr.erik.rivera' },
    { label: 'YouTube', url: 'https://www.youtube.com/@erikfrivera' },
    { label: 'Crunchbase', url: 'https://www.crunchbase.com/person/erik-rivera' },
    { label: 'Wellfound', url: 'https://wellfound.com/p/erikrivera' },
  ] satisfies SameAsProfile[],

  /**
   * Google Search Console HTML-tag verification token, e.g.
   * 'AbCdEf1234...'. The DNS TXT method on the erikrivera.com domain property
   * is preferred (it covers www and non-www); set this only if the DNS record
   * cannot be used. Non-null values emit <meta name="google-site-verification">.
   */
  googleSiteVerification: null as string | null,

  /**
   * Set to the QID (e.g. 'Q123456789') once the Wikidata item exists. The
   * Wikidata URL is then added to `sameAs` automatically — no code change.
   */
  wikidataQid: null as string | null,

  knowsAbout: [
    { name: 'Pet wellness' },
    { name: 'Direct-to-consumer brands', sameAs: 'https://www.wikidata.org/wiki/Q368344' },
    { name: 'E-commerce', sameAs: 'https://www.wikidata.org/wiki/Q484847' },
    { name: 'Entrepreneurship', sameAs: 'https://www.wikidata.org/wiki/Q3908516' },
    { name: 'Venture investing', sameAs: 'https://www.wikidata.org/wiki/Q219409' },
    { name: 'Holding companies', sameAs: 'https://www.wikidata.org/wiki/Q219577' },
    { name: 'Consumer health' },
  ] satisfies Topic[],

  /**
   * AdEspresso is an INVESTMENT ONLY. It must never carry a founder role and
   * must never appear in the "Founded / Operate" list (FR-5). Enforced by
   * tests/schema.test.ts.
   */
  ventures: [
    {
      name: 'OnePet',
      url: 'https://one.pet',
      kind: 'operating',
      role: 'CEO',
      established: '2017',
      note: 'Holding company',
      sameAs: [
        'https://www.linkedin.com/company/onepet',
        'https://www.crunchbase.com/organization/onepet',
      ],
    },
    {
      name: 'CertaPet',
      url: 'https://www.certapet.com',
      kind: 'operating',
      role: 'Founder',
      established: '2015',
      onePetBrand: true,
      sameAs: [
        'https://www.linkedin.com/company/certapet',
        'https://www.facebook.com/Certapet/',
        'https://www.instagram.com/certapet/',
        'https://www.youtube.com/channel/UCwYZJDEM9qf60rTsJ5oEBnA',
        'https://www.crunchbase.com/organization/certapet',
      ],
    },
    {
      name: 'Honest Paws',
      url: 'https://www.honestpaws.com',
      kind: 'operating',
      role: 'Founder',
      established: '2017',
      onePetBrand: true,
      sameAs: [
        'https://www.linkedin.com/company/honest_paws',
        'https://www.facebook.com/HonestPaws/',
        'https://www.instagram.com/honestpaws/',
        'https://www.youtube.com/c/honestpaws',
        'https://www.tiktok.com/@honestpaws',
        'https://twitter.com/honestpaws',
        'https://www.pinterest.com/honestpaws/',
        'https://www.crunchbase.com/organization/honest-paws',
      ],
    },
    {
      name: 'Vets Preferred',
      url: 'https://www.vetspreferred.co',
      kind: 'operating',
      role: 'Founder',
      established: '2018',
      onePetBrand: true,
      sameAs: ['https://www.instagram.com/vetspreferred/'],
    },
    { name: 'Bullets2Bandages', kind: 'operating', role: 'Co-Founder', established: '2011' },
    { name: 'ServiceDogs.com', url: 'https://www.servicedogs.com', kind: 'operating', role: 'CEO', established: '2025', onePetBrand: true },
    { name: 'Total Vet', kind: 'operating', role: 'CEO', established: '2025', onePetBrand: true },
    {
      // Bought by Erik personally. NOT a OnePet brand; never set onePetBrand.
      name: 'Circufiber',
      url: 'https://www.circufiber.com',
      kind: 'acquired',
      role: 'Owner',
      note: 'Acquired December 2026',
      description: 'Brand of socks for people with diabetes, acquired by Erik Rivera in December 2026.',
      sameAs: [
        'https://www.facebook.com/CircufiberSocks',
        'https://www.instagram.com/circufiber/',
        'https://www.tiktok.com/@circufiber',
        'https://twitter.com/circufiber',
      ],
    },
    {
      name: 'AdEspresso',
      url: 'https://adespresso.com/',
      kind: 'investment',
      role: 'Investor',
      sameAs: [
        'https://www.wikidata.org/wiki/Q140460132',
        'https://www.crunchbase.com/organization/adespresso',
        'https://www.facebook.com/adespresso',
        'https://www.instagram.com/adespresso/',
        'https://x.com/adespresso',
      ],
    },
    {
      name: 'Sellbrite',
      url: 'https://www.sellbrite.com/',
      kind: 'investment',
      role: 'Investor',
      sameAs: [
        'https://www.linkedin.com/company/sellbrite',
        'https://www.crunchbase.com/organization/sellbrite',
      ],
    },
    {
      name: 'Shift.org',
      url: 'https://www.shift.org/',
      kind: 'investment',
      role: 'Investor',
      sameAs: [
        'https://www.linkedin.com/school/shift.org/',
        'https://www.crunchbase.com/organization/shift-12',
      ],
    },
  ] satisfies Venture[],

  timeline: [
    {
      years: '2000–2004',
      organization: 'United States Naval Academy',
      role: 'Midshipman',
      url: 'https://www.usna.edu/',
      description: 'Graduated from the United States Naval Academy in Annapolis, Maryland.',
    },
    {
      years: '2004–2010',
      organization: 'U.S. Navy',
      role: 'EOD (Special Operations) Officer',
      description:
        'Served as a Navy Explosive Ordnance Disposal (EOD) officer, leading teams through high-stakes environments where clarity and precision were non-negotiable.',
    },
    {
      years: '2011–2016',
      organization: 'Bullets2Bandages',
      role: 'Co-Founder',
      description:
        'Co-founded a veteran-run venture that turned spent ammunition into products funding wounded-veteran charities.',
    },
    {
      years: '2015–present',
      organization: 'CertaPet',
      role: 'Founder',
      url: 'https://www.certapet.com',
      description:
        'Founded CertaPet, connecting pet owners with licensed mental health professionals for emotional support animal evaluations.',
    },
    {
      years: '2017–present',
      organization: 'OnePet',
      role: 'Chief Executive Officer',
      url: 'https://one.pet',
      description:
        'Built CertaPet into OnePet, the pet wellness holding company behind CertaPet, Honest Paws, Vets Preferred, ServiceDogs.com, and Total Vet.',
    },
    {
      years: 'December 2026',
      organization: 'Circufiber',
      role: 'Owner',
      url: 'https://www.circufiber.com',
      description: 'Personally acquired Circufiber, a brand of socks for people with diabetes.',
    },
  ] satisfies TimelineEntry[],

  /**
   * Genuine third-party coverage only, each piece read before it was listed.
   * Newest first. No press releases, sponsored posts, or reviews. Each item becomes
   * a node in the homepage graph and a row in the visible press lists; an empty list renders an honest "coverage is being collected" note
   * rather than fabricated links.
   */
  press: [
    {
      // Gives CertaPet's founding year as 2014; Erik confirmed 2015 for this site.
      title: 'How CertaPet Built an ESA Platform Around Law, Clinical Standards, and Trust',
      publisher: 'Military.com',
      url: 'https://www.military.com/feature/2026/02/06/how-certapet-built-esa-platform-around-law-clinical-standards-and-trust.html',
      type: 'Article',
      datePublished: '2026-02-06',
      coverage: 'about',
      company: 'CertaPet',
      companyIsSubject: true,
    },
    {
      title: 'Pet wellness: new solutions for anxiety, low mood and pain',
      publisher: 'GlobalPETS',
      url: 'https://globalpetindustry.com/article/pet-wellness-new-solutions-for-anxiety-low-mood-and-pain/',
      type: 'Article',
      datePublished: '2024-11-22',
      coverage: 'mentions',
      company: 'Honest Paws',
      companyIsSubject: false,
    },
    {
      title: 'Bringing Order to Entrepreneurship Chaos with Erik Rivera, Founder & CEO of Honest Paws',
      publisher: 'Hunting Influence',
      url: 'https://podimo.com/en/shows/hunting-influence/episode/8f68683b-d02f-4b78-9182-7c834e76e72f',
      type: 'PodcastEpisode',
      datePublished: '2021-06-23',
      coverage: 'about',
      company: 'Honest Paws',
      companyIsSubject: true,
    },
    {
      // Names the co-founder "Erik Rivera", which ties the Spalding-era coverage to him.
      title: 'Bullets2Bandages – Customized Products, Made From Upcycled Military Ammunition 100% Made And Sourced In The United States',
      publisher: 'SuperbCrew',
      url: 'https://superbcrew.com/bullets2bandages-customized-products-made-from-upcycled-military-ammunition-100-made-and-sourced-in-the-united-states/',
      type: 'Article',
      datePublished: '2018-04-23',
      coverage: 'mentions',
      company: 'Bullets2Bandages',
      companyIsSubject: true,
    },
    {
      // Names the co-founder "Erik Rivera", which ties the Spalding-era coverage to him.
      title: 'Meet Eric Montgomery of Bullets2Bandages in Mission Gorge',
      publisher: 'SDVoyager',
      url: 'https://sdvoyager.com/interview/meet-eric-montgomery-bullets2bandages-mission-gorge/',
      type: 'Article',
      datePublished: '2017-11-30',
      coverage: 'mentions',
      company: 'Bullets2Bandages',
      companyIsSubject: true,
    },
    {
      title: 'Get Fired Up With These Six-Shooter Shot Glasses',
      publisher: 'Maxim',
      url: 'https://www.maxim.com/gear/bullets2bandages-six-shooter-shot-glasses-2016-04/',
      type: 'Article',
      datePublished: '2016-04-27',
      coverage: 'mentions',
      company: 'Bullets2Bandages',
      companyIsSubject: true,
      creditedAs: 'Erik Spalding',
    },
    {
      title: 'Day #4: The Season’s Quirkiest Gifts Under $50',
      publisher: 'Entrepreneur',
      url: 'https://www.entrepreneur.com/starting-a-business/gift-guide-quirky/225081',
      type: 'Article',
      datePublished: '2012-11-29',
      coverage: 'mentions',
      company: 'Bullets2Bandages',
      companyIsSubject: false,
      creditedAs: 'Erik Spalding',
    },
    {
      title: 'On a mission: Jogging across the US in name of veterans',
      publisher: 'NBC News',
      url: 'https://www.nbcnews.com/news/us-news/mission-jogging-across-us-name-veterans-flna921550',
      type: 'NewsArticle',
      datePublished: '2012-08-03',
      coverage: 'mentions',
      company: 'Bullets2Bandages',
      companyIsSubject: false,
      creditedAs: 'Erik Spalding',
    },
    {
      title: 'Erik Spalding, Co-Founder of Bullets2Bandages (INTERVIEW)',
      publisher: 'Trend Hunter',
      url: 'https://www.trendhunter.com/trends/erik-spalding',
      type: 'Article',
      datePublished: '2012-03-01',
      coverage: 'about',
      company: 'Bullets2Bandages',
      companyIsSubject: true,
      creditedAs: 'Erik Spalding',
    },
    {
      title: 'Bomb Tech Veterans Start a Bullet Jewelry Business',
      publisher: 'CNBC',
      url: 'https://www.cnbc.com/2011/11/11/bomb-tech-veterans-start-a-bullet-jewelry-business.html',
      type: 'NewsArticle',
      datePublished: '2011-11-11',
      coverage: 'about',
      company: 'Bullets2Bandages',
      companyIsSubject: true,
      creditedAs: 'Erik Spalding',
    },
    {
      title: 'Bullets2Bandages, Turning Ammo Into Accessories',
      publisher: 'Fox News',
      url: 'https://www.foxnews.com/lifestyle/bullets2bandages-turning-ammo-into-accessories',
      type: 'NewsArticle',
      datePublished: '2011-10-22',
      coverage: 'about',
      company: 'Bullets2Bandages',
      companyIsSubject: true,
      creditedAs: 'Erik Spalding',
    },
    {
      title: 'Jewelry Line Packs Heat',
      publisher: 'Fox News',
      url: 'https://www.foxnews.com/lifestyle/jewelry-line-packs-heat',
      type: 'NewsArticle',
      datePublished: '2011-10-19',
      coverage: 'about',
      company: 'Bullets2Bandages',
      companyIsSubject: true,
      creditedAs: 'Erik Spalding',
    },
  ] satisfies PressMention[],

  /**
   * Rendered directly under the "Investments" heading. Beyond being accurate,
   * this sentence guarantees the FR-5 separation: no founder wording may appear
   * within 100 characters of "AdEspresso" anywhere in rendered site content.
   */
  investmentsLede:
    'Minority stakes in companies Erik has backed with his own capital. He holds no operating or executive role at any of them.',

  principles: ['Action generates information.', 'Simple is better.'],
} as const;

/** `sameAs` for JSON-LD: profile URLs plus Wikidata once the QID exists. */
export function sameAs(): string[] {
  const urls = ERIK.profiles.map((p) => p.url);
  if (ERIK.wikidataQid) urls.push(`https://www.wikidata.org/wiki/${ERIK.wikidataQid}`);
  return urls;
}

const ventures: readonly Venture[] = ERIK.ventures;
/** OnePet and its brands render nested; the other operating ventures follow them. */
export const onePet = ventures.find((v) => v.name === ERIK.worksFor.name)!;
export const onePetBrands = ventures.filter((v) => v.onePetBrand);
export const otherOperatingVentures = ventures.filter(
  (v) => v.kind === 'operating' && v !== onePet && !v.onePetBrand,
);
export const acquisitions = ERIK.ventures.filter((v) => v.kind === 'acquired');
export const investments = ERIK.ventures.filter((v) => v.kind === 'investment');
