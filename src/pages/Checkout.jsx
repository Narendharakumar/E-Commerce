export default function Checkout(){
 return(
  <div className="card" style={{maxWidth:500,margin:'40px auto'}}>
   <h2>Checkout</h2>
   <input placeholder="Address"/>
   <input placeholder="Card Number"/>
   <button>Pay Now</button>
  </div>
 )
}
