import DeveloperCard from "../components/DeveloperCard";

function Developers({ developers, setDevelopers }) {
  const deleteDeveloper = (id) => {
    setDevelopers(developers.filter((dev) => dev.id !== id));
  };

  if (!developers) return <h2>Loading...</h2>;

  return (
    <div className="developers-container">
      <div className="developer-grid">
        {developers.map((dev) => (
          <DeveloperCard key={dev.id} dev={dev} onDelete={deleteDeveloper} />
        ))}
      </div>
    </div>
  );
}

export default Developers;
