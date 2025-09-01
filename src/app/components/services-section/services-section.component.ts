import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services-section.component.html',
  styleUrls: ['./services-section.component.scss']
})
export class ServicesSectionComponent implements OnInit {
  selectedService = signal<any>(null);
  showServiceModal = signal(false);
  services = [
    {
      icon: 'fas fa-palette',
      title: 'Web Design',
      description: 'Beautiful, user-friendly designs that capture your brand\'s essence and engage your audience.'
    },
    {
      icon: 'fas fa-code',
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies and best practices.'
    },
    {
      icon: 'fas fa-mobile-alt',
      title: 'Responsive Design',
      description: 'Websites that look and work perfectly on all devices, from desktop to mobile.'
    },
    {
      icon: 'fas fa-search',
      title: 'SEO Optimization',
      description: 'Improve your search engine rankings and drive more organic traffic to your site.'
    },
    {
      icon: 'fas fa-shopping-cart',
      title: 'E-commerce',
      description: 'Complete online store solutions that help you sell more and manage your business efficiently.'
    },
    {
      icon: 'fas fa-tools',
      title: 'Maintenance',
      description: 'Ongoing support and maintenance to keep your website secure, updated, and running smoothly.'
    }
  ];

  ngOnInit() {
    // Initialize component
  }

  openServiceDetail(service: any) {
    this.selectedService.set(service);
    this.showServiceModal.set(true);
  }

  closeServiceModal() {
    this.showServiceModal.set(false);
    this.selectedService.set(null);
  }

  scrollToContact() {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
