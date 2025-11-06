import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatSelectbox2Component } from './mat-selectbox2.component';

describe('MatSelectbox2Component', () => {
  let component: MatSelectbox2Component;
  let fixture: ComponentFixture<MatSelectbox2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatSelectbox2Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatSelectbox2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
