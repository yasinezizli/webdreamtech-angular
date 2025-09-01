import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
  
  socialLinks = [
    { icon: 'fab fa-facebook', url: '#' },
    { icon: 'fab fa-twitter', url: '#' },
    { icon: 'fab fa-linkedin', url: '#' },
    { icon: 'fab fa-instagram', url: '#' }
  ];

  services = [
    { name: 'Web Design', link: '/services' },
    { name: 'Web Development', link: '/services' },
    { name: 'E-commerce', link: '/services' },
    { name: 'SEO', link: '/services' }
  ];

  companyLinks = [
    { name: 'About Us', link: '/about' },
    { name: 'Portfolio', link: '/' },
    { name: 'Contact', link: '/contact' },
    { name: 'Blog', link: '#' }
  ];

  scrollToSection(sectionId: string) {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
