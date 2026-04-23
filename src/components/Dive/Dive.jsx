import "./Dive.css";
import img4 from "../../assets/Polygon 1.svg";
import img5 from "../../assets/5.svg";
import img6 from "../../assets/6.svg";

function Dive() {
  return (
    <div className="ota2">
      <div className="texts">
        <h1 className="dive_h1">
          Dive into Delights <br /> Of Delectable <span>Food</span>{" "}
        </h1>
        <p className="dive_p">
          Where Each Plate Weaves a Story of Culinary <br /> Mastery and
          Passionate Craftsmanship
        </p>
        <div className="mini_box">
          <button className="dive_btn">Order Now</button>
          <div className="dive_box">
            <h3>Watch Video</h3>
            <img className="dive_img" src={img4} alt="" />
          </div>
        </div>
      </div>
      <div className="box10">
        <img className="imagess1" src={img6} alt="" />
        <img className="imagess" src={img5} alt="" />
      </div>
    </div>
  );
}

export default Dive;
