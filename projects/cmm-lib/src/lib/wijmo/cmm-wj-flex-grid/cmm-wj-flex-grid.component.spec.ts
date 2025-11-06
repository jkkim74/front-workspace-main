import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmWjFlexGridComponent } from './cmm-wj-flex-grid.component';

describe('CmmWjFlexGridComponent', () => {
  let component: CmmWjFlexGridComponent;
  let fixture: ComponentFixture<CmmWjFlexGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmWjFlexGridComponent ]
    })
    .compileComponents();  

    fixture = TestBed.createComponent(CmmWjFlexGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
