import React from "react";
import "./style.css"; // make sure footer-text class is in this file

const Footer = () => {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #1c1c22, #0f0f14)",
        color: "#fff",
        padding: "50px 0 30px",
        marginTop: "40px",
      }}
    >
      <div className="container">

        {/* TOP FEATURES */}
        <div className="row text-center mb-4">
          <div className="col-12 col-md-4 mb-3">
            <div style={{ fontSize: "32px" }}>🚚</div>
            <h6 className="mt-2">Free delivery</h6>
            <p className="footer-text mb-0">
              Delivery happens within 30–60 minutes
            </p>
          </div>

          <div className="col-12 col-md-4 mb-3">
            <div style={{ fontSize: "32px" }}>💳</div>
            <h6 className="mt-2">Payment options</h6>
            <p className="footer-text mb-0">
              Cash on delivery and online payment
            </p>
          </div>

          <div className="col-12 col-md-4 mb-3">
            <div style={{ fontSize: "32px" }}>❓</div>
            <h6 className="mt-2">Customer support</h6>
            <p className="footer-text mb-0">
              pizzaheist.com@gmail.com
            </p>
          </div>
        </div>

        <hr style={{ borderColor: "#4d4444" }} />

        {/* STORE DETAILS */}
        <div className="text-center my-4">
          <p className="footer-text text-uppercase mb-1">Store details</p>
          <h6 className="fw-bold">Pizza Heist</h6>
          <p className="footer-text mb-0">
            Pukhrayan Kanpur Dehat, Uttar Pradesh
          </p>
        </div>

        <hr style={{ borderColor: "#333" }} />

   
       
{/* FOLLOW US */}
<div className="text-center mt-4">
  <p className="footer-text text-uppercase mb-2">Follow us</p>
  <div className="d-flex justify-content-center align-items-center flex-wrap" style={{ gap: "100px" }}>
    
    {/* Instagram */}
    <div className="d-flex align-items-center" style={{ gap: "20px" }}>
      <span style={{ fontSize: "18px" }}>📷</span>
      <span className="footer-text">Instagram</span>
    </div>

    {/* Facebook */}
    <div className="d-flex align-items-center" style={{ gap: "20px" }}>
      <span style={{ fontSize: "18px" }}>📘</span>
      <span className="footer-text">Facebook</span>
    </div>

    {/* Twitter */}
    <div className="d-flex align-items-center" style={{ gap: "20px" }}>
      <span style={{ fontSize: "18px" }}>🐦</span>
      <span className="footer-text">Twitter</span>
    </div>

  </div>
</div>


      </div>
    </footer>
  );
};

export default Footer;
