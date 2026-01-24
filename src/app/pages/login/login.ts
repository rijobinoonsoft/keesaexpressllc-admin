
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BackendapiService } from '../../services/backendapi.service/backendapi.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  private fromBuilder = inject(FormBuilder);
  private service = inject(BackendapiService);
  errorMsg: any;
  isSubmitting = false;
  rememberMe: boolean = false;

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  sellerForm = this.fromBuilder.group({
    userName: ['', Validators.required],
    password: ['', Validators.required],
  });

  ngOnInit() {
    // Check if credentials are saved (Remember Me)
    const savedUserName = localStorage.getItem('remembered_userName');
    const savedPassword = localStorage.getItem('remembered_password');
    const rememberMeChecked = localStorage.getItem('rememberMe') === 'true';

    if (savedUserName && savedPassword && rememberMeChecked) {
      this.rememberMe = true;
      this.sellerForm.patchValue({
        userName: savedUserName,
        password: savedPassword
      });
    }

    // Check if already logged in
    const sellerId = sessionStorage.getItem('seller_id');
    if (sellerId) {
      this.router.navigate(['']);
    }
  }

  onRememberMeChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.rememberMe = target.checked;
  }

  onSubmit() {
    this.errorMsg = '';
    this.isSubmitting = true;

    if (this.sellerForm.invalid) {
      this.sellerForm.markAllAsTouched();
      this.isSubmitting = false;
      return;
    }

    const data = {
      userName: this.sellerForm.value.userName,
      password: this.sellerForm.value.password,
    };

    this.service.sellerlogin(data).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.cdr.detectChanges();

        if (!res.success) {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: res.message || 'Invalid username or password',
            confirmButtonColor: '#3085d6'
          });
          return;
        }

        const seller = res?.data;
        if (seller?.seller_id) {
          sessionStorage.setItem('seller_id', seller.seller_id);

          // Save credentials if "Remember Me" is checked
          if (this.rememberMe) {
            localStorage.setItem('remembered_userName', data.userName || '');
            localStorage.setItem('remembered_password', data.password || '');
            localStorage.setItem('rememberMe', 'true');
          } else {
            // Clear saved credentials if unchecked
            localStorage.removeItem('remembered_userName');
            localStorage.removeItem('remembered_password');
            localStorage.removeItem('rememberMe');
          }
        }

        Swal.fire({
          icon: 'success',
          title: 'Login Successful!',
          text: 'Welcome to Keesa Express Admin',
          confirmButtonColor: '#3085d6',
          timer: 1500,
          showConfirmButton: true
        }).then(() => {
          this.router.navigate(['home']);
        });
      },

      error: () => {
        this.isSubmitting = false;
        this.cdr.detectChanges();
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Something went wrong! Please try again.',
          confirmButtonColor: '#3085d6'
        });
      }
    });
  }

  clearError() {
    this.errorMsg = '';
  }
}
