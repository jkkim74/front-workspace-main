import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepaMgrDComponent } from './ptmt-repa-mgr-d.component';
describe('RepaMgrDComponent', () => {
  let component: RepaMgrDComponent;
  let fixture: ComponentFixture<RepaMgrDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RepaMgrDComponent]
    });
    fixture = TestBed.createComponent(RepaMgrDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
