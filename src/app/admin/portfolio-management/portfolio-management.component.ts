import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PortfolioService, PortfolioItem, PortfolioSectionConfig } from '../../services/portfolio.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-portfolio-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './portfolio-management.component.html',
  styleUrls: ['./portfolio-management.component.scss']
})
export class PortfolioManagementComponent {
  portfolioItems = computed(() => this.portfolioService.getPortfolioItems()());
  sectionConfig = computed(() => this.portfolioService.getSectionConfig()());
  categories = computed(() => this.portfolioService.getCategories());
  showAddForm = signal(false);
  showEditForm = signal(false);
  editingItem = signal<PortfolioItem | null>(null);
  showCategoryManager = signal(false);
  newCategoryName = signal('');
  
  newItem = signal({
    title: '',
    category: 'ecommerce',
    description: '',
    image: '',
    status: 'draft' as 'published' | 'draft',
    technologies: '',
    url: ''
  });


  constructor(
    private portfolioService: PortfolioService,
    private authService: AuthService
  ) {}

  addNewProject() {
    this.showAddForm.set(true);
  }

  addNewItem() {
    this.showAddForm.set(true);
  }

  editItem(item: PortfolioItem) {
    this.editingItem.set(item);
    this.newItem.set({
      title: item.title,
      category: item.category,
      description: item.description,
      image: item.image,
      status: item.status,
      technologies: item.technologies?.join(', ') || '',
      url: item.url || ''
    });
    this.showEditForm.set(true);
  }

  saveItem() {
    const item = this.newItem();
    if (item.title && item.description) {
      const portfolioData = {
        title: item.title,
        category: item.category,
        description: item.description,
        image: item.image || '/assets/default-portfolio.jpg',
        status: item.status,
        technologies: item.technologies ? item.technologies.split(',').map(t => t.trim()) : [],
        url: item.url,
        icon: this.getIconForCategory(item.category),
        stats: this.getDefaultStats(),
        tags: item.technologies ? item.technologies.split(',').map(t => t.trim()) : []
      };

      if (this.editingItem()) {
        // Update existing item
        this.portfolioService.updatePortfolioItem(this.editingItem()!.id, portfolioData);
        this.showEditForm.set(false);
        this.editingItem.set(null);
      } else {
        // Add new item
        this.portfolioService.addPortfolioItem(portfolioData);
        this.showAddForm.set(false);
      }

      // Reset form
      this.resetForm();
    }
  }

  resetForm() {
    this.newItem.set({
      title: '',
      category: 'ecommerce',
      description: '',
      image: '',
      status: 'draft',
      technologies: '',
      url: ''
    });
  }

  cancelEdit() {
    this.showEditForm.set(false);
    this.editingItem.set(null);
    this.resetForm();
  }

  getIconForCategory(category: string): string {
    switch (category) {
      case 'ecommerce': return 'fas fa-shopping-bag';
      case 'corporate': return 'fas fa-building';
      case 'webapp': return 'fas fa-chart-bar';
      default: return 'fas fa-code';
    }
  }

  getDefaultStats() {
    return [
      { icon: 'fas fa-check-circle', text: 'Completed' },
      { icon: 'fas fa-star', text: 'Quality' }
    ];
  }

  deleteItem(id: number) {
    this.portfolioService.deletePortfolioItem(id);
  }

  toggleStatus(item: PortfolioItem) {
    const newStatus = item.status === 'published' ? 'draft' : 'published';
    this.portfolioService.updatePortfolioItem(item.id, { status: newStatus });
  }

  updateSectionConfig() {
    const config = this.sectionConfig();
    this.portfolioService.updateSectionConfig(config);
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

  addNewCategory() {
    const categoryName = this.newCategoryName().trim().toLowerCase();
    if (categoryName) {
      this.portfolioService.addCategory(categoryName);
      this.newCategoryName.set('');
    }
  }

  removeCategory(category: string) {
    this.portfolioService.removeCategory(category);
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('az-AZ', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(new Date(date));
  }

  logout() {
    this.authService.logout();
  }
}
