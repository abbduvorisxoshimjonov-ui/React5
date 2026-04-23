import "./Card2.css";

function Card2({ images, image, name, count, job, star }) {
  return (
    <>
      <div className="salat_card">
        <img className="salat_images" src={images} alt="" />
        <img className="salat_img" src={image} alt="" />
        <div className="card2_text">
          <h2 className="salat_h3">{name}</h2>
          <p className="salat_h3">{count}</p>
          <div className="text">
            <h3>{job}</h3>
            {/* <img className="images19" src={imagesss} alt="" /> */}
            <p>{star}</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Card2;
