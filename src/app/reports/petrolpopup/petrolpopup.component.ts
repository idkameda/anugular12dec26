import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute,Router } from '@angular/router';
import { IMonthReport } from '../report';
import { ReportService } from '../report.service';

@Component({
  selector: 'app-petrolpopup',
  templateUrl: './petrolpopup.component.html',
  styleUrls: ['./petrolpopup.component.css']
})
export class PetrolPopupComponent implements OnInit {
reportData: IMonthReport;  
selectMonth:string="1";
  @Input()
  MonthIn: number;
  @Input()
  YearIn: number;

  constructor( private _reportService: ReportService) { 
      
    }
  ngOnInit() {
    this.loadData();
  }
  async loadData()
  {
    const param=this.MonthIn;
    const param2=this.YearIn;
    // this.selectMonth=param;
    let data = JSON.stringify({ 'CrudType': '0', 'YearIndex': param2, 'MonthIndex': param })
    //let objOutput;
    // this._reportService.getMonthReport(data)
    //   .subscribe(objOutput => this.reportData = objOutput);
    let objOutput = await  this._reportService.getMonthReportPopupasync(data);
    this.reportData = objOutput;
    

  }
}