import Hero from './Hero.jsx'
import Card from './Card.jsx'
// import { ReactTyped } from "react-typed";
function Homepage() {
  const items = ["1", "2", "3", "4","1", "2"];
  return (
   <div>
    <Hero/>
    <div className='card-container'>
       <h1> Projelerim Hakkında...</h1>
       {items.map((item, i) => (
        <Card key={i} text={item} index={i} />
      ))}
    </div>
   </div>
  );
}
export default Homepage;
