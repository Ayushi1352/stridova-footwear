export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  copyrightText: string;
  poweredBy: {
    label: string;
    url: string;
  };
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface HeroData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  primaryButton: {
    text: string;
    url: string;
  };
  secondaryButton: {
    text: string;
    url: string;
  };
  stats: StatItem[];
  card: {
    label: string;
    title: string;
    price: string;
  };
  stamp: string;
  image: string;
  imageAlt: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
}

export interface CategoriesData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: CategoryItem[];
}

export interface ProductItem {
  id: string;
  category: string;
  tag?: string;
  title: string;
  text: string;
  price: string;
  oldPrice?: string;
  stars: number;
  reviews: number;
  image: string;
  imageAlt: string;
}

export interface ProductsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  filtersLabel: string;
  allLabel: string;
  ratingLabel: string;
  detailsText: string;
  detailsUrl: string;
  items: ProductItem[];
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface AboutData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  features: FeatureItem[];
  badge: {
    value: string;
    label: string;
  };
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface WhyData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  items: FeatureItem[];
  badge: {
    value: string;
    label: string;
  };
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  productId: string;
  stars: number;
  image: string;
  imageAlt: string;
}

export interface TestimonialsData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  rating: number;
  ratingText: string;
  ratingLabel: string;
  productLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  help: {
    icon: string;
    title: string;
    text: string;
    buttonText: string;
    buttonContactId: string;
    buttonIcon: string;
  };
  items: FaqItem[];
}

export interface FormField {
  placeholder: string;
  icon: string;
}

export interface EnquiryFormData {
  fields: {
    name: FormField;
    phone: FormField;
    email: FormField;
    topic: FormField;
    style: FormField;
    size: FormField;
    message: FormField;
  };
  topicOptions: string[];
  sizeOptions: string[];
  button: string;
  sending: string;
  note: string;
  successTitle: string;
  success: string;
  closeLabel: string;
}

export interface ContactData {
  id: string;
  label: string;
  titleTop: string;
  titleAccent: string;
  description: string;
  info: {
    title: string;
  };
  form: {
    title: string;
  };
}

interface Variants<T> {
  variants: Record<string, T>;
}

export interface TemplateComponent {
  key: string;
  component: string;
}

export interface StridovaTemplateData {
  common: {
    theme: ThemeData;
    metadata: SiteMetadataData;
    company: CompanyData;
    Footer: FooterData;
  };
  categories: {
    Footwear: {
      sections: {
        Header?: Variants<HeaderData>;
        Hero?: Variants<HeroData>;
        Categories?: Variants<CategoriesData>;
        Products?: Variants<ProductsData>;
        About?: Variants<AboutData>;
        Why?: Variants<WhyData>;
        Testimonials?: Variants<TestimonialsData>;
        Faq?: Variants<FaqData>;
        Contact?: Variants<ContactData>;
        EnquiryForm?: Variants<EnquiryFormData>;
      };
      templateComponents: {
        [template: string]: {
          shared: Record<string, string>;
          pages: Record<string, { components: TemplateComponent[] }>;
        };
      };
    };
  };
}
