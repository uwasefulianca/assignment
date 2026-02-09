import React from "react";

const Home = () => {
  return (
    <section id="home">
      <h2>Home</h2>
      <p>Welcome to Garden project home section.</p>
      <div className="cards-container">
        <div className="card">
          <h3>Flower Care</h3>
          <p>Learn the best practices for nurturing your garden flowers and keeping them vibrant.</p>
          <button className="card-button">Read More</button>
        </div>
        <div className="card">
          <img 
            src="https://images.unsplash.com/photo-1592819695396-064b9572a660?auto=format&fit=crop&q=80&w=400" 
            alt="Organic Tools" 
            className="card-image" 
          />
          <h3>Organic Tools</h3>
          <p>Explore our selection of sustainable and organic tools for modern gardening.</p>
          <button className="card-button">Read More</button>
        </div>
        <div className="card">
          <h3>Seasonal Tips</h3>
          <p>Get monthly advice on what to plant and how to maintain your garden year-round.</p>
          <button className="card-button">Read More</button>
        </div>
      </div>
    </section>
  );
};

export default Home;
