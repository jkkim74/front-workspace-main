import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmRecaptchaComponent } from './cmm-recaptcha.component';

describe('CmmRecaptchaComponent', () => {
  let component: CmmRecaptchaComponent;
  let fixture: ComponentFixture<CmmRecaptchaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmRecaptchaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmRecaptchaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
