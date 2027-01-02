// The settings of the website. Change a value here, then run: npm run build
export const SITE = {
  // 1. The address of the site, without a slash at the end. SITE_URL=https://... npm run pack does the same without editing.
  siteUrl: (process.env.SITE_URL || 'https://dailyreasoning.app').replace(/\/+$/, ''),
  // 2. Set to true on the day the app is live on Google Play. Every main button then goes to the Play listing.
  playLive: false,
  // 3. The email address for help. While it is empty, no address is shown anywhere.
  supportEmail: '',

  name: 'DailyReasoning',
  developer: 'MRAPPS',
  packageId: 'com.mrapps.mindfinity',
  tagline: 'Reason better, every day.',
  // Put a real person here only if that person agrees to be named. Empty means "the DailyReasoning team".
  authorName: '',
  updatedDate: '2027-01-02',
  updatedLabel: '2 January 2027',
  copyrightYear: '2027',
  // Cloudflare Pages, Netlify and Vercel serve /about for about.html. Set to false for a plain file host.
  cleanUrls: true
};
SITE.author = SITE.authorName || 'The DailyReasoning team';
