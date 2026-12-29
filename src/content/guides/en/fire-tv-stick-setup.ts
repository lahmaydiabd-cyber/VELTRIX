import type { GuideArticleContent } from '../types';

export const article: GuideArticleContent = {
  keyTakeaways: [
    'An IPTV player app and an IPTV subscription are separate: the app is the interface, while the subscription supplies playlist or login credentials.',
    'Compatible Fire TV players supported in VELTRIX onboarding include IPTV Smarters Pro, TiviMate (where compatible on Fire OS), and Hot Player (where available).',
    'App availability on the Amazon Appstore varies by region and store policy. TiviMate is listed on Google Play for Android/Google TV, not natively in the Amazon Appstore.',
    'Always download apps only from official app stores or the developer’s official website, and test with a stable connection before selecting a longer subscription.',
  ],
  sections: [
    {
      id: 'what-you-need',
      heading: 'What You Need Before Starting',
      paragraphs: [
        'Setting up IPTV on an Amazon Fire TV Stick takes only a few minutes once your hardware, network connection, and preferred player app are ready. Before changing any settings on your stick, confirm that you have the essentials in place so you do not run into avoidable errors halfway through.',
        'Remember that VELTRIX provides IPTV subscriptions and guided setup assistance rather than selling or maintaining third-party player apps. You install the player directly on your Fire TV Stick, then load the subscription details provided after activation.',
      ],
      bullets: [
        'An Amazon Fire TV Stick connected to your television over HDMI and powered by its wall adapter (avoid powering it solely from an underpowered TV USB port if it restarts under load).',
        'A stable broadband Wi-Fi connection (5 GHz is generally steadier near the router) or an Ethernet adapter if your TV sits far from the router.',
        'Your Amazon account signed in on the device so you can access the Amazon Appstore and manage app updates.',
        'Enough free internal storage (at least 500 MB free helps avoid failed installs and sluggish menus).',
        'Your IPTV subscription credentials (M3U URL or Xtream Codes details) ready to enter once your chosen player is open.',
      ],
    },
    {
      id: 'check-model-storage',
      heading: 'Checking Your Fire TV Stick Model and Storage',
      paragraphs: [
        'Amazon sells several generations of Fire TV Stick, and available storage or operating system behavior can differ between older and newer models. Checking your device details takes less than a minute and helps you pick an app that runs smoothly.',
      ],
      steps: [
        {
          title: 'Open Fire TV Settings',
          detail:
            'From the Fire TV home screen, move to the gear icon on the right side of the top navigation bar and select Settings.',
        },
        {
          title: 'Check software updates and device details',
          detail:
            'Open My Fire TV → About to confirm your Fire TV Stick model and current OS version. Selecting Check for Updates keeps system libraries and network drivers current.',
        },
        {
          title: 'Review available storage',
          detail:
            'Go to Settings → Applications → Manage Installed Applications to see free internal space. Clear cache or remove unused streaming apps if free space is tight.',
        },
      ],
    },
    {
      id: 'choosing-fire-tv-player',
      heading: 'Choosing a Compatible IPTV Player on Fire TV',
      paragraphs: [
        'Several IPTV player apps are commonly used on Fire TV Stick hardware. Store availability changes over time because app marketplaces periodically adjust policies around media-parser applications, so check what is officially listed in your region first.',
      ],
      table: {
        caption: 'Fire TV Stick IPTV players covered by VELTRIX onboarding',
        headers: ['Player App', 'Typical Availability Notes', 'Best Fit'],
        rows: [
          [
            'IPTV Smarters Pro',
            'Amazon Appstore availability varies by region and store policy; often installed directly from the developer’s official website on Fire OS.',
            'Familiar menu layout with straightforward M3U and Xtream Codes login options.',
          ],
          [
            'TiviMate',
            'Not natively listed in the Amazon Appstore. Officially on Google Play for Android TV/Google TV; Fire OS compatibility requires manual APK installation from official sources where supported.',
            'Remote-friendly TV guide layout designed specifically for living-room screens.',
          ],
          [
            'Hot Player',
            'Available where supported by your regional store or developer distribution.',
            'Lightweight Smart TV-style interface across multiple living-room devices.',
          ],
        ],
      },
      callout: {
        tone: 'warning',
        title: 'Stick to official sources and verify Fire OS behavior',
        body: 'Only download player software from the official Amazon Appstore or the app developer’s own website. Avoid random APK mirrors, unverified shortcodes, or pre-modified apps. Also note that newer Fire TV software or hardware platforms may restrict sideloading apps from outside the official store.',
      },
    },
    {
      id: 'connecting-playlist',
      heading: 'Connecting Your Playlist or Activation Details',
      paragraphs: [
        'Once your chosen player is installed and launches cleanly, you are ready to connect your IPTV subscription. Most players ask for one of two standard input methods: Xtream Codes login details or an M3U playlist link. Some Smart TV-style players (such as Hot Player) may alternatively use a device identifier displayed inside the app.',
      ],
      steps: [
        {
          title: 'Launch your IPTV player app',
          detail:
            'Open the player from Your Apps & Channels and grant any standard prompt required for local storage or network access.',
        },
        {
          title: 'Select your playlist format',
          detail:
            'Choose Xtream Codes API / Login with Username & Password if your provider supplied a server URL, username, and password, or choose M3U Playlist URL if you received a playlist link.',
        },
        {
          title: 'Type credentials carefully',
          detail:
            'On-screen keyboards often auto-capitalize the first letter or insert trailing spaces after punctuation. Double-check uppercase vs. lowercase letters, numbers, and symbols like http:// or https://.',
        },
        {
          title: 'Wait for the initial sync to finish',
          detail:
            'Allow the app to load your categories and program guide (EPG) before backing out of the screen. Large playlists may take a minute or two on the first load.',
        },
        {
          title: 'Pin the app for quick access',
          detail:
            'Return to the Fire TV app grid, highlight your player, press the Menu button (three horizontal lines) on the remote, and move it to the front of your home row.',
        },
      ],
    },
    {
      id: 'common-setup-issues',
      heading: 'Common Setup Issues and Quick Checks',
      paragraphs: [
        'Most first-time setup issues on a Fire TV Stick trace back to a typo, low storage, or an unstable Wi-Fi signal rather than broken hardware. Work through these quick checks before reinstalling anything.',
      ],
      bullets: [
        'Playlist fails to load: Check your credentials character by character for accidental spaces, capital letters, or swapped characters (such as 0 vs. O or l vs. 1).',
        'App closes or freezes during menu navigation: Restart the Fire TV Stick via Settings → My Fire TV → Restart, then clear the player’s cache in Manage Installed Applications.',
        'Frequent buffering on Wi-Fi: Move closer to the router, switch from 2.4 GHz to 5 GHz Wi-Fi if available, or connect via a wired Ethernet adapter.',
        'No audio or black screen on a specific item: Try toggling between hardware and software video decoding inside the player’s playback settings.',
        'Cannot find a player in the Amazon Appstore: Store listings depend on country and marketplace policies. Choose an alternative compatible player or contact VELTRIX support for guidance on your specific model.',
      ],
    },
    {
      id: 'next-steps',
      heading: 'Next Steps With VELTRIX',
      paragraphs: [
        'If you already have a Fire TV Stick and want to test compatibility before committing to a longer period, you can select a 24-hour test or a fixed-term 1, 3, 6, or 12-month subscription with no automatic renewal. During the guided order flow, tell us your Fire TV model and preferred player (or choose Need assistance) so our support team can reply directly on WhatsApp.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does VELTRIX include a paid IPTV player app inside the subscription?',
      answer:
        'No. Third-party IPTV player applications are developed and licensed independently. Some players are free, while others offer a trial period followed by their own separate activation fee paid directly to the developer.',
    },
    {
      question: 'Why can’t I find TiviMate in the Amazon Appstore on my Fire TV Stick?',
      answer:
        'TiviMate is officially distributed on Google Play for Android TV and Google TV devices and is not natively listed in the Amazon Appstore. On compatible Fire OS devices, users install it directly from the developer’s official APK release.',
    },
    {
      question: 'Should I test on a 24-hour plan before choosing a 12-month subscription?',
      answer:
        'If you are using a new Fire TV Stick or setting up an IPTV player for the first time, starting with a 24-hour test lets you confirm playback, remote navigation, and Wi-Fi stability on your own setup first.',
    },
  ],
  internalLinks: [
    {
      type: 'page',
      page: 'devices',
      label: 'IPTV Compatible Devices',
      description: 'Review every TV, streaming stick, box, phone, and computer supported by VELTRIX.',
    },
    {
      type: 'page',
      page: 'how-it-works',
      label: 'How IPTV Setup Works',
      description: 'Follow the five-step ordering and WhatsApp onboarding process.',
    },
    {
      type: 'page',
      page: 'plans',
      label: 'IPTV Subscription Plans',
      description: 'Compare 24-hour test, 1, 3, 6, and 12-month fixed terms with no auto-renewal.',
    },
    {
      type: 'guide',
      guideId: 'compatible-devices-guide',
      label: 'Compatible Devices Overview',
      description: 'Compare Fire TV Stick alongside Samsung TV, LG TV, Android TV, Apple, and desktop.',
    },
  ],
};
