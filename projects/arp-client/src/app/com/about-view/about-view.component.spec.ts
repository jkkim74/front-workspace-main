import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutViewComponent } from './about-view.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrModule } from 'ngx-toastr';
import { ModalModule } from 'ngx-bootstrap/modal';
import { CodePipe } from 'cmm-lib';

describe('AboutViewComponent', () => {
  let component: AboutViewComponent;
  let fixture: ComponentFixture<AboutViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientModule,
		    TranslateModule.forRoot(),
        ToastrModule.forRoot(),
        ModalModule.forRoot()
      ],
	    schemas: [NO_ERRORS_SCHEMA],
      declarations: [ AboutViewComponent, CodePipe ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
