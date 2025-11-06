import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmDateinputComponent } from './cmm-dateinput.component';

describe('CmmDateinputComponent', () => {
  let component: CmmDateinputComponent;
  let fixture: ComponentFixture<CmmDateinputComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmDateinputComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmDateinputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
