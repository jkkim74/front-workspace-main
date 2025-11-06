import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SymtStleComponent } from './symt-stle.component';

describe('SymtStleComponent', () => {
  let component: SymtStleComponent;
  let fixture: ComponentFixture<SymtStleComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SymtStleComponent]
    });
    fixture = TestBed.createComponent(SymtStleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
