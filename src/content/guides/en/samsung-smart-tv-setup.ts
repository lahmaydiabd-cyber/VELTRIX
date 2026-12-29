import type { GuideArticleContent } from '../types';

export const article: GuideArticleContent = {
  keyTakeaways: [
    'Samsung Smart TVs run Tizen OS, which uses the Samsung Apps store rather than Google Play or Android APKs.',
    'Compatible Smart TV players listed in VELTRIX onboarding include IBO Player, Hot Player, SmartOne IPTV, Smart IPTV (store availability varies), and Set IPTV (store availability varies).',
    'Most Smart TV IPTV players use a device identifier (MAC address or Device Key) and are independent third-party software separate from your IPTV subscription.',
    'Do not post your TV’s MAC address, device key, or playlist links in public forums; share activation details only with trusted support or the developer’s official portal.',
  ],
  sections: [
    {
      id: 'how-samsung-tizen-works',
      heading: 'How IPTV Works on Samsung Tizen TVs',
      paragraphs: [
        'Modern Samsung Smart TVs run Samsung’s Tizen operating system. Because Tizen is not Android, you cannot install Android APK files directly onto the TV. Instead, you install a Tizen-compatible IPTV player from the Samsung Apps store (Smart Hub) and connect your IPTV subscription inside that player.',
        'Keep the distinction clear before you start: the player app provides the menu interface on your Samsung remote, while your VELTRIX subscription provides access through your playlist or activation details. VELTRIX does not sell third-party player apps.',
      ],
    },
    {
      id: 'compatible-samsung-players',
      heading: 'Compatible IPTV Players (Store Availability Notes)',
      paragraphs: [
        'Regional Samsung Apps stores periodically rename, update, or remove media-parser applications depending on local marketplace rules. The table below lists the Smart TV players included in VELTRIX’s device configuration and what to expect when searching.',
      ],
      table: {
        caption: 'Samsung Smart TV (Tizen) IPTV players covered by VELTRIX onboarding',
        headers: ['Player App', 'Store & Naming Notes', 'Activation Model'],
        rows: [
          [
            'IBO Player',
            'Available in many regional Samsung Apps stores; sometimes listed under variations such as IBO Player Pro or IB Player Pro.',
            'MAC address / Device Key upload via developer portal; typically offers a short trial before developer activation.',
          ],
          [
            'Hot Player',
            'Available directly in supported Samsung Apps regions (sometimes listed as Hot IPTV).',
            'Device ID / MAC activation via the developer’s official website.',
          ],
          [
            'SmartOne IPTV',
            'Listed in the Samsung Apps store across many supported Tizen generations.',
            'MAC address setup on the developer’s official portal after any trial period.',
          ],
          [
            'Smart IPTV',
            'Store availability varies significantly by country and TV model year.',
            'Third-party developer activation tied to the TV’s MAC address.',
          ],
          [
            'Set IPTV',
            'Store availability varies by region and Tizen version.',
            'Third-party developer activation tied to the TV’s MAC address.',
          ],
        ],
      },
      callout: {
        tone: 'info',
        title: 'About third-party player trials and activation fees',
        body: 'Many Smart TV players offer a limited trial window (such as 7 days) before asking for a separate activation fee paid directly on the player developer’s website. That fee is independent of your VELTRIX IPTV subscription.',
      },
    },
    {
      id: 'installing-player-samsung',
      heading: 'Installing a Player From Samsung Apps',
      paragraphs: [
        'Once you know which player you want to try, installing it through Samsung’s built-in store keeps everything straightforward and avoids unsafe third-party downloads.',
      ],
      steps: [
        {
          title: 'Open Smart Hub and go to Apps',
          detail:
            'Press the Home button on your Samsung remote, select Apps, and make sure you are signed in to your Samsung account.',
        },
        {
          title: 'Search for your preferred player',
          detail:
            'Use the magnifying glass icon to search for IBO Player, Hot Player, or SmartOne IPTV. If one app does not appear in your country’s store, try the next compatible option.',
        },
        {
          title: 'Install and launch the application',
          detail:
            'Select Install, wait for the download to complete, and launch the app. Optionally select Add to Home so the shortcut sits on your main TV bar.',
        },
        {
          title: 'Check TV firmware updates if needed',
          detail:
            'If a player fails to launch or buffers unexpectedly on an older TV, open Settings → Support → Software Update to make sure Tizen is up to date.',
        },
      ],
    },
    {
      id: 'finding-device-id',
      heading: 'Finding Your Player’s Device Identifier or MAC Address',
      paragraphs: [
        'When you open a Smart TV IPTV player for the first time, it usually displays an identifier screen rather than a standard username and password form. This identifier allows you (or your setup portal) to attach your playlist without typing a long URL using a TV remote.',
      ],
      bullets: [
        'Write down the displayed MAC address (a sequence of letters and numbers separated by colons) or Device ID exactly as shown on screen.',
        'If the player shows a separate Device Key or passcode alongside the MAC address, note that down as well so you can access its official management portal.',
        'Never post photos of your MAC address or Device Key online—anyone with both could alter or overwrite your playlist.',
        'On the VELTRIX website, we intentionally never ask you to submit MAC addresses or passwords through our web form. Setup guidance continues privately on WhatsApp once you request an order.',
      ],
    },
    {
      id: 'loading-playlist-safely',
      heading: 'Loading Your Playlist and Refreshing Channels',
      paragraphs: [
        'After connecting your playlist details through your player’s official activation portal (or entering Xtream Codes details directly if supported by the app version), restart the TV app so it downloads the latest channel list and program guide.',
      ],
      steps: [
        {
          title: 'Close and reopen the player',
          detail:
            'Hold the Back/Return button or switch to another app and back, then reopen the player to trigger a fresh playlist load.',
        },
        {
          title: 'Reload playlist inside app settings',
          detail:
            'Most Smart TV players include a Reload List or Refresh option in their settings menu if new categories do not appear right away.',
        },
        {
          title: 'Prefer wired Ethernet when practical',
          detail:
            'Because wall-mounted TVs often sit flush against drywall or metal brackets, Wi-Fi reception can be weaker than expected. Connecting an Ethernet cable directly to the back of the TV helps stabilize playback.',
        },
      ],
    },
    {
      id: 'missing-apps-troubleshooting',
      heading: 'Troubleshooting Missing Apps in the Samsung Store',
      paragraphs: [
        'Samsung’s app catalog differs by TV model year and account region. If you search for an IPTV player and receive zero results, consider these practical options:',
      ],
      bullets: [
        'Check alternate app names (for example, searching "IB Player" or "Hot IPTV") if the developer adjusted the store title.',
        'Verify your TV’s model year: very old pre-Tizen Samsung TVs (Orsay platform) may no longer receive compatible player updates.',
        'Consider pairing your Samsung TV with an HDMI streaming stick or Android TV box—devices like Amazon Fire TV Stick or Android TV give you access to a broader range of dedicated player interfaces while keeping your existing TV screen.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Can I install TiviMate directly on a Samsung Smart TV?',
      answer:
        'No. TiviMate is built for Android TV and Google TV devices (and compatible Fire OS hardware). Samsung Smart TVs run Tizen OS, so you should use a Tizen-compatible player such as IBO Player, Hot Player, or SmartOne IPTV—or connect an Android TV box or Fire TV Stick via HDMI.',
    },
    {
      question: 'Why does my Samsung TV player ask for an activation fee after a week?',
      answer:
        'Many Smart TV player apps are sold independently on a trial-then-activate model. That payment goes strictly to the third-party app developer and is separate from your VELTRIX IPTV subscription.',
    },
    {
      question: 'Should I enter my MAC address on the VELTRIX checkout page?',
      answer:
        'No. Our web form does not collect MAC addresses, device keys, passwords, or private playlist credentials. We only note your TV brand and preferred player so our support team can guide you privately on WhatsApp.',
    },
  ],
  internalLinks: [
    {
      type: 'guide',
      guideId: 'lg-smart-tv-setup',
      label: 'LG Smart TV (webOS) Setup Guide',
      description: 'Compare Smart TV setup steps and player availability on LG webOS.',
    },
    {
      type: 'guide',
      guideId: 'fire-tv-stick-setup',
      label: 'Fire TV Stick Setup Guide',
      description: 'Explore using an HDMI streaming stick if your TV store limits player choices.',
    },
    {
      type: 'page',
      page: 'devices',
      label: 'IPTV Compatible Devices',
      description: 'Check every device family and player option supported by VELTRIX.',
    },
    {
      type: 'page',
      page: 'contact',
      label: 'Contact Support on WhatsApp',
      description: 'Ask our team which player works best for your exact Samsung model.',
    },
  ],
};
