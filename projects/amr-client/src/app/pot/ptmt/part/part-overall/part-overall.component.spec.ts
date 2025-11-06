import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartOverallComponent } from './part-overall.component';

describe('PartOverallComponent', () => {
  let component: PartOverallComponent;
  let fixture: ComponentFixture<PartOverallComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PartOverallComponent]
    });
    fixture = TestBed.createComponent(PartOverallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
