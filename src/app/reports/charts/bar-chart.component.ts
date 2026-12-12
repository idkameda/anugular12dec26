import { Component, OnInit } from '@angular/core';
import {Chart} from 'chart.js/auto';
import { ReportService } from '../report.service';
// import { IChart } from '../report';

@Component({
    selector: 'app-bar-chart',
    templateUrl: './bar-chart.component.html'
  })
export class BarChartComponent implements OnInit {
    public chart: any;
    // public objOutput2: IChart;
    private data1:string[] = [];// = ['Apr 24', 'May 24', 'Jun 24','Jul 24', 'Aug 24', 'Sep 24', 'Oct 24','Nov 24', ];
    private data2:string[] =[];//['467','576', '572', '79', '92', '574', '573', '576'];
    private data3:string[]=[];//['467','576', '572', '79', '92', '574', '573', '576'];
    constructor(private _reportService: ReportService) {
    //   this._reportService.selectChartData('2025').subscribe((response:any)=>{ 
    //   this.data1=response.Table;
    //   this.data2=response.Table1;
    //   this.data3=response.Table2;
    //   console.log(response);
    //   console.log(this.data1);
    //   console.log(this.data2);
    //    console.log(this.data3);
    // }); 
}
    // ngOnInit(){
       
    
    //     this.createChart();
    // }
    async ngOnInit(): Promise<void> {
      try {
        const data = await this._reportService.selectChartDataasync('2024');
        debugger
        var json = JSON.parse(data);
        this.data1=json.Table;
        this.data2= json.Table1;
        this.data3= json.Table2;

        console.log(json);
          console.log(json.Table);
      console.log(json.Table1);
       console.log(json.Table2);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
      
      this.createChart();
    }
    createChart(){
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
          aspectRatio:2.5
        }
        
      });
    }
}