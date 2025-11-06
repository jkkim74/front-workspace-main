import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymtPeimComponent } from './symt-peim.component';

describe('SymtPeimComponent', () => {
  let component: SymtPeimComponent;
  let fixture: ComponentFixture<SymtPeimComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SymtPeimComponent]
    });
    fixture = TestBed.createComponent(SymtPeimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
