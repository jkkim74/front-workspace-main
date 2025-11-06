import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SamtStsaDComponent } from './samt-stsa-d.component';

describe('SamtStsaDComponent', () => {
  let component: SamtStsaDComponent;
  let fixture: ComponentFixture<SamtStsaDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SamtStsaDComponent]
    });
    fixture = TestBed.createComponent(SamtStsaDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
