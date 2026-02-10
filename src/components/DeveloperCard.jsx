import { Link } from "react-router-dom";

function DeveloperCard({ dev, onDelete }) {
  return (
    <div className="developer-card">
      <img src={dev.image} width="80" />
      <h3>{dev.name}</h3>
      <p>{dev.role}</p>
      <p className="price">₹{dev.price}</p>

      <div className="card-buttons">
        <Link to={`/developer/${dev.id}`}>
          <button>View</button>
        </Link>
        <Link to={`/edit/${dev.id}`}>
          <button>Edit</button>
        </Link>
        <button onClick={() => onDelete(dev.id)}>Delete</button>
      </div>
    </div>
  );
}
export default DeveloperCard;
