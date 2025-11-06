import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DlvryInDComponent } from './dlvry-in-d.component';

describe('DlvryInDComponent', () => {
  let component: DlvryInDComponent;
  let fixture: ComponentFixture<DlvryInDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DlvryInDComponent]
    });
    fixture = TestBed.createComponent(DlvryInDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
