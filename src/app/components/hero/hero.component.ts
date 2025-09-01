import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss']
})
export class HeroComponent implements OnInit {
  stats = [
    { number: '100+', label: 'Projects' },
    { number: '50+', label: 'Happy Clients' },
    { number: '99%', label: 'Success Rate' }
  ];

  trustLogos = ['Google', 'Microsoft', 'Apple', 'Amazon'];

  techStack = [
    { name: 'Frontend', icon: 'fab fa-react', description: 'React, Vue, Angular' },
    { name: 'Backend', icon: 'fas fa-server', description: 'Node.js, Python, PHP' },
    { name: 'Database', icon: 'fas fa-database', description: 'MongoDB, MySQL, PostgreSQL' },
    { name: 'Cloud', icon: 'fas fa-cloud', description: 'AWS, Azure, Google Cloud' }
  ];

  ngOnInit() {
    this.setupAnimations();
  }

  private setupAnimations() {
    // Counter animation for stats
    setTimeout(() => {
      const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
              const target = parseInt((stat as HTMLElement).textContent!);
              this.animateCounter(stat as HTMLElement, target);
            });
            statsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      const statsSection = document.querySelector('.hero-stats');
      if (statsSection) {
        statsObserver.observe(statsSection);
      }
    }, 100);
  }

  private animateCounter(element: HTMLElement, target: number, duration: number = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
      start += increment;
      if (start < target) {
        element.textContent = Math.floor(start) + '+';
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target + '+';
      }
    };
    
    updateCounter();
  }

  scrollToContact() {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToPortfolio() {
    const portfolioSection = document.querySelector('#portfolio');
    if (portfolioSection) {
      portfolioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
