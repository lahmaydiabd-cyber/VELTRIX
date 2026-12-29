import type {
  DeviceOptionId,
  Locale,
  PageSlug,
  PaymentMethodId,
  PlanId,
  PlayerAvailabilityQualifier,
  PlayerOptionId,
} from '../config/site';

export interface PageSeo {
  title: string;
  description: string;
  keywords: string;
  breadcrumbLabel: string;
}

export interface FeatureItem {
  number: string;
  title: string;
  description: string;
}

export interface DeviceShowcaseItem {
  id: string;
  name: string;
  platforms: string;
  description: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface Dictionary {
  locale: Locale;
  languageNameEnglish: string;
  languageNameNative: string;
  brand: {
    name: string;
    tagline: string;
    copyright: string;
    licensedNote: string;
  };
  nav: {
    home: string;
    plans: string;
    devices: string;
    howItWorks: string;
    faq: string;
    guides: string;
    contact: string;
    getStarted: string;
    languageLabel: string;
    menuOpen: string;
    menuClose: string;
  };
  seo: Record<PageSlug, PageSeo>;
  hero: {
    kicker: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    visualAlt: string;
    trustPoints: string[];
    stats: {
      value: string;
      label: string;
      detail: string;
    }[];
  };
  features: {
    kicker: string;
    title: string;
    subtitle: string;
    items: FeatureItem[];
  };
  showcase: {
    kicker: string;
    title: string;
    subtitle: string;
    allCategoriesLabel: string;
    trendingMoviesTitle: string;
    trendingMoviesSubtitle: string;
    popularSeriesTitle: string;
    popularSeriesSubtitle: string;
    categoriesTitle: string;
    scrollLeftLabel: string;
    scrollRightLabel: string;
    clearFilterLabel: string;
    categories: {
      id: 'action' | 'drama' | 'scifi' | 'thriller' | 'comedy' | 'documentary';
      label: string;
      subtitle: string;
    }[];
    movies: {
      id: string;
      title: string;
      categoryId: 'action' | 'drama' | 'scifi' | 'thriller' | 'comedy' | 'documentary';
      genreLabel: string;
      year: string;
      format: string;
      imageKey: 'eclipse' | 'midnight' | 'velvet' | 'detour' | 'polar';
    }[];
    series: {
      id: string;
      title: string;
      categoryId: 'action' | 'drama' | 'scifi' | 'thriller' | 'comedy' | 'documentary';
      genreLabel: string;
      seasons: string;
      format: string;
      imageKey: 'chronicle' | 'abyss' | 'orbital' | 'citadel' | 'harbor';
    }[];
  };
  experience: {
    kicker: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    highlights: {
      id: string;
      title: string;
      description: string;
    }[];
  };
  supportSection: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaButton: string;
    secondaryLinkLabel: string;
    imageAlt: string;
    bulletPoints: string[];
    hoursLabel: string;
    languagesValue: string;
  };
  plans: {
    kicker: string;
    title: string;
    subtitle: string;
    currencyLabel: string;
    eurOption: string;
    usdOption: string;
    noAutoConvertNote: string;
    currencySourceNote: string;
    basePriceLabel: string;
    autoDetectedHint: string;
    rateFallbackNote: string;
    recommendedLabel: string;
    testPlanBadge: string;
    testPlanLabel: string;
    oneTimePeriodNote: string;
    selectPlanCta: string;
    selectedPlanCta: string;
    relatedLinks?: {
      devices: string;
      howItWorks: string;
      faq: string;
    };
    planDetails: Record<
      PlanId,
      {
        name: string;
        durationLabel: string;
        summary: string;
        highlights: string[];
      }
    >;
  };
  orderForm: {
    sectionTitle: string;
    sectionSubtitle: string;
    continueToDeviceButton: string;
    selectPlanFirstHint: string;
    changePlanLabel: string;
    selectedPlanPrefix: string;
    stepIndicator: string; // e.g. "Step {current} of {total}"
    steps: {
      plan: string;
      deviceAndPlayer: string;
      customer: string;
      payment: string;
      confirmation: string;
    };
    step1: {
      question: string;
      helper: string;
      deviceModelLabel: string;
      deviceModelPlaceholder: string;
      devices: Record<DeviceOptionId, string>;
      backButton: string;
      nextButton: string;
    };
    step2: {
      question: string;
      helperForDevice: string;
      alreadyHavePlayer: string;
      alreadyHavePlayerHelper: string;
      options: Record<PlayerOptionId, string>;
      qualifiers: Record<PlayerAvailabilityQualifier, string>;
      customPlayerLabel: string;
      customPlayerPlaceholder: string;
      assistanceNoticeTitle: string;
      assistanceNoticeBody: string;
      noAutoInstallNote: string;
      backButton: string;
      nextButton: string;
    };
    step3: {
      title: string;
      subtitle: string;
      summaryHeading: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      countryLabel: string;
      countryPlaceholder: string;
      whatsappLabel: string;
      whatsappPlaceholder: string;
      whatsappHint: string;
      emailLabel: string;
      emailPlaceholder: string;
      securityNote: string;
      backButton: string;
      nextButton: string;
    };
    payment: {
      title: string;
      subtitle: string;
      summaryHeading: string;
      methods: Record<
        PaymentMethodId,
        {
          label: string;
          description: string;
          badge: string;
        }
      >;
      noPaymentNoticeTitle: string;
      noPaymentNoticeBody: string;
      backButton: string;
      nextButton: string;
    };
    step4: {
      title: string;
      subtitle: string;
      labels: {
        subscription: string;
        duration: string;
        device: string;
        deviceModel: string;
        player: string;
        playerNeedsGuidance: string;
        paymentMethod: string;
        customerName: string;
        country: string;
        whatsapp: string;
        email: string;
        notProvided: string;
        language: string;
        currency: string;
        totalPrice: string;
      };
      editButton: string;
      consentLabel: string;
      whatsappNote: string;
      submitButton: string;
      openedBannerTitle: string;
      openedBannerBody: string;
      copyMessageButton: string;
      copiedButton: string;
      openAgainButton: string;
    };
    validation: {
      selectDevice: string;
      selectPlayerChoice: string;
      enterPlayerName: string;
      fullNameRequired: string;
      fullNameMinLength: string;
      countryRequired: string;
      whatsappRequired: string;
      whatsappInvalid: string;
      emailInvalid: string;
      selectPaymentMethod: string;
      consentRequired: string;
    };
  };
  devicesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    howItWorksLinkLabel?: string;
    imageAlt: string;
    items: DeviceShowcaseItem[];
  };
  howItWorksSection: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    steps: HowItWorksStep[];
  };
  faqSection: {
    kicker: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    items: FaqItem[];
  };
  contactPage: {
    kicker: string;
    title: string;
    subtitle: string;
    directWhatsappTitle: string;
    directWhatsappBody: string;
    directWhatsappButton: string;
    hoursLabel: string;
    emailLabel: string;
    languagesLabel: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    countryLabel: string;
    topicLabel: string;
    topicOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    consentLabel: string;
    submitButton: string;
    openedNotice: string;
  };
  legal: {
    lastUpdated: string;
    privacy: {
      kicker: string;
      title: string;
      intro: string;
      sections: LegalSection[];
    };
    terms: {
      kicker: string;
      title: string;
      intro: string;
      sections: LegalSection[];
    };
  };
  guidesPage: {
    kicker: string;
    title: string;
    subtitle: string;
    allCategoriesLabel: string;
    categories: Record<'setup' | 'devices' | 'basics' | 'players' | 'troubleshooting' | 'plans', string>;
    readGuideCta: string;
    minReadSuffix: string;
    publishedLabel: string;
    updatedLabel: string;
    tocHeading: string;
    keyTakeawaysHeading: string;
    faqHeading: string;
    helpfulLinksHeading: string;
    relatedGuidesHeading: string;
    backToGuidesLabel: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
    emptyTitle: string;
    emptyBody: string;
    englishAvailableLabel: string;
    loadingLabel: string;
    notFoundTitle: string;
    notFoundBody: string;
    playerDisclaimer: string;
  };
  footer: {
    navigationHeading: string;
    languagesHeading: string;
    legalHeading: string;
    contactHeading: string;
    whatsappLabel: string;
    privacyPolicy: string;
    termsConditions: string;
    marketsServed: string;
  };
}
