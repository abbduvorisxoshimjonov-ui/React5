import "./Story.css";

function Story({ image, name, job }) {
  return (
    <div className="sto_card">
      <img src={image} alt="" />
      <h3 className="stor_h3">{name}</h3>
      <p className="user_text">{job}</p>
    </div>
  );
}

export default Story;
