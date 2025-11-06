import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepaMgrToursDComponent } from './ptmt-repa-mgr-tours-d.component';
describe('RepaMgrDComponent', () => {
  let component: RepaMgrToursDComponent;
  let fixture: ComponentFixture<RepaMgrToursDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RepaMgrToursDComponent]
    });
    fixture = TestBed.createComponent(RepaMgrToursDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
