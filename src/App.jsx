import "./index.css";

export default function App() {
  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-left">
          <h2 className="logo">amazon</h2>
          <span className="location">Deliver to UK</span>
        </div>

        <div className="nav-search">
          <select>
            <option>All</option>
          </select>
          <input type="text" placeholder="Search Amazon" />
          <button>🔍</button>
        </div>

        <div className="nav-right">
          <div>
            <p>Hello, Sign in</p>
            <strong>Accounts & Lists</strong>
          </div>
          <div>
            <p>Returns</p>
            <strong>& Orders</strong>
          </div>
          <div className="cart">🛒 Cart</div>
        </div>
      </header>

      {/* SUB NAV */}
      <nav className="subnav">
        <span>☰ All</span>
        <span>Today's Deals</span>
        <span>Customer Service</span>
        <span>Registry</span>
        <span>Gift Cards</span>
        <span>Sell</span>
      </nav>

      {/* HERO */}
      <section className="hero">
        <h1>Great Discount SALE</h1>
        <p>Special Offer 30% Off</p>
        <button>Shop Now</button>
      </section>

      {/* CATEGORY CARDS */}
    <section className="categories">
      <div className="card-grid">
        <div className="card">
          <h3>Free International Returns</h3>
          <img src="https://img.freepik.com/premium-photo/healthy-food-background-healthy-food-paper-bag-vegetables-fruits-white-food-delivery-shopping-food-supermarket-concept_1266175-698.jpg?semt=ais_hybrid&w=740&q=80"></img>
          <a>Shop more</a>
        </div>

        <div className="card">
          <h3>Women's Accessories</h3>
          <img src="https://m.media-amazon.com/images/I/611ZT26wdES._AC_UF1000,1000_QL80_.jpg" />
          <a>Shop more</a>
        </div>

        <div className="card">
          <h3>Smart Phones</h3>
          <img src="https://img.freepik.com/free-photo/elegant-smartphone-composition_23-2149437106.jpg?semt=ais_hybrid&w=740&q=80" />
          <a>Shop more</a>
        </div>

        <div className="card">
          <h3>Deals on Phones</h3>
          <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" />
          <a>Shop more</a>
        </div>
        <div className="card">
          <h3>Footwears</h3>
          <img src="https://images.hindustantimes.com/img/2022/12/22/550x309/istockphoto-1279108197-170667a_1671687926903_1671687937504_1671687937504.jpg"></img>
          <a>Shop more</a>
        </div>

        <div className="card">
          <h3>Mens & Womens wear</h3>
          <img src="https://images.hindustantimes.com/img/2022/12/22/550x309/istockphoto-1279108197-170667a_1671687926903_1671687937504_1671687937504.jpg" />
          <a>Shop more</a>
        </div>

        <div className="card">
          <h3>Smart Phones</h3>
          <img src="https://img.freepik.com/free-photo/elegant-smartphone-composition_23-2149437106.jpg?semt=ais_hybrid&w=740&q=80" />
          <a>Shop more</a>
        </div>

        <div className="card">
          <h3>Deals on Phones</h3>
          <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" />
          <a>Shop more</a>
        </div>
        <div className="card">
          <h3>Deals on Phones</h3>
          <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" />
          <a>Shop more</a>
        </div>
        <div className="card">
          <h3>Free International Returns</h3>
          <img src="https://img.freepik.com/premium-photo/healthy-food-background-healthy-food-paper-bag-vegetables-fruits-white-food-delivery-shopping-food-supermarket-concept_1266175-698.jpg?semt=ais_hybrid&w=740&q=80"></img>
          <a>Shop more</a>
        </div>
    </div>
  </section>
       (
    <div className="products-slider-with-price">
      <h2>Deals under $25</h2>
       

      <div className="products">
        {/* PRODUCT CARD */}
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>30% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>15.56</span> List Price: $19.95
          </p>

          <h4>This product is the best for you</h4>
        </div>

        {/* COPY SAME CARD MULTIPLE TIMES */}
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://m.media-amazon.com/images/I/611ZT26wdES._AC_UF1000,1000_QL80_.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>40% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>18.99</span> List Price: $29.95
          </p>

          <h4>Best selling product</h4>
        </div>

        <div className="product-card">
          <div className="product-img-container">
            <img src="https://m.media-amazon.com/images/I/611ZT26wdES._AC_UF1000,1000_QL80_.jpg" alt="" />
          </div>
          

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>
 
          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
      </div>
    </div>
     <div className="products-slider-with-price">
      <h2>Deals under $50</h2>

      <div className="products">
        {/* PRODUCT CARD */}
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>30% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>15.56</span> List Price: $19.95
          </p>

          <h4>This product is the best for you</h4>
        </div>

        {/* COPY SAME CARD MULTIPLE TIMES */}
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>40% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>18.99</span> List Price: $29.95
          </p>

          <h4>Best selling product</h4>
        </div>

        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
        <div className="product-card">
          <div className="product-img-container">
            <img src="https://cdn.mos.cms.futurecdn.net/XSRA5pwjqazXLqtagdbiU7.jpg" alt="" />
          </div>

          <div className="product-offer">
            <p>25% off</p>
            <span>Deal</span>
          </div>

          <p className="product-price">
            $ <span>12.49</span> List Price: $16.65
          </p>

          <h4>Top rated product</h4>
        </div>
      </div>
    </div>
  );

  


      {/* FOOTER */}
      <footer className="footer">
        © 2025 Amazon Clone | Built with React
      </footer>
    </>
  );
}
