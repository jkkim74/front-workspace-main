import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymtLtleComponent } from './symt-ltle.component';

describe('SymtLtleComponent', () => {
  let component: SymtLtleComponent;
  let fixture: ComponentFixture<SymtLtleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SymtLtleComponent]
    });
    fixture = TestBed.createComponent(SymtLtleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
