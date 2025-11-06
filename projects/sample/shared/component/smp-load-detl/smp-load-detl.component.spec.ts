import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpLoadDetlComponent } from './smp-load-detl.component';

describe('SmpLoadDetlComponent', () => {
  let component: SmpLoadDetlComponent;
  let fixture: ComponentFixture<SmpLoadDetlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpLoadDetlComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpLoadDetlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
