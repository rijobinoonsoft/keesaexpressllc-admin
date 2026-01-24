import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  activeDropdown: string | null = null;
  @Output() toggleSidebarEvent = new EventEmitter<void>();
  
  constructor(private router: Router) { }
  
  toggleSidebar() {
    this.toggleSidebarEvent.emit();
  }

  toggleDropdown(menu: string) {
    this.activeDropdown = this.activeDropdown === menu ? null : menu;
  }

  onLogout() {
    sessionStorage.removeItem('seller_id');
    this.router.navigate(['/']);
  }
}
