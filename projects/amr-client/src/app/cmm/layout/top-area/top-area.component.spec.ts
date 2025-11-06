import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopAreaComponent } from './top-area.component';
import { HttpClientModule } from '@angular/common/http';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('TopAreaComponent', () => {
  let component: TopAreaComponent;
  let fixture: ComponentFixture<TopAreaComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientModule
      ],
      declarations: [ TopAreaComponent ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
