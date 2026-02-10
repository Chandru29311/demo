import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AddDeveloper({ developers, setDevelopers }) {
  const [form, setForm] = useState({
    name: "",
    role: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: URL.createObjectURL(file) });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDev = {
      id: Date.now(),
      ...form,
    };

    setDevelopers([...developers, newDev]);

    setForm({
      name: "",
      role: "",
      price: "",
      image: "",
    });
  };

  return (
    <div className="form-container">
      <h2>Add New Developer</h2>
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="role"
        placeholder="Role"
        value={form.role}
        onChange={handleChange}
      />

      <input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />

      <input type="file" onChange={handleImage} />

      {form.image && <img src={form.image} width="80" />}

      <button>Add Developer</button>
    </form>
    </div>
  );
}

export default AddDeveloper;
