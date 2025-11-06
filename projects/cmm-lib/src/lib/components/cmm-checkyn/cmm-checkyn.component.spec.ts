import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmCheckynComponent } from './cmm-checkyn.component';

describe('CmmCheckynComponent', () => {
  let component: CmmCheckynComponent;
  let fixture: ComponentFixture<CmmCheckynComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmCheckynComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmCheckynComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
