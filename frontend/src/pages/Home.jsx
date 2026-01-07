import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import PizzaHutLayout from "../components/PizzaHuntLayout";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      {/* fixed navbar spacing */}
      <div style={{ height: "80px" }}></div>

      <div className="custom-container mt-3">
        <Banner />
</div>
        <div className="row mt-4">
          <PizzaHutLayout />
        </div>
        <Footer/>
      
<div
  className="bg-danger text-white text-center py-2"
  style={{
    position: "fixed",
    bottom: 0,
    left: 0,
    width: "100%",
    zIndex: 9999,
  }}
>
  Sorry we're currently not accepting orders
</div>

    </>
  );
};

export default Home;
