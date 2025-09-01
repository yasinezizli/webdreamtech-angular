import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="settings min-h-screen p-6" style="background: var(--bg-primary)">
      <div class="max-w-7xl mx-auto">
        <!-- Header -->
        <div class="flex justify-between items-center mb-8">
          <div>
            <h1 class="text-3xl font-bold text-white mb-2">Tənzimləmələr</h1>
            <p class="text-gray-400">Sistem tənzimləmələri və tərcihləri</p>
          </div>
          <div class="flex items-center space-x-4">
            <button 
              (click)="navigateToDashboard()"
              class="px-4 py-2 bg-gray-600/20 text-gray-300 rounded-lg hover:bg-gray-600/30 transition-colors">
              <i class="fas fa-arrow-left mr-2"></i>Dashboard
            </button>
            <button 
              (click)="logout()"
              class="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors">
              <i class="fas fa-sign-out-alt mr-2"></i>Çıxış
            </button>
          </div>
        </div>

        <!-- Settings Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Profile Settings -->
          <div class="p-6 rounded-xl border" style="background: var(--bg-secondary); border-color: var(--bg-tertiary)">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-neon-blue/20 rounded-lg flex items-center justify-center mr-4">
                <i class="fas fa-user text-neon-blue text-xl"></i>
              </div>
              <h3 class="text-lg font-semibold text-white">Profil Tənzimləmələri</h3>
            </div>
            <p class="text-gray-400 text-sm mb-4">Admin profil məlumatlarını yeniləyin</p>
            <div class="space-y-3">
              <div>
                <label class="block text-gray-300 text-sm mb-1">Email</label>
                <p class="text-white">admin&#64;webdream.tech</p>
              </div>
              <div>
                <label class="block text-gray-300 text-sm mb-1">Son giriş</label>
                <p class="text-gray-400">{{lastLogin()}}</p>
              </div>
            </div>
          </div>

          <!-- Security Settings -->
          <div class="p-6 rounded-xl border" style="background: var(--bg-secondary); border-color: var(--bg-tertiary)">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-neon-green/20 rounded-lg flex items-center justify-center mr-4">
                <i class="fas fa-shield-alt text-neon-green text-xl"></i>
              </div>
              <h3 class="text-lg font-semibold text-white">Təhlükəsizlik</h3>
            </div>
            <p class="text-gray-400 text-sm mb-4">Hesab təhlükəsizlik tənzimləmələri</p>
            <button class="w-full px-4 py-2 bg-neon-green/20 text-neon-green rounded-lg hover:bg-neon-green/30 transition-colors">
              <i class="fas fa-key mr-2"></i>Şifrəni Dəyiş
            </button>
          </div>

          <!-- Site Settings -->
          <div class="p-6 rounded-xl border" style="background: var(--bg-secondary); border-color: var(--bg-tertiary)">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-neon-purple/20 rounded-lg flex items-center justify-center mr-4">
                <i class="fas fa-globe text-neon-purple text-xl"></i>
              </div>
              <h3 class="text-lg font-semibold text-white">Sayt Tənzimləmələri</h3>
            </div>
            <p class="text-gray-400 text-sm mb-4">Ümumi sayt konfiqurasiyası</p>
            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-gray-300">Sayt statusu</span>
                <span class="px-2 py-1 bg-neon-green/20 text-neon-green text-xs rounded-full">Aktiv</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-300">Bakım rejimi</span>
                <span class="px-2 py-1 bg-gray-600/20 text-gray-400 text-xs rounded-full">Deaktiv</span>
              </div>
            </div>
          </div>

          <!-- Backup Settings -->
          <div class="p-6 rounded-xl border" style="background: var(--bg-secondary); border-color: var(--bg-tertiary)">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 bg-neon-pink/20 rounded-lg flex items-center justify-center mr-4">
                <i class="fas fa-database text-neon-pink text-xl"></i>
              </div>
              <h3 class="text-lg font-semibold text-white">Yedəkləmə</h3>
            </div>
            <p class="text-gray-400 text-sm mb-4">Məlumat yedəkləmə tənzimləmələri</p>
            <div class="space-y-2">
              <div class="flex justify-between items-center">
                <span class="text-gray-300">Son yedəkləmə</span>
                <span class="text-gray-400 text-sm">{{lastBackup()}}</span>
              </div>
              <button class="w-full px-4 py-2 bg-neon-pink/20 text-neon-pink rounded-lg hover:bg-neon-pink/30 transition-colors mt-3">
                <i class="fas fa-download mr-2"></i>Yedəkləmə Yarat
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SettingsComponent {
  lastLogin = signal('29 Avqust 2025, 16:45');
  lastBackup = signal('28 Avqust 2025');

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  navigateToDashboard() {
    this.router.navigate(['/admin/dashboard']);
  }

  logout() {
    this.authService.logout();
  }
}
