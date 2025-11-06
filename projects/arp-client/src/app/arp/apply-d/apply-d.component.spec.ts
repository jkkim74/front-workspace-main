import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApplyDComponent } from './apply-d.component';

describe('ApplyDComponent', () => {
  let component: ApplyDComponent;
  let fixture: ComponentFixture<ApplyDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ApplyDComponent]
    });
    fixture = TestBed.createComponent(ApplyDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
