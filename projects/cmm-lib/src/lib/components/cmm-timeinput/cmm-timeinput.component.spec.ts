import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmTimeinputComponent } from './cmm-timeinput.component';

describe('CmmTimeinputComponent', () => {
  let component: CmmTimeinputComponent;
  let fixture: ComponentFixture<CmmTimeinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmTimeinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmTimeinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
