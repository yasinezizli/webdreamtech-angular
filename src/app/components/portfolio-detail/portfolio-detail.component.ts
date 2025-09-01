import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioItem } from '../../services/portfolio.service';

@Component({
  selector: 'app-portfolio-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio-detail.component.html',
  styleUrls: ['./portfolio-detail.component.scss']
})
export class PortfolioDetailComponent {
  @Input() item: PortfolioItem | null = null;
  @Input() isVisible = false;
  @Output() close = new EventEmitter<void>();

  closeModal() {
    this.close.emit();
  }

  openProjectUrl() {
    if (this.item?.url) {
      window.open(this.item.url, '_blank');
    }
  }
}
