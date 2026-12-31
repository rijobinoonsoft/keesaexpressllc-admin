import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestCustomerList } from './guest-customer-list';

describe('GuestCustomerList', () => {
  let component: GuestCustomerList;
  let fixture: ComponentFixture<GuestCustomerList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuestCustomerList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GuestCustomerList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
