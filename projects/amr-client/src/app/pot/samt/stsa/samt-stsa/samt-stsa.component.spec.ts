import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SamtStsaComponent } from './samt-stsa.component';

describe('SamtLisaComponent', () => {
  let component: SamtStsaComponent;
  let fixture: ComponentFixture<SamtStsaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SamtStsaComponent]
    });
    fixture = TestBed.createComponent(SamtStsaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
