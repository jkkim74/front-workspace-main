import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepaMgrToursComponent } from './ptmt-repa-mgr-tours.component';

describe('RepaMgrComponent', () => {
  let component: RepaMgrToursComponent;
  let fixture: ComponentFixture<RepaMgrToursComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RepaMgrToursComponent]
    });
    fixture = TestBed.createComponent(RepaMgrToursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
