import { useState } from "react";

function ControlComponent() {
  // const [name, setName] = useState("");
  // const [emai, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  const [form, setForm] = useState({ name: "Farheen", email: "", password: "" });

  function signup(e) {
    e.preventDefault();
    console.log(form);
  }

  function handleInput(e) {
    // let value=e.target.value;
    // let name=e.target.value;

    const { value, name } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  console.log("re rendar");

  return (
    <div>
      <h1>Form In React (ControlComponent)  - {form.name}</h1>
      <form action="" onSubmit={signup}>
        <label htmlFor="name">Name</label>
        <input value={form.name} type="text" name="name" id="name" onInput={handleInput} />
        <br />
        <label value={form.email} htmlFor="email">Email</label>
        <input type="text" name="email" id="email" onInput={handleInput} />
        <br />
        <label htmlFor="password">password</label>
        <input
          type="text"
          name="password"
          id="password"
          onInput={handleInput}
        />
        <br />
        <button>Submit</button>
      </form>
    </div>
  );
}

export default ControlComponent;
