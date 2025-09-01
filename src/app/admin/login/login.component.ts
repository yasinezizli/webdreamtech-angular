import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = signal('');
  password = signal('');
  errorMessage = signal('');
  isLoading = signal(false);

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.email() || !this.password()) {
      this.errorMessage.set('Email və şifrə daxil edin');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    // Simulate loading delay
    setTimeout(() => {
      const success = this.authService.login(this.email(), this.password());
      
      if (success) {
        this.router.navigate(['/admin/dashboard']);
      } else {
        this.errorMessage.set('Yanlış email və ya şifrə');
      }
      
      this.isLoading.set(false);
    }, 1000);
  }
}
