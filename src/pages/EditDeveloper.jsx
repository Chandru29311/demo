import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditDeveloper({ developers, setDevelopers }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const developerToEdit = developers.find((dev) => dev.id === parseInt(id));

  const [form, setForm] = useState({
    name: "",
    role: "",
    price: "",
    image: "", // this will store preview URL
  });

  useEffect(() => {
    if (developerToEdit) {
      setForm({
        name: developerToEdit.name,
        role: developerToEdit.role,
        price: developerToEdit.price,
        image: developerToEdit.image,
      });
    }
  }, [developerToEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: URL.createObjectURL(file) });
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    const updatedDevelopers = developers.map((dev) =>
      dev.id === parseInt(id) ? { ...dev, ...form } : dev,
    );

    setDevelopers(updatedDevelopers);
    navigate("/developers");
  };

  return (
    <div className="edit-developer-container">
      <h2>Edit Developer</h2>
      <form onSubmit={handleSave}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Role</label>
        <input
          type="text"
          name="role"
          value={form.role}
          onChange={handleChange}
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <label>Image</label>
        <input type="file" onChange={handleImage} accept="image/*" />

        {form.image && (
          <img
            src={form.image}
            alt="Preview"
            width="80"
            style={{ marginTop: "10px", borderRadius: "8px" }}
          />
        )}

        <div className="form-buttons">
          <button type="submit" className="save-btn">
            Save
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/developers")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditDeveloper;
