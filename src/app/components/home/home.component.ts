import { Component, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroComponent } from '../hero/hero.component';
import { AboutSectionComponent } from '../about-section/about-section.component';
import { ServicesSectionComponent } from '../services-section/services-section.component';
import { PortfolioSectionComponent } from '../portfolio-section/portfolio-section.component';
import { ContactSectionComponent } from '../contact-section/contact-section.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    HeroComponent, 
    AboutSectionComponent, 
    ServicesSectionComponent, 
    PortfolioSectionComponent, 
    ContactSectionComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-about-section></app-about-section>
    <app-services-section></app-services-section>
    <app-portfolio-section></app-portfolio-section>
    <app-contact-section></app-contact-section>
  `,
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, AfterViewInit {

  ngOnInit() {
    this.setupAnimations();
  }

  ngAfterViewInit() {
    this.initializeScrollAnimations();
  }

  private setupAnimations() {
    // Initialize intersection observer for animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-up');
        }
      });
    }, observerOptions);

    // Observe elements for animation
    setTimeout(() => {
      const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .about-text, .contact-item');
      animateElements.forEach(el => observer.observe(el));
    }, 100);
  }

  private initializeScrollAnimations() {
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector('.hero');
      const heroContent = document.querySelector('.hero-content');
      
      if (hero && heroContent) {
        const rate = scrolled * -0.5;
        (heroContent as HTMLElement).style.transform = `translateY(${rate}px)`;
      }
    });
  }
}
