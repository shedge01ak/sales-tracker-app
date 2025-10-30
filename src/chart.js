
import "./boxchart.css"
import Chart from "react-apexcharts";

function BoxChart(){
     const data= {
          
        series: [{
          name: 'series1',
          data: [31, 40, 28, 51, 42, 109, 100]
        }, {
          name: 'series2',
          data: [11, 32, 45, 32, 34, 52, 41]
        }],
        options: {
          chart: {
            height: 250,
            width: 300,
            type: 'area'
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            curve: 'smooth'
          },
          xaxis: {
            type: 'datetime',
            categories: ["2018-09-19T00:00:00.000Z", "2018-09-19T01:30:00.000Z", "2018-09-19T02:30:00.000Z", "2018-09-19T03:30:00.000Z", "2018-09-19T04:30:00.000Z", "2018-09-19T05:30:00.000Z", "2018-09-19T06:30:00.000Z"]
          },
          tooltip: {
            x: {
              format: 'dd/MM/yy HH:mm'
            },
          },
        },
      
      
      };
    
    return(
        <div className="col-xxl-9 col-xl-8">
        <div className="card custom-card">
  <div className="card-header justify-content-between">
    <div className="card-title">
    Revenue Analytics
    </div>
    <div className="dropdown"> 
      <a href="javascript:void(0);" className="p-2 fs-12 text-muted show" data-bs-toggle="dropdown" aria-expanded="true">
         View All
         <i className="ri-arrow-down-s-line align-middle ms-1 d-inline-block"></i> 
         </a>
          <ul className="dropdown-menu show" role="menu" style={{position: "absolute", inset: "0px auto auto 0px", margin: "0px", transform:"translate3d(0px, 29.3333px, 0px)"}}  data-popper-placement="bottom-start"> 
            <li><a className="dropdown-item" href="javascript:void(0);">Today</a></li> 
            <li><a className="dropdown-item" href="javascript:void(0);">This Week</a></li> 
            <li><a className="dropdown-item" href="javascript:void(0);">Last Week</a></li> 
          </ul>
          </div>
  </div>
  <div className="card-body">
  <Chart options={data.options} series={data.series} type="area"  />
  </div>
</div>
</div>
       
    )
    
}
    

export default BoxChart;