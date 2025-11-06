import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpLoadGridComponent } from './smp-load-grid.component';

describe('SmpLoadGridComponent', () => {
  let component: SmpLoadGridComponent;
  let fixture: ComponentFixture<SmpLoadGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpLoadGridComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpLoadGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
