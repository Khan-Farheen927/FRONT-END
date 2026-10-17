const user = {
  name: "Farheen",
  isLoggedIn: true,
};

const products = [
  {
    title: "Shouse",
    price: "12333",
  },
  {
    title: "Gold",
    price: "10002333",
  },
  {
    title: "Silver",
    price: "1900000",
  },
];

import Body from "./component/Body";
import { Footer } from "./component/Footer";// Named Import
// import Footer2 from "./component/Footer";
// import Footerrenamemethod1, {Footer2 as Footerrename2} from "./component/Footer"; // rename 
import Navebar from "./component/Navebar"; //Default Import
import { Product } from "./component/Product";
import Products from "./component/Products";


function App() {
  return (
    <div>
      <Navebar user={user}/>
      <Products products={products}/>
      <Body/>
      <Footer/>
    </div>
  );
}

export default App;
