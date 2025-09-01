import { Injectable, signal } from '@angular/core';

export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  status: 'published' | 'draft';
  technologies?: string[];
  url?: string;
  createdAt: Date;
  icon?: string;
  stats?: { icon: string; text: string; }[];
  tags?: string[];
}

export interface PortfolioSectionConfig {
  title: string;
  subtitle: string;
  showFilters: boolean;
  categories: string[];
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly PORTFOLIO_STORAGE_KEY = 'webdream_portfolio_items';
  private readonly CONFIG_STORAGE_KEY = 'webdream_portfolio_config';

  private defaultPortfolioItems: PortfolioItem[] = [
    {
      id: 1,
      title: 'ShopTech E-commerce',
      category: 'ecommerce',
      description: 'Modern online store with AI-powered recommendations and seamless checkout experience',
      image: '/assets/portfolio/ecommerce-1.jpg',
      status: 'published',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      url: 'https://shoptech-demo.com',
      createdAt: new Date('2024-01-15'),
      icon: 'fas fa-shopping-bag',
      stats: [
        { icon: 'fas fa-chart-line', text: '+150% Sales' },
        { icon: 'fas fa-users', text: '10K+ Users' }
      ],
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe']
    },
    {
      id: 2,
      title: 'TechCorp Solutions',
      category: 'corporate',
      description: 'Professional business website with custom CMS and multi-language support',
      image: '/assets/portfolio/corporate-1.jpg',
      status: 'published',
      technologies: ['WordPress', 'PHP', 'MySQL', 'WPML'],
      url: 'https://techcorp-demo.com',
      createdAt: new Date('2024-02-10'),
      icon: 'fas fa-building',
      stats: [
        { icon: 'fas fa-globe', text: '5 Languages' },
        { icon: 'fas fa-clock', text: '2s Load Time' }
      ],
      tags: ['WordPress', 'PHP', 'MySQL', 'WPML']
    },
    {
      id: 3,
      title: 'DataViz Dashboard',
      category: 'webapp',
      description: 'Real-time analytics dashboard with interactive charts and automated reporting',
      image: '/assets/portfolio/webapp-1.jpg',
      status: 'published',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'D3.js'],
      url: 'https://dataviz-demo.com',
      createdAt: new Date('2024-03-05'),
      icon: 'fas fa-chart-bar',
      stats: [
        { icon: 'fas fa-database', text: '1M+ Records' },
        { icon: 'fas fa-tachometer-alt', text: 'Real-time' }
      ],
      tags: ['Vue.js', 'Python', 'PostgreSQL', 'D3.js']
    },
    {
      id: 4,
      title: 'FinTech Mobile App',
      category: 'webapp',
      description: 'Secure banking application with biometric authentication and investment tracking',
      image: '/assets/portfolio/fintech-1.jpg',
      status: 'published',
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Blockchain'],
      url: 'https://fintech-demo.com',
      createdAt: new Date('2024-04-12'),
      icon: 'fas fa-mobile-alt',
      stats: [
        { icon: 'fas fa-shield-alt', text: 'Bank-grade Security' },
        { icon: 'fas fa-download', text: '50K+ Downloads' }
      ],
      tags: ['React Native', 'Node.js', 'MongoDB', 'Blockchain']
    },
    {
      id: 5,
      title: 'RestaurantPro',
      category: 'ecommerce',
      description: 'Complete restaurant management system with online ordering and delivery tracking',
      image: '/assets/portfolio/restaurant-1.jpg',
      status: 'published',
      technologies: ['Angular', 'Firebase', 'Stripe', 'Google Maps'],
      url: 'https://restaurantpro-demo.com',
      createdAt: new Date('2024-05-20'),
      icon: 'fas fa-utensils',
      stats: [
        { icon: 'fas fa-store', text: '200+ Restaurants' },
        { icon: 'fas fa-truck', text: 'Live Tracking' }
      ],
      tags: ['Angular', 'Firebase', 'Stripe', 'Google Maps']
    },
    {
      id: 6,
      title: 'EduLearn Platform',
      category: 'webapp',
      description: 'Interactive learning management system with video streaming and progress tracking',
      image: '/assets/portfolio/education-1.jpg',
      status: 'published',
      technologies: ['Next.js', 'PostgreSQL', 'Redis', 'WebRTC'],
      url: 'https://edulearn-demo.com',
      createdAt: new Date('2024-06-15'),
      icon: 'fas fa-graduation-cap',
      stats: [
        { icon: 'fas fa-users', text: '25K+ Students' },
        { icon: 'fas fa-play-circle', text: '1000+ Courses' }
      ],
      tags: ['Next.js', 'PostgreSQL', 'Redis', 'WebRTC']
    }
  ];

  private defaultSectionConfig: PortfolioSectionConfig = {
    title: 'Our Amazing Portfolio',
    subtitle: 'Discover our latest projects and see how we transform ideas into digital masterpieces',
    showFilters: true,
    categories: ['ecommerce', 'corporate', 'webapp']
  };

  private portfolioItems = signal<PortfolioItem[]>(this.loadPortfolioItems());
  private sectionConfig = signal<PortfolioSectionConfig>(this.loadSectionConfig());

  private loadPortfolioItems(): PortfolioItem[] {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(this.PORTFOLIO_STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          // Convert date strings back to Date objects
          return parsed.map((item: any) => ({
            ...item,
            createdAt: new Date(item.createdAt)
          }));
        } catch (error) {
          console.warn('Error parsing stored portfolio items:', error);
        }
      }
    }
    return this.defaultPortfolioItems;
  }

  private loadSectionConfig(): PortfolioSectionConfig {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(this.CONFIG_STORAGE_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch (error) {
          console.warn('Error parsing stored section config:', error);
        }
      }
    }
    return this.defaultSectionConfig;
  }

  private savePortfolioItems(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.setItem(this.PORTFOLIO_STORAGE_KEY, JSON.stringify(this.portfolioItems()));
      } catch (error) {
        console.warn('Error saving portfolio items:', error);
      }
    }
  }

  private saveSectionConfig(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.setItem(this.CONFIG_STORAGE_KEY, JSON.stringify(this.sectionConfig()));
      } catch (error) {
        console.warn('Error saving section config:', error);
      }
    }
  }

  getPortfolioItems() {
    return this.portfolioItems;
  }

  getPublishedItems() {
    return this.portfolioItems().filter(item => item.status === 'published');
  }

  addPortfolioItem(item: Omit<PortfolioItem, 'id' | 'createdAt'>) {
    const newItem: PortfolioItem = {
      ...item,
      id: Date.now(),
      createdAt: new Date(),
      icon: this.getIconForCategory(item.category),
      stats: [],
      tags: item.technologies
    };
    
    this.portfolioItems.update(items => [...items, newItem]);
    this.savePortfolioItems();
    return newItem;
  }

  updatePortfolioItem(id: number, updates: Partial<PortfolioItem>) {
    const items = this.portfolioItems();
    const index = items.findIndex(item => item.id === id);
    
    if (index !== -1) {
      const updatedItems = [...items];
      updatedItems[index] = { ...updatedItems[index], ...updates };
      this.portfolioItems.set(updatedItems);
      this.savePortfolioItems();
      return updatedItems[index];
    }
    
    return null;
  }

  deletePortfolioItem(id: number) {
    const items = this.portfolioItems();
    this.portfolioItems.set(items.filter(item => item.id !== id));
    this.savePortfolioItems();
  }

  // Section configuration methods
  getSectionConfig() {
    return this.sectionConfig;
  }

  updateSectionConfig(config: Partial<PortfolioSectionConfig>) {
    this.sectionConfig.update(current => ({ ...current, ...config }));
    this.saveSectionConfig();
  }

  getCategories() {
    return this.sectionConfig().categories;
  }

  addCategory(category: string) {
    const categories = this.sectionConfig().categories;
    if (!categories.includes(category)) {
      this.updateSectionConfig({ categories: [...categories, category] });
    }
  }

  removeCategory(category: string) {
    const categories = this.sectionConfig().categories.filter(cat => cat !== category);
    this.updateSectionConfig({ categories });
  }

  private getIconForCategory(category: string): string {
    const iconMap: { [key: string]: string } = {
      'ecommerce': 'fas fa-shopping-bag',
      'corporate': 'fas fa-building',
      'webapp': 'fas fa-chart-bar',
      'mobile': 'fas fa-mobile-alt',
      'design': 'fas fa-paint-brush',
      'education': 'fas fa-graduation-cap'
    };
    return iconMap[category] || 'fas fa-code';
  }
}
