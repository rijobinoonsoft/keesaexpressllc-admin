import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SideMenubar } from '../../components/side-menubar/side-menubar';
import { Header } from '../../components/header/header';
import { AddCategory } from '../add-category/add-category';
import { UpdateProductCategory } from "./update-product-category/update-product-category";
import { BackendapiService } from '../../services/backendapi.service/backendapi.service';

@Component({
  selector: 'app-add-product-category',
  standalone: true,
  imports: [CommonModule, SideMenubar, Header, AddCategory, UpdateProductCategory],
  templateUrl: './add-product-category.html',
  styleUrl: './add-product-category.css'
})
export class AddProductCategory implements OnInit {

  private backendService = inject(BackendapiService);
  private cdr = inject(ChangeDetectorRef); // ✅ KEY FIX

  isSidebarOpen = true;
  showCategoryModal = false;
  selectedCategoryId: any
  ismodel = false;

  categories: any[] = [];

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  ngOnInit(): void {
    this.getCategories();
  }

  getCategories() {
    this.backendService.getCategory().subscribe({
      next: (res) => {
        if (res?.status === 1) {
          this.categories = res.data || [];
        } else {
          this.categories = [];
        }
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  openModal(category_id: string) {
    this.selectedCategoryId = category_id;

    this.ismodel = true;
  }

  closeUpdateModal() {
  this.ismodel = false;
  this.getCategories(); // refresh after update
}


  onModalClosed() {
    this.showCategoryModal = false;
    this.getCategories();
  }
}
