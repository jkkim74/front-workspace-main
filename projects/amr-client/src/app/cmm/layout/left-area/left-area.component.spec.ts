import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeftAreaComponent } from './left-area.component';
import { ToastrModule } from 'ngx-toastr';
import { TranslateModule } from '@ngx-translate/core';
import { HttpClientModule } from '@angular/common/http';
import { ModalModule } from 'ngx-bootstrap/modal';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('LeftAreaComponent', () => {
  let component: LeftAreaComponent;
  let fixture: ComponentFixture<LeftAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
        ToastrModule.forRoot(),
        ModalModule.forRoot(),
        TranslateModule.forRoot()
      ],
      declarations: [ LeftAreaComponent ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeftAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
