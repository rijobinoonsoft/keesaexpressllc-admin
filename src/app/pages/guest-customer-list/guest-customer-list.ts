import { ChangeDetectorRef, Component, inject, NgZone } from '@angular/core';
import { SideMenubar } from "../../components/side-menubar/side-menubar";
import { NgxPaginationModule } from "ngx-pagination";
import { CustomerDetails } from "../customer-list/customer-details/customer-details";
import { Header } from "../../components/header/header";
import { BackendapiService } from '../../services/backendapi.service/backendapi.service';
import { Router } from '@angular/router';
import { SignalRService } from '../../services/signalr.service/signalr.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guest-customer-list',
  imports: [SideMenubar, NgxPaginationModule, CustomerDetails, Header, FormsModule, CommonModule],
  templateUrl: './guest-customer-list.html',
  styleUrl: './guest-customer-list.css',
})
export class GuestCustomerList {
  private service = inject(BackendapiService);
  constructor(private router: Router, private cdr: ChangeDetectorRef, private signalRService: SignalRService, private ngZone: NgZone) { }
  isSidebarOpen = true;
  listOfcustomer: any;
  listOfcustomerlist: any[] = [];
  searchText: string = '';
  sellerId: any;
  selecteduserId: any;
  customerDetails = false;
  page: number = 1;
  tableSize: number = 7;
  
  ngOnInit(): void {
    // Load guest customer list on init
    this._getListOfCheckout();
    
    // Optional: Set up SignalR for real-time updates if needed
    // this.signalRService.startConnection()
    //   .then(() => {
    //     this.signalRService.onCustomer((checkout_id: string) => {
    //       this.ngZone.run(async () => {
    //         await new Promise(res => setTimeout(res, 200));
    //         await this._updatecustomerdata(checkout_id);
    //       });
    //     });
    //   });
  }
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  async _updatecustomerdata(userId: string) {
    const res = await this.service.customer_details(userId).toPromise();
    const updated_data = res.data;
    if (!updated_data) {
      return;
    }
    const index = this.listOfcustomerlist.findIndex(a => a.userId === updated_data.userId);
    if (index !== -1) {
      this.listOfcustomerlist[index] = updated_data;
    } else {
      this.listOfcustomerlist.push(updated_data);
    }
    this.listOfcustomerlist = [...this.listOfcustomerlist];
    this.cdr.detectChanges();
  }
  _getListOfCheckout() {
    this.service.getCategoryById().subscribe({
      next: (res) => {
        if (res.status === 1 && res.data) {
          this.listOfcustomer = res.data;
          this.listOfcustomerlist = res.data;
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        console.error('Error fetching guest customer list:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to load guest customer list. Please try again.',
          confirmButtonText: 'OK'
        });
      }
    });
  }
  search(searchTerm: string) {
    if (searchTerm.length >= 3) {
      this.listOfcustomerlist = this.listOfcustomer.filter((item: any) => {
        return (
          item.guest_id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.companyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.contactPerson?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.email?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
    } else {
      this.listOfcustomerlist = this.listOfcustomer;
    }
  }
  openModal(guestId: string) {
    this.selecteduserId = guestId;
    this.customerDetails = true
  }
  closeModal() {
    this.customerDetails = false;
    this._getListOfCheckout();
  }

  onTableDataChange(event: number): void {
    this.page = event;
  }
  toggleStatus(user: any) {
    const newStatus = user.status === 'T' ? 'F' : 'T';
    const guestId = user.guest_id; // local variable

    const payload = {
      status: newStatus
    };
    if (newStatus === 'T') {
      Swal.fire({
        title: 'Set as Active?',
        text: 'Are you sure you want to set this guest customer as active?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, activate'
      }
      ).then((result) => {
        if (result.isConfirmed) {
          // TODO: Replace with guest customer status API endpoint when available
          // For now, using customer_status endpoint - update this when guest status API is available
          this.service.customer_status(guestId, payload).subscribe({
            next: (res) => {
              this._getListOfCheckout();
              Swal.fire('Status updated successfully!', res.message || 'Guest customer status updated', 'success');
              user.status = newStatus; // Update local UI
            },
            error: (err) => {
              console.error('Error updating guest customer status:', err);
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to update status. Please try again.',
                confirmButtonText: 'OK'
              });
            }
          });
        }
      })
    }
    if (newStatus === 'F') {
      Swal.fire({
        title: 'Set as Inactive?',
        text: 'Are you sure you want to set this guest customer as inactive?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, deactivate'
      }
      ).then((result) => {
        if (result.isConfirmed) {
          // TODO: Replace with guest customer status API endpoint when available
          // For now, using customer_status endpoint - update this when guest status API is available
          this.service.customer_status(guestId, payload).subscribe({
            next: (res) => {
              this._getListOfCheckout();
              Swal.fire('Status updated successfully!', res.message || 'Guest customer status updated', 'success');
              user.status = newStatus; // Update local UI
            },
            error: (err) => {
              console.error('Error updating guest customer status:', err);
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to update status. Please try again.',
                confirmButtonText: 'OK'
              });
            }
          });
        }
      })
    }
  }
}
