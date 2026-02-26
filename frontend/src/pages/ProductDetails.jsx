import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  deleteProduct,
  fetchSingleProduct,
  updateProduct,
  uploadProductImage,
} from "../services/productService";
import { addToCart } from "../services/cartService";
import toast from "react-hot-toast";
import PrimaryButton from "../components/PrimaryButton";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const data = await fetchSingleProduct(id);
        setProduct(data);
        setForm({
          name: data.name || "",
          price: data.price || "",
          description: data.description || "",
          category: data.category || "",
          image: data.image || "",
        });
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await addToCart(product._id);
      toast.success("Added to cart");
    } catch (error) {
      console.log(error);
      toast.error("Login required");
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const imagePath = await uploadProductImage(file);
      setForm((prev) => ({ ...prev, image: imagePath }));
      toast.success("Image uploaded");
    } catch (error) {
      toast.error("Image upload failed");
    }
  };

  const handleUpdate = async () => {
    if (!form.name.trim() || !form.price || !form.description.trim() || !form.category.trim() || !form.image) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      setSaving(true);
      const updated = await updateProduct(id, {
        name: form.name.trim(),
        price: Number(form.price),
        description: form.description.trim(),
        category: form.category.trim(),
        image: form.image,
      });
      setProduct(updated);
      setEditing(false);
      toast.success("Product updated");
    } catch (error) {
      const message = error.response?.data?.message || "Update failed";
      toast.error(message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await deleteProduct(id);
      toast.success("Product deleted");
      navigate("/");
    } catch (error) {
      const message = error.response?.data?.message || "Delete failed";
      toast.error(message);
      setDeleting(false);
    }
  };

  if (loading) return <p className="p-10">Loading product...</p>;
  if (!product) return <p className="p-10">Product not found</p>;

  return (
    <div className="p-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <img
          src={`http://localhost:5000${editing ? form.image : product.image}`}
          alt={product.name}
          className="w-auto max-w-full max-h-[420px] object-contain rounded-xl border border-white/30"
        />

        <div>
          {editing ? (
            <div className="space-y-3 mb-4">
              <input
                className="w-full border p-3 rounded-lg bg-white text-black"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Name"
              />
              <input
                className="w-full border p-3 rounded-lg bg-white text-black"
                type="number"
                value={form.price}
                onChange={(e) => setForm((prev) => ({ ...prev, price: e.target.value }))}
                placeholder="Price"
              />
              <input
                className="w-full border p-3 rounded-lg bg-white text-black"
                value={form.category}
                onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                placeholder="Category"
              />
              <textarea
                className="w-full border p-3 rounded-lg bg-white text-black h-28"
                value={form.description}
                onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Description"
              />
              <input type="file" accept="image/*" onChange={handleImageUpload} />
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              <p className="text-gray-400 mb-4">{product.description}</p>
            </>
          )}

          <p className="text-2xl font-bold mb-6">
            Rs. {editing ? form.price : product.price}
          </p>

          {!isAdmin && (
            <PrimaryButton onClick={handleAddToCart} className="bg-white text-black">
              Add to Cart
            </PrimaryButton>
          )}

          {isAdmin && (
            <div className="flex flex-wrap gap-3">
              {!editing ? (
                <>
                  <PrimaryButton onClick={() => setEditing(true)} className="!bg-white !text-black">
                    Edit Product
                  </PrimaryButton>
                  <PrimaryButton onClick={handleDelete} className="bg-red-600 text-white">
                    {deleting ? "Deleting..." : "Delete Product"}
                  </PrimaryButton>
                </>
              ) : (
                <>
                  <PrimaryButton onClick={handleUpdate} className="!bg-white !text-black">
                    {saving ? "Saving..." : "Save Changes"}
                  </PrimaryButton>
                  <PrimaryButton onClick={() => setEditing(false)} className="bg-gray-700 text-white">
                    Cancel
                  </PrimaryButton>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
