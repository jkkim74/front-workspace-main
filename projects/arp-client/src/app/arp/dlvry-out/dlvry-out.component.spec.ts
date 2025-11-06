import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlvryOutComponent } from './dlvry-out.component';

describe('DlvryOutComponent', () => {
  let component: DlvryOutComponent;
  let fixture: ComponentFixture<DlvryOutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DlvryOutComponent]
    });
    fixture = TestBed.createComponent(DlvryOutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
