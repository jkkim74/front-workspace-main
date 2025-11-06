import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmModalSelectComponent } from './cmm-modal-select.component';

describe('CmmModalSelectComponent', () => {
  let component: CmmModalSelectComponent;
  let fixture: ComponentFixture<CmmModalSelectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmModalSelectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmModalSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
