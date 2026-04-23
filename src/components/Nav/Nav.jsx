import "./Nav.css";
import img1 from "../../assets/1.svg";
import img2 from "../../assets/2.svg";
import img3 from "../../assets/3.svg";

function Nav() {
  return (
    <div className="title">
      <img src={img1} alt="" />
      <div className="mini_title">
        <a href="">Home</a>
        <div className="box">
          <a href="">Menu</a>
          <img className="img2" src={img2} alt="" />
        </div>
        <div className="box">
          <a href="">Services</a>
          <img className="img2" src={img2} alt="" />
        </div>
        <a href="">Offers</a>
      </div>
      <div className="box3">
        <img className="image" src={img3} alt="" />
        <button className="nav_btn">Contact</button>
      </div>
    </div>
  );
}

export default Nav;
