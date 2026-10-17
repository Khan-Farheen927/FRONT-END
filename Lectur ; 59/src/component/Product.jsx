export const Product = ({ title, price }) => {
  return (
    <article style={{ backgroundColor: "white", color: "black" }}>
      <p>{title}</p>
      <p>{price}</p>
      <p>ProDucts Details</p>
    </article>
  );
};
