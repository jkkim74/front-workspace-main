import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmWjFlexGridServiceComponent } from './cmm-wj-flex-grid-service.component';

describe('CmmWjFlexGridServiceComponent', () => {
  let component: CmmWjFlexGridServiceComponent;
  let fixture: ComponentFixture<CmmWjFlexGridServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CmmWjFlexGridServiceComponent ]
    })
    .compileComponents();  

    fixture = TestBed.createComponent(CmmWjFlexGridServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
