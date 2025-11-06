import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmTextareaComponent } from './cmm-textarea.component';

describe('CmmTextareaComponent', () => {
  let component: CmmTextareaComponent;
  let fixture: ComponentFixture<CmmTextareaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmTextareaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmTextareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
