import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmLoadingSpinnerComponent } from './cmm-loading-spinner.component';

describe('CmmLoadingSpinnerComponent', () => {
  let component: CmmLoadingSpinnerComponent;
  let fixture: ComponentFixture<CmmLoadingSpinnerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmLoadingSpinnerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmLoadingSpinnerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
