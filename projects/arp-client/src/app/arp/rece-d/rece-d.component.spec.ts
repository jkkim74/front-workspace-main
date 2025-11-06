import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceDComponent } from './rece-d.component';

describe('ReceDComponent', () => {
  let component: ReceDComponent;
  let fixture: ComponentFixture<ReceDComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReceDComponent]
    });
    fixture = TestBed.createComponent(ReceDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
