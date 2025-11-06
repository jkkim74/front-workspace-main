import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmRadioboxComponent } from './cmm-radiobox.component';

describe('CmmRadioboxComponent', () => {
  let component: CmmRadioboxComponent;
  let fixture: ComponentFixture<CmmRadioboxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmRadioboxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmRadioboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
