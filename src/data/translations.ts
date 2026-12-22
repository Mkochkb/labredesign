import { Language } from './inventory';

export interface Translations {
  metaTitle: string;
  nav: {
    equipment: string;
    spaces: string;
    contact: string;
    parentLink: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    ctaEquipment: string;
    ctaSpaces: string;
    statCategoriesLabel: string;
    statItemsLabel: string;
    statVenuesLabel: string;
    statCityLabel: string;
  };
  equipment: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchClear: string;
    allCategories: string;
    formatItemCount: (count: number) => string;
    technicianBadge: string;
    technicianTooltip: string;
    inquireButton: string;
    photoSlotLabel: string;
    showingResults: (shown: number, total: number) => string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
  };
  spaces: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    areaLabel: string;
    capacityLabel: string;
    locationLabel: string;
    idealForLabel: string;
    ctaCall: string;
    ctaTalk: string;
    collaborationNote: string;
  };
  contact: {
    sectionIndex: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    emailLabel: string;
    locationLabel: string;
    parentOrgLabel: string;
    visitParent: string;
  };
  footer: {
    tagline: string;
    copyright: string;
  };
  modal: {
    equipmentBadge: string;
    eventBadge: string;
    equipmentTitle: string;
    eventTitle: string;
    selectedLabel: string;
    technicianNotice: string;
    nameLabel: string;
    namePlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    datesLabel: string;
    datesPlaceholder: string;
    notesLabel: string;
    notesPlaceholderEquipment: string;
    notesPlaceholderEvent: string;
    openEmailClient: string;
    copySummary: string;
    copied: string;
    orCallDirectly: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  sl: {
    metaTitle: 'KIBLA2LAB — Oprema in kulturni prostori | KID KIBLA Maribor',
    nav: {
      equipment: 'Oprema',
      spaces: 'Prostori',
      contact: 'Kontakt',
      parentLink: 'kibla.org',
      toggleThemeLight: 'Preklopi na svetli način',
      toggleThemeDark: 'Preklopi na temni način',
      openMenu: 'Odpri meni',
      closeMenu: 'Zapri meni',
    },
    hero: {
      eyebrow: 'KID KIBLA // MARIBOR — UMETNIŠKO-TEHNOLOŠKI LABORATORIJ',
      headlineLine1: 'Produkcija, 3D/AV oprema',
      headlineLine2: 'in prostori za dogodke.',
      subheadline:
        'KIBLA2LAB povezuje sodobno umetnost, raziskave in tehnologijo. Odkrijte našo profesionalno opremo za 3D skeniranje, video, zvok in projekcijo ali pa skupaj z nami zasnujte dogodek v prostorih KIBLA in KIBLA PORTAL.',
      ctaEquipment: 'Prebrskaj opremo',
      ctaSpaces: 'Organiziraj dogodek',
      statCategoriesLabel: 'Kategorij opreme',
      statItemsLabel: 'Enot v katalogu',
      statVenuesLabel: 'Kulturni prizorišči',
      statCityLabel: 'Maribor, SI',
    },
    equipment: {
      sectionIndex: '01 // KATALOG OPREME',
      title: 'Tehnična in produkcijska oprema',
      subtitle:
        'Preglejte nabor 3D, video, prikazovalne, zvočne in svetlobne opreme v laboratoriju KIBLA2LAB. Za razpoložljivost in tehnično podporo nam pošljite povpraševanje.',
      searchPlaceholder: 'Išči po imenu, znamki, kategoriji ali ključni besedi (npr. Leica, Canon, 65", XLR)...',
      searchClear: 'Počisti iskanje',
      allCategories: 'Vsa oprema',
      formatItemCount: (count) => {
        const mod100 = count % 100;
        if (mod100 === 1) return `${count} enota`;
        if (mod100 === 2) return `${count} enoti`;
        if (mod100 === 3 || mod100 === 4) return `${count} enote`;
        return `${count} enot`;
      },
      technicianBadge: 'Samo s tehnikom',
      technicianTooltip: 'Ta oprema je na voljo izključno ob prisotnosti in upravljanju tehnika KIBLA2LAB.',
      inquireButton: 'Povpraševanje',
      photoSlotLabel: 'Fotografija v pripravi',
      showingResults: (shown, total) => `Prikazanih ${shown} od ${total} enot opreme`,
      emptyTitle: 'Ni najdene opreme',
      emptyDescription: 'Noben kos opreme ne ustreza trenutnemu iskanju ali izbrani kategoriji.',
      resetFilters: 'Ponastavi filtre',
    },
    spaces: {
      sectionIndex: '02 // PROSTORI ZA DOGODKE',
      eyebrow: 'SODELOVANJE IN GOSTOVANJE',
      title: 'Organizirajte dogodek pri nas',
      subtitle:
        'Pokličite nas in skupaj ustvarimo dogodek. Od intimnih pogovorov, delavnic in projekcij do mednarodnih konferenc, festivalov in velikih razstav — pomagamo vam uresničiti vašo idejo s prostorom in tehnično podporo.',
      areaLabel: 'Površina',
      capacityLabel: 'Kapaciteta',
      locationLabel: 'Lokacija',
      idealForLabel: 'Primerno za',
      ctaCall: 'Pokličite nas',
      ctaTalk: 'Dogovorimo se za dogodek',
      collaborationNote:
        'Vsak dogodek zasnujemo v dialogu — skupaj uskladimo prostorsko postavitev, tehnično opremo in programsko izvedbo.',
    },
    contact: {
      sectionIndex: '03 // KONTAKT',
      title: 'Stopite v stik z ekipo KIBLA2LAB',
      subtitle:
        'Imate vprašanje glede opreme, tehnične podpore ali sodelovanja pri dogodku? Pokličite nas ali nam pišite.',
      phoneLabel: 'Telefon',
      emailLabel: 'E-pošta',
      locationLabel: 'Lokaciji v Mariboru',
      parentOrgLabel: 'Matična organizacija',
      visitParent: 'Obišči kibla.org',
    },
    footer: {
      tagline: 'Multimedijski, umetniško-tehnološki in produkcijski laboratorij KID KIBLA.',
      copyright: '© KIBLA2LAB / KID KIBLA Maribor. Vse pravice pridržane.',
    },
    modal: {
      equipmentBadge: 'POVPRAŠEVANJE ZA OPREMO',
      eventBadge: 'POGOVOR O DOGODKU',
      equipmentTitle: 'Pošljite povpraševanje',
      eventTitle: 'Dogovorimo se za dogodek',
      selectedLabel: 'Izbrano',
      technicianNotice:
        'Opomba: Ta oprema je na voljo izključno s tehnikom KIBLA2LAB, ki poskrbi za strokovno upravljanje.',
      nameLabel: 'Vaše ime',
      namePlaceholder: 'Ime in priimek',
      orgLabel: 'Organizacija / projekt (neobvezno)',
      orgPlaceholder: 'Društvo, zavod, studio ali projekt',
      datesLabel: 'Želeni termin',
      datesPlaceholder: 'npr. 15.–17. oktober 2026',
      notesLabel: 'Kratek opis potreb',
      notesPlaceholderEquipment: 'Opišite namen uporabe, dodatne zahteve ali vprašanja...',
      notesPlaceholderEvent: 'Opišite vrsto dogodka, okvirno število obiskovalcev in želeno tehnično podporo...',
      openEmailClient: 'Odpri v e-pošti',
      copySummary: 'Kopiraj povzetek',
      copied: 'Kopirano!',
      orCallDirectly: 'Ali nas pokličite neposredno:',
      close: 'Zapri',
    },
  },
  en: {
    metaTitle: 'KIBLA2LAB — Equipment & Cultural Spaces | KIBLA Maribor',
    nav: {
      equipment: 'Equipment',
      spaces: 'Spaces',
      contact: 'Contact',
      parentLink: 'kibla.org',
      toggleThemeLight: 'Switch to light mode',
      toggleThemeDark: 'Switch to dark mode',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'KIBLA // MARIBOR — ART-TECH & PRODUCTION LAB',
      headlineLine1: 'Art-tech production,',
      headlineLine2: 'AV/3D gear & event spaces.',
      subheadline:
        'KIBLA2LAB bridges contemporary art, research, and technology. Explore our professional 3D scanning, video, audio, and projection inventory—or collaborate with us to host your next cultural or tech event at KIBLA and KIBLA PORTAL.',
      ctaEquipment: 'Browse Equipment',
      ctaSpaces: 'Host an Event',
      statCategoriesLabel: 'Gear Categories',
      statItemsLabel: 'Catalog Items',
      statVenuesLabel: 'Cultural Venues',
      statCityLabel: 'Maribor, SI',
    },
    equipment: {
      sectionIndex: '01 // EQUIPMENT CATALOG',
      title: 'Technical & Production Inventory',
      subtitle:
        'Browse our 3D spatial, camera, display, audio, and lighting gear available through KIBLA2LAB. Send a quick inquiry to discuss availability and technical support.',
      searchPlaceholder: 'Search by name, brand, category, or keyword (e.g. Leica, Canon, 65", XLR)...',
      searchClear: 'Clear search',
      allCategories: 'All Equipment',
      formatItemCount: (count) => (count === 1 ? '1 item' : `${count} items`),
      technicianBadge: 'With Technician Only',
      technicianTooltip: 'This specialized equipment is operated exclusively by a KIBLA2LAB technician.',
      inquireButton: 'Inquire',
      photoSlotLabel: 'Photo slot',
      showingResults: (shown, total) => `Showing ${shown} of ${total} items`,
      emptyTitle: 'No equipment found',
      emptyDescription: 'No inventory items match your current search query or selected category.',
      resetFilters: 'Reset filters',
    },
    spaces: {
      sectionIndex: '02 // EVENT SPACES',
      eyebrow: 'COLLABORATE & HOST',
      title: 'Host Your Event With Us',
      subtitle:
        'Call us to bring your event to life. From intimate artist talks, workshops, and screenings to conferences, festivals, and large-scale exhibitions—we partner with you on space and technical production.',
      areaLabel: 'Floor Area',
      capacityLabel: 'Capacity',
      locationLabel: 'Location',
      idealForLabel: 'Ideal For',
      ctaCall: 'Call Us',
      ctaTalk: "Let's Talk About Your Event",
      collaborationNote:
        'Every event is shaped through conversation—we work alongside you on spatial layout, AV production, and curation.',
    },
    contact: {
      sectionIndex: '03 // CONTACT',
      title: 'Get in touch with KIBLA2LAB',
      subtitle:
        'Questions about specialized equipment, technical production, or hosting an event in Maribor? Reach out by phone or email.',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      locationLabel: 'Maribor Locations',
      parentOrgLabel: 'Parent Organization',
      visitParent: 'Visit kibla.org',
    },
    footer: {
      tagline: 'Multimedia, art-technology, and production laboratory of KIBLA (Association for Culture and Education).',
      copyright: '© KIBLA2LAB / KIBLA Maribor. All rights reserved.',
    },
    modal: {
      equipmentBadge: 'EQUIPMENT INQUIRY',
      eventBadge: 'EVENT COLLABORATION',
      equipmentTitle: 'Send an Inquiry',
      eventTitle: "Let's Talk About Your Event",
      selectedLabel: 'Selected',
      technicianNotice:
        'Note: This specialized item is available exclusively with a KIBLA2LAB technician who handles setup and operation.',
      nameLabel: 'Your name',
      namePlaceholder: 'Full name',
      orgLabel: 'Organization / project (optional)',
      orgPlaceholder: 'Association, studio, institution, or project',
      datesLabel: 'Preferred dates',
      datesPlaceholder: 'e.g. Oct 15–17, 2026',
      notesLabel: 'Brief overview',
      notesPlaceholderEquipment: 'Share how you plan to use this gear, technical needs, or any questions...',
      notesPlaceholderEvent: 'Tell us about your event format, approximate attendance, and AV/technical needs...',
      openEmailClient: 'Open in Email',
      copySummary: 'Copy Summary',
      copied: 'Copied!',
      orCallDirectly: 'Or call us directly:',
      close: 'Close',
    },
  },
};
