import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmCheckboxComponent } from './cmm-checkbox.component';

describe('CmmCheckboxComponent', () => {
  let component: CmmCheckboxComponent;
  let fixture: ComponentFixture<CmmCheckboxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmCheckboxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
