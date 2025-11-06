import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComEmrgMtrQpopupComponent } from './com-emrg-mtr-qpopup.component';

describe('ComEmrgMtrQpopupComponent', () => {
  let component: ComEmrgMtrQpopupComponent;
  let fixture: ComponentFixture<ComEmrgMtrQpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComEmrgMtrQpopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ComEmrgMtrQpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
