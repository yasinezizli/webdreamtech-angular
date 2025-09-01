import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AboutSectionComponent } from '../about-section/about-section.component';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, AboutSectionComponent],
  template: `
    <div class="page-content">
      <app-about-section></app-about-section>
    </div>
  `,
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {}
