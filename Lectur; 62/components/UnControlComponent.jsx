import { useState } from "react";

function UnControlComponent() {

  function signup(e) {

    e.preventDefault();
    const formData = new FormData(e.target);
    console.log(Object.fromEntries(formData));

  }



  console.log("re rendar");

  return (
    <div>
      <h1> Form In React (UnControlComponent)</h1>
      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name</label>
        <input type="text" name="name" id="name" />
        <br />
        <label htmlFor="email">Email</label>
        <input type="text" name="email" id="email" />
        <br />
        <label htmlFor="password">password</label>
        <input type="text" name="password" id="password" />
        <br />
        <button>Submit</button>
      </form>
    </div>
    // <>
    //  {/* <ControlComponent/> */}
    // </>
  );
}

export default UnControlComponent;
