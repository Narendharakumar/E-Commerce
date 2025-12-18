export default function Signup(){
 return(
  <div className="card" style={{maxWidth:400,margin:'40px auto'}}>
   <h2>Signup</h2>
   <input placeholder="Name"/>
   <input placeholder="Email"/>
   <input placeholder="Password" type="password"/>
   <button>Create Account</button>
  </div>
 )
}
