import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComAiQpopupComponent } from './com-ai-qpopup.component';

describe('ComAiQpopupComponent', () => {
  let component: ComAiQpopupComponent;
  let fixture: ComponentFixture<ComAiQpopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ComAiQpopupComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComAiQpopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
