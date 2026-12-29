import type { GuideArticleContent } from '../types';

export const article: GuideArticleContent = {
  keyTakeaways: [
    'VELTRIX works across six primary device families: Samsung Smart TV (Tizen), LG Smart TV (webOS), Android TV / Google TV, Amazon Fire TV Stick, Apple devices, and Windows/Mac computers.',
    'You do not need to buy new hardware to start if you already own a recent Smart TV, phone, tablet, or computer—check compatible players for your existing screen first.',
    'Dedicated streaming hardware (such as Android TV boxes or Fire TV Sticks) generally offers more player choice and longer app support than older built-in Smart TV platforms.',
    'Player applications are always independent third-party software; check regional store availability before paying for any third-party app activation.',
  ],
  sections: [
    {
      id: 'how-hardware-affects-usability',
      heading: 'How Device Hardware Affects IPTV Usability',
      paragraphs: [
        'Choosing an IPTV compatible device comes down to three practical factors: the operating system’s player selection, available memory and processing speed for smooth menu scrolling, and network connectivity (Wi-Fi vs. wired Ethernet).',
        'Every device family below is supported by VELTRIX’s onboarding configuration. Before ordering, decide which screen you watch most often and confirm which compatible player app fits that platform.',
      ],
      table: {
        caption: 'Device families and compatible IPTV players supported in VELTRIX onboarding',
        headers: ['Device Family', 'Compatible Players', 'Setup Style'],
        rows: [
          [
            'Samsung Smart TV (Tizen)',
            'IBO Player, Hot Player, SmartOne IPTV, Smart IPTV*, Set IPTV*',
            'Direct Smart Hub app; typically MAC / Device Key setup.',
          ],
          [
            'LG Smart TV (webOS)',
            'IBO Player, Hot Player, SmartOne IPTV, Smart IPTV*, Set IPTV*',
            'Direct LG Content Store app; typically MAC / Device Key setup.',
          ],
          [
            'Android TV / Google TV',
            'TiviMate, IPTV Smarters Pro, XCIPTV, OTT Navigator',
            'Google Play / Android TV interface; M3U or Xtream Codes.',
          ],
          [
            'Amazon Fire TV Stick',
            'TiviMate†, IPTV Smarters Pro, Hot Player‡',
            'HDMI streaming stick; Appstore or official developer APK where compatible.',
          ],
          [
            'Apple TV, iPhone & iPad',
            'Smarters Player Lite, GSE Smart IPTV, IPTVX‡',
            'Apple App Store apps; M3U or Xtream Codes.',
          ],
          [
            'Windows & Mac',
            'VLC Media Player, IPTV Smarters Pro, Kodi',
            'Desktop player software; ideal for desks, travel, or secondary screens.',
          ],
        ],
      },
      callout: {
        tone: 'info',
        title: 'Legend for availability qualifiers',
        body: '* Store availability varies by country and TV model year. † Compatibility depends on Fire OS version and manual installation from official sources where supported. ‡ Available where supported by your regional app store.',
      },
    },
    {
      id: 'smart-tvs',
      heading: 'Smart TVs (Samsung Tizen & LG webOS)',
      paragraphs: [
        'Using your built-in Smart TV is the simplest way to avoid extra HDMI boxes and remotes. Samsung (Tizen) and LG (webOS) both support popular Smart TV IPTV players such as IBO Player, Hot Player, and SmartOne IPTV directly through their official app stores in many regions.',
        'The main trade-offs are smaller app catalogs compared to Android TV, occasional regional store removals, and less internal memory on older TVs. If you want detailed walkthroughs, see our dedicated Samsung and LG guides linked below.',
      ],
    },
    {
      id: 'streaming-sticks-android-tv',
      heading: 'Streaming Sticks and Android TV Boxes',
      paragraphs: [
        'If your television is a few years old—or if you simply prefer faster menu navigation and broader app choice—plugging an Android TV box, Google TV device, or Amazon Fire TV Stick into an HDMI port is often the cleanest upgrade.',
      ],
      bullets: [
        'Android TV / Google TV: Broadest player selection through Google Play, including TiviMate, IPTV Smarters Pro, XCIPTV, and OTT Navigator.',
        'Amazon Fire TV Stick: Compact and portable for living rooms or travel. Supports IPTV Smarters Pro, Hot Player (where available), and TiviMate on compatible Fire OS versions.',
        'Tip: Leave at least 500 MB of free storage on sticks and boxes so program guides and updates never stall.',
      ],
    },
    {
      id: 'apple-devices',
      heading: 'Apple TV, iPhone, and iPad',
      paragraphs: [
        'Apple’s App Store ecosystem supports clean, reliable media players for iOS, iPadOS, and tvOS. In VELTRIX onboarding, common Apple player choices include Smarters Player Lite, GSE Smart IPTV, and IPTVX (where available in your regional store).',
        'Apple TV pairs especially well with wired Ethernet if you prefer a minimal living-room setup, while iPhone and iPad make convenient secondary screens when testing playlist credentials or watching away from your main TV.',
      ],
    },
    {
      id: 'windows-and-mac',
      heading: 'Windows and Mac Desktop Setup',
      paragraphs: [
        'Desktop and laptop computers are straightforward to configure and useful for testing playback before setting up a living-room television. Standard compatible players include VLC Media Player (lightweight and free for direct M3U playback), IPTV Smarters Pro, and Kodi.',
        'Because computers typically have far more memory and CPU headroom than Smart TVs, they also help quickly isolate whether a playback issue comes from your home network or a specific TV app.',
      ],
    },
    {
      id: 'choosing-your-device',
      heading: 'Quick Checklist for Choosing Your Device',
      paragraphs: [
        'Use this simple checklist before installing an app or choosing your VELTRIX subscription term:',
      ],
      steps: [
        {
          title: 'Start with what you already own',
          detail:
            'If you already have a modern Samsung TV, LG TV, Android TV, Fire TV Stick, Apple device, or laptop, test playback there before buying new hardware.',
        },
        {
          title: 'Check player availability first',
          detail:
            'Confirm your preferred player appears in your device’s official store (or official developer site) in your country before paying any third-party app activation.',
        },
        {
          title: 'Prioritize network stability over specs',
          detail:
            'A mid-range device connected over wired Ethernet or strong 5 GHz Wi-Fi usually gives a smoother experience than expensive hardware on a weak Wi-Fi signal.',
        },
        {
          title: 'Verify setup with a short test period',
          detail:
            'Choosing a 24-hour test lets you confirm remote navigation, interface comfort, and network performance on your actual device.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Which device is easiest for beginners?',
      answer:
        'If you already own a recent Samsung or LG Smart TV with a compatible player in the store, that avoids extra cables and remotes. If your TV store lacks options or feels slow, an Android TV / Google TV device with TiviMate or IPTV Smarters Pro is usually the easiest upgrade.',
    },
    {
      question: 'Can I test my setup on a laptop or phone before configuring my TV?',
      answer:
        'Yes. Using a player such as VLC on Windows/Mac or Smarters Player Lite on iOS helps verify that your network and subscription credentials work cleanly before spending time setting up a living-room television.',
    },
    {
      question: 'Do I have to tell VELTRIX which device I use when ordering?',
      answer:
        'Yes—during our guided order flow you pick your device family and optional player (or select Need assistance) so support can share matching setup guidance on WhatsApp.',
    },
  ],
  internalLinks: [
    {
      type: 'guide',
      guideId: 'fire-tv-stick-setup',
      label: 'Fire TV Stick IPTV Setup Guide',
      description: 'Step-by-step instructions for preparing and configuring Amazon Fire TV Stick.',
    },
    {
      type: 'guide',
      guideId: 'samsung-smart-tv-setup',
      label: 'Samsung Smart TV Setup Guide',
      description: 'Learn Tizen app store notes, device identifiers, and playlist tips.',
    },
    {
      type: 'guide',
      guideId: 'lg-smart-tv-setup',
      label: 'LG Smart TV (webOS) Setup Guide',
      description: 'Check webOS compatibility, LG Content Store apps, and cache tips.',
    },
    {
      type: 'page',
      page: 'plans',
      label: 'Explore IPTV Subscription Plans',
      description: 'Compare fixed-term subscriptions in EUR, USD, GBP, or SEK with no auto-renewal.',
    },
  ],
};
