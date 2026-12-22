import {
  breakResumeDate,
  formatDateLong,
  formatDateWithOrdinal,
  getEarliestStartDate,
} from './utils/functions.ts'
import {
  BatchConfig,
  DanceEnum,
  DayEnum,
  LevelEnum,
  LocationEnum,
  PhaseEnum,
} from './utils/types.ts'

const metaEnv = (import.meta as unknown as { env?: Record<string, string> })?.env

export const imageKitUrl =
  metaEnv?.VITE_IMAGEKIT_URL ||
  (typeof process !== 'undefined' ? process.env?.VITE_IMAGEKIT_URL : '') ||
  'https://ik.imagekit.io/gavin/di'

export const hygraphEndpoint =
  metaEnv?.VITE_HYGRAPH_ENDPOINT ||
  (typeof process !== 'undefined' ? process.env?.HYGRAPH_ENDPOINT : '') ||
  'https://ap-south-1.cdn.hygraph.com/content/cmuv1k7800xn206wcfvc98h4f/master'

export const BLOG_POSTS_PER_PAGE = 9
export const startYear = 2006
export const currentYear = new Date().getFullYear()
export const yearsOfExperience = currentYear - startYear

// ─── Phase Configuration ───────────────────────────────────────

// Phases:
// - BATCHES_ANNOUNCED: `nextBatch` is announced but hasn't started. /schedule
//   shows only the promoted batch (nextBatch, or currentBatch if none).
// - BATCH_ONGOING: `currentBatch` is running. /schedule shows currentBatch,
//   plus nextBatch if one is set.
// - BREAK: no batches shown. Set `breakReason` (e.g. 'Christmas') and
//   `breakResumeDate` in src/utils/functions.ts for the break messages.
//
// When the Jan-Feb 2027 batches start (4 Jan): move `nextBatch` into
// `currentBatch`, set `nextBatch` to null, and set phase to BATCH_ONGOING.

export const phase: PhaseEnum = PhaseEnum.BATCHES_ANNOUNCED

/** Why we're on break, shown in break-phase messages. Set to '' for a generic break. */
export const breakReason = ''
/** e.g. "Christmas break", or "brief break" when no reason is set */
export const breakName = breakReason ? `${breakReason} break` : 'brief break'

// Independent visibility controls
export const showDialog = true
export const showUpcomingClasses = true
export const showUpcomingClassesTitle = false

// ─── Batch Data Types ──────────────────────────────────────────

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🎯 EDIT BELOW WHEN BATCHES CHANGE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const currentBatch: BatchConfig | null = {
  month1: 'December',
  month2: '',
  year: 2026,
  seasonDescription:
    'Step into the wedding and Christmas season with our exciting crash course sessions, perfect for beginners and dancers looking to sharpen their skills!',
  locations: [
    {
      location: LocationEnum.MARGAO,
      dance: DanceEnum.CRASH_COURSE,
      day: [DayEnum.SUNDAY],
      time: '10:30 AM - 1:00 PM',
      level: [LevelEnum.BEGINNER],
      startDate: '2026-11-15',
    },
    {
      location: LocationEnum.FATORDA,
      dance: DanceEnum.CRASH_COURSE,
      day: [DayEnum.SUNDAY],
      time: '7:00 PM - 9:00 PM',
      level: [LevelEnum.BEGINNER],
      startDate: '2026-11-15',
    },
  ],
}

export const nextBatch: BatchConfig | null = {
  month1: 'Jan',
  month2: 'Feb',
  year: 2027,
  seasonDescription:
    'Start the new year on the dance floor with our new Rumba, Bachata and Salsa batches, open to beginners!',
  locations: [
    {
      location: LocationEnum.PORVORIM,
      dance: DanceEnum.RUMBA,
      day: [DayEnum.TUESDAY, DayEnum.FRIDAY],
      time: '7:00 PM - 9:00 PM',
      level: [LevelEnum.BEGINNER, LevelEnum.INTERMEDIATE],
      startDate: '2027-01-05',
    },
    {
      location: LocationEnum.VASCO,
      dance: DanceEnum.BACHATA,
      day: [DayEnum.WEDNESDAY, DayEnum.SATURDAY],
      time: '7:00 PM - 9:00 PM',
      level: [LevelEnum.BEGINNER, LevelEnum.INTERMEDIATE],
      startDate: '2027-01-06',
    },
    {
      location: LocationEnum.FATORDA,
      dance: DanceEnum.SALSA,
      day: [DayEnum.MONDAY, DayEnum.THURSDAY],
      time: '7:00 PM - 9:00 PM',
      level: [LevelEnum.BEGINNER, LevelEnum.INTERMEDIATE],
      startDate: '2027-01-04',
    },
  ],
}

/** Posters shown in the upcoming classes section, in order (ImageKit paths) */
export const posters: string[] = [
  '/posters/2027/jan-porvorim.jpg',
  '/posters/2027/jan-vasco.jpg',
  '/posters/2027/jan-fatorda.jpg',
]

/** The batch to promote in popups and CTAs */
export const promotedBatch: BatchConfig = nextBatch ?? currentBatch

/** e.g. "August 5th" — used in CTA descriptions */
export const promotedBatchStartDate = formatDateWithOrdinal(getEarliestStartDate(promotedBatch))

/** e.g. "August 5, 2026" — used in full date displays */
export const promotedBatchStartDateLong = formatDateLong(getEarliestStartDate(promotedBatch))

/** Formatted resume date for the BREAK phase */
export const breakResumeDateDisplay = breakResumeDate ? formatDateLong(breakResumeDate) : null

// ─── Phase Config ──────────────────────────────────────────────

export const phaseConfig = {
  [PhaseEnum.BATCH_ONGOING]: {
    label: 'Classes Running',
    showSchedule: showDialog,
    showUpcomingClasses,
    showPopup: showDialog,

    // CTA Section
    cta: {
      heading: 'Ready to take your first step?',
      description:
        "Join Goa's most prestigious dance academy today. Whether you're a beginner or an advanced dancer, we have the perfect class for you.",
      primaryButton: { text: 'Call Now', href: 'tel:+919823014397' },
      secondaryButton: { text: 'View Schedule', href: '/schedule' },
    },

    // Hero Section
    hero: {
      primaryButton: { text: 'View Schedule', href: '/schedule' },
      secondaryButton: { text: 'Call to Join', href: 'tel:+919823014397' },
    },

    // Upcoming Classes Section
    upcomingClasses: {
      title: 'Ongoing',
      title2: 'Classes',
      description: null as string | null,
    },

    // Popup
    popup: {
      header: 'Upcoming Classes',
      tableLabel: "What's New This Season",
      buttonText: 'Check Full Schedule',
    },
  },

  [PhaseEnum.BATCHES_ANNOUNCED]: {
    label: 'Enrollments Open',
    showSchedule: showDialog,
    showUpcomingClasses,
    showPopup: showDialog,

    // CTA Section
    cta: {
      heading: 'Join our next batch and start dancing!',
      description: `Enroll in our new batch starting ${promotedBatchStartDate}. Limited spots available—secure your seat today!`,
      primaryButton: { text: 'Call Now', href: 'tel:+919823014397' },
      secondaryButton: { text: 'Enroll Now', href: '/schedule' },
    },

    // Hero Section
    hero: {
      primaryButton: { text: 'Enroll Now', href: '/schedule' },
      secondaryButton: { text: 'Call to Join', href: 'tel:+919823014397' },
    },

    // Upcoming Classes Section
    upcomingClasses: {
      title: 'Upcoming',
      title2: 'Classes',
      description: `Secure your spot in our new batch starting ${promotedBatchStartDate}`,
    },

    // Popup
    popup: {
      header: 'Upcoming Classes',
      tableLabel: "What's New This Season",
      buttonText: 'Check Full Schedule',
    },
  },

  [PhaseEnum.BREAK]: {
    label: 'Break Between Batches',
    showSchedule: showDialog,
    showUpcomingClasses: false,
    showPopup: false,

    // CTA Section
    cta: {
      heading: 'Classes resume soon. Save your spot!',
      description: `We're taking a ${breakName}, but our new batch is coming. Register now to reserve your spot.`,
      primaryButton: { text: 'Call to Register', href: 'tel:+919823014397' },
      secondaryButton: { text: 'Learn More', href: '/forms' },
    },

    // Hero Section
    hero: {
      primaryButton: { text: 'Call to Register', href: 'tel:+919823014397' },
      secondaryButton: { text: 'Learn More', href: '/forms' },
    },

    // Upcoming Classes Section
    upcomingClasses: {
      title: null as string | null,
      title2: null as string | null,
      description: null as string | null,
    },

    // Popup (hidden during break)
    popup: {
      header: '',
      tableLabel: '',
      buttonText: '',
    },
  },
}
