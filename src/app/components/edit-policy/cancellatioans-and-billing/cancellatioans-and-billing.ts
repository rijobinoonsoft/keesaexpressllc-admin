import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import Swal from 'sweetalert2';
import { Header } from "../../header/header";
import { SideMenubar } from "../../side-menubar/side-menubar";
import { CommonModule } from '@angular/common';
import { BackendapiService } from '../../../services/backendapi.service/backendapi.service';

@Component({
  selector: 'app-cancellatioans-and-billing',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QuillModule, SideMenubar, Header],
  providers: [BackendapiService],
  templateUrl: './cancellatioans-and-billing.html',
  styleUrls: ['./cancellatioans-and-billing.css']
})
export class CancellatioansAndBilling implements OnInit {

  isSidebarOpen = true;
  isLoading = false;
  isEditMode = false;

  billingForm!: FormGroup;
  traccp_id: any = null;

  private backendService = inject(BackendapiService);

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.billingForm = this.fb.group({
      description: ['', Validators.required]
    });

    this.loadBillingPolicy();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;

    if (this.isEditMode) {
      this.billingForm.enable();
    } else {
      this.billingForm.disable();
    }
  }

  loadBillingPolicy() {
    this.isLoading = true;

    this.backendService.gettraccp('cancellations-and-billing').subscribe({
      next: (res) => {
        this.isLoading = false;

        let description = '';

        if (res && res.data) {
          if (res.data.traccp_description) description = res.data.traccp_description;
          if (res.data.traccp_id) this.traccp_id = res.data.traccp_id;
        } else if (Array.isArray(res) && res.length > 0) {
          description = res[0].traccp_description;
          this.traccp_id = res[0].traccp_id;
        } else if (res.traccp_description) {
          description = res.traccp_description;
          this.traccp_id = res.traccp_id;
        }

        if (description) {
          this.billingForm.patchValue({ description });
        }

        this.billingForm.disable();
        this.isEditMode = false;
      },
      error: () => {
        this.isLoading = false;
        Swal.fire('Error', 'Unable to load Cancellations & Billing policy', 'error');
      }
    });
  }

  onSubmit() {
    if (this.billingForm.invalid) {
      Swal.fire('Validation Error', 'Please enter the content.', 'warning');
      return;
    }

    this.isLoading = true;

    const payload = {
      traccp_code: 'cancellations-and-billing',
      traccp_description: this.billingForm.value.description
    };

    if (this.traccp_id) {
      this.backendService.updatetraccp(this.traccp_id, payload).subscribe({
        next: () => {
          this.isLoading = false;
          this.isEditMode = false;
          this.billingForm.disable();
          Swal.fire({
            title: 'Updated!',
            text: 'Cancellations & Billing updated successfully!',
            icon: 'success',
            confirmButtonColor: '#3085d6'
          });
        },
        error: () => {
          this.isLoading = false;
          Swal.fire('Error', 'Something went wrong while updating.', 'error');
        }
      });
    } else {
      this.backendService.posttraccp(payload).subscribe({
        next: () => {
          this.isLoading = false;
          this.isEditMode = false;
          this.billingForm.disable();
          Swal.fire({
            title: 'Created!',
            text: 'Cancellations & Billing saved successfully!',
            icon: 'success',
            confirmButtonColor: '#3085d6'
          });
        },
        error: () => {
          this.isLoading = false;
          Swal.fire('Error', 'Something went wrong while saving.', 'error');
        }
      });
    }
  }
}
