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
    console.log('Navigating to home...');
    this.router.navigate([''])
      .then(success => {
        console.log('Home navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to home');
        }
      })
      .catch(err => console.error('Home navigation error:', err));
  }

  navigateToMainLayout() {
    this.router.navigate(['main-layout'])
      .then(success => console.log('Main layout navigation:', success))
      .catch(err => console.error('Main layout navigation error:', err));
  }

  onCheckoutList() {
    console.log('Navigating to checkout-list...');
    this.router.navigate(['checkout-list'])
      .then(success => {
        console.log('Checkout list navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to checkout-list');
        }
      })
      .catch(err => console.error('Checkout list navigation error:', err));
  }

  onProductList() {
    console.log('Navigating to product-list...');
    this.router.navigate(['product-list'])
      .then(success => {
        console.log('Product list navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to product-list');
        }
      })
      .catch(err => console.error('Product list navigation error:', err));
  }

  customerlist() {
    console.log('Navigating to customer-list...');
    this.router.navigate(['customer-list'])
      .then(success => {
        console.log('Customer list navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to customer-list');
        }
      })
      .catch(err => console.error('Customer list navigation error:', err));
  }

  digitalprodctlist() {
    console.log('Navigating to digital-product-list...');
    this.router.navigate(['digital-product-list'])
      .then(success => {
        console.log('Digital product list navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to digital-product-list');
        }
      })
      .catch(err => console.error('Digital product list navigation error:', err));
  }

  digitalcheckout() {
    console.log('Navigating to digital-product-listchekout...');
    this.router.navigate(['digital-product-listchekout'])
      .then(success => {
        console.log('Digital checkout navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to digital-product-listchekout');
        }
      })
      .catch(err => console.error('Digital checkout navigation error:', err));
  }

  Oonsoft_products() {
    console.log('Navigating to oonsoft-product-list...');
    this.router.navigate(['oonsoft-product-list'])
      .then(success => {
        console.log('Oonsoft products navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to oonsoft-product-list');
        }
      })
      .catch(err => console.error('Oonsoft products navigation error:', err));
  }

  countries() {
    console.log('Navigating to countries-list...');
    this.router.navigate(['countries-list'])
      .then(success => {
        console.log('Countries list navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to countries-list');
        }
      })
      .catch(err => console.error('Countries list navigation error:', err));
  }

  termsOfService() {
    console.log('Navigating to terms-of-service...');
    this.router.navigate(['terms-of-service'])
      .then(success => {
        console.log('Terms of service navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to terms-of-service');
        }
      })
      .catch(err => console.error('Terms of service navigation error:', err));
  }

  returnsPolicy() {
    console.log('Navigating to returns-policy...');
    this.router.navigate(['returns-policy'])
      .then(success => {
        console.log('Returns policy navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to returns-policy');
        }
      })
      .catch(err => console.error('Returns policy navigation error:', err));
  }

  acceptableUsePolicy() {
    console.log('Navigating to acceptable-use-policy...');
    this.router.navigate(['acceptable-use-policy'])
      .then(success => {
        console.log('Acceptable use policy navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to acceptable-use-policy');
        }
      })
      .catch(err => console.error('Acceptable use policy navigation error:', err));
  }

  cookiePolicy() {
    console.log('Navigating to cookie-policy...');
    this.router.navigate(['cookie-policy'])
      .then(success => {
        console.log('Cookie policy navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to cookie-policy');
        }
      })
      .catch(err => console.error('Cookie policy navigation error:', err));
  }

  cancellationsBilling() {
    console.log('Navigating to cancellatioans-and-billing...');
    this.router.navigate(['cancellatioans-and-billing'])
      .then(success => {
        console.log('Cancellations billing navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to cancellatioans-and-billing');
        }
      })
      .catch(err => console.error('Cancellations billing navigation error:', err));
  }

  privacyPolicy() {
    console.log('Navigating to privacy-policy...');
    this.router.navigate(['privacy-policy'])
      .then(success => {
        console.log('Privacy policy navigation result:', success);
        if (!success) {
          console.error('Failed to navigate to privacy-policy');
        }
      })
      .catch(err => console.error('Privacy policy navigation error:', err));
  }

}
