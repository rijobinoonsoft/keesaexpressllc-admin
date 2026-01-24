import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateProductCategory } from './update-product-category';

describe('UpdateProductCategory', () => {
  let component: UpdateProductCategory;
  let fixture: ComponentFixture<UpdateProductCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateProductCategory]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateProductCategory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
