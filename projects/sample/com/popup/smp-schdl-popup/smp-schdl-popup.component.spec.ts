import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpSchdlPopupComponent } from './smp-schdl-popup.component';

describe('SmpSchdlPopupComponent', () => {
  let component: SmpSchdlPopupComponent;
  let fixture: ComponentFixture<SmpSchdlPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpSchdlPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpSchdlPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
