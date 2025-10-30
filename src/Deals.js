
function Deals(){
    const data= {
        chart: {
          type: 'bar'
        },
        plotOptions: {
          bar: {
            horizontal: true
          }
        },
        series: [{
          data: [{
            x: 'category A',
            y: 10
          }, {
            x: 'category B',
            y: 18
          }, {
            x: 'category C',
            y: 13
          }]
        }]
      }
return(
    <div className="col-xxl-3">
        <div className="card custom-card">
        <div class="card-header"> <div class="card-title">Total Deals</div> </div>
            <div className="card-body">
                
            </div>

        </div>

    </div>
)
}
export default Deals;