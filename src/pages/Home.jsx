import {motion} from 'framer-motion';
export default function Home(){
 const products=[{id:1,name:'Watch',price:2999},{id:2,name:'Headphones',price:1999}];
 return(
  <div className="grid">
   {products.map(p=>(
    <motion.div className="card" key={p.id} whileHover={{scale:1.05}}>
     <h3>{p.name}</h3>
     <p>₹{p.price}</p>
     <button>Add to Cart</button>
    </motion.div>
   ))}
  </div>
 )
}
