import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmLibComponent } from './cmm-lib.component';

describe('CmmLibComponent', () => {
  let component: CmmLibComponent;
  let fixture: ComponentFixture<CmmLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmLibComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
