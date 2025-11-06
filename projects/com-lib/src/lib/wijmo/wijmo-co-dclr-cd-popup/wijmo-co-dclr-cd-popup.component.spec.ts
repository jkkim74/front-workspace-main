import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoCoDclrCdPopupComponent } from './wijmo-co-dclr-cd-popup.component';

describe('WijmoCoDclrCdPopupComponent', () => {
  let component: WijmoCoDclrCdPopupComponent;
  let fixture: ComponentFixture<WijmoCoDclrCdPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WijmoCoDclrCdPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoCoDclrCdPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
