import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import PrimaryButton from "../components/PrimaryButton";
import { createProduct, uploadProductImage } from "../services/productService";

const categories = ["Sports Shoes", "Boots", "Loafers"];

const AdminAddProduct = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [isNewCategory, setIsNewCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const token = localStorage.getItem("token");
  const [categoryOptions, setCategoryOptions] = useState(categories);

  useEffect(() => {
    const verifyAdmin = async () => {
      if (!token) {
        setCheckingAuth(false);
        navigate("/login");
        return;
      }

      try {
        const savedUser = JSON.parse(localStorage.getItem("user") || "null");

        if (savedUser?.role === "admin") {
          setAuthorized(true);
          return;
        }

        const { data } = await axios.get("http://localhost:5000/api/protected", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (data?.role === "admin") {
          localStorage.setItem("user", JSON.stringify(data));
          setAuthorized(true);
          return;
        }

        navigate("/");
      } catch (error) {
        navigate("/");
      } finally {
        setCheckingAuth(false);
      }
    };

    verifyAdmin();
  }, [navigate, token]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/products");
        const apiProducts = data?.products || [];
        const apiCategories = apiProducts
          .map((item) => item?.category)
          .filter(Boolean);

        const uniqueCategories = Array.from(
          new Set([...categories, ...apiCategories])
        );

        setCategoryOptions(uniqueCategories);
      } catch (error) {
        setCategoryOptions(categories);
      }
    };

    loadCategories();
  }, []);

  if (checkingAuth) {
    return <p className="px-16 py-10">Checking admin access...</p>;
  }

  if (!authorized) {
    return null;
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      setUploading(true);
      const uploadedImagePath = await uploadProductImage(file);
      setImage(uploadedImagePath);
      toast.success("Image uploaded");
    } catch (error) {
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const finalCategory = isNewCategory ? newCategory.trim() : category;

    if (!name.trim() || !price || !description.trim() || !finalCategory || !image) {
      toast.error("Please fill all fields and upload image");
      return;
    }

    try {
      setSaving(true);
      await createProduct({
        name: name.trim(),
        price: Number(price),
        description: description.trim(),
        category: finalCategory,
        image,
      });

      toast.success("Product created");
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message || "Failed to create product";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full px-16 py-10">
      <div className="max-w-2xl mx-auto bg-white text-black rounded-2xl p-8 shadow-xl">
        <h1 className="text-3xl font-bold mb-6">Add Product (Admin)</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border p-3 rounded-lg outline-none"
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className="w-full border p-3 rounded-lg outline-none"
            placeholder="Price"
            type="number"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <textarea
            className="w-full border p-3 rounded-lg outline-none h-32"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="space-y-2">
            <select
              className="w-full border p-3 rounded-lg outline-none"
              value={isNewCategory ? "__new__" : category}
              onChange={(e) => {
                if (e.target.value === "__new__") {
                  setIsNewCategory(true);
                  return;
                }
                setIsNewCategory(false);
                setCategory(e.target.value);
              }}
            >
              {categoryOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
              <option value="__new__">+ Create New Category</option>
            </select>

            {isNewCategory && (
              <input
                className="w-full border p-3 rounded-lg outline-none"
                placeholder="New category name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
            )}
          </div>

          <div className="space-y-2">
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            {uploading && <p className="text-sm text-gray-600">Uploading image...</p>}
            {image && (
              <img
                src={`http://localhost:5000${image}`}
                alt="Preview"
                className="w-40 h-40 object-cover rounded-lg border"
              />
            )}
          </div>

          <PrimaryButton type="submit" className="w-full">
            {saving ? "Saving..." : "Create Product"}
          </PrimaryButton>
        </form>
      </div>
    </div>
  );
};

export default AdminAddProduct;
