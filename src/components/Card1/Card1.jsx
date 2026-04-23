import "./Card1.css";

function Card1({ image, name, count }) {
  return (
    <>
    

      <div className="useres_card">
        <img className="user_img" src={image} alt="" />
        <h3>{name}</h3>
        <p>{count}</p>
      </div>
    </>
  );
}

export default Card1;
