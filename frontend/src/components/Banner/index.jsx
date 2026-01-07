import "./style.css";

import banner1 from "../../assets/banners/banner1.jpg";
import banner2 from "../../assets/banners/banner2.jpg";
import banner3 from "../../assets/banners/banner3.jpg";

const Banner = () => {
  return (
    <div className="banner-wrapper">
      <div className="row gx-4 banner-row justify-content-center align-items-center">
        <div className="col-auto">
          <img src={banner1} alt="banner1" className="banner-img" />
        </div>

        <div className="col-auto">
          <img src={banner2} alt="banner2" className="banner-img" />
        </div>

        <div className="col-auto">
          <img src={banner3} alt="banner3" className="banner-img" />
        </div>
      </div>

      <hr className="my-hr" />
    </div>
  );
};

export default Banner;
