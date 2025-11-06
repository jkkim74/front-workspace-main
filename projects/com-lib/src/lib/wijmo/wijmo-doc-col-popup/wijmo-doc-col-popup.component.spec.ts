import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WijmoColColPopupComponent } from './wijmo-doc-col-popup.component';

describe('WijmoColColPopupComponent', () => {
  let component: WijmoColColPopupComponent;
  let fixture: ComponentFixture<WijmoColColPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WijmoColColPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WijmoColColPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
