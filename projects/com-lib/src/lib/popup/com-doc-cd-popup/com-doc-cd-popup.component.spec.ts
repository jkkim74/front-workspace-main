import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ComDocCdPopupComponent } from './com-doc-cd-popup.component';

describe('ComDocCdPopupComponent', () => {
  let component: ComDocCdPopupComponent;
  let fixture: ComponentFixture<ComDocCdPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ComDocCdPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ComDocCdPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
