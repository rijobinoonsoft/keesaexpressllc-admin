import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProductCategory } from './add-product-category';

describe('AddProductCategory', () => {
  let component: AddProductCategory;
  let fixture: ComponentFixture<AddProductCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddProductCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddProductCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
