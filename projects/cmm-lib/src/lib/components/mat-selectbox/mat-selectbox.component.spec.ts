import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatSelectboxComponent } from './mat-selectbox.component';

describe('MatSelectboxComponent', () => {
  let component: MatSelectboxComponent;
  let fixture: ComponentFixture<MatSelectboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatSelectboxComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MatSelectboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
