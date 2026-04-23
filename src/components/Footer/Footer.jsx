import "./Footer.css";
import img29 from "../../assets/29.svg";
import img30 from "../../assets/30.svg";
import img31 from "../../assets/31.svg";
import img32 from "../../assets/32.svg";

function Foter() {
  return (
    <div className="foter">
      <div className="foter_logo">
        <img className="fot_img facebook" src={img29} alt="" />
        <img className="fot_img instagram" src={img30} alt="" />
        <img className="fot_img twitter" src={img31} alt="" />
        <img className="fot_img youtube" src={img32} alt="" />
      </div>
      <h3>Copyright 2023 Dscode | All rights reserved</h3>
    </div>
  );
}

export default Foter;
