/**
 * ============================================================================
 * SHARVIL & SAYLI — Central Event Configuration
 * ============================================================================
 * Edit all engagement details, venue address, messages, social links,
 * and photo paths in this single file.
 */

const envVenueName = import.meta.env.VITE_VENUE_NAME?.trim() || '';
const envVenueAddress = import.meta.env.VITE_VENUE_ADDRESS?.trim() || '';
const envMapsUrl = import.meta.env.VITE_GOOGLE_MAPS_URL?.trim() || '';

export const eventConfig = {
  // ---- Couple Details ----
  couple: {
    groomName: 'SHARVIL',
    brideName: 'SAYLI',
    displayEnglish: 'SHARVIL & SAYLI',
    displayEnglishUpper: 'SHARVIL & SAYLI',
    displayMarathi: 'शर्विल & सायली',
    monogram: 'S&S',
    blessingMarathi: '|| श्री गणेशाय नमः ||',
    heroSubtitleMarathi: 'आमच्या आयुष्यातील नव्या पर्वाची सुरुवात...',
    heroTagline: 'A celebration of love, family & forever.',
    ceremonyTitleMarathi: 'साखरपुडा सोहळा',
    ceremonyTitleEnglish: 'Engagement Ceremony',
    envelopeInviteLine: "You're Invited!",
    envelopeMessage:
      'With the blessings of our elders and the warmth of our families, we joyfully invite you to celebrate the beginning of our forever.',
  },

  // ---- Date & Time (India Standard Time — Asia/Kolkata) ----
  schedule: {
    displayDate: '27 DECEMBER 2026',
    displayDateShort: '27 December 2026',
    displayTime: '4:00 PM onwards',
    displayDay: 'Sunday',
    isoDateTimeIST: '2026-12-27T16:00:00+05:30',
    timezone: 'Asia/Kolkata',
    timezoneLabel: 'IST',
  },

  // ---- Venue & Google Maps Configuration ----
  venue: {
    areaLabel: 'Andheri (East), Mumbai 400093',
    venueName: envVenueName || 'शिवशक्ती वेल्फेअर असोसिएशन',
    exactStreetAddress:
      envVenueAddress ||
      'गणु नारायण चाळ, श्री साई मंदिर जवळ, जिजामाता मार्ग, पंप हाऊस, अंधेरी (पूर्व), मुं- ०९३',
    fullMapsQuery:
      'शिवशक्ती वेल्फेअर असोसिएशन गणु नारायण चाळ, श्री साई मंदिर जवळ, जिजामाता मार्ग, पंप हाऊस, अंधेरी (पूर्व), मुं- ०९३',
    customGoogleMapsUrl: envMapsUrl,
  },

  // ---- Our Story Section ----
  story: {
    headingMarathi: 'आमची गोष्ट',
    headingEnglish: 'Our Story',
    intro:
      'Two hearts, one beautiful journey... From friendship to love, and now towards forever. Together, we dream, we grow, and we celebrate this special bond with you!',
    milestones: [
      {
        title: 'First Chapter',
        description: 'A chance introduction that turned into hours of easy conversation and genuine smiles.',
      },
      {
        title: 'Growing Together',
        description: 'Countless shared dreams, laughter, and discovering home in one another.',
      },
      {
        title: 'Two Families, One Bond',
        description: 'United by elders’ blessings, warmth, and the timeless joy of a new beginning.',
      },
    ],
    photos: [
      {
        src: '/images/temporary/story-sunset.jpg',
        alt: 'Sharvil and Sayli enjoying a golden sunset overlooking Sahyadri hills',
        caption: 'Towards forever',
      },
      {
        src: '/images/temporary/story-hands.jpg',
        alt: 'Close-up of couple holding hands during traditional engagement',
        caption: 'Hand in hand',
      },
    ],
  },

  // ---- Marathi Traditions Section ----
  traditions: {
    headingMarathi: 'मराठमोळा साज',
    headingEnglish: 'Marathi Traditions',
    subtitle: 'A blend of rich traditions and heartfelt celebrations.',
    bannerImage: '/images/temporary/gallery-lights.jpg',
    bannerAlt: 'Warm heritage courtyard glowing with golden fairy lights and marigold garlands',
    items: [
      {
        id: 'haldi',
        titleMarathi: 'हळदी सोहळा',
        titleEnglish: 'Haldi Ceremony',
        description:
          'Golden turmeric, fragrant marigold petals, and laughter fill the air as blessings of prosperity and radiant warmth are gently applied to the bride and groom.',
        image: '/images/temporary/gallery-rangoli.jpg',
        objectPosition: 'center center',
        tag: 'Blessings & Radiance',
        ritualTime: 'Morning Auspicious Hour',
      },
      {
        id: 'mangalasnan',
        titleMarathi: 'मंगळस्नान',
        titleEnglish: 'Mangala Snan',
        description:
          'A sacred ceremonial bath with sandalwood, rose water, and herbs accompanied by auspicious songs, symbolizing purity before beginning a blessed new chapter.',
        image: '/images/temporary/tradition-mangalasnan.jpg',
        objectPosition: 'center center',
        tag: 'Sacred Purification',
        ritualTime: 'Traditional Wada Ritual',
      },
      {
        id: 'sakharpuda',
        titleMarathi: 'साखरपुडा',
        titleEnglish: 'Sakharpuda',
        description:
          'The formal engagement ceremony where families exchange sugar packets (sakharpuda), sarees, gifts, and rings—sweetly sealing the promise of togetherness.',
        image: '/images/temporary/story-hands.jpg',
        objectPosition: 'center center',
        tag: 'The Promise',
        ritualTime: '27 Dec 2026 • 4:00 PM IST',
      },
      {
        id: 'attire',
        titleMarathi: 'पारंपारिक वेशभूषा',
        titleEnglish: 'Traditional Attire',
        description:
          'Royal Paithani & Nauvari silk draped in jewel tones, pearl Maharashtrian nath, Kolhapuri saaj, green glass bangles, and embroidered cream kurta.',
        image: '/images/couple/hero-couple.jpg',
        objectPosition: 'center 20%',
        tag: 'Peshwai Grace',
        ritualTime: 'Royal Silk & Gold Zari',
      },
      {
        id: 'customs',
        titleMarathi: 'मराठी लग्न परंपरा',
        titleEnglish: 'Marathi Wedding Customs',
        description:
          'From dhol-tasha rhythms and mango-leaf torans to the glowing brass samai and floral rangoli, every custom honors heritage, gratitude, and joy.',
        image: '/images/temporary/gallery-lights.jpg',
        objectPosition: 'center 35%',
        tag: 'Timeless Heritage',
        ritualTime: 'Celebration & Blessings',
      },
    ],
  },

  // ---- Photo Gallery ----
  gallery: {
    headingMarathi: 'आठवणींचा खजिना',
    headingEnglish: 'Memories',
    subtitle: 'A curated glimpse into moments of warmth, tradition, and togetherness.',
    images: [
      {
        id: 'mem-1',
        src: '/images/temporary/story-hands.jpg',
        alt: 'Traditional Maharashtrian engagement hands holding gently',
        caption: 'Promise of Togetherness',
        category: 'Sakharpuda',
        featured: true,
      },
      {
        id: 'mem-2',
        src: '/images/temporary/gallery-rangoli.jpg',
        alt: 'Traditional marigold and rose floral rangoli with glowing brass diyas',
        caption: 'Colors of Auspiciousness',
        category: 'Tradition',
        featured: true,
      },
      {
        id: 'mem-3',
        src: '/images/couple/memory-3.jpg',
        alt: 'Sharvil and Sayli smiling together in traditional Maharashtrian attire',
        caption: 'Together in Tradition',
        category: 'Couple',
        objectPosition: 'center 20%',
        featured: true,
      },
      {
        id: 'mem-4',
        src: '/images/couple/memory-4.jpg',
        alt: 'Sharvil and Sayli during KandePohe Program',
        caption: 'KandePohe Program',
        category: 'Sakharpuda',
        objectPosition: 'center 25%',
        featured: false,
      },
      {
        id: 'mem-5',
        src: '/images/couple/hero-couple.jpg',
        alt: 'Sharvil and Sayli holding bouquet in traditional attire',
        caption: 'SHARVIL & SAYLI',
        category: 'Couple',
        objectPosition: 'center 20%',
        featured: false,
      },
      {
        id: 'mem-6',
        src: '/images/temporary/story-sunset.jpg',
        alt: 'Couple seated overlooking misty Sahyadri mountains at sunset',
        caption: 'Sahyadri Sunset',
        category: 'Our Story',
        featured: false,
      },
    ],
  },

  // ---- Hero Image (Real Couple Photograph) ----
  hero: {
    coupleImage: '/images/couple/hero-couple.jpg',
    coupleImageAlt: 'Sharvil and Sayli smiling together in traditional Maharashtrian attire',
  },

  // ---- Footer & Social Links ----
  footer: {
    quoteMarathi: 'तुमची उपस्थिती हीच आमच्यासाठी अनमोल भेट!',
    quoteEnglish: 'Your presence is the greatest gift to us.',
    social: {
      instagram: '',
      whatsapp: '',
    },
  },
};

/**
 * Dynamically builds the Google Maps directions URL for the confirmed venue address.
 */
export function getVenueMapsInfo() {
  const { venueName, exactStreetAddress, fullMapsQuery, customGoogleMapsUrl } = eventConfig.venue;

  if (customGoogleMapsUrl) {
    return {
      url: customGoogleMapsUrl,
      isExact: true,
      displayTitle: venueName,
      displayAddress: exactStreetAddress,
      buttonLabel: 'View on Google Maps',
    };
  }

  const query = fullMapsQuery || [venueName, exactStreetAddress].filter(Boolean).join(', ');

  return {
    url: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`,
    isExact: true,
    displayTitle: venueName,
    displayAddress: exactStreetAddress,
    buttonLabel: 'View on Google Maps',
  };
}
