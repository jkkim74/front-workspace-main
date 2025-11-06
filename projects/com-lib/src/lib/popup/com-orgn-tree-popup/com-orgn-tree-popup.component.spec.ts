import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComOrgnTreePopupComponent } from './com-orgn-tree-popup.component';

describe('ComOrgnTreePopupComponent', () => {
  let component: ComOrgnTreePopupComponent;
  let fixture: ComponentFixture<ComOrgnTreePopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComOrgnTreePopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComOrgnTreePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
