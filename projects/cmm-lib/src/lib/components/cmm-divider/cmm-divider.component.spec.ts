import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmDividerComponent } from './cmm-divider.component';

describe('CmmDividerComponent', () => {
  let component: CmmDividerComponent;
  let fixture: ComponentFixture<CmmDividerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmDividerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmDividerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
