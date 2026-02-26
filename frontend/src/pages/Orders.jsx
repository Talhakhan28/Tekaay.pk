import { useEffect, useState } from "react";
import { fetchAllOrders, fetchMyOrders } from "../services/orderService";
import toast from "react-hot-toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = isAdmin ? await fetchAllOrders() : await fetchMyOrders();
      setOrders(data);
    } catch (error) {
      console.log(error);
      toast.error("Login required");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="px-6 md:px-14 py-10">Loading orders...</p>;

  return (
    <div className="w-full px-6 md:px-14 py-10">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-white">
        {isAdmin ? "All User Orders" : "My Orders"}
      </h1>

      {orders.length === 0 ? (
        <p className="text-slate-400 text-lg">No orders yet</p>
      ) : (
        <div className="space-y-10">
          {orders.map((order) => (
            <div
              key={order._id}
              className="border border-white/10 bg-slate-900/70 backdrop-blur p-6 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-bold text-lg text-slate-100">Order ID: {order._id.slice(-6)}</h2>
                <p className="font-bold text-lg text-amber-300">Total: Rs. {order.totalPrice}</p>
              </div>

              {isAdmin && (
                <div className="mb-6 p-4 rounded-xl border border-white/10 bg-slate-950/60">
                  <p className="font-semibold text-slate-100">User: {order.user?.username || "N/A"}</p>
                  <p className="text-sm text-slate-300">Email: {order.user?.email || "N/A"}</p>
                  <p className="text-sm text-slate-300">Address: {order.shippingAddress || "N/A"}</p>
                  <p className="text-sm text-slate-300">Contact: {order.contactNumber || "N/A"}</p>
                </div>
              )}

              {!isAdmin && (
                <div className="mb-6 p-4 rounded-xl border border-white/10 bg-slate-950/60">
                  <p className="text-sm text-slate-300">Address: {order.shippingAddress || "N/A"}</p>
                  <p className="text-sm text-slate-300">Contact: {order.contactNumber || "N/A"}</p>
                </div>
              )}

              <div className="space-y-5">
                {order.orderItems.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-5 border-b border-white/10 pb-3"
                  >
                    <img
                      src={`http://localhost:5000${item.product?.image}`}
                      alt={item.product?.name}
                      className="w-20 h-20 object-cover rounded-xl"
                    />

                    <div>
                      <p className="font-bold text-base text-slate-100">{item.product?.name}</p>
                      <p className="text-sm text-slate-400">Qty: {item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-sm text-amber-300 font-semibold">
                Status: {order.orderStatus || "Ordered, delivery in progress"}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
