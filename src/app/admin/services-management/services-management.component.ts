import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-services-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="services-management min-h-screen p-6" style="background: var(--bg-primary)">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="flex justify-between items-center mb-8">
          <div>
            <h1 class="text-3xl font-bold text-white mb-2">Xidmətlər İdarəetməsi</h1>
            <p class="text-gray-400">Xidmətlərinizi və qiymətlərinizi idarə edin</p>
          </div>
          <div class="flex items-center space-x-4">
            <button 
              routerLink="/admin/dashboard"
              class="px-4 py-2 bg-gray-600/20 text-gray-300 rounded-lg hover:bg-gray-600/30 transition-colors">
              <i class="fas fa-arrow-left mr-2"></i>Dashboard
            </button>
            <button 
              (click)="logout()"
              class="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
              <i class="fas fa-sign-out-alt mr-2"></i>Çıxış
            </button>
          </div>
        </div>

        <!-- Services Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (service of services(); track service.id) {
            <div class="p-6 rounded-xl border transition-all duration-300 hover:shadow-lg hover:shadow-neon-green/10" 
                 style="background: var(--bg-secondary); border-color: var(--bg-tertiary)">
              <div class="flex items-center mb-4">
                <div class="w-12 h-12 bg-neon-green/20 rounded-lg flex items-center justify-center mr-4">
                  <i [class]="service.icon + ' text-neon-green text-xl'"></i>
                </div>
                <h3 class="text-lg font-semibold text-white">{{service.name}}</h3>
              </div>
              <p class="text-gray-400 text-sm mb-4">{{service.description}}</p>
              <div class="flex justify-between items-center">
                <span class="text-neon-green font-bold text-lg">{{service.price}}</span>
                <span class="px-2 py-1 text-xs rounded-full"
                      [ngClass]="{
                        'bg-neon-green/20 text-neon-green': service.status === 'active',
                        'bg-gray-600/20 text-gray-400': service.status === 'inactive'
                      }">
                  {{service.status}}
                </span>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class ServicesManagementComponent {
  services = signal([
    {
      id: 1,
      name: 'Web Development',
      description: 'Full-stack web application development',
      price: '$2,500 - $10,000',
      icon: 'fas fa-code',
      status: 'active'
    },
    {
      id: 2,
      name: 'E-commerce Solutions',
      description: 'Complete online store development',
      price: '$3,000 - $15,000',
      icon: 'fas fa-shopping-cart',
      status: 'active'
    },
    {
      id: 3,
      name: 'Mobile App Development',
      description: 'iOS and Android app development',
      price: '$5,000 - $25,000',
      icon: 'fas fa-mobile-alt',
      status: 'active'
    },
    {
      id: 4,
      name: 'UI/UX Design',
      description: 'User interface and experience design',
      price: '$1,500 - $5,000',
      icon: 'fas fa-paint-brush',
      status: 'active'
    },
    {
      id: 5,
      name: 'SEO Optimization',
      description: 'Search engine optimization services',
      price: '$500 - $2,000/month',
      icon: 'fas fa-search',
      status: 'active'
    },
    {
      id: 6,
      name: 'Maintenance & Support',
      description: 'Ongoing website maintenance and support',
      price: '$200 - $1,000/month',
      icon: 'fas fa-tools',
      status: 'active'
    }
  ]);

  constructor(private authService: AuthService) {}

  logout() {
    this.authService.logout();
  }
}
