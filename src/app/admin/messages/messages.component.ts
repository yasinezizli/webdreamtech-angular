import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MessageService, ContactMessage } from '../../services/message.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.scss']
})
export class MessagesComponent {
  selectedMessage = signal<ContactMessage | null>(null);
  filterStatus = signal<'all' | 'unread' | 'read' | 'replied'>('all');

  constructor(
    private messageService: MessageService,
    private authService: AuthService,
    private router: Router
  ) {}

  messages = computed(() => {
    const allMessages = this.messageService.getMessages()();
    const filter = this.filterStatus();
    
    if (filter === 'all') {
      return allMessages.sort((a, b) => b.date.getTime() - a.date.getTime());
    }
    
    return allMessages
      .filter(msg => msg.status === filter)
      .sort((a, b) => b.date.getTime() - a.date.getTime());
  });

  unreadCount = computed(() => this.messageService.unreadCount());

  navigateToDashboard() {
    this.router.navigate(['/admin/dashboard']);
  }

  navigateToPortfolio() {
    this.router.navigate(['/admin/portfolio']);
  }

  navigateToServices() {
    this.router.navigate(['/admin/services']);
  }

  navigateToSettings() {
    this.router.navigate(['/admin/settings']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  selectMessage(message: ContactMessage) {
    this.selectedMessage.set(message);
    if (message.status === 'unread') {
      this.markAsRead(message.id);
    }
  }

  closeMessageDetail() {
    this.selectedMessage.set(null);
  }

  setFilter(status: 'all' | 'unread' | 'read' | 'replied') {
    this.filterStatus.set(status);
  }

  markAsRead(id: number) {
    this.messageService.markAsRead(id);
  }

  markAsReplied(id: number) {
    this.messageService.markAsReplied(id);
    // Update selected message if it's the same one
    const selected = this.selectedMessage();
    if (selected && selected.id === id) {
      this.selectedMessage.set({ ...selected, status: 'replied' });
    }
  }

  deleteMessage(id: number) {
    this.messageService.deleteMessage(id);
    // Close detail view if deleted message was selected
    const selected = this.selectedMessage();
    if (selected && selected.id === id) {
      this.selectedMessage.set(null);
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'unread': return 'text-neon-blue';
      case 'read': return 'text-neon-green';
      case 'replied': return 'text-neon-purple';
      default: return 'text-gray-400';
    }
  }

  getStatusBadgeColor(status: string): string {
    switch (status) {
      case 'unread': return 'bg-neon-blue/20 text-neon-blue';
      case 'read': return 'bg-neon-green/20 text-neon-green';
      case 'replied': return 'bg-neon-purple/20 text-neon-purple';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  }

  getPriorityIcon(priority: string): string {
    switch (priority) {
      case 'high': return 'fas fa-exclamation-triangle';
      case 'medium': return 'fas fa-exclamation-circle';
      case 'low': return 'fas fa-info-circle';
      default: return 'fas fa-circle';
    }
  }

  formatDate(date: Date): string {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'İndi';
    if (diffInMinutes < 60) return `${diffInMinutes} dəqiqə əvvəl`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} saat əvvəl`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} gün əvvəl`;
    
    return date.toLocaleDateString('az-AZ');
  }

  trackByMessageId(index: number, message: ContactMessage): number {
    return message.id;
  }
}
