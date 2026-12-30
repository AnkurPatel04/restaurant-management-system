// import React, { useEffect } from "react";
import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

const QRLanding = () => {
  const { restaurantId, tableNumber } = useParams();
  const navigate = useNavigate();
  const { fetchFoodLIst } = useContext(StoreContext);

  useEffect(() => {
    // save QR data
    localStorage.setItem("restaurantId", restaurantId);
    localStorage.setItem("tableNo", tableNumber);

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    } else {
      // navigate("/explore-food");
      fetchFoodLIst(token);
      navigate("/explore-food");
    }
  }, []);

  return <div>Loading restaurant...</div>;
};

export default QRLanding;