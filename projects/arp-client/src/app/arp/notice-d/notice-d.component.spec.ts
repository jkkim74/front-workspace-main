import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoticenDComponent } from './notice-d.component';

describe('NoticenDComponent', () => {
  let component: NoticenDComponent;
  let fixture: ComponentFixture<NoticenDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NoticenDComponent]
    });
    fixture = TestBed.createComponent(NoticenDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
