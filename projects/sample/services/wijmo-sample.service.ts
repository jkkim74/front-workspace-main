import { Injectable } from '@angular/core';
import * as wjcCore from '@grapecity/wijmo';

interface Expense {
	Date: Date,
	Description: string,
	Hotel: number,
	Transport: number,
	Fuel: number,
	Meal: number,
	Misc: number,
	Total?: number
}

export interface Employee {
	Id: string;
	Name: string;
	Department: string;
	Position: string;
	SSN: string;
	Manager: string;
	Purpose: string;
	Attachment: boolean;
	Advance: number;
	Expenses: Expense[];
}

@Injectable({
	providedIn: 'root'
  })
export class WijmoSampleService {

  constructor() { }

  getData(count: number): wjcCore.ObservableArray {
         const countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
         data = new wjcCore.ObservableArray();
         for (let i = 0; i < count; i++) {
         data.push({
                 id: i,
                 country: countries[i % countries.length],
                 date: new Date(2014, i % 12, i % 28),
                 amount: Math.random() * 10000,
                 active: i % 4 === 0
             });
         }
     return data;
  }

  getEmployees(): Employee[] {
		return [
			{
				Id: 'E892659',
				Name: 'Robert King',
				Department: 'Sales',
				Position: 'Sales Representative',
				SSN: 'A37830',
				Manager: 'Andrew Fuller',
				Purpose: 'On business',
				Attachment: true,
				Advance: 1000,
				Expenses: this.getExpenses()
			},
			{
				Id: 'E3667093',
				Name: 'John Taylor',
				Department: 'Sales',
				Position: 'Sales Representative',
				SSN: 'A83745',
				Manager: 'Andrew Fuller',
				Purpose: 'On business',
				Attachment: false,
				Advance: 800,
				Expenses: this.getExpenses()
			},
			{
				Id: 'E294989',
				Name: 'Gregory Allen',
				Department: 'Sales',
				Position: 'Sales Representative',
				SSN: 'A23927',
				Manager: 'Andrew Fuller',
				Purpose: 'On business',
				Attachment: true,
				Advance: 1200,
				Expenses: this.getExpenses()
			}
		];
  }

  getExpenses(): Expense[] {
		// [5; 10]
		var count = 5 + Math.round(Math.random() * 5),
			res: Expense[] = [],
			msPerDay = 1000 * 24 * 60 * 60,
			curDate = Date.now() - 60 * msPerDay;

		for (var i = 0; i < count; i++) {
			res.push({
				Date: new Date(curDate),
				Description: 'Customer visit',
				Hotel: 30 + Math.random() * 200,
				Transport: 10 + Math.random() * 150,
				Fuel: Math.random() * 50,
				Meal: 30 + Math.random() * 170,
				Misc: Math.random() * 220
			});

			res[i].Total = res[i].Hotel + res[i].Transport + res[i].Fuel + res[i].Meal + res[i].Misc;

			curDate += msPerDay * Math.round(Math.random() * 4);
		}

		return res;
	}

}
