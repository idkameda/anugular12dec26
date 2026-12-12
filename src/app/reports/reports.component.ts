import { Component, OnInit, ViewChild } from '@angular/core';
import { IReport } from './report';
import { ReportService } from './report.service';
import { FormControl, FormGroup, Validators, FormBuilder, NgForm } from '@angular/forms';
import { AlertService } from '../_alert';
import {Chart} from 'chart.js/auto';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css'],
  providers: [ReportService]
})
export class ReportsComponent implements OnInit {   
  public chart: any; 
  private data1:string[] = [];
  private data2:string[] =[];
  private data3:string[]=[];
MonthIn:number=1;
YearIn:number=2000;
  options = {
    autoClose: true,
    keepAfterRouteChange: false
  };
  reportData: IReport;
  submitted = false;
  retVal: number = 0;
popupPetrolView:boolean=false;
popupExpenseView:boolean=false;
  planModel: any = { start_time: new Date() };

  selectedRadioButtonValue: string = "2027";
  defaultYear = '2027';
  FuelType='Petrol';
  TodaysDate = new Date();
  popup: boolean = false;
  popupPetrol: boolean = false;
  popupPetrol2:boolean=false;

  constructor(private _reportService: ReportService,
    private formBuilder: FormBuilder,
    public alertService: AlertService) {
  }

  getMonthIn(monthIn:number):number{
    this.MonthIn=monthIn;
    return this.MonthIn;
  }
  getYearIn(yearIn:number):number{
    this.YearIn=yearIn;
    return this.YearIn;
  }
  postForm!: FormGroup;
  get TranDate() {
    return this.postForm.get('TranDate') as FormControl;
  }
  async ngOnInit(): Promise<void> {
    this.postForm = this.formBuilder.group({
      TranDate: ['', Validators.required]
    });
    this.loadGrid();

    await this.getChartData();

    this.createChart();
  }

  async getChartData() {
    try {
      const data = await this._reportService.selectChartDataasync(this.defaultYear);
      debugger
      var json = JSON.parse(data);
      this.data1 = json.Table;
      this.data2 = json.Table1;
      this.data3 = json.Table2;

      console.log(json);
      console.log(json.Table);
      console.log(json.Table1);
      console.log(json.Table2);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }
  createChart(){
     // this.chart.clear();
     //this.chart
     if (this.chart) {    this.chart.destroy();  } 
     
    this.chart = new Chart("MyChart", {
      type: 'bar', //this denotes tha type of chart

      data: {// values on X-Axis
        labels: this.data1, 
           datasets: [
          {
            label: "Expense",
            data: this.data2,
            backgroundColor: '#9999ff'
          },
          {
            label: "Petrol+Diesel",
            data: this.data3,
            backgroundColor: '#b3fff0'
          }  
        ]
      },
      options: {
        aspectRatio:3,responsive:true
      }
      
    });
  }

  async loadGrid(): Promise<void> {
    let data = JSON.stringify({ 'CrudType': '0', 'dtSave': [{ 'YearIndex': this.selectedRadioButtonValue, 'MonthIndex': '2024' }] })

    let objOutput = await this._reportService.getReportaync(data);
    this.reportData = objOutput;
  }
  get f() { return this.postForm.controls; }

  getMonthCount(): number {
    // if (this.reportData != undefined)
    //   return this.reportData.Table.length;
    // else
    return 0;
  }
  //getFuelType='Diesel';
  getFuelType():string{
    return this.FuelType;
  }
 
  async onReportCountRadioButtonChange(selectedRadioButtonValue: string): Promise<void> {
    this.selectedRadioButtonValue = selectedRadioButtonValue;
    //let data = JSON.stringify({ 'CrudType': '0', 'YearIndex': selectedRadioButtonValue, 'MonthIndex': '1' })
    let data = JSON.stringify({ 'CrudType': '0', 'dtSave': [{ 'YearIndex': this.selectedRadioButtonValue, 'MonthIndex': '1' }] });
    // let objOutput;
    // this._reportService.getReport(data)
    //   .subscribe(objOutput => this.reportData = objOutput);
  this.defaultYear = this.selectedRadioButtonValue;
    let objOutput = await this._reportService.getReportaync(data);
    this.reportData = objOutput;
    await this.getChartData();
    this.createChart();
  }
  @ViewChild('myForm') public form: NgForm;
  async onSubmit() {
    console.log(this.form);

    let data = JSON.stringify({
      'CrudType': '1', 'dtSave': [{
        'TranDate': this.form.value.TranDate,
        'BankDesc': this.form.value.BankDesc,
        'BankDesc2': this.form.value.BankDesc2,
        'MyDesc': this.form.value.MyDesc,
        'AmtDeducted': this.form.value.AmtDeducted,
        'PaidUsing': this.form.value.PaidUsing,
        'IsInvestment': this.form.value.IsInvestment,
        'FYYear': this.form.value.FYYear
      }]
    })
    let objOutput;
    objOutput = await this._reportService.getReportaync(data);

    if (objOutput == 1) {
      this.alertService.success('Success!!', this.options);
   
      this.resetForm();
    }
  }

  @ViewChild('myFormPetrol') public formPetrol: NgForm;
  async onSubmitPetrol(){
    console.log(this.formPetrol);

    let data = JSON.stringify({
      'CrudType': '2', 'dtSave': [{
        'TranType':this.FuelType,
        'TranDate': this.formPetrol.value.TranDate,
        'BankDesc': this.formPetrol.value.BankDesc,
        'MyDesc': this.formPetrol.value.MyDesc,
        'AmtDeducted': this.formPetrol.value.AmtDeducted,
        'PaidUsing': this.formPetrol.value.PaidUsing,
        'TotalLitre': this.formPetrol.value.TotalLitre,
        'FYYear': this.formPetrol.value.FYYear,
        'MyLocation':this.formPetrol.value.MyLocation,
        'KMDriven': this.formPetrol.value.KMDriven
      }]
    });
    console.log('data', data);
    let objOutput;
    objOutput = await this._reportService.getReportaync(data);

    debugger;
    if (objOutput == 1) {
      this.alertService.success('Success!!', this.options);

      this.resetForm();
    }
  }

  resetForm() {
    this.form.controls['BankDesc'].reset();
    this.form.controls['BankDesc2'].reset();
    this.form.controls['MyDesc'].reset();
    this.form.controls['AmtDeducted'].reset();
    this.form.controls['PaidUsing'].reset();
    this.form.controls['IsInvestment'].reset();
  }
  //<input type="text" (change)="onSearchChange($event)" />
  onSearchChange(event: any): void {
    console.log(event.target.value);
    this.defaultYear = event.target.value;
  }

}