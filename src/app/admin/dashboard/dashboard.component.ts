import { Component, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { PortfolioService } from '../../services/portfolio.service';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  constructor(
    private router: Router,
    private authService: AuthService,
    private portfolioService: PortfolioService,
    private messageService: MessageService
  ) {}

  // Computed signals for real dashboard stats
  totalProjects = computed(() => this.portfolioService.getPublishedItems().length);
  activeClients = signal(12); // Static for now
  pendingMessages = computed(() => this.messageService.getUnreadCount());
  monthlyRevenue = signal(15420); // Static for now

  // Signals for reactive data

  recentActivities = signal([
    { action: 'New project added', time: '2 hours ago', type: 'project' },
    { action: 'Message from John Doe', time: '4 hours ago', type: 'message' },
    { action: 'Portfolio updated', time: '1 day ago', type: 'portfolio' },
    { action: 'Service pricing changed', time: '2 days ago', type: 'service' }
  ]);

  quickActions = signal([
    { title: 'Add New Project', icon: 'fas fa-plus', route: '/admin/portfolio', color: 'neon-blue' },
    { title: 'Manage Services', icon: 'fas fa-cog', route: '/admin/services', color: 'neon-green' },
    { title: 'View Messages', icon: 'fas fa-envelope-open', route: '/admin/messages', color: 'neon-purple' },
    { title: 'Settings', icon: 'fas fa-sliders-h', route: '/admin/settings', color: 'neon-pink' }
  ]);

  ngOnInit() {
    // Initialize dashboard data
  }

  logout() {
    this.authService.logout();
  }
}
