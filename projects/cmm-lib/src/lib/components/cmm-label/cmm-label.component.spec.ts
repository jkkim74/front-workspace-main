import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmLabelComponent } from './cmm-label.component';

describe('CmmLabelComponent', () => {
  let component: CmmLabelComponent;
  let fixture: ComponentFixture<CmmLabelComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmLabelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmLabelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
