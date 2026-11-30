export interface LayoutCopy {
  nav: {
    brand: string;
    menuOpen: string;
    menuClose: string;
    skipToContent: string;
  };
  menu: {
    workNumber: string;
    workLabel: string;
    aboutNumber: string;
    aboutLabel: string;
    contactNumber: string;
    contactLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
    linkedinLabel: string;
    closeLabel: string;
  };
  footer: {
    line1: string;
    location: string;
    legal: string;
    privacyLabel: string;
    copyEmail: string;
  };
  toggles: {
    theme: {
      dark: string;
      light: string;
    };
    motion: {
      full: string;
      reduced: string;
    };
  };
  toast: {
    emailCopied: string;
  };
  notFound: {
    title: string;
    homeButton: string;
  };
  clock: {
    city: string;
  };
}

export const layoutCopy: LayoutCopy = {
  nav: {
    brand: "Dax Soni",
    menuOpen: "Menu",
    menuClose: "Close",
    skipToContent: "Skip to content",
  },
  menu: {
    workNumber: "01",
    workLabel: "Work",
    aboutNumber: "02",
    aboutLabel: "About",
    contactNumber: "03",
    contactLabel: "Contact",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
    linkedinLabel: "LinkedIn",
    closeLabel: "Close",
  },
  footer: {
    line1: "Dax Soni. Founder of Vertex360.",
    location: "Ahmedabad, India",
    legal: "© 2026 Dax Soni.",
    privacyLabel: "Privacy",
    copyEmail: "Copy email",
  },
  toggles: {
    theme: {
      dark: "Dark",
      light: "Light",
    },
    motion: {
      full: "Full motion",
      reduced: "Reduced motion",
    },
  },
  toast: {
    emailCopied: "Email copied",
  },
  notFound: {
    title: "This page doesn't exist.",
    homeButton: "Go to the home page",
  },
  clock: {
    city: "Ahmedabad",
  },
};
