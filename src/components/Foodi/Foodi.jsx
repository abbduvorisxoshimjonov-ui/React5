import "./Foodi.css";
import foodi from "../../assets/1.svg";

function Foodi() {
  return (
    <div className="fodi_title">
      <div className="fodi_nav">
        <img className="foodi_svg2" src={foodi} alt="" />
        <p className="fodi_p">
          Savor the artistry where <br /> every dish is a culinary <br />{" "}
          masterpiece
        </p>
      </div>
      <div className="fodi_text">
        <h3>Useful links</h3>
        <a href="">About us</a>
        <a href="">Events</a>
        <a href="">Blogs</a>
        <a href="">FAQ</a>
      </div>
      <div className="fodi_text">
        <h3>Main Menu</h3>
        <a href="">Home</a>
        <a href="">Offers</a>
        <a href="">Menus</a>
        <a href="">Reservation</a>
      </div>
      <div className="fodi_text">
        <h3>Contact Us</h3>
        <a href="">example@email.com</a>
        <a href="">+64 958 248 966</a>
        <a href="">Social media</a>
        
      </div>
    </div>
  );
}

export default Foodi;
