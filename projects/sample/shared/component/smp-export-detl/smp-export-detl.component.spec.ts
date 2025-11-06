import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpExportDetlComponent } from './smp-export-detl.component';

describe('SmpExportDetlComponent', () => {
  let component: SmpExportDetlComponent;
  let fixture: ComponentFixture<SmpExportDetlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpExportDetlComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpExportDetlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
