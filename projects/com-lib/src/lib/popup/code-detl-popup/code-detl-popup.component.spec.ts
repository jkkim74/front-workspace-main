import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeDetlPopupComponent } from './code-detl-popup.component';

describe('CodeDetlPopupComponent', () => {
  let component: CodeDetlPopupComponent;
  let fixture: ComponentFixture<CodeDetlPopupComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CodeDetlPopupComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CodeDetlPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
