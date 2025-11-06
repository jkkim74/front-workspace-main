import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeDetlMltPopupComponent } from './code-detl-mlt-popup.component';

describe('CodeDetlMltPopupComponent', () => {
  let component: CodeDetlMltPopupComponent;
  let fixture: ComponentFixture<CodeDetlMltPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CodeDetlMltPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CodeDetlMltPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
