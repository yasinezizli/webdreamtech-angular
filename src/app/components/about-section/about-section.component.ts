import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-section.component.html',
  styleUrls: ['./about-section.component.scss']
})
export class AboutSectionComponent implements OnInit {
  // Angular signals
  isVisible = signal(false);
  animationDelay = signal(0);
  
  stats = signal([
    { number: 100, label: 'Projects Completed', icon: 'fas fa-project-diagram' },
    { number: 50, label: 'Happy Clients', icon: 'fas fa-users' },
    { number: 3, label: 'Years Experience', icon: 'fas fa-calendar-alt' }
  ]);

  highlights = signal([
    {
      icon: 'fas fa-lightbulb',
      title: 'Innovation First',
      description: 'We use cutting-edge technologies to build future-ready solutions'
    },
    {
      icon: 'fas fa-rocket',
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising on quality'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Reliable Support',
      description: '24/7 support and maintenance for all our projects'
    }
  ]);

  // Computed signal for animation classes
  animationClasses = computed(() => 
    this.isVisible() ? 'animate-slide-up opacity-100' : 'opacity-0 translate-y-12'
  );

  // Math utility for template
  Math = Math;

  ngOnInit() {
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.isVisible.set(true);
        }
      });
    }, { threshold: 0.1 });

    // Observe the component element
    setTimeout(() => {
      const element = document.querySelector('.about-section');
      if (element) {
        observer.observe(element);
      }
    }, 100);
  }
}
