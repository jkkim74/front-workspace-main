import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmpGrid006Component } from './smp-grid006.component';

describe('SmpGrid006Component', () => {
  let component: SmpGrid006Component;
  let fixture: ComponentFixture<SmpGrid006Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SmpGrid006Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SmpGrid006Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
