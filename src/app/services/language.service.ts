import { Injectable, signal } from '@angular/core';

export type Language = 'az' | 'en';

export interface Translations {
  [key: string]: string;
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly LANGUAGE_STORAGE_KEY = 'webdream_language';
  
  private currentLanguage = signal<Language>(this.loadLanguage());

  private translations: Record<Language, Translations> = {
    az: {
      // Navigation
      'nav.home': 'Ana səhifə',
      'nav.about': 'Haqqımızda',
      'nav.services': 'Xidmətlər',
      'nav.portfolio': 'Portfolio',
      'nav.contact': 'Əlaqə',
      
      // Hero Section
      'hero.title': 'Rəqəmsal Dünyada Xülyalarınızı Gerçəkləşdiririk',
      'hero.subtitle': 'Modern veb həllər, mobil tətbiqlər və rəqəmsal strategiyalar ilə biznesinizi gələcəyə aparırıq',
      'hero.cta': 'Layihəyə Başla',
      'hero.learn_more': 'Ətraflı Öyrən',
      
      // About Section
      'about.title': 'Haqqımızda',
      'about.subtitle': 'Texnologiya və kreativliyin mükəmməl birləşməsi',
      
      // Services Section
      'services.title': 'Xidmətlərimiz',
      'services.subtitle': 'Biznesiniz üçün tam rəqəmsal həllər',
      
      // Portfolio Section
      'portfolio.title': 'Möhtəşəm Portfoliomuz',
      'portfolio.subtitle': 'Son layihələrimizi kəşf edin və ideyaları rəqəmsal şədevrlərə necə çevirdiyimizi görün',
      'portfolio.all': 'Hamısı',
      'portfolio.ecommerce': 'E-ticarət',
      'portfolio.corporate': 'Korporativ',
      'portfolio.webapp': 'Veb Tətbiq',
      'portfolio.view_project': 'Layihəyə Bax',
      'portfolio.visit_site': 'Sayta Keç',
      
      // Contact Section
      'contact.title': 'Bizimlə Əlaqə',
      'contact.subtitle': 'Layihənizi müzakirə etmək üçün bizimlə əlaqə saxlayın',
      'contact.name': 'Adınız',
      'contact.email': 'Email',
      'contact.subject': 'Mövzu',
      'contact.message': 'Mesajınız',
      'contact.send': 'Mesaj Göndər',
      
      // Admin Panel
      'admin.dashboard': 'İdarə Paneli',
      'admin.portfolio': 'Portfolio İdarəsi',
      'admin.services': 'Xidmət İdarəsi',
      'admin.messages': 'Mesajlar',
      'admin.settings': 'Ayarlar',
      'admin.logout': 'Çıxış',
      'admin.new_messages': 'yeni',
      'admin.all': 'Hamısı',
      'admin.unread': 'Oxunmamış',
      'admin.read': 'Oxunmuş',
      'admin.replied': 'Cavablanmış',
      'admin.mark_read': 'Oxunmuş kimi işarələ',
      'admin.mark_replied': 'Cavablanmış kimi işarələ',
      'admin.delete': 'Sil',
      'admin.subject': 'Mövzu',
      'admin.message': 'Mesaj',
      'admin.select_message': 'Mesaj seçin',
      'admin.no_messages': 'Mesaj yoxdur',
      
      // Portfolio Management
      'portfolio.manage_title': 'Portfolio İdarəsi',
      'portfolio.section_config': 'Bölmə Konfiqurasiyası',
      'portfolio.section_title': 'Bölmə Başlığı',
      'portfolio.section_subtitle': 'Alt Başlıq',
      'portfolio.show_filters': 'Kateqoriya filtrlərini göstər',
      'portfolio.manage_categories': 'Kateqoriyaları İdarə Et',
      'portfolio.add_project': 'Yeni Proyekt Əlavə Et',
      'portfolio.edit_project': 'Proyekti Düzəliş Et',
      'portfolio.project_title': 'Proyekt Başlığı',
      'portfolio.category': 'Kateqoriya',
      'portfolio.description': 'Təsvir',
      'portfolio.image_url': 'Şəkil URL',
      'portfolio.technologies': 'Texnologiyalar',
      'portfolio.project_url': 'Proyekt URL',
      'portfolio.status': 'Status',
      'portfolio.published': 'Dərc edilmiş',
      'portfolio.draft': 'Qaralama',
      'portfolio.save': 'Yadda Saxla',
      'portfolio.cancel': 'Ləğv Et',
      
      // Language
      'language.azerbaijani': 'Azərbaycan dili',
      'language.english': 'English',
      
      // Common
      'common.loading': 'Yüklənir...',
      'common.error': 'Xəta baş verdi',
      'common.success': 'Uğurla tamamlandı',
      'common.close': 'Bağla',
      'common.edit': 'Düzəliş',
      'common.delete': 'Sil',
      'common.save': 'Yadda Saxla',
      'common.cancel': 'Ləğv Et'
    },
    en: {
      // Navigation
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.portfolio': 'Portfolio',
      'nav.contact': 'Contact',
      
      // Hero Section
      'hero.title': 'We Bring Your Digital Dreams to Life',
      'hero.subtitle': 'Taking your business to the future with modern web solutions, mobile applications and digital strategies',
      'hero.cta': 'Start Project',
      'hero.learn_more': 'Learn More',
      
      // About Section
      'about.title': 'About Us',
      'about.subtitle': 'Perfect combination of technology and creativity',
      
      // Services Section
      'services.title': 'Our Services',
      'services.subtitle': 'Complete digital solutions for your business',
      
      // Portfolio Section
      'portfolio.title': 'Our Amazing Portfolio',
      'portfolio.subtitle': 'Discover our latest projects and see how we transform ideas into digital masterpieces',
      'portfolio.all': 'All',
      'portfolio.ecommerce': 'E-commerce',
      'portfolio.corporate': 'Corporate',
      'portfolio.webapp': 'Web App',
      'portfolio.view_project': 'View Project',
      'portfolio.visit_site': 'Visit Site',
      
      // Contact Section
      'contact.title': 'Contact Us',
      'contact.subtitle': 'Get in touch with us to discuss your project',
      'contact.name': 'Your Name',
      'contact.email': 'Email',
      'contact.subject': 'Subject',
      'contact.message': 'Your Message',
      'contact.send': 'Send Message',
      
      // Admin Panel
      'admin.dashboard': 'Dashboard',
      'admin.portfolio': 'Portfolio Management',
      'admin.services': 'Services Management',
      'admin.messages': 'Messages',
      'admin.settings': 'Settings',
      'admin.logout': 'Logout',
      'admin.new_messages': 'new',
      'admin.all': 'All',
      'admin.unread': 'Unread',
      'admin.read': 'Read',
      'admin.replied': 'Replied',
      'admin.mark_read': 'Mark as Read',
      'admin.mark_replied': 'Mark as Replied',
      'admin.delete': 'Delete',
      'admin.subject': 'Subject',
      'admin.message': 'Message',
      'admin.select_message': 'Select Message',
      'admin.no_messages': 'No messages',
      
      // Portfolio Management
      'portfolio.manage_title': 'Portfolio Management',
      'portfolio.section_config': 'Section Configuration',
      'portfolio.section_title': 'Section Title',
      'portfolio.section_subtitle': 'Subtitle',
      'portfolio.show_filters': 'Show category filters',
      'portfolio.manage_categories': 'Manage Categories',
      'portfolio.add_project': 'Add New Project',
      'portfolio.edit_project': 'Edit Project',
      'portfolio.project_title': 'Project Title',
      'portfolio.category': 'Category',
      'portfolio.description': 'Description',
      'portfolio.image_url': 'Image URL',
      'portfolio.technologies': 'Technologies',
      'portfolio.project_url': 'Project URL',
      'portfolio.status': 'Status',
      'portfolio.published': 'Published',
      'portfolio.draft': 'Draft',
      'portfolio.save': 'Save',
      'portfolio.cancel': 'Cancel',
      
      // Language
      'language.azerbaijani': 'Azərbaycan dili',
      'language.english': 'English',
      
      // Common
      'common.loading': 'Loading...',
      'common.error': 'An error occurred',
      'common.success': 'Successfully completed',
      'common.close': 'Close',
      'common.edit': 'Edit',
      'common.delete': 'Delete',
      'common.save': 'Save',
      'common.cancel': 'Cancel'
    }
  };

  constructor() {}

  private loadLanguage(): Language {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = localStorage.getItem(this.LANGUAGE_STORAGE_KEY);
      if (stored === 'az' || stored === 'en') {
        return stored as Language;
      }
    }
    return 'az'; // Default to Azerbaijani
  }

  private saveLanguage(language: Language): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem(this.LANGUAGE_STORAGE_KEY, language);
    }
  }

  getCurrentLanguage() {
    return this.currentLanguage.asReadonly();
  }

  setLanguage(language: Language): void {
    this.currentLanguage.set(language);
    this.saveLanguage(language);
  }

  toggleLanguage(): void {
    const current = this.currentLanguage();
    const newLanguage = current === 'az' ? 'en' : 'az';
    this.setLanguage(newLanguage);
  }

  translate(key: string): string {
    const language = this.currentLanguage();
    const translation = this.translations[language][key];
    return translation || key;
  }

  // Shorthand method for translation
  t(key: string): string {
    return this.translate(key);
  }
}
