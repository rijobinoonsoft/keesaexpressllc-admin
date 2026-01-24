import { Component, EventEmitter, Input, Output, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackendapiService } from '../../../services/backendapi.service/backendapi.service';

@Component({
  selector: 'app-update-product-category',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-product-category.html',
  styleUrl: './update-product-category.css'
})
export class UpdateProductCategory {

  @Input() productId!: string;
  @Output() close = new EventEmitter<void>();

  private service = inject(BackendapiService);

  submitting = false;

  category = {
    category_id: '',
    category_name: '',
    priority_no: 0
  };

  onClose() {
    this.close.emit();
  }
}
