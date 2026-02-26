import { useEffect, useMemo, useState } from "react";
import {
  fetchCartItems,
  removeCartItem,
} from "../services/cartService";
import { createOrder, fetchMyOrders } from "../services/orderService";
import toast from "react-hot-toast";
import PrimaryButton from "../components/PrimaryButton";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [shippingAddress, setShippingAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  useEffect(() => {
    loadCart();
    loadOrders();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const data = await fetchCartItems();
      setCartItems(data);
    } catch (error) {
      console.log(error);
      toast.error("Login required");
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async () => {
    try {
      const data = await fetchMyOrders();
      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  const orderedItems = useMemo(() => {
    return orders.flatMap((order) =>
      order.orderItems.map((item) => ({
        orderId: order._id,
        createdAt: order.createdAt,
        status: order.orderStatus || "Ordered, delivery in progress",
        product: item.product,
        qty: item.qty,
      }))
    );
  }, [orders]);

  const handleCheckout = async () => {
    if (!shippingAddress.trim() || !contactNumber.trim()) {
      toast.error("Please fill address and contact");
      return;
    }

    try {
      setPlacingOrder(true);
      await createOrder({
        shippingAddress: shippingAddress.trim(),
        contactNumber: contactNumber.trim(),
      });
      toast.success("Order placed check your cart");
      setShippingAddress("");
      setContactNumber("");
      await loadCart();
      await loadOrders();
    } catch (error) {
      console.log(error);
      const message = error.response?.data?.message || "Checkout failed";
      toast.error(message);
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleRemove = async (id) => {
    try {
      await removeCartItem(id);
      loadCart();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) return <p className="px-6 md:px-14 py-10">Loading cart...</p>;

  return (
    <div className="px-6 md:px-14 py-10">
      <h1 className="text-4xl font-extrabold mb-8 text-white">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-slate-400">Cart is empty</p>
      ) : (
        <>
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="border border-white/10 bg-slate-900/70 backdrop-blur p-4 rounded-xl flex justify-between items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={`http://localhost:5000${item.product.image}`}
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div>
                    <h2 className="font-bold text-slate-100">{item.product.name}</h2>
                    <p className="text-amber-300 font-semibold">Rs. {item.product.price}</p>
                    <p className="text-sm text-slate-400">
                      Qty: {item.qty}
                    </p>
                  </div>
                </div>

                <PrimaryButton
                  onClick={() => handleRemove(item._id)}
                  className="px-4 py-2"
                >
                  Remove
                </PrimaryButton>
              </div>
            ))}
          </div>

          <div className="mt-10 border border-white/10 bg-slate-900/70 backdrop-blur rounded-2xl p-6 max-w-2xl">
            <h2 className="text-2xl font-bold mb-4 text-white">Checkout Details</h2>

            <textarea
              className="w-full border border-white/15 bg-slate-950/70 text-slate-100 p-3 rounded-lg outline-none mb-4 h-24 focus:border-amber-300"
              placeholder="Delivery address"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
            />

            <input
              className="w-full border border-white/15 bg-slate-950/70 text-slate-100 p-3 rounded-lg outline-none mb-4 focus:border-amber-300"
              placeholder="Contact number"
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
            />

            <PrimaryButton
              onClick={handleCheckout}
              className="w-full"
            >
              {placingOrder ? "Placing Order..." : "Order Now"}
            </PrimaryButton>
          </div>
        </>
      )}

      {orderedItems.length > 0 && (
        <div className="mt-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Ordered Items</h2>
          <div className="space-y-4">
            {orderedItems.map((item, index) => (
              <div
                key={`${item.orderId}-${item.product?._id}-${index}`}
                className="border border-white/10 bg-slate-900/70 backdrop-blur p-4 rounded-xl flex justify-between items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={`http://localhost:5000${item.product?.image}`}
                    alt={item.product?.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div>
                    <h3 className="font-bold text-slate-100">{item.product?.name}</h3>
                    <p className="text-sm text-slate-400">Qty: {item.qty}</p>
                    <p className="text-sm text-slate-400">
                      Ordered: {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <span className="text-sm font-semibold px-3 py-2 rounded-lg border border-amber-300/35 text-amber-300 bg-amber-400/10">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
