import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpExportGridComponent } from './smp-export-grid.component';

describe('SmpExportGridComponent', () => {
  let component: SmpExportGridComponent;
  let fixture: ComponentFixture<SmpExportGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpExportGridComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpExportGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
