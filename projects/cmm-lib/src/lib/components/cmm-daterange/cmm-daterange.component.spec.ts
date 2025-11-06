import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmDaterangeComponent } from './cmm-daterange.component';

describe('CmmDaterangeComponent', () => {
  let component: CmmDaterangeComponent;
  let fixture: ComponentFixture<CmmDaterangeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmDaterangeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmDaterangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
