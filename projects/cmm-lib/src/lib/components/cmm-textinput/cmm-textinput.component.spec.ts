import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmTextinputComponent } from './cmm-textinput.component';

describe('CmmTextinputComponent', () => {
  let component: CmmTextinputComponent;
  let fixture: ComponentFixture<CmmTextinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmTextinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmTextinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
