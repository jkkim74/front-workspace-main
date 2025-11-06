import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComImpvOpinQpopupComponent } from './com-impv-opin-qpopup.component';

describe('ComImpvOpinQpopupComponent', () => {
  let component: ComImpvOpinQpopupComponent;
  let fixture: ComponentFixture<ComImpvOpinQpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComImpvOpinQpopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ComImpvOpinQpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
