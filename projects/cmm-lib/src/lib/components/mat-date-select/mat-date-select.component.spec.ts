import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatDateSelectComponent } from './mat-date-select.component';

describe('MatDateSelectComponent', () => {
  let component: MatDateSelectComponent;
  let fixture: ComponentFixture<MatDateSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MatDateSelectComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatDateSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
