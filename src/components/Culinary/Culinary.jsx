import cards from "../data/Cards3/data";
import Story from "../Story/Story";
import "./Culinary.css";

function Culinary() {
  return (
    <div className="cul_title">
      <div className="sto_text">
        <h3 className="sto_h3">Our Story & Services</h3>
        <h1 className="stor_h1">
          Our Culinary Journey <br /> And Services
        </h1>
        <p>
          Rooted in passion, we curate unforgettable dining <br /> experiences
          and offer exceptional services, <br /> blending culinary artistry with
          warm hospitality.
        </p>
        <button className="sto_btn">Explore</button>
      </div>
      <div>
        <div className="sto_cardss">
          {cards.map((card) => (
            <Story image={card.image} name={card.name} job={card.job} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Culinary;
