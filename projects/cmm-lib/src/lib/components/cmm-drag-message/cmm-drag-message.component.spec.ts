import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmmDragMessageComponent } from './cmm-drag-message.component';

describe('CmmDragMessageComponent', () => {
  let component: CmmDragMessageComponent;
  let fixture: ComponentFixture<CmmDragMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CmmDragMessageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CmmDragMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
