import type { GuideArticleContent } from '../types';

export const article: GuideArticleContent = {
  keyTakeaways: [
    'LG Smart TVs run webOS, so you install compatible player apps directly from the LG Content Store rather than using Android APKs.',
    'Supported Smart TV players in VELTRIX onboarding include IBO Player, Hot Player, SmartOne IPTV, Smart IPTV (store availability varies), and Set IPTV (store availability varies).',
    'Smart TV player apps are independent third-party software and often require a separate developer activation after a short trial.',
    'Keeping webOS updated and connecting via Ethernet when possible helps reduce playback hiccups and app crashes.',
  ],
  sections: [
    {
      id: 'lg-webos-compatibility',
      heading: 'Compatibility Requirements for LG webOS',
      paragraphs: [
        'LG Smart TVs run webOS, a clean living-room operating system with its own LG Content Store. Rather than sideloading external files, you search for a compatible media/IPTV player directly inside the TV’s official store.',
        'Most supported Smart TV IPTV players target modern webOS versions (typically webOS 3.0 and newer, found on 2016+ models). Exact availability depends on your country, TV model year, and current LG Content Store policies.',
      ],
      bullets: [
        'Confirm your TV is connected to the internet via Wi-Fi or wired Ethernet.',
        'Ensure your LG account is signed in if required to download apps from the LG Content Store.',
        'Keep in mind that third-party player apps provide the interface only; your VELTRIX IPTV subscription is separate.',
      ],
    },
    {
      id: 'available-lg-players',
      heading: 'Available Smart TV IPTV Players',
      paragraphs: [
        'The same Smart TV player family used on Samsung Tizen is widely used on LG webOS, giving you familiar layout and remote-control navigation.',
      ],
      table: {
        caption: 'LG Smart TV (webOS) IPTV players covered by VELTRIX onboarding',
        headers: ['Player App', 'LG Content Store Notes', 'What to Know'],
        rows: [
          [
            'IBO Player',
            'Listed in the LG Content Store on supported webOS models; regional availability can vary.',
            'Supports playlist upload via MAC / Device Key on the developer’s official website.',
          ],
          [
            'Hot Player',
            'Often listed as Hot IPTV or HotPlayer in supported LG Content Store regions.',
            'Simple layout designed for standard LG remotes and Magic Remote pointers.',
          ],
          [
            'SmartOne IPTV',
            'Widely available in the LG Content Store for supported webOS versions.',
            'Uses a MAC-based activation model after any developer trial window.',
          ],
          [
            'Smart IPTV',
            'Availability varies by country and webOS version.',
            'Independent third-party player tied to the TV’s MAC address.',
          ],
          [
            'Set IPTV',
            'Availability varies by country and webOS version.',
            'Independent third-party player tied to the TV’s MAC address.',
          ],
        ],
      },
      callout: {
        tone: 'info',
        title: 'Store listings can change without notice',
        body: 'Because LG reviews media apps periodically, a player available in one country may not appear in another. If your preferred app is not listed, try one of the other compatible players above or use an external streaming stick over HDMI.',
      },
    },
    {
      id: 'activating-configuring',
      heading: 'Installing, Activating, and Configuring Your Player',
      paragraphs: [
        'Installing and setting up a player on LG webOS follows a straightforward sequence using your LG Magic Remote or standard directional remote.',
      ],
      steps: [
        {
          title: 'Open the LG Content Store',
          detail:
            'Press the Home button on your LG remote, navigate to the Apps / LG Content Store tile, and select the Search icon.',
        },
        {
          title: 'Download your chosen IPTV player',
          detail:
            'Search for IBO Player, Hot Player, or SmartOne IPTV. Select Install and wait until the app appears on your webOS launcher bar.',
        },
        {
          title: 'Note your device identifier',
          detail:
            'Open the player and note the MAC address or Device ID shown on screen (keep this private and never post it publicly).',
        },
        {
          title: 'Attach your playlist details',
          detail:
            'Upload your M3U URL or Xtream Codes credentials through the player developer’s official portal (or directly inside the app if the player offers an in-app login screen).',
        },
        {
          title: 'Restart the app to sync content',
          detail:
            'Exit the player cleanly and reopen it so categories and program guide data load completely before testing playback.',
        },
      ],
    },
    {
      id: 'updating-webos-cache',
      heading: 'Updating webOS and Clearing Temporary Memory',
      paragraphs: [
        'Smart TVs have less memory than dedicated streaming boxes or computers, so background apps can occasionally slow down menu scrolling or cause sudden exits.',
      ],
      bullets: [
        'Check for firmware updates under Settings → All Settings → Support → Software Update.',
        'Fully power-cycle the TV occasionally (unplug for 30 seconds, then plug back in) to clear temporary memory.',
        'Close unused apps running in the background and remove apps you no longer use to keep storage free.',
        'Switch to a wired Ethernet connection if your TV sits behind a thick wall or far from your router.',
      ],
    },
    {
      id: 'when-to-contact-support',
      heading: 'When to Contact Support',
      paragraphs: [
        'If your LG TV is an older model that no longer displays compatible apps in the LG Content Store, or if a playlist loads slowly even after restarting the TV and router, reach out directly with your LG model code (found under Support → TV Information) and the player app you installed. That helps us give you accurate next steps right away.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can I install Android APK files on an LG webOS TV?',
      answer:
        'No. LG Smart TVs run webOS, not Android. Use a compatible webOS player from the LG Content Store, or connect an HDMI device like a Fire TV Stick or Android TV box if you want Android-based players such as TiviMate.',
    },
    {
      question: 'Why does the LG Magic Remote pointer work better in some players than others?',
      answer:
        'Each third-party player builds its own user interface. Some optimize primarily for directional arrow keys, while others also handle point-and-click cleanly. If pointing feels finicky, use the arrow keys and center OK wheel on the remote.',
    },
    {
      question: 'Are third-party LG player activation fees included in VELTRIX plans?',
      answer:
        'No. VELTRIX provides IPTV subscriptions and setup guidance. Any trial expiry or activation fee requested by a third-party player app goes directly to that app’s developer.',
    },
  ],
  internalLinks: [
    {
      type: 'guide',
      guideId: 'samsung-smart-tv-setup',
      label: 'Samsung Smart TV (Tizen) Guide',
      description: 'See how Smart TV IPTV player setup compares on Samsung Tizen TVs.',
    },
    {
      type: 'guide',
      guideId: 'compatible-devices-guide',
      label: 'IPTV Compatible Devices Guide',
      description: 'Compare Smart TVs against Fire TV Stick, Android TV, Apple, and computers.',
    },
    {
      type: 'page',
      page: 'plans',
      label: 'View IPTV Subscription Plans',
      description: 'Check fixed-duration plans from a 24-hour test to 12 months with no auto-renewal.',
    },
    {
      type: 'page',
      page: 'faq',
      label: 'IPTV FAQ',
      description: 'Read answers to common setup, compatibility, and support questions.',
    },
  ],
};
