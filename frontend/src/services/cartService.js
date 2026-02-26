import axios from "axios";

const API_URL = "http://localhost:5000/api/cart";

const getToken = () => {
  return localStorage.getItem("token");
};

// ✅ ADD TO CART
export const addToCart = async (productId, qty = 1) => {
  const token = getToken();

  const { data } = await axios.post(
    API_URL,
    { productId, qty },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return data;
};

// ✅ GET CART ITEMS
export const fetchCartItems = async () => {
  const token = getToken();

  const { data } = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

// ✅ REMOVE ITEM
export const removeCartItem = async (id) => {
  const token = getToken();

  const { data } = await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};