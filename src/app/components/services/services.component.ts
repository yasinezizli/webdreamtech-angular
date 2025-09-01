import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicesSectionComponent } from '../services-section/services-section.component';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, ServicesSectionComponent],
  template: `
    <div class="page-content">
      <app-services-section></app-services-section>
    </div>
  `,
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {}
