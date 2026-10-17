
function Navebar({user= {isLoggedIn: false , name : "Anenomous"}}){ // can props direct data as{isLoggedin}
  const {isLoggedIn , name} = user;
  return(
    <ul style={{display: "flex", gap:"20px",justifyContent:"center" ,alignItems:"center"}}>
      <li>Home</li>
      <li>Shop</li>
      <li>About</li>
      <li>{user.isLoggedIn ? user.name:"Login"}</li>
      <li>{isLoggedIn ? "Online":"Ofline"}</li>
    </ul>
  );
}

export default Navebar ; // default export