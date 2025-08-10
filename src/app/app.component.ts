import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from './services/user.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styles: [`
    .card{border:1px solid #eee;border-radius:12px;padding:16px;margin:12px 0}
    .row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    .btn{padding:8px 14px;border-radius:8px;border:0;background:#1976d2;color:#fff;cursor:pointer}
    .btn.secondary{background:#555}
    input{padding:8px;border:1px solid #ddd;border-radius:8px;width:100%}
    label{font-size:12px;color:#666}
    ul{padding-left:18px}
  `]
})
export class AppComponent {
  reg: User = { name: '', password: '' };
  log: User = { name: '', password: '' };

  users: User[] = [];
  msg = '';
  loading = false;

  constructor(private userSvc: UserService) {}

  doRegister(): void {
    this.loading = true;
    this.userSvc.register(this.reg).subscribe({
      next: txt => {
        this.msg = 'Register → ' + txt;
        this.reg = { name: '', password: '' };
      },
      error: err => this.msg = 'Register error: ' + (err?.error || err.message),
      complete: () => this.loading = false
    });
  }

  doLogin(): void {
    this.loading = true;
    this.userSvc.login(this.log).subscribe({
      next: txt => this.msg = 'Login → ' + txt,
      error: err => this.msg = 'Login error: ' + (err?.error || err.message),
      complete: () => this.loading = false
    });
  }

  loadUsers(): void {
    this.loading = true;
    this.userSvc.getAll().subscribe({
      next: list => this.users = list,
      error: err => this.msg = 'Load users error: ' + (err?.error || err.message),
      complete: () => this.loading = false
    });
  }
}
