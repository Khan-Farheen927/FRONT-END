import { Product } from "./Product";

function Products({products =[]}) {
  return (
    <div>
      {products.map(({ title, price }, i) => {
        return <Product key={i} title={title} price={price} />;
      })}
    </div>
  );
}

export default Products;
