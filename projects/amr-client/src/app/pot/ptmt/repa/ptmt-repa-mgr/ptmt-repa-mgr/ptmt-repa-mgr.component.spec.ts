import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RepaMgrComponent } from './ptmt-repa-mgr.component';

describe('RepaMgrComponent', () => {
  let component: RepaMgrComponent;
  let fixture: ComponentFixture<RepaMgrComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RepaMgrComponent]
    });
    fixture = TestBed.createComponent(RepaMgrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
