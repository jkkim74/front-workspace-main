import { Component, EventEmitter, OnChanges, OnInit, Input, Output, SimpleChanges } from '@angular/core';
import { startOfDay, endOfDay, subDays, addDays, endOfMonth, isSameDay, isSameMonth, addHours } from 'date-fns';
import { CalendarEvent, CalendarEventAction, CalendarEventTimesChangedEvent, CalendarView } from 'angular-calendar';
import { Subject } from 'rxjs';
import { DateUtil } from '../../utils/DateUtil';

@Component({
  selector: 'cmm-schdl-month',
  templateUrl: './cmm-schdl-month.component.html',
  styleUrls: ['./cmm-schdl-month.component.css']
})
export class CmmSchdlMonthComponent implements OnInit, OnChanges {
  @Input() public schdlList: Array<any> = [];
  @Input() public schdDate = '';
  @Input() public editable = false;
  @Output() eventClick: EventEmitter<any> = new EventEmitter();
  @Output() dayClick: EventEmitter<any> = new EventEmitter();

  public events: CalendarEvent[] = [];
  public viewDate: Date = new Date();
  public refresh = new Subject<void>();
  public activeDayIsOpen: boolean = false;

  private colors: any = {
    red: { primary: '#ad2121', secondary: '#FAE3E3'},
    blue: { primary: '#1e90ff', secondary: '#D1E8FF'},
    yellow: { primary: '#e3bc08', secondary: '#FDF1BA'}
  };

  public actions: CalendarEventAction[] = [
    {
      label: '<i class="fa fa-edit"></i>',
      a11yLabel: 'Edit',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.handleEvent('Edit', event);
      },
    }/*,
    {
      label: '<i class="fa fa-trash"></i>',
      a11yLabel: 'Delete',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.events = this.events.filter((iEvent) => iEvent !== event);
        this.handleEvent('Delete', event);
      },
    },*/
  ];

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void { 
    if(changes.hasOwnProperty('schdDate')){
      if(this.schdDate){
        this.viewDate = DateUtil.stringToDate(this.schdDate);
      }else{
        this.viewDate = new Date();
      }
    }else if(changes.hasOwnProperty('schdlList')){
      this.makeDataSource();
    }
    this.activeDayIsOpen = false;
  }

  private makeDataSource(){
    this.events = [];
    this.schdlList.forEach((item: any, idx: number)=>{
      let color = this.colors.red;
      if(idx%3 === 1){
        color = this.colors.red;
      }else if(idx%3 === 2){
        color = this.colors.blue;
      }else{
        color = this.colors.yellow;
      }
      this.events.push({
        start: DateUtil.stringToDate(item.startDt),
        end: item.endDt? DateUtil.stringToDate(item.endDt) : undefined,
        title: item.title,
        id: item.schdlId,
        meta: item.schdlDetl,
        color: color,
        actions: this.editable? this.actions : undefined
      });
    });
/*{
      start: subDays(startOfDay(new Date()), 1),
      end: addDays(new Date(), 1),
      title: 'A 3 day event',
      color: colors.red,
      actions: this.actions,
      allDay: true,
      resizable: {
        beforeStart: true,
        afterEnd: true,
      },
      draggable: true,
    }*/
  }

  public handleEvent(action: string, event: CalendarEvent): void {
    const eventData = { event, action };
    this.eventClick.emit(eventData);
  }

  public dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    if (isSameMonth(date, this.viewDate)) {
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
      this.viewDate = date;
    }
    this.dayClick.emit({date, events});
  }

  public eventTimesChanged({
    event,
    newStart,
    newEnd,
  }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map((iEvent) => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd,
        };
      }
      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
  }

  public addEvent(): void {
    this.events = [
      ...this.events,
      {
        title: 'New event',
        start: startOfDay(new Date()),
        end: endOfDay(new Date()),
        color: this.colors.red,
        /*draggable: true,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },*/
      },
    ];
  }

  deleteEvent(eventToDelete: CalendarEvent) {
    this.events = this.events.filter((event) => event !== eventToDelete);
  }

}
