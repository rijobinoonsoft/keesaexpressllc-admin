import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { QuillModule } from 'ngx-quill';
import Swal from 'sweetalert2';
import { Header } from "../../header/header";
import { SideMenubar } from "../../side-menubar/side-menubar";
import { BackendapiService } from '../../../services/backendapi.service/backendapi.service';

@Component({
  selector: 'app-returns-policy',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, QuillModule, SideMenubar, Header],
  providers: [BackendapiService],
  templateUrl: './returns-policy.html',
  styleUrls: ['./returns-policy.css']
})
export class ReturnsPolicy implements OnInit {

  isSidebarOpen = true;
  isLoading = false;
  isEditMode = false;

  policyForm!: FormGroup;
  traccp_id: any = null;

  private backendService = inject(BackendapiService);

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.policyForm = this.fb.group({
      description: ['', Validators.required]
    });

    this.loadReturnsPolicy();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    if (this.isEditMode) {
      this.policyForm.enable();
    } else {
      this.policyForm.disable();
    }
  }

  loadReturnsPolicy() {
    this.isLoading = true;

    this.backendService.gettraccp('returns-policy').subscribe({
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
          this.policyForm.patchValue({ description });
        }

        this.policyForm.disable();
        this.isEditMode = false;
      },
      error: () => {
        this.isLoading = false;
        Swal.fire('Error', 'Unable to load Returns Policy', 'error');
      }
    });
  }

  onSubmit() {
    if (this.policyForm.invalid) {
      Swal.fire('Validation Error', 'Please enter the Returns Policy description.', 'warning');
      return;
    }
    this.isLoading = true;

    const payload = {
      traccp_code: 'returns-policy',
      traccp_description: this.policyForm.value.description
    };

    if (this.traccp_id) {
      this.backendService.updatetraccp(this.traccp_id, payload).subscribe({
        next: (res) => {
          this.isLoading = false;
          this.isEditMode = false;
          this.policyForm.disable();

          Swal.fire({
            title: 'Updated!',
            text: 'Returns Policy updated successfully!',
            icon: 'success',
            confirmButtonColor: '#3085d6'
          });
        },
        error: () => {
          this.isLoading = false;
          Swal.fire('Error', 'Something went wrong while updating Returns Policy.', 'error');
        }
      });
    } else {
      this.backendService.posttraccp(payload).subscribe({
        next: (res: any) => {
          this.isLoading = false;
          this.isEditMode = false;
          this.policyForm.disable();
          if (res.status === 1) {
            Swal.fire({
              title: 'Updated!',
              text: 'Returns Policy Updated successfully!',
              icon: 'success',
              confirmButtonColor: '#3085d6'
            });
          }
          if (res.status === 2) {
            Swal.fire({
              title: 'Created!',
              text: 'Returns Policy saved successfully!',
              icon: 'success',
              confirmButtonColor: '#3085d6'
            });
          }

        },
        error: () => {
          this.isLoading = false;
          Swal.fire('Error', 'Something went wrong while saving Returns Policy.', 'error');
        }
      });
    }
  }
}
