import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-menubar',
  imports: [CommonModule, RouterModule],
  templateUrl: './side-menubar.html',
  styleUrls: ['./side-menubar.css']

})
export class SideMenubar {
  @Input() isSidebarOpen: boolean = true;
  openDropdown: string | null = null;

  constructor(private router: Router) { }

  toggleDropdown(menu: string) {
    this.openDropdown = this.openDropdown === menu ? null : menu;
  }

  onHome() {
    this.router.navigate(['']);
  }

  onCheckoutList() {
    this.router.navigate(['checkout-list']);
  }

  onProductList() {
    this.router.navigate(['product-list']);
  }

  customerlist() {
    this.router.navigate(['customer-list']);
  }

  guestCustomerlist() {
    this.router.navigate(['guest-customer-list']);
  }

  digitalprodctlist() {
    this.router.navigate(['digital-product-list']);
  }

  digitalcheckout() {
    this.router.navigate(['digital-product-listchekout']);
  }

  Oonsoft_products() {
    this.router.navigate(['oonsoft-product-list']);
  }

  countries() {
    this.router.navigate(['countries-list']);
  }

  termsOfService() {
    this.router.navigate(['terms-of-service']);
  }

  returnsPolicy() {
    this.router.navigate(['returns-policy']);
  }

  acceptableUsePolicy() {
    this.router.navigate(['acceptable-use-policy']);
  }

  cookiePolicy() {
    this.router.navigate(['cookie-policy']);
  }

  cancellationsBilling() {
    this.router.navigate(['cancellatioans-and-billing']);
  }

  privacyPolicy() {
    this.router.navigate(['privacy-policy']);
  }

  OnProductList() {
    this.router.navigate(['/product-list'])
  }

  onAddNewProdctCategory() {
    this.router.navigate(['/add-product-category']);
  }

  prodctlist() {
    this.router.navigate(['/product-list']);
  }

  checkout() {
    this.router.navigate(['/checkout-list']);
  }

}
