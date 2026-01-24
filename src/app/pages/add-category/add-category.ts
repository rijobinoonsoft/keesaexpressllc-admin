import { Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { BackendapiService } from '../../services/backendapi.service/backendapi.service';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css'
})
export class AddCategory {

  @Output() closeModal = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  private service = inject(BackendapiService);

  isSaving = false;
  errorMsg: string | null = null;

  categoryForm = this.fb.group({
    category_name: ['', Validators.required],
    priority_no: [null, [Validators.required, Validators.min(1)]]
  });

  close() {
    this.closeModal.emit();   // ✅ works now
  }

  onSubmit() {
    this.errorMsg = null;

    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;

    // Backend expects priority_no as a string, not a number
    const payload = {
      category_name: this.categoryForm.value.category_name!.trim(),
      priority_no: String(this.categoryForm.value.priority_no)
    };

    console.log('Sending payload:', payload);
    this.service.addCategory(payload).subscribe({
      next: (res: any) => {
        this.isSaving = false;

        if (res.status === 1) {
          Swal.fire({
            icon: 'success',
            title: 'Success',
            text: res.message || 'Category added successfully'
          }).then(() => {
            this.close();
          });
        } else {
          this.errorMsg = res.message || 'Failed to add category';
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: res.message || 'Failed to add category'
          });
        }
      },
      error: (err) => {
        this.isSaving = false;
        console.error('Category creation error:', err);
        
        // Extract validation errors from the backend
        let errorMessage = 'Failed to add category';
        
        if (err?.error?.errors) {
          // Handle validation errors from ASP.NET Core
          const errors = err.error.errors;
          const errorMessages: string[] = [];
          
          Object.keys(errors).forEach(key => {
            if (Array.isArray(errors[key])) {
              errorMessages.push(`${key}: ${errors[key].join(', ')}`);
            } else {
              errorMessages.push(`${key}: ${errors[key]}`);
            }
          });
          
          errorMessage = errorMessages.join('\n');
        } else if (err?.error?.message) {
          errorMessage = err.error.message;
        } else if (err?.error?.title) {
          errorMessage = err.error.title;
        }
        
        this.errorMsg = errorMessage;
        Swal.fire({
          icon: 'error',
          title: 'Validation Error',
          text: errorMessage,
          width: '500px'
        });
      }
    });
  }
}
