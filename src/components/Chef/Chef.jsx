import "./Ches.css";
import img20 from "../../assets/20.svg";
import img21 from "../../assets/21.svg";
import img22 from "../../assets/22.svg";
import img23 from "../../assets/23.svg";
import img24 from "../../assets/24.svg";

function Chef() {
  return (
    <div className="chef_box">
      <div>
        <img className="chef_img" src={img20} alt="" />
      </div>
      <div className="chef_spac">
        <h3 className="chef_h33">Testimonials</h3>
        <h1>What Our Customers <br /> Say About Us</h1>
        <p>
          “I had the pleasure of dining at Foodi last night, and <br /> I'm
          still raving about the experience! The attention to <br /> detail in
          presentation and service was impeccable”
        </p>
        <div className="chef_text">
          <div className="chef_imageslar">
            <img className="chef_images10" src={img21} alt="" />
            <img className="chef_images11" src={img22} alt="" />
            <img className="chef_images11" src={img23} alt="" />
          </div>

          <div className="chef_main">
            <h3>Customer Feedback</h3>
            <div className="chef_fot">
              <img src={img24} alt="" />
              <p>(18.6k Reviews)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chef;
