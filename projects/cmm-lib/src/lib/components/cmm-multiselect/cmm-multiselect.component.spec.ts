import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmMultiselectComponent } from './cmm-multiselect.component';

describe('CmmMultiselectComponent', () => {
  let component: CmmMultiselectComponent;
  let fixture: ComponentFixture<CmmMultiselectComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CmmMultiselectComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CmmMultiselectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
