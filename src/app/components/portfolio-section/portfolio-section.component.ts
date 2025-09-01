import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { PortfolioDetailComponent } from '../portfolio-detail/portfolio-detail.component';

@Component({
  selector: 'app-portfolio-section',
  standalone: true,
  imports: [CommonModule, PortfolioDetailComponent],
  templateUrl: './portfolio-section.component.html',
  styleUrls: ['./portfolio-section.component.scss']
})
export class PortfolioSectionComponent implements OnInit {
  activeFilter = 'all';
  selectedItem = signal<any>(null);
  showDetailModal = signal(false);
  
  constructor(private portfolioService: PortfolioService) {}
  
  // Get published portfolio items and section config from service
  portfolioItems = computed(() => this.portfolioService.getPublishedItems());
  sectionConfig = computed(() => this.portfolioService.getSectionConfig()());
  categories = computed(() => this.portfolioService.getCategories());
  
  filteredItems = computed(() => {
    const items = this.portfolioItems();
    if (this.activeFilter === 'all') {
      return items;
    }
    return items.filter((item: any) => item.category === this.activeFilter);
  });

  ngOnInit() {
    this.setupPortfolioAnimations();
  }

  filterPortfolio(category: string) {
    this.activeFilter = category;

    // Animate filtered items
    setTimeout(() => {
      const items = document.querySelectorAll('.portfolio-item');
      items.forEach((item, index) => {
        (item as HTMLElement).style.opacity = '0';
        (item as HTMLElement).style.transform = 'translateY(30px)';
        
        setTimeout(() => {
          (item as HTMLElement).style.transition = 'all 0.6s ease';
          (item as HTMLElement).style.opacity = '1';
          (item as HTMLElement).style.transform = 'translateY(0)';
        }, index * 150);
      });
    }, 50);
  }

  private setupPortfolioAnimations() {
    setTimeout(() => {
      const portfolioItems = document.querySelectorAll('.portfolio-item');
      
      portfolioItems.forEach((item, index) => {
        // Stagger animation on load
        (item as HTMLElement).style.opacity = '0';
        (item as HTMLElement).style.transform = 'translateY(30px)';
        
        setTimeout(() => {
          (item as HTMLElement).style.transition = 'all 0.6s ease';
          (item as HTMLElement).style.opacity = '1';
          (item as HTMLElement).style.transform = 'translateY(0)';
        }, index * 150);

        // Enhanced hover effects
        item.addEventListener('mouseenter', () => {
          const overlay = item.querySelector('.portfolio-overlay');
          const image = item.querySelector('.image-placeholder');
          
          if (overlay) {
            (overlay as HTMLElement).style.opacity = '1';
          }
          if (image) {
            (image as HTMLElement).style.transform = 'scale(1.1)';
          }
        });
        
        item.addEventListener('mouseleave', () => {
          const overlay = item.querySelector('.portfolio-overlay');
          const image = item.querySelector('.image-placeholder');
          
          if (overlay) {
            (overlay as HTMLElement).style.opacity = '0';
          }
          if (image) {
            (image as HTMLElement).style.transform = 'scale(1)';
          }
        });
      });
    }, 100);
  }

  openProjectDetail(item: any) {
    this.selectedItem.set(item);
    this.showDetailModal.set(true);
  }

  closeDetailModal() {
    this.showDetailModal.set(false);
    this.selectedItem.set(null);
  }

  openExternalLink(url: string) {
    window.open(url, '_blank');
  }

  scrollToContact() {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  getCategoryDisplayName(category: string): string {
    const categoryNames: { [key: string]: string } = {
      'ecommerce': 'E-commerce',
      'corporate': 'Corporate',
      'webapp': 'Web Apps',
      'mobile': 'Mobile Apps',
      'design': 'UI/UX Design'
    };
    return categoryNames[category] || category.charAt(0).toUpperCase() + category.slice(1);
  }
}
