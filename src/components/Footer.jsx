import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      {/* BACK TO TOP */}
      <div className="back-to-top" onClick={() => window.scrollTo(0, 0)}>
        Back to Top
      </div>

      {/* MAIN LINKS */}
      <div className="footer-links">
        <div>
          <h4>Get to know Us</h4>
          <p>About Us</p>
          <p>Careers</p>
          <p>Press Releases</p>
          <p>Amazon Science</p>
        </div>

        <div>
          <h4>Connect with Us</h4>
          <p>Facebook</p>
          <p>Twitter</p>
          <p>Instagram</p>
        </div>

        <div>
          <h4>Make Money with Us</h4>
          <p>Sell on Amazon</p>
          <p>Sell under Amazon Accelerator</p>
          <p>Protect and Build Your Brand</p>
          <p>Amazon Global Selling</p>
          <p>Become an Affiliate</p>
          <p>Fulfilment by Amazon</p>
          <p>Advertise Your Products</p>
          <p>Amazon Pay on Merchants</p>
        </div>

        <div>
          <h4>Let Us Help You</h4>
          <p>Your Account</p>
          <p>Returns Centre</p>
          <p>Recalls and Product Safety</p>
          <p>100% Purchase Protection</p>
          <p>Amazon App Download</p>
          <p>Help</p>
        </div>
      </div>

      {/* MIDDLE BAR */}
      <div className="footer-middle">
        <div className="footer-logo">amazon</div>

        <div className="footer-selectors">
          <button>🌐 English</button>
          <button>🇮🇳 India</button>
        </div>
      </div>

      {/* BOTTOM LINKS */}
      <div className="footer-bottom">
        <div>
          <p><strong>AbeBooks</strong></p>
          <p>Books, art</p>
          <p>& collectibles</p>
        </div>

        <div>
          <p><strong>Amazon Web Services</strong></p>
          <p>Scalable Cloud</p>
          <p>Computing Services</p>
        </div>

        <div>
          <p><strong>Audible</strong></p>
          <p>Download</p>
          <p>Audio Books</p>
        </div>

        <div>
          <p><strong>IMDb</strong></p>
          <p>Movies, TV</p>
          <p>& Celebrities</p>
        </div>

        <div>
          <p><strong>Prime Now</strong></p>
          <p>2-Hour Delivery</p>
          <p>on Everyday Items</p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-copy">
        <p>
          Conditions of Use & Sale · Privacy Notice · Interest-Based Ads
        </p>
        <p>© 1996-2026, Amazon.com, Inc. or its affiliates</p>
      </div>
    </footer>
  );
};

export default Footer;
