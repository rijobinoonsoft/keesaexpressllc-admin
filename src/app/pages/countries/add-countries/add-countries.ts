import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, inject, Output } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { finalize } from 'rxjs';
import { BackendapiService } from '../../../services/backendapi.service/backendapi.service';

@Component({
  selector: 'app-add-countries',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-countries.html',
  styleUrl: './add-countries.css'
})
export class AddCountries {
  @Output() closeModal = new EventEmitter<void>();
  private fromBuilder = inject(FormBuilder);
  private service = inject(BackendapiService);
  constructor(private cdr: ChangeDetectorRef) { }

  errorMsg = '';

  activeSlider = true;
  isSubmitting = false;

  countryForm = this.fromBuilder.group({
    name: ['', Validators.required],

  });
  closeSlider() {
    this.closeModal.emit();
  }
  close() {
    this.closeModal.emit();
  }
  onSubmit() {
    if (this.isSubmitting) return;
    this.errorMsg = '';
    const name = this.countryForm.value.name?.trim();
    if (!name || this.countryForm.invalid) {
      this.countryForm.markAllAsTouched();
      this.errorMsg = 'Enter a country name.';
      return;
    }

    this.isSubmitting = true;
    this.service.country_addProduct({ name }).pipe(
      finalize(() => {
        this.isSubmitting = false;
        this.cdr.markForCheck();
      })
    ).subscribe({
      next: res => {
        if (!res?.success) {
          this.errorMsg = res?.message || 'Could not save the country.';
          return;
        }
        Swal.fire({
          title: 'Country added',
          icon: 'success',
          confirmButtonText: 'OK'
        }).then(() => this.close());
      },
      error: () => {
        this.errorMsg = 'Could not save the country. Try again.';
      }
    });
  }
}
