import { ChangeDetectorRef, Component, EventEmitter, inject, Input, NgZone, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BackendapiService } from '../../../services/backendapi.service/backendapi.service';
import { environment } from '../../../environtments/environtments';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-digital-prodct-update',
  imports: [CommonModule, FormsModule],
  templateUrl: './digital-prodct-update.html',
  styleUrl: './digital-prodct-update.css'
})
export class DigitalProdctUpdate {
  @Input() productId: string = '';
  constructor(private cdRef: ChangeDetectorRef, private ngZone: NgZone) { }

  @Output() close = new EventEmitter<void>();
  private service = inject(BackendapiService);
  listofProduct: any;
  imagePreviewUrl: string | null = null;
  selectedImageFile: File | null = null;
  imageFile: File | null = null;
  loading = false;
  baseUrl = environment.image;
  categories: any[] = [];

  onClose() {
    this.close.emit();
  }
  ngOnInit(): void {
    this.loadCategories();
    this._digitalProduct();
  }
  _digitalProduct() {
    this.service._digitalprodcut(this.productId).subscribe({
      next: (res) => {
        this.listofProduct = res.data;
        // Initialize category_id if it doesn't exist or is null/undefined
        if (this.listofProduct && (this.listofProduct.category_id === null || this.listofProduct.category_id === undefined)) {
          this.listofProduct.category_id = '';
        }
        this.cdRef.detectChanges();
      }
    })
  }
  onImageSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.imageFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreviewUrl = reader.result as string;

        // 🔥 Manually trigger change detection to ensure UI updates immediately
        this.cdRef.detectChanges();
      };
      reader.readAsDataURL(file);
    }
  }
  toggleStatus(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.listofProduct.status = isChecked ? 'T' : 'F';
  }

  loadCategories() {
    this.service.getCategory().subscribe({
      next: (res: any) => {
        if (res.status === 1) {
          this.categories = res.data;
        }
      }
    });
  }


  onSave() {
    this.loading = true;

    // Ensure category_id is always a string (convert null/undefined to empty string)
    const categoryId = this.listofProduct.category_id ? String(this.listofProduct.category_id) : '';

    const payload = {
      product_id: this.listofProduct.product_id,
      userId: this.listofProduct.userId,
      title: this.listofProduct.title,
      description: this.listofProduct.description,
      brand: this.listofProduct.brand,
      category_id: categoryId,
      thumbnail_url: this.listofProduct.thumbnail_url || '',
      created_at: this.listofProduct.created_at || new Date().toISOString(),
      price: this.listofProduct.price,
      stock_quantity: this.listofProduct.stock_quantity,
      status: this.listofProduct.status,
      im_ProductImages: this.listofProduct.im_ProductImages || []
    };

    console.log('Sending update payload:', payload);
    console.log('Category ID being sent:', payload.category_id);

    this.service.digital_updateprodct(this.productId, payload).subscribe({
      next: (res) => {
        console.log('Update response:', res);
        this.cdRef.detectChanges();

        // If image is selected, upload it first, then show success
        if (this.imageFile) {
          // Upload expects an array of files
          this.service.uploadProductImage(this.productId, [this.imageFile]).subscribe({
            next: (imgRes) => {
              // Reload product to ensure all data (including category) is refreshed
              this._digitalProduct();
              this.imageFile = null;
              this.imagePreviewUrl = null;
              this.cdRef.detectChanges();
              this.loading = false;

              // Show success only after both update and image upload are complete
              Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: 'Product updated successfully with new image!',
                confirmButtonText: 'OK'
              }).then(() => {
                this.onClose();
              });
            },
            error: (err) => {
              this.loading = false;
              console.error('Image upload error:', err);
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to upload image. Product was updated but image upload failed.',
                confirmButtonText: 'OK'
              });
            }
          });
        } else {
          // No image selected - reload product to ensure category is saved, then show success
          this._digitalProduct();
          this.cdRef.detectChanges();
          this.loading = false;
          
          // Show success only after product is updated and reloaded
          Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Product updated successfully!',
            confirmButtonText: 'OK'
          }).then(() => {
            this.onClose();
          });
        }
      },
      error: (err) => {
        this.loading = false;
        this.cdRef.detectChanges();
        console.error('Product update error:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to update product. Please try again.',
          confirmButtonText: 'OK'
        });
      }
    });
  }


}
