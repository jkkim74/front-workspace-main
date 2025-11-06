import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmDatetimeComponent } from './cmm-datetime.component';

describe('CmmDatetimeComponent', () => {
  let component: CmmDatetimeComponent;
  let fixture: ComponentFixture<CmmDatetimeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmDatetimeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmDatetimeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
