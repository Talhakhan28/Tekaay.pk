import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

const getToken = () => {
  return localStorage.getItem("token");
};

export const createOrder = async (payload) => {
  const token = getToken();

  const { data } = await axios.post(API_URL, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

export const fetchMyOrders = async () => {
  const token = getToken();

  const { data } = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

export const fetchAllOrders = async () => {
  const token = getToken();

  const { data } = await axios.get(`${API_URL}/all`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};
