import axios from "axios";

const API_URL = "http://localhost:5000/api/products";
const UPLOAD_URL = "http://localhost:5000/api/upload";

export const fetchProducts = async () => {
  const { data } = await axios.get(API_URL);
  return data.products;
};

export const fetchProductsByCategory = async (category) => {
  const { data } = await axios.get(`${API_URL}/category/${category}`);
  return data;
};

export const searchProducts = async (keyword) => {
  const { data } = await axios.get(
    `http://localhost:5000/api/products/search?keyword=${keyword}`
  );
  return data;
};

export const fetchSingleProduct = async (id) => {
  const { data } = await axios.get(`${API_URL}/${id}`);
  return data;
};

export const createProduct = async (productData) => {
  const token = localStorage.getItem("token");

  const { data } = await axios.post(API_URL, productData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

export const uploadProductImage = async (file) => {
  const token = localStorage.getItem("token");
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await axios.post(UPLOAD_URL, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  });

  return data.image;
};

export const updateProduct = async (id, payload) => {
  const token = localStorage.getItem("token");

  const { data } = await axios.put(`${API_URL}/${id}`, payload, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};

export const deleteProduct = async (id) => {
  const token = localStorage.getItem("token");

  const { data } = await axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return data;
};
