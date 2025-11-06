import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlvryInComponent } from './dlvry-in.component';

describe('DlvryInComponent', () => {
  let component: DlvryInComponent;
  let fixture: ComponentFixture<DlvryInComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DlvryInComponent]
    });
    fixture = TestBed.createComponent(DlvryInComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
