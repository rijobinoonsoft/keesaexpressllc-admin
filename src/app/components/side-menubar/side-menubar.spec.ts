import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideMenubar } from './side-menubar';

describe('SideMenubar', () => {
  let component: SideMenubar;
  let fixture: ComponentFixture<SideMenubar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideMenubar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SideMenubar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
