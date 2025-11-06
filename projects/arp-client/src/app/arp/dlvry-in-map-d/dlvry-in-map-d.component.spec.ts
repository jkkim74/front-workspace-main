import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlvryInMapDComponent } from './dlvry-in-map-d.component';

describe('DlvryInMapDComponent', () => {
  let component: DlvryInMapDComponent;
  let fixture: ComponentFixture<DlvryInMapDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DlvryInMapDComponent]
    });
    fixture = TestBed.createComponent(DlvryInMapDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
