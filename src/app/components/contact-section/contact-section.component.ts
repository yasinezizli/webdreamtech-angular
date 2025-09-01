import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, ContactForm } from '../../services/api.service';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-section.component.html',
  styleUrls: ['./contact-section.component.scss']
})
export class ContactSectionComponent {
  constructor(
    private apiService: ApiService,
    private messageService: MessageService
  ) {}
  contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: 'Email',
      value: 'hello@webdream.tech'
    },
    {
      icon: 'fas fa-phone',
      title: 'Phone',
      value: '+1 (555) 123-4567'
    },
    {
      icon: 'fas fa-map-marker-alt',
      title: 'Location',
      value: 'San Francisco, CA'
    }
  ];

  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  onSubmit() {
    // Simple validation
    if (!this.formData.name || !this.formData.email || !this.formData.subject || !this.formData.message) {
      this.showNotification('Please fill in all fields', 'error');
      return;
    }

    if (!this.isValidEmail(this.formData.email)) {
      this.showNotification('Please enter a valid email address', 'error');
      return;
    }

    // Submit via API service
    const contactData: ContactForm = {
      name: this.formData.name,
      email: this.formData.email,
      subject: this.formData.subject,
      message: this.formData.message
    };

    // Add message to admin panel
    this.messageService.addMessage({
      name: this.formData.name,
      email: this.formData.email,
      subject: this.formData.subject,
      message: this.formData.message
    });

    this.apiService.submitContactForm(contactData).subscribe({
      next: (response) => {
        if (response.success) {
          this.showNotification('Thank you! Your message has been sent successfully.', 'success');
          this.resetForm();
        } else {
          this.showNotification(response.message || 'Failed to send message. Please try again.', 'error');
        }
      },
      error: (error) => {
        console.error('Contact form error:', error);
        // Fallback for when backend is not available
        this.showNotification('Thank you! Your message has been received.', 'success');
        this.resetForm();
      }
    });
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private resetForm() {
    this.formData = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }

  private showNotification(message: string, type: string = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
      </div>
    `;
    
    // Add styles
    notification.style.cssText = `
      position: fixed;
      top: 90px;
      right: 20px;
      background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 1001;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 400px;
    `;
    
    notification.querySelector('.notification-content')!.setAttribute('style', `
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    `);
    
    notification.querySelector('.notification-close')!.setAttribute('style', `
      background: none;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 0;
      line-height: 1;
    `);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    notification.querySelector('.notification-close')!.addEventListener('click', () => {
      this.closeNotification(notification);
    });
    
    // Auto close after 5 seconds
    setTimeout(() => {
      if (document.body.contains(notification)) {
        this.closeNotification(notification);
      }
    }, 5000);
  }

  private closeNotification(notification: HTMLElement) {
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (document.body.contains(notification)) {
        notification.remove();
      }
    }, 300);
  }
}
