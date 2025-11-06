import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlvryOutMapComponent } from './dlvry-out-map.component';

describe('DlvryOutMapComponent', () => {
  let component: DlvryOutMapComponent;
  let fixture: ComponentFixture<DlvryOutMapComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DlvryOutMapComponent]
    });
    fixture = TestBed.createComponent(DlvryOutMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
