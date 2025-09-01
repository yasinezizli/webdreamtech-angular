import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-language-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center">
      <!-- Language Toggle -->
      <button 
        (click)="languageService.toggleLanguage()"
        class="px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 bg-neon-blue/20 text-neon-blue hover:bg-neon-blue/30 text-sm font-medium"
        [title]="languageService.getCurrentLanguage()() === 'az' ? 'English' : 'Azərbaycan dili'">
        {{ languageService.getCurrentLanguage()() === 'az' ? 'EN' : 'AZ' }}
      </button>
    </div>
  `,
  styles: [`
    button {
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    button:hover {
      border-color: rgba(255, 255, 255, 0.2);
    }
  `]
})
export class LanguageToggleComponent {
  constructor(
    public languageService: LanguageService
  ) {}
}
