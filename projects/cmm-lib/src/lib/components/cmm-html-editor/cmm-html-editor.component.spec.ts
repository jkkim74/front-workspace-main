import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmHtmlEditorComponent } from './cmm-html-editor.component';

describe('CmmHtmlEditorComponent', () => {
  let component: CmmHtmlEditorComponent;
  let fixture: ComponentFixture<CmmHtmlEditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmHtmlEditorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmHtmlEditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
