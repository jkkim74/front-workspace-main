import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmYearinputComponent } from './cmm-yearinput.component';

describe('CmmYearinputComponent', () => {
  let component: CmmYearinputComponent;
  let fixture: ComponentFixture<CmmYearinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmYearinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmYearinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
