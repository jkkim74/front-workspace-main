import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlvryOutDComponent } from './dlvry-out-d.component';

describe('DlvryOutDComponent', () => {
  let component: DlvryOutDComponent;
  let fixture: ComponentFixture<DlvryOutDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DlvryOutDComponent]
    });
    fixture = TestBed.createComponent(DlvryOutDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
