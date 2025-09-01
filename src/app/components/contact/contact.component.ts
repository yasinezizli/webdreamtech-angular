import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactSectionComponent } from '../contact-section/contact-section.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ContactSectionComponent],
  template: `
    <div class="page-content">
      <app-contact-section></app-contact-section>
    </div>
  `,
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {}
