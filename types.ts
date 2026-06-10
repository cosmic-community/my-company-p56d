export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    company_name?: string;
    tagline?: string;
    logo?: CosmicImage;
    hero_image?: CosmicImage;
    mission_statement?: string;
    brand_accent_color?: string;
    primary_domain?: string;
    secondary_domain?: string;
    contact_email?: string;
    phone?: string;
    address?: string;
  };
}

export interface Subsidiary extends CosmicObject {
  type: 'subsidiaries';
  metadata: {
    name?: string;
    description?: string;
    website_domain?: string;
    logo?: CosmicImage;
    featured_image?: CosmicImage;
    services_handled?: string;
  };
}

export interface Service extends CosmicObject {
  type: 'services';
  metadata: {
    title?: string;
    icon?: string;
    short_description?: string;
    full_description?: string;
    image?: CosmicImage;
  };
}

export interface TeamMember extends CosmicObject {
  type: 'team-members';
  metadata: {
    name?: string;
    role?: string;
    photo?: CosmicImage;
    bio?: string;
    astrological_sign?: string;
    email?: string;
  };
}

export interface CaseStudy extends CosmicObject {
  type: 'case-studies';
  metadata: {
    title?: string;
    summary?: string;
    content?: string;
    featured_image?: CosmicImage;
    related_subsidiary?: Subsidiary;
  };
}

export interface Testimonial extends CosmicObject {
  type: 'testimonials';
  metadata: {
    name?: string;
    role_company?: string;
    quote?: string;
    photo?: CosmicImage;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}