import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EducationDComponent } from './education-d.component';

describe('EducationDComponent', () => {
  let component: EducationDComponent;
  let fixture: ComponentFixture<EducationDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EducationDComponent]
    });
    fixture = TestBed.createComponent(EducationDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
