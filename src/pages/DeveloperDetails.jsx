import { useParams } from "react-router-dom";

function DeveloperDetails({ developers }) {
  const { id } = useParams();
  const dev = developers.find((d) => d.id === Number(id));

  if (!dev) return <h2 style={{ padding: 20 }}>Developer not found</h2>;

  return (
    <div className="details-container">
      <img src={dev.image} width="150" />
      <h2>{dev.name}</h2>
      <p>{dev.role}</p>
      <h3>₹{dev.price}</h3>
    </div>
  );
}

export default DeveloperDetails;
