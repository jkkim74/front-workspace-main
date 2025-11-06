import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmNumberinputComponent } from './cmm-numberinput.component';

describe('CmmNumberinputComponent', () => {
  let component: CmmNumberinputComponent;
  let fixture: ComponentFixture<CmmNumberinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmNumberinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmNumberinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
