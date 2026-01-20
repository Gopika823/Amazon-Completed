import "./HomeApplianceSubHeader.css";

const HomeApplianceSubHeader = () => {
  return (
    <div className="subheader">
      <div className="subheader-inner">

        {/* KITCHEN & HOME APPLIANCES */}
        <div className="menu-item">
          Kitchen & Home Appliances
          <div className="mega-dropdown">

            <div className="menu-column">
              <h4>Kitchen Appliances</h4>
              <p>Mixer Grinders</p>
              <p>Juicers</p>
              <p>Microwave Ovens</p>
              <p>Toasters</p>
              <p>Electric Kettles</p>
            </div>

            <div className="menu-column">
              <h4>Heating & Cooling</h4>
              <p>Fans</p>
              <p>Air Coolers</p>
              <p>Water Heaters</p>
              <p>Air Purifiers</p>
            </div>

            <div className="menu-column">
              <h4>Shop by Brand</h4>
              <p>Philips</p>
              <p>Bajaj</p>
              <p>Prestige</p>
              <p>Crompton</p>
            </div>

            {/* IMAGE SECTION */}
            <div className="image-column">
              <div className="image-card">
                <img src="https://www.foodandwine.com/thmb/DAvPNUB3xn1j466pvl2cpw8Q0Gk=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/silicone-kitchen-tools--1e8094b2350440d4b91a208071a65d4b.jpg" alt="Recipe" />
                <p>Recipe Corner</p>
              </div>

              <div className="image-card">
                <img src="https://i.pinimg.com/564x/a8/e8/de/a8e8de70ad8ef237d41da7eff8d43594.jpg" alt="Fans" />
                <p>Fans Buying Guide</p>
              </div>

              <div className="image-card">
                <img src="https://shop.symphonylimited.com/cdn/shop/articles/Revised-_Are_Air_Coolers_for_homes_worth_it-_Symphony_800x800.png?v=1678425776" alt="Coolers" />
                <p>Coolers Buying Guide</p>
              </div>
            </div>

          </div>
        </div>

        {/* LARGE APPLIANCES */}
        <div className="menu-item">
          Large Appliances
          <div className="mega-dropdown">

            <div className="menu-column">
              <h4>Refrigerators</h4>
              <p>Single Door</p>
              <p>Double Door</p>
              <p>Side by Side</p>
            </div>

            <div className="menu-column">
              <h4>Washing Machines</h4>
              <p>Fully Automatic</p>
              <p>Semi Automatic</p>
            </div>

            <div className="menu-column">
              <h4>Air Conditioners</h4>
              <p>Split AC</p>
              <p>Window AC</p>
              <p>Inverter AC</p>
            </div>

            {/* IMAGE SECTION */}
            <div className="image-column">
              <div className="image-card">
                <img src="https://tiimg.tistatic.com/fp/2/005/883/samsung-double-door-refrigerator-939.jpg" alt="Fridge" />
                <p>Refrigerators</p>
              </div>

              <div className="image-card">
                <img src="https://png.pngtree.com/thumb_back/fh260/background/20231007/pngtree-3d-render-depicting-a-pristine-washing-machine-image_13558907.png" alt="Washing" />
                <p>Washing Guide</p>
              </div>

              <div className="image-card">
                <img src="https://i.pinimg.com/736x/6e/ad/bf/6eadbf5d423b44e795bec00dcf493f7d.jpg" alt="AC" />
                <p>AC Buying Guide</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default HomeApplianceSubHeader;
