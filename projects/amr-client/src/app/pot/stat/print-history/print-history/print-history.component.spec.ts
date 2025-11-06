import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrintHistoryComponent } from './print-history.component';

describe('PrintHistoryComponent', () => {
  let component: PrintHistoryComponent;
  let fixture: ComponentFixture<PrintHistoryComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PrintHistoryComponent]
    });
    fixture = TestBed.createComponent(PrintHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
