import Smallcard from "./Smallchart";
function Rowonechartsec(){
    const Chartdata=
    [
        {
          id: 101,
          name: "Laptop",
          price: 999.99,
          category: "Electronics appliances",
          inStock: true,
          ratings:3
        },
        {
          id: 102,
          name: "Smartphone",
          price: 599.99,
          category: "Calling appliances",
          inStock: false,
          ratings: 4
        },
        {
          id: 103,
          name: "Coffee Maker",
          price: 49.99,
          category: "Home Appliances",
          inStock: true,
          ratings:5
        },
        {
          id: 104,
          name: "Mixer",
          price: 59.99,
          category: "Kitchen appliance",
          inStock: true,
          ratings:5
        }
      ]


      return(
        
        <div className="row">
          {Chartdata.map((item)=>{
          return(
            // <div className="col-xl-3">i love india</div>
            <Smallcard key={item.id} data={item} />
          )
        })}
          
            
        </div>
      )
      
}
export default Rowonechartsec;
