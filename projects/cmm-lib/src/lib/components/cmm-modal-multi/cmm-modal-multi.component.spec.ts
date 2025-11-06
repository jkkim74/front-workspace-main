import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmModalMultiComponent } from './cmm-modal-multi.component';

describe('CmmModalMultiComponent', () => {
  let component: CmmModalMultiComponent;
  let fixture: ComponentFixture<CmmModalMultiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmModalMultiComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmModalMultiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
