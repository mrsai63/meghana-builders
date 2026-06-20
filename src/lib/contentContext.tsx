import React, { createContext, useContext, useState, useEffect } from "react";
import { database } from "./firebase";
import { ref, onValue, set } from "firebase/database";
import * as staticContent from "./content";

// Define shape of content
export interface SiteContent {
  company: typeof staticContent.company & { logo?: string; favicon?: string };
  hero: typeof staticContent.hero & { backgroundType?: 'image' | 'video'; videoUrl?: string };
  stats: typeof staticContent.stats;
  about: typeof staticContent.about;
  chairman: typeof staticContent.chairman;
  projects: typeof staticContent.projects;
  services: typeof staticContent.services;
  testimonials: typeof staticContent.testimonials;
  whyUs: typeof staticContent.whyUs;
  nav: typeof staticContent.nav;
  servicesPage: typeof staticContent.servicesPage;
  workflow: typeof staticContent.workflow;
  projectsPage: typeof staticContent.projectsPage;
  currentProjects: typeof staticContent.currentProjects;
  flagshipLandmark: typeof staticContent.flagshipLandmark;
  projectLiterature: typeof staticContent.projectLiterature;
  contactPage: typeof staticContent.contactPage;
  faqs: typeof staticContent.faqs;
  cta: typeof staticContent.cta;
  whyUsPage: typeof staticContent.whyUsPage;
  projectsShowcase: typeof staticContent.projectsShowcase;
  testimonialsPage: typeof staticContent.testimonialsPage;
  preloader: typeof staticContent.preloader;
  seo: typeof staticContent.seo;
  blogs: typeof staticContent.blogs;
  leaders: typeof staticContent.leaders;
  partners: typeof staticContent.partners;
  footer: typeof staticContent.footer;
}

export const defaultContent: SiteContent = {
  company: { ...staticContent.company, logo: "", favicon: "" },
  hero: { ...staticContent.hero, backgroundType: 'image', videoUrl: '' },
  stats: staticContent.stats,
  about: staticContent.about,
  chairman: staticContent.chairman,
  projects: staticContent.projects,
  services: staticContent.services,
  testimonials: staticContent.testimonials,
  whyUs: staticContent.whyUs,
  nav: staticContent.nav,
  servicesPage: staticContent.servicesPage,
  workflow: staticContent.workflow,
  projectsPage: staticContent.projectsPage,
  currentProjects: staticContent.currentProjects,
  flagshipLandmark: staticContent.flagshipLandmark,
  projectLiterature: staticContent.projectLiterature,
  contactPage: staticContent.contactPage,
  faqs: staticContent.faqs,
  cta: staticContent.cta,
  whyUsPage: staticContent.whyUsPage,
  projectsShowcase: staticContent.projectsShowcase,
  testimonialsPage: staticContent.testimonialsPage,
  preloader: staticContent.preloader,
  seo: staticContent.seo,
  blogs: staticContent.blogs,
  leaders: staticContent.leaders,
  partners: staticContent.partners,
  footer: staticContent.footer,
};

interface ContentContextType {
  content: SiteContent;
  loading: boolean;
  saveContent: (newContent: SiteContent) => Promise<void>;
  preloaderComplete: boolean;
  setPreloaderComplete: (val: boolean) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [loading, setLoading] = useState(true);
  const [preloaderComplete, setPreloaderComplete] = useState(false);

  useEffect(() => {
    const siteContentRef = ref(database, "siteContent");
    
    // Subscribe to real-time database updates
    const unsubscribe = onValue(siteContentRef, (snapshot) => {
      const dbData = snapshot.val();
      if (dbData) {
        // Deep merge with default fallback content to ensure new/missing fields don't cause crashes
        const merged: SiteContent = {
          company: { ...defaultContent.company, ...dbData.company },
          hero: { ...defaultContent.hero, ...dbData.hero },
          stats: dbData.stats ? [...dbData.stats] : defaultContent.stats,
          about: { 
            ...defaultContent.about, 
            ...dbData.about,
            pillars: dbData.about?.pillars ? [...dbData.about.pillars] : defaultContent.about.pillars,
            body: dbData.about?.body ? [...dbData.about.body] : defaultContent.about.body,
            aboutChairman: {
              ...defaultContent.about.aboutChairman,
              ...dbData.about?.aboutChairman,
              paragraphs: dbData.about?.aboutChairman?.paragraphs ? [...dbData.about.aboutChairman.paragraphs] : defaultContent.about.aboutChairman.paragraphs,
              values: dbData.about?.aboutChairman?.values ? [...dbData.about.aboutChairman.values] : defaultContent.about.aboutChairman.values,
            },
            philosophy: {
              ...defaultContent.about.philosophy,
              ...dbData.about?.philosophy,
              items: dbData.about?.philosophy?.items ? [...dbData.about.philosophy.items] : defaultContent.about.philosophy.items,
            },
            timeline: {
              ...defaultContent.about.timeline,
              ...dbData.about?.timeline,
              milestones: dbData.about?.timeline?.milestones ? [...dbData.about.timeline.milestones] : defaultContent.about.timeline.milestones,
            }
          },
          chairman: { ...defaultContent.chairman, ...dbData.chairman },
          projects: dbData.projects ? [...dbData.projects] : defaultContent.projects,
          services: dbData.services ? [...dbData.services] : defaultContent.services,
          testimonials: dbData.testimonials ? [...dbData.testimonials] : defaultContent.testimonials,
          whyUs: dbData.whyUs ? [...dbData.whyUs] : defaultContent.whyUs,
          nav: dbData.nav ? [...dbData.nav] : defaultContent.nav,
          servicesPage: { 
            ...defaultContent.servicesPage, 
            ...dbData.servicesPage,
            metrics: dbData.servicesPage?.metrics ? [...dbData.servicesPage.metrics] : defaultContent.servicesPage.metrics,
          },
          workflow: {
            ...defaultContent.workflow,
            ...dbData.workflow,
            steps: dbData.workflow?.steps ? [...dbData.workflow.steps] : defaultContent.workflow.steps,
          },
          projectsPage: { ...defaultContent.projectsPage, ...dbData.projectsPage },
          currentProjects: {
            ...defaultContent.currentProjects,
            ...dbData.currentProjects,
            items: dbData.currentProjects?.items ? [...dbData.currentProjects.items] : defaultContent.currentProjects.items,
          },
          flagshipLandmark: {
            ...defaultContent.flagshipLandmark,
            ...dbData.flagshipLandmark,
            metrics: dbData.flagshipLandmark?.metrics ? [...dbData.flagshipLandmark.metrics] : defaultContent.flagshipLandmark.metrics,
          },
          projectLiterature: {
            ...defaultContent.projectLiterature,
            ...dbData.projectLiterature,
            brochures: dbData.projectLiterature?.brochures ? [...dbData.projectLiterature.brochures] : defaultContent.projectLiterature.brochures,
          },
          contactPage: {
            ...defaultContent.contactPage,
            ...dbData.contactPage,
            cover: { ...defaultContent.contactPage.cover, ...dbData.contactPage?.cover },
          },
          faqs: {
            ...defaultContent.faqs,
            ...dbData.faqs,
            items: dbData.faqs?.items ? [...dbData.faqs.items] : defaultContent.faqs.items,
          },
          cta: { ...defaultContent.cta, ...dbData.cta },
          whyUsPage: { ...defaultContent.whyUsPage, ...dbData.whyUsPage },
          projectsShowcase: { ...defaultContent.projectsShowcase, ...dbData.projectsShowcase },
          testimonialsPage: { ...defaultContent.testimonialsPage, ...dbData.testimonialsPage },
          preloader: {
            ...defaultContent.preloader,
            ...dbData.preloader,
            logs: dbData.preloader?.logs ? [...dbData.preloader.logs] : defaultContent.preloader.logs,
          },
          seo: {
            home: { ...defaultContent.seo.home, ...dbData.seo?.home },
            about: { ...defaultContent.seo.about, ...dbData.seo?.about },
            services: { ...defaultContent.seo.services, ...dbData.seo?.services },
            projects: { ...defaultContent.seo.projects, ...dbData.seo?.projects },
            contact: { ...defaultContent.seo.contact, ...dbData.seo?.contact },
            blog: { ...defaultContent.seo.blog, ...dbData.seo?.blog },
          },
          blogs: dbData.blogs ? [...dbData.blogs] : defaultContent.blogs,
          leaders: dbData.leaders ? [...dbData.leaders] : defaultContent.leaders,
          partners: dbData.partners ? [...dbData.partners] : defaultContent.partners,
          footer: { ...defaultContent.footer, ...dbData.footer },
        };
        setContent(merged);
      } else {
        // Fall back to default static content if DB is empty
        setContent(defaultContent);
      }
      setLoading(false);
    }, (error) => {
      console.error("Firebase fetch error, falling back to static content:", error);
      setContent(defaultContent);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const saveContent = async (newContent: SiteContent) => {
    const siteContentRef = ref(database, "siteContent");
    await set(siteContentRef, newContent);
  };

  return (
    <ContentContext.Provider value={{ content, loading, saveContent, preloaderComplete, setPreloaderComplete }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
}
