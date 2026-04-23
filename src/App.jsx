import Card1 from "./components/Card1/Card1";
import users from "./components/data/userCard/data";
import Dive from "./components/Dive/Dive";
import Nav from "./components/Nav/Nav";
import "./App.css";
import Spacle from "./components/Spacle/Spacle";
import salats from "./components/data/userCard2/data";
import Card2 from "./components/Card2/Card2";
import Chef from "./components/Chef/Chef";
import Story from "./components/Story/Story";
// import cards from "./components/data/Cards3/data";
import Culinary from "./components/Culinary/Culinary";
import Foodi from "./components/Foodi/Foodi";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <div>
        <Nav />
        <Dive />
      </div>
      <h3 className="card_h2">Customer Favorites</h3>
      <h1 className="card_h1">Popular Categories</h1>
      <div className="user-card2">
        {users.map((user) => (
          <Card1 image={user.image} name={user.name} count={user.count} />
        ))}
      </div>
      <Spacle />
      <div className="salats">
        {salats.map((salat) => (
          <Card2
            images={salat.images}
            image={salat.image}
            name={salat.name}
            count={salat.count}
            job={salat.job}
            star={salat.star}
          />
        ))}
      </div>
      <Chef />

      <Culinary />

      <Foodi/>
      <Footer/>

    
    </>
  );
}

export default App;
