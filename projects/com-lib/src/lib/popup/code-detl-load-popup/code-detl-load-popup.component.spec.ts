import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeDetlLoadPopupComponent } from './code-detl-load-popup.component';

describe('CodeDetlLoadPopupComponent', () => {
  let component: CodeDetlLoadPopupComponent;
  let fixture: ComponentFixture<CodeDetlLoadPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CodeDetlLoadPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CodeDetlLoadPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
