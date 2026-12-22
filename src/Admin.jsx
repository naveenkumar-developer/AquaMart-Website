// import React, { useEffect, useState } from "react";
// import {
//   LayoutDashboard,
//   Package,
//   Layers,
//   ClipboardList,
//   CreditCard,
//   Fish,
//   LogOut,
//   Search,
//   Eye,
//   Plus,
//   Trash2,
//   X,
//   MapPin,
//   UserRound,
//   CalendarDays,
//   Truck,
//   ShieldCheck,
//   RefreshCw,
// } from "lucide-react";
// import { Link, Routes, Route, useNavigate } from "react-router-dom";
// import api from "./api";

// const money = (value) =>
//   `₹${Number(value || 0).toLocaleString("en-IN", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;

// const fallbackImage =
//   "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=900&q=80";

// const orderStatuses = [
//   "Pending",
//   "Confirmed",
//   "Processing",
//   "Shipped",
//   "Delivered",
//   "Cancelled",
// ];

// const statusClass = (status) => {
//   if (status === "Paid" || status === "Delivered" || status === "Active")
//     return "bg-emerald-50 text-emerald-700";

//   if (status === "Cancelled" || status === "Inactive" || status === "Failed")
//     return "bg-red-50 text-red-600";

//   if (status === "Pending" || status === "Processing")
//     return "bg-amber-50 text-amber-700";

//   return "bg-cyan-50 text-cyan-700";
// };

// function StatusBadge({ status }) {
//   return (
//     <span
//       className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass(
//         status
//       )}`}
//     >
//       {status || "Unknown"}
//     </span>
//   );
// }

// function AdminLayout({ children, logout }) {
//   const links = [
//     [LayoutDashboard, "Dashboard", "/admin"],
//     [Package, "Products", "/admin/products"],
//     [Layers, "Categories", "/admin/categories"],
//     [ClipboardList, "Orders", "/admin/orders"],
//     [CreditCard, "Payments", "/admin/payments"],
//   ];

//   return (
//     <div className="min-h-screen bg-[#f4f7fa] md:flex">
//       <aside className="bg-[#10283f] p-5 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">
//         <Link
//           to="/admin"
//           className="flex items-center gap-2 text-xl font-black"
//         >
//           <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0e7490]">
//             <Fish size={22} />
//           </span>
//           AquaMart
//           <span className="text-cyan-300">Admin</span>
//         </Link>

//         <p className="mt-8 text-xs font-bold uppercase tracking-widest text-white/40">
//           Store management
//         </p>

//         <nav className="mt-3 space-y-1">
//           {links.map(([Icon, label, path]) => (
//             <Link
//               key={label}
//               to={path}
//               className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
//             >
//               <Icon size={18} />
//               {label}
//             </Link>
//           ))}
//         </nav>

//         <button
//           onClick={logout}
//           className="mt-8 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white"
//         >
//           <LogOut size={18} />
//           Sign out
//         </button>

//         <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4">
//           <div className="flex items-center gap-2 text-sm font-bold">
//             <ShieldCheck size={17} className="text-cyan-300" />
//             Admin access
//           </div>
//           <p className="mt-2 text-xs leading-5 text-white/50">
//             Manage products, customers, orders, and payments.
//           </p>
//         </div>
//       </aside>

//       <main className="min-w-0 flex-1 p-5 md:p-8">
//         <div className="mb-7">
//           <p className="text-xs font-semibold text-slate-400">
//             AquaMart / Admin Panel
//           </p>
//           <h1 className="mt-2 text-3xl font-black text-[#10283f]">
//             Store administration
//           </h1>
//         </div>

//         {children}
//       </main>
//     </div>
//   );
// }

// function Dashboard() {
//   const [stats, setStats] = useState(null);
//   const [error, setError] = useState("");

//   async function load() {
//     try {
//       const response = await api.get("/admin/dashboard");
//       setStats(response.data.stats);
//       setError("");
//     } catch (err) {
//       setError(err.response?.data?.message || "Unable to load dashboard");
//     }
//   }

//   useEffect(() => {
//     load();
//   }, []);

//   const cards = [
//     ["Total Orders", stats?.orders, ClipboardList],
//     ["Paid Orders", stats?.paidOrders, ShieldCheck],
//     ["Revenue", money(stats?.revenue), CreditCard],
//     ["Active Products", stats?.products, Package],
//     ["Pending Orders", stats?.pendingOrders, Truck],
//   ];

//   return (
//     <div>
//       {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

//       <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
//         {cards.map(([label, value, Icon]) => (
//           <div className="panel" key={label}>
//             <div className="flex items-center justify-between">
//               <p className="text-sm font-semibold text-slate-500">{label}</p>
//               <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-50 text-[#0e7490]">
//                 <Icon size={19} />
//               </span>
//             </div>

//             <h2 className="mt-5 text-3xl font-black text-[#10283f]">
//               {value ?? "—"}
//             </h2>
//           </div>
//         ))}
//       </div>

//       <div className="panel mt-6">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-xl font-black">Welcome to AquaMart</h2>
//             <p className="mt-2 text-sm text-slate-500">
//               Manage your seafood catalog and customer orders.
//             </p>
//           </div>

//           <button
//             onClick={load}
//             className="rounded-xl bg-slate-100 p-3 hover:bg-cyan-50"
//             title="Refresh dashboard"
//           >
//             <RefreshCw size={18} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// function ProductDetails({ product, close }) {
//   if (!product) return null;

//   return (
//     <div
//       className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4"
//       onClick={close}
//     >
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="product-details-title"
//         className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-7 md:p-8"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex items-start justify-between">
//           <div>
//             <p className="text-xs font-bold uppercase tracking-widest text-cyan-600">
//               Product information
//             </p>
//             <h2 id="product-details-title" className="mt-2 text-2xl font-black">Product details</h2>
//           </div>

//           <button onClick={close} aria-label="Close product details" className="rounded-lg p-2 hover:bg-slate-100">
//             <X />
//           </button>
//         </div>

//         <div className="mt-6 grid gap-6 md:grid-cols-2">
//           <img
//             src={product.image || fallbackImage}
//             onError={(e) => (e.currentTarget.src = fallbackImage)}
//             alt={product.name}
//             className="h-72 w-full rounded-2xl bg-slate-100 object-cover"
//           />

//           <div>
//             <p className="text-sm font-semibold text-cyan-700">
//               {product.category?.name || "Seafood"}
//             </p>

//             <h3 className="mt-2 text-3xl font-black">{product.name}</h3>

//             <p className="mt-3 leading-6 text-slate-500">
//               {product.description || "No description provided."}
//             </p>

//             <p className="mt-5 text-2xl font-black text-[#10283f]">
//               {money(product.price)}
//               <span className="ml-1 text-sm font-medium text-slate-400">
//                 / {product.unit}
//               </span>
//             </p>

//             <div className="mt-5 grid grid-cols-2 gap-3">
//               <div className="rounded-xl bg-slate-50 p-4">
//                 <p className="text-xs text-slate-500">Available stock</p>
//                 <p className="mt-1 font-black">{product.stock} {product.unit}</p>
//               </div>

//               <div className="rounded-xl bg-slate-50 p-4">
//                 <p className="text-xs text-slate-500">Product status</p>
//                 <div className="mt-2">
//                   <StatusBadge status={product.active ? "Active" : "Inactive"} />
//                 </div>
//               </div>

//               <div className="rounded-xl bg-slate-50 p-4">
//                 <p className="text-xs text-slate-500">Featured</p>
//                 <p className="mt-1 font-bold">{product.featured ? "Yes" : "No"}</p>
//               </div>

//               <div className="rounded-xl bg-slate-50 p-4">
//                 <p className="text-xs text-slate-500">Product ID</p>
//                 <p className="mt-1 break-all text-xs font-semibold">{product._id}</p>
//               </div>
//             </div>

//             <div className="mt-5 text-xs leading-6 text-slate-500">
//               <p>
//                 Created:{" "}
//                 {product.createdAt
//                   ? new Date(product.createdAt).toLocaleString()
//                   : "—"}
//               </p>
//               <p>
//                 Updated:{" "}
//                 {product.updatedAt
//                   ? new Date(product.updatedAt).toLocaleString()
//                   : "—"}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Products() {
//   const [items, setItems] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selected, setSelected] = useState(null);
//   const [message, setMessage] = useState("");

//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     category: "",
//     image: "",
//     price: 0,
//     unit: "kg",
//     stock: 0,
//     active: true,
//     featured: false,
//   });

//   async function load() {
//     const [productsResponse, categoriesResponse] = await Promise.all([
//       api.get("/products?limit=100"),
//       api.get("/categories"),
//     ]);

//     setItems(productsResponse.data.items || []);
//     setCategories(categoriesResponse.data.items || []);
//   }

//   useEffect(() => {
//     load().catch((err) => setMessage(err.message));
//   }, []);

//   async function createProduct(e) {
//     e.preventDefault();

//     try {
//       await api.post("/products", form);
//       setMessage("Product created successfully.");

//       setForm({
//         name: "",
//         description: "",
//         category: "",
//         image: "",
//         price: 0,
//         unit: "kg",
//         stock: 0,
//         active: true,
//         featured: false,
//       });

//       await load();
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Product creation failed.");
//     }
//   }

//   async function deactivate(id) {
//     if (!window.confirm("Deactivate this product?")) return;

//     try {
//       await api.delete(`/products/${id}`);
//       await load();
//     } catch (err) {
//       setMessage(err.response?.data?.message || "Unable to deactivate product.");
//     }
//   }

//   return (
//     <div className="space-y-6">
//       <form onSubmit={createProduct} className="panel grid gap-3 md:grid-cols-3">
//         <h2 className="text-xl font-black md:col-span-3">Add new product</h2>

//         <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Product name
//           <input
//             className="input"
//             placeholder="e.g. Fresh salmon"
//             required
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//           />
//         </label>

//         <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Category
//           <select
//             className="input"
//             required
//             value={form.category}
//             onChange={(e) => setForm({ ...form, category: e.target.value })}
//           >
//             <option value="">Select category</option>
//             {categories.map((category) => (
//               <option key={category._id} value={category._id}>
//                 {category.name}
//               </option>
//             ))}
//           </select>
//         </label>

//         <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Product image URL
//           <input
//             className="input"
//             type="url"
//             placeholder="https://example.com/image.jpg"
//             required
//             value={form.image}
//             onChange={(e) => setForm({ ...form, image: e.target.value })}
//           />
//         </label>

//         <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Price (₹)
//           <input
//             className="input"
//             type="number"
//             min="0"
//             step="0.01"
//             required
//             value={form.price}
//             onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
//           />
//         </label>

//         <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Unit
//           <select
//             className="input"
//             value={form.unit}
//             onChange={(e) => setForm({ ...form, unit: e.target.value })}
//           >
//             <option value="kg">kg</option>
//             <option value="piece">piece</option>
//             <option value="pack">pack</option>
//           </select>
//         </label>

//         <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Stock quantity
//           <input
//             className="input"
//             type="number"
//             min="0"
//             required
//             value={form.stock}
//             onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
//           />
//         </label>

//         <label className="flex min-w-0 flex-col gap-1.5 text-sm font-semibold text-slate-700 md:col-span-2">
//           Description
//           <textarea
//             className="input min-h-24"
//             placeholder="Describe this product"
//             required
//             value={form.description}
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//           />
//         </label>

//         <label className="flex items-center gap-2 text-sm font-semibold">
//           <input
//             type="checkbox"
//             checked={form.featured}
//             onChange={(e) => setForm({ ...form, featured: e.target.checked })}
//           />
//           Featured product
//         </label>

//         <button className="btn">
//           <Plus size={17} /> Create product
//         </button>

//         {message && <p className="text-sm text-slate-500 md:col-span-3">{message}</p>}
//       </form>

//       <div className="panel overflow-x-auto">
//         <h2 className="mb-5 text-xl font-black">
//           Product catalog ({items.length})
//         </h2>

//         <table className="w-full text-sm">
//           <thead>
//             <tr className="border-b text-left text-slate-500">
//               <th className="p-3">Product</th>
//               <th>Category</th>
//               <th>Price</th>
//               <th>Stock</th>
//               <th>Status</th>
//               <th>Details</th>
//               <th>Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {items.map((product) => (
//               <tr key={product._id} className="border-b hover:bg-slate-50">
//                 <td className="p-3">
//                   <div className="flex items-center gap-3">
//                     <img
//                       src={product.image || fallbackImage}
//                       onError={(e) => (e.currentTarget.src = fallbackImage)}
//                       className="h-12 w-12 rounded-xl object-cover"
//                     />
//                     <span className="font-bold">{product.name}</span>
//                   </div>
//                 </td>

//                 <td>{product.category?.name || "—"}</td>
//                 <td>{money(product.price)} / {product.unit}</td>
//                 <td>{product.stock}</td>
//                 <td>
//                   <StatusBadge status={product.active ? "Active" : "Inactive"} />
//                 </td>

//                 <td>
//                   <button
//                     onClick={() => setSelected(product)}
//                     className="rounded-lg bg-cyan-50 p-2 text-cyan-700 hover:bg-cyan-100"
//                     title="View product details"
//                   >
//                     <Eye size={17} />
//                   </button>
//                 </td>

//                 <td>
//                   <button
//                     onClick={() => deactivate(product._id)}
//                     className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
//                     title="Deactivate product"
//                   >
//                     <Trash2 size={17} />
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         {!items.length && (
//           <p className="py-8 text-center text-sm text-slate-500">
//             No products available.
//           </p>
//         )}
//       </div>

//       <ProductDetails product={selected} close={() => setSelected(null)} />
//     </div>
//   );
// }

// function Categories() {
//   const [items, setItems] = useState([]);
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [error, setError] = useState("");

//   async function load() {
//     const response = await api.get("/categories");
//     setItems(response.data.items || []);
//   }

//   useEffect(() => {
//     load().catch((err) => setError(err.message));
//   }, []);

//   async function create(e) {
//     e.preventDefault();

//     try {
//       await api.post("/categories", { name, description });
//       setName("");
//       setDescription("");
//       await load();
//     } catch (err) {
//       setError(err.response?.data?.message || "Category creation failed.");
//     }
//   }

//   async function deactivate(id) {
//     if (!window.confirm("Deactivate this category?")) return;

//     try {
//       await api.delete(`/categories/${id}`);
//       await load();
//     } catch (err) {
//       setError(err.response?.data?.message || "Unable to deactivate category.");
//     }
//   }

//   return (
//     <div className="panel">
//       <h2 className="mb-5 text-xl font-black">Manage categories</h2>

//       <form onSubmit={create} className="mb-6 grid gap-3 sm:grid-cols-2">
//         <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Category name
//           <input
//             className="input"
//             placeholder="e.g. Fresh fish"
//             required
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         </label>

//         <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
//           Description <span className="font-normal text-slate-500">(optional)</span>
//           <input
//             className="input"
//             placeholder="Short category description"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//           />
//         </label>

//         <button className="btn">
//           <Plus size={17} /> Add category
//         </button>
//       </form>

//       {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

//       {items.map((category) => (
//         <div
//           key={category._id}
//           className="flex items-center justify-between border-b py-4"
//         >
//           <div>
//             <p className="font-bold">{category.name}</p>
//             <p className="mt-1 text-sm text-slate-500">
//               {category.description}
//             </p>
//             <p className="mt-1 text-xs text-slate-400">
//               Slug: {category.slug}
//             </p>
//           </div>

//           <button
//             onClick={() => deactivate(category._id)}
//             className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
//             title="Deactivate category"
//           >
//             <Trash2 size={17} />
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// function OrderDetails({ order, close, updateStatus }) {
//   if (!order) return null;

//   const address = order.address || {};
//   const customer = order.user || {};

//   return (
//     <div
//       className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4"
//       onClick={close}
//     >
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="order-details-title"
//         className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-7 md:p-8"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex items-start justify-between">
//           <div>
//             <p className="text-xs font-bold uppercase tracking-widest text-cyan-600">
//               Order details
//             </p>
//             <h2 id="order-details-title" className="mt-2 text-2xl font-black">{order.orderRef}</h2>
//             <p className="mt-1 text-sm text-slate-500">
//               Placed on {new Date(order.createdAt).toLocaleString()}
//             </p>
//           </div>

//           <button
//             onClick={close}
//             aria-label="Close order details"
//             className="rounded-lg p-2 hover:bg-slate-100"
//           >
//             <X />
//           </button>
//         </div>

//         <div className="mt-6 grid gap-4 sm:grid-cols-3">
//           <div className="rounded-xl bg-slate-50 p-4">
//             <p className="text-xs text-slate-500">Order status</p>
//             <div className="mt-2">
//               <StatusBadge status={order.status} />
//             </div>
//           </div>

//           <div className="rounded-xl bg-slate-50 p-4">
//             <p className="text-xs text-slate-500">Payment status</p>
//             <div className="mt-2">
//               <StatusBadge status={order.paymentStatus} />
//             </div>
//           </div>

//           <div className="rounded-xl bg-slate-50 p-4">
//             <p className="text-xs text-slate-500">Order total</p>
//             <p className="mt-2 text-2xl font-black">{money(order.total)}</p>
//           </div>
//         </div>

//         <div className="mt-6 grid gap-5 md:grid-cols-2">
//           <section>
//             <h3 className="flex items-center gap-2 font-black">
//               <UserRound size={18} className="text-cyan-700" />
//               Customer information
//             </h3>

//             <div className="mt-3 rounded-xl border border-slate-100 p-4 text-sm">
//               <p className="font-bold">{customer.name || address.name || "Customer"}</p>
//               <p className="mt-1 text-slate-500">{customer.email || "—"}</p>
//               <p className="text-slate-500">
//                 {customer.phone || address.phone || "—"}
//               </p>
//               <p className="mt-2 break-all text-xs text-slate-400">
//                 Customer ID: {customer._id || "—"}
//               </p>
//             </div>
//           </section>

//           <section>
//             <h3 className="flex items-center gap-2 font-black">
//               <MapPin size={18} className="text-cyan-700" />
//               Delivery address
//             </h3>

//             <div className="mt-3 rounded-xl border border-slate-100 p-4 text-sm">
//               <p className="font-bold">{address.name || customer.name}</p>
//               <p className="mt-1">{address.line1}</p>
//               {address.line2 && <p>{address.line2}</p>}
//               <p>
//                 {address.city}, {address.state}
//               </p>
//               <p>PIN: {address.pincode}</p>
//               <p className="mt-2 text-slate-500">
//                 Phone: {address.phone || customer.phone || "—"}
//               </p>
//             </div>
//           </section>
//         </div>

//         <section className="mt-7">
//           <h3 className="font-black">
//             Purchased products ({order.items?.length || 0})
//           </h3>

//           <div className="mt-3 space-y-3">
//             {(order.items || []).map((item, index) => (
//               <div
//                 key={item._id || index}
//                 className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-100 p-3 sm:flex-nowrap"
//               >
//                 <img
//                   src={item.image || fallbackImage}
//                   onError={(e) => (e.currentTarget.src = fallbackImage)}
//                   alt={item.name}
//                   className="h-16 w-16 rounded-xl object-cover"
//                 />

//                 <div className="min-w-0 flex-1">
//                   <p className="font-bold">{item.name}</p>
//                   <p className="mt-1 text-sm text-slate-500">
//                     {money(item.unitPrice)} / {item.unit}
//                   </p>
//                   <p className="text-sm text-slate-500">
//                     Quantity: {item.quantity}
//                   </p>
//                 </div>

//                 <p className="font-black">{money(item.lineTotal)}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         <div className="ml-auto mt-6 max-w-sm space-y-3 border-t pt-5 text-sm">
//           <div className="flex justify-between">
//             <span className="text-slate-500">Subtotal</span>
//             <b>{money(order.subtotal)}</b>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-slate-500">Delivery fee</span>
//             <b>{money(order.deliveryFee)}</b>
//           </div>

//           <div className="flex justify-between border-t pt-3 text-lg">
//             <b>Total</b>
//             <b className="text-[#0e7490]">{money(order.total)}</b>
//           </div>
//         </div>

//         <section className="mt-7 rounded-2xl bg-slate-50 p-5">
//           <h3 className="flex items-center gap-2 font-black">
//             <CreditCard size={18} className="text-cyan-700" />
//             Payment information
//           </h3>

//           <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
//             <div>
//               <p className="text-xs text-slate-500">Razorpay order ID</p>
//               <p className="mt-1 break-all font-semibold">
//                 {order.razorpayOrderId || "—"}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-slate-500">Payment ID</p>
//               <p className="mt-1 break-all font-semibold">
//                 {order.paymentId || "—"}
//               </p>
//             </div>

//             <div>
//               <p className="text-xs text-slate-500">Payment status</p>
//               <div className="mt-2">
//                 <StatusBadge status={order.paymentStatus} />
//               </div>
//             </div>

//             <div>
//               <p className="text-xs text-slate-500">Paid at</p>
//               <p className="mt-1 font-semibold">
//                 {order.paidAt ? new Date(order.paidAt).toLocaleString() : "—"}
//               </p>
//             </div>
//           </div>
//         </section>

//         <section className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5">
//           <label className="text-sm font-bold">Update order status</label>

//           <select
//             className="input max-w-xs"
//             value={order.status}
//             onChange={(e) => updateStatus(order._id, e.target.value)}
//           >
//             {orderStatuses.map((status) => (
//               <option key={status} value={status}>
//                 {status}
//               </option>
//             ))}
//           </select>
//         </section>
//       </div>
//     </div>
//   );
// }

// function Orders() {
//   const [items, setItems] = useState([]);
//   const [selected, setSelected] = useState(null);
//   const [statusFilter, setStatusFilter] = useState("");
//   const [search, setSearch] = useState("");
//   const [error, setError] = useState("");
//   const [updatingIds, setUpdatingIds] = useState([]);

//   async function load() {
//     const response = await api.get("/admin/orders", {
//       params: {
//         status: statusFilter || undefined,
//         page: 1,
//         limit: 100,
//       },
//     });

//     setItems(response.data.items || []);
//     setError("");
//   }

//   useEffect(() => {
//     load().catch((err) =>
//       setError(err.response?.data?.message || "Failed to load orders")
//     );
//   }, [statusFilter]);

//   async function updateStatus(id, status) {
//     setError("");
//     setUpdatingIds((current) => [...current, id]);
//     try {
//       await api.patch(`/admin/orders/${id}/status`, { status });
//       setItems((current) =>
//         current
//           .map((order) => (order._id === id ? { ...order, status } : order))
//           .filter((order) => !statusFilter || order.status === statusFilter),
//       );
//       setSelected((current) =>
//         current?._id === id ? { ...current, status } : current,
//       );
//     } catch (err) {
//       setError(err.response?.data?.message || "Status update failed");
//     } finally {
//       setUpdatingIds((current) => current.filter((orderId) => orderId !== id));
//     }
//   }

//   const filtered = items.filter((order) => {
//     const searchText = search.toLowerCase();

//     return (
//       order.orderRef?.toLowerCase().includes(searchText) ||
//       order.user?.name?.toLowerCase().includes(searchText) ||
//       order.user?.email?.toLowerCase().includes(searchText)
//     );
//   });

//   return (
//     <div className="panel overflow-x-auto">
//       <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
//         <div>
//           <h2 className="text-xl font-black">Customer orders</h2>
//           <p className="mt-1 text-sm text-slate-500">
//             View purchases, payment information, and delivery status.
//           </p>
//         </div>

//         <button
//           onClick={() => load()}
//           className="rounded-xl bg-slate-100 p-3 hover:bg-cyan-50"
//           title="Refresh orders"
//         >
//           <RefreshCw size={18} />
//         </button>
//       </div>

//       <div className="mb-5 flex flex-wrap gap-3">
//         <div className="relative min-w-56 flex-1">
//           <Search
//             size={17}
//             className="absolute left-3 top-3.5 text-slate-400"
//           />
//           <input
//             className="input pl-10"
//             placeholder="Search order or customer..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>

//         <select
//           className="input max-w-xs"
//           value={statusFilter}
//           onChange={(e) => setStatusFilter(e.target.value)}
//         >
//           <option value="">All statuses</option>
//           {orderStatuses.map((status) => (
//             <option key={status} value={status}>
//               {status}
//             </option>
//           ))}
//         </select>
//       </div>

//       {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

//       <table className="w-full min-w-[850px] text-sm">
//         <thead>
//           <tr className="border-b text-left text-slate-500">
//             <th className="p-3">Order reference</th>
//             <th>Customer</th>
//             <th>Date</th>
//             <th>Total</th>
//             <th>Payment</th>
//             <th>Update status</th>
//             <th>Details</th>
//           </tr>
//         </thead>

//         <tbody>
//           {filtered.map((order) => (
//             <tr key={order._id} className="border-b hover:bg-slate-50">
//               <td className="p-3 font-bold">{order.orderRef}</td>

//               <td>
//                 <p className="font-semibold">{order.user?.name}</p>
//                 <p className="text-xs text-slate-400">{order.user?.email}</p>
//               </td>

//               <td>{new Date(order.createdAt).toLocaleDateString()}</td>
//               <td className="font-bold">{money(order.total)}</td>
//               <td>
//                 <StatusBadge status={order.paymentStatus} />
//               </td>
//               <td>
//                 <select
//                   className="input min-w-36"
//                   aria-label={`Update status for order ${order.orderRef}`}
//                   value={order.status}
//                   disabled={updatingIds.includes(order._id)}
//                   onChange={(e) => updateStatus(order._id, e.target.value)}
//                 >
//                   {orderStatuses.map((status) => (
//                     <option key={status} value={status}>
//                       {status}
//                     </option>
//                   ))}
//                 </select>
//                 {updatingIds.includes(order._id) && (
//                   <span className="mt-1 block text-xs text-slate-400">
//                     Saving status…
//                   </span>
//                 )}
//               </td>

//               <td>
//                 <button
//                   onClick={() => setSelected(order)}
//                   className="flex items-center gap-2 rounded-lg bg-cyan-50 px-3 py-2 font-bold text-cyan-700 hover:bg-cyan-100"
//                 >
//                   <Eye size={16} />
//                   View
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {!filtered.length && (
//         <p className="py-10 text-center text-sm text-slate-500">
//           No orders found.
//         </p>
//       )}

//       <OrderDetails
//         order={selected}
//         close={() => setSelected(null)}
//         updateStatus={updateStatus}
//       />
//     </div>
//   );
// }

// function Payments() {
//   const [items, setItems] = useState([]);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     api
//       .get("/admin/payments")
//       .then((response) => setItems(response.data.items || []))
//       .catch((err) =>
//         setError(err.response?.data?.message || "Unable to load payments")
//       );
//   }, []);

//   return (
//     <div className="panel overflow-x-auto">
//       <h2 className="mb-5 text-xl font-black">Payment history</h2>

//       {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

//       <table className="w-full min-w-[700px] text-sm">
//         <thead>
//           <tr className="border-b text-left text-slate-500">
//             <th className="p-3">Order</th>
//             <th>Gateway</th>
//             <th>Amount</th>
//             <th>Payment ID</th>
//             <th>Status</th>
//             <th>Date</th>
//           </tr>
//         </thead>

//         <tbody>
//           {items.map((payment) => (
//             <tr key={payment._id} className="border-b hover:bg-slate-50">
//               <td className="p-3 font-bold">
//                 {payment.order?.orderRef || payment.orderRef || "—"}
//               </td>

//               <td>{payment.gateway || "Razorpay"}</td>
//               <td className="font-bold">{money(payment.amount)}</td>
//               <td className="max-w-48 break-all text-xs">
//                 {payment.gatewayPaymentId || payment.paymentId || "—"}
//               </td>
//               <td>
//                 <StatusBadge status={payment.status} />
//               </td>
//               <td>
//                 {payment.createdAt
//                   ? new Date(payment.createdAt).toLocaleString()
//                   : "—"}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       {!items.length && !error && (
//         <p className="py-10 text-center text-sm text-slate-500">
//           No payment records found.
//         </p>
//       )}
//     </div>
//   );
// }

// export default function Admin({ logout }) {
//   return (
//     <AdminLayout logout={logout}>
//       <Routes>
//         <Route index element={<Dashboard />} />
//         <Route path="products" element={<Products />} />
//         <Route path="categories" element={<Categories />} />
//         <Route path="orders" element={<Orders />} />
//         <Route path="payments" element={<Payments />} />
//       </Routes>
//     </AdminLayout>
//   );
// }


import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Package,
  Layers,
  ClipboardList,
  CreditCard,
  Fish,
  LogOut,
  Search,
  Eye,
  Plus,
  Trash2,
  X,
  MapPin,
  UserRound,
  CalendarDays,
  Truck,
  ShieldCheck,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import api from "./api";

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const fallbackImage =
  "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=900&q=80";

const orderStatuses = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

const statusClass = (status) => {
  if (status === "Paid" || status === "Delivered" || status === "Active")
    return "bg-emerald-50 text-emerald-700";

  if (status === "Cancelled" || status === "Inactive" || status === "Failed")
    return "bg-red-50 text-red-600";

  if (status === "Pending" || status === "Processing")
    return "bg-amber-50 text-amber-700";

  return "bg-cyan-50 text-cyan-700";
};

function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass(
        status
      )}`}
    >
      {status || "Unknown"}
    </span>
  );
}

function AdminLayout({ children, logout }) {
  const links = [
    [LayoutDashboard, "Dashboard", "/admin"],
    [Package, "Products", "/admin/products"],
    [Layers, "Categories", "/admin/categories"],
    [ClipboardList, "Orders", "/admin/orders"],
    [CreditCard, "Payments", "/admin/payments"],
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fa] md:flex">
      <aside className="bg-[#10283f] p-5 text-white md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0">
        <Link
          to="/admin"
          className="flex items-center gap-2 text-xl font-black"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0e7490]">
            <Fish size={22} />
          </span>
          AquaMart
          <span className="text-cyan-300">Admin</span>
        </Link>

        <p className="mt-8 text-xs font-bold uppercase tracking-widest text-white/40">
          Store management
        </p>

        <nav className="mt-3 space-y-1">
          {links.map(([Icon, label, path]) => (
            <Link
              key={label}
              to={path}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <button
          onClick={logout}
          className="mt-8 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/70 hover:bg-white/10 hover:text-white"
        >
          <LogOut size={18} />
          Sign out
        </button>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2 text-sm font-bold">
            <ShieldCheck size={17} className="text-cyan-300" />
            Admin access
          </div>
          <p className="mt-2 text-xs leading-5 text-white/50">
            Manage products, customers, orders, and payments.
          </p>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <div className="mb-7">
          <p className="text-xs font-semibold text-slate-400">
            AquaMart / Admin Panel
          </p>
          <h1 className="mt-2 text-3xl font-black text-[#10283f]">
            Store administration
          </h1>
        </div>

        {children}
      </main>
    </div>
  );
}

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  async function load() {
    try {
      const response = await api.get("/admin/dashboard");
      setStats(response.data.stats);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load dashboard");
    }
  }

  useEffect(() => {
    load();
  }, []);

  const cards = [
    ["Total Orders", stats?.orders, ClipboardList],
    ["Paid Orders", stats?.paidOrders, ShieldCheck],
    ["Revenue", money(stats?.revenue), CreditCard],
    ["Active Products", stats?.products, Package],
    ["Pending Orders", stats?.pendingOrders, Truck],
  ];

  return (
    <div>
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, Icon]) => (
          <div className="panel" key={label}>
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-500">{label}</p>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-50 text-[#0e7490]">
                <Icon size={19} />
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-black text-[#10283f]">
              {value ?? "—"}
            </h2>
          </div>
        ))}
      </div>

      <div className="panel mt-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black">Welcome to AquaMart</h2>
            <p className="mt-2 text-sm text-slate-500">
              Manage your seafood catalog and customer orders.
            </p>
          </div>

          <button
            onClick={load}
            className="rounded-xl bg-slate-100 p-3 hover:bg-cyan-50"
            title="Refresh dashboard"
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProductDetails({ product, close }) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-details-title"
        className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-7 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-600">
              Product information
            </p>
            <h2 id="product-details-title" className="mt-2 text-2xl font-black">Product details</h2>
          </div>

          <button onClick={close} aria-label="Close product details" className="rounded-lg p-2 hover:bg-slate-100">
            <X />
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <img
            src={product.image || fallbackImage}
            onError={(e) => (e.currentTarget.src = fallbackImage)}
            alt={product.name}
            className="h-72 w-full rounded-2xl bg-slate-100 object-cover"
          />

          <div>
            <p className="text-sm font-semibold text-cyan-700">
              {product.category?.name || "Seafood"}
            </p>

            <h3 className="mt-2 text-3xl font-black">{product.name}</h3>

            <p className="mt-3 leading-6 text-slate-500">
              {product.description || "No description provided."}
            </p>

            <p className="mt-5 text-2xl font-black text-[#10283f]">
              {money(product.price)}
              <span className="ml-1 text-sm font-medium text-slate-400">
                / {product.unit}
              </span>
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Available stock</p>
                <p className="mt-1 font-black">{product.stock} {product.unit}</p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Product status</p>
                <div className="mt-2">
                  <StatusBadge status={product.active ? "Active" : "Inactive"} />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Featured</p>
                <p className="mt-1 font-bold">{product.featured ? "Yes" : "No"}</p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Product ID</p>
                <p className="mt-1 break-all text-xs font-semibold">{product._id}</p>
              </div>
            </div>

            <div className="mt-5 text-xs leading-6 text-slate-500">
              <p>
                Created:{" "}
                {product.createdAt
                  ? new Date(product.createdAt).toLocaleString()
                  : "—"}
              </p>
              <p>
                Updated:{" "}
                {product.updatedAt
                  ? new Date(product.updatedAt).toLocaleString()
                  : "—"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Products() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionId, setActionId] = useState("");
  const [view, setView] = useState("active");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [formOpen, setFormOpen] = useState(false);

  const emptyForm = {
    name: "", description: "", category: "", image: "", price: "",
    unit: "kg", stock: "", active: true, featured: false,
  };
  const [form, setForm] = useState(emptyForm);
  const isEditing = Boolean(editingId);
  const totalPages = Math.max(1, Math.ceil(total / limit));

  async function load() {
    setLoading(true);
    setError("");
    try {
      const endpoint = view === "inactive" ? "/products/admin/inactive" : "/products/admin/active";
      const [productsResponse, categoriesResponse] = await Promise.all([
        api.get(endpoint, {
          params: {
            page,
            limit,
            search: search.trim() || undefined,
            category: categoryFilter || undefined,
          },
        }),
        api.get("/categories"),
      ]);
      const data = productsResponse.data;
      setItems(data.items || data.products || data.data || []);
      setTotal(Number(data.total ?? data.pagination?.total ?? 0));
      const categoryData = categoriesResponse.data.items || categoriesResponse.data.categories || [];
      setCategories(Array.isArray(categoryData) ? categoryData : []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [view, page, limit, search, categoryFilter]);

  useEffect(() => {
    setPage(1);
  }, [view, search, categoryFilter, limit]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setFormOpen(false);
  }

  function startCreate() {
    resetForm();
    setFormOpen(true);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startEdit(product) {
    setEditingId(product._id);
    setForm({
      name: product.name || "",
      description: product.description || "",
      category: product.category?._id || product.category || "",
      image: product.image || "",
      price: product.price ?? "",
      unit: product.unit || "kg",
      stock: product.stock ?? "",
      active: Boolean(product.active),
      featured: Boolean(product.featured),
    });
    setFormOpen(true);
    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function saveProduct(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
      active: Boolean(form.active),
      featured: Boolean(form.featured),
    };
    try {
      if (isEditing) {
        await api.put(`/products/${editingId}`, payload);
        setMessage("Product updated successfully.");
      } else {
        await api.post("/products", payload);
        setMessage("Product created successfully.");
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err.response?.data?.message || (isEditing ? "Product update failed." : "Product creation failed."));
    } finally {
      setSaving(false);
    }
  }

  async function changeProductStatus(product) {
    const activate = !product.active;
    if (!window.confirm(`${activate ? "Activate" : "Deactivate"} "${product.name}"?`)) return;
    setActionId(product._id);
    setMessage("");
    setError("");
    try {
      await api.patch(`/products/${product._id}/${activate ? "activate" : "deactivate"}`);
      setMessage(`Product ${activate ? "activated" : "deactivated"} successfully.`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update product status.");
    } finally {
      setActionId("");
    }
  }

  async function deleteProduct(product) {
    const confirmed = window.confirm(
      `Permanently delete "${product.name}"? This cannot be undone. Consider deactivating it instead.`
    );
    if (!confirmed) return;
    setActionId(product._id);
    setMessage("");
    setError("");
    try {
      await api.delete(`/products/${product._id}`);
      setMessage("Product permanently deleted.");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to permanently delete product.");
    } finally {
      setActionId("");
    }
  }

  return (
    <div className="space-y-6">
      {/* Product page toolbar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-700">Catalog management</p>
            <h2 className="mt-1 text-2xl font-black text-[#10283f]">Products</h2>
            <p className="mt-1 text-sm text-slate-500">Create, edit, filter, deactivate or permanently remove catalog items.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/admin/categories" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50">
              <Layers size={17} /> Add category
            </Link>
            <button onClick={startCreate} className="inline-flex items-center gap-2 rounded-xl bg-[#0e7490] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#155e75]">
              <Plus size={17} /> Create product
            </button>
          </div>
        </div>
      </section>

      {formOpen && (
        <form onSubmit={saveProduct} className="rounded-2xl border border-cyan-100 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-700">{isEditing ? "Product editor" : "New catalog item"}</p>
              <h2 className="mt-1 text-xl font-black text-[#10283f]">{isEditing ? "Update product" : "Create product"}</h2>
              <p className="mt-1 text-sm text-slate-500">{isEditing ? "Change product details below and save." : "Enter product details to add it to your catalog."}</p>
            </div>
            <button type="button" onClick={resetForm} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Close form"><X size={19} /></button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">Product name
              <input className="input" placeholder="Fresh salmon" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">Category
              <select className="input" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                <option value="">Choose category</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">Image URL
              <input className="input" type="url" placeholder="https://..." required value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">Price (₹)
              <input className="input" type="number" min="0" step="0.01" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">Unit
              <select className="input" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
                <option value="kg">kg</option><option value="piece">piece</option><option value="pack">pack</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">Stock quantity
              <input className="input" type="number" min="0" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </label>
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700 sm:col-span-2 xl:col-span-3">Description
              <textarea className="input min-h-24" placeholder="Product description..." required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-5">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured product</label>
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active / visible</label>
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={resetForm} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button disabled={saving} className="inline-flex items-center gap-2 rounded-xl bg-[#0e7490] px-5 py-2.5 text-sm font-bold text-white disabled:opacity-60">
                {saving ? <RefreshCw size={16} className="animate-spin" /> : isEditing ? <Package size={16} /> : <Plus size={16} />}
                {saving ? "Saving..." : isEditing ? "Save product changes" : "Create product"}
              </button>
            </div>
          </div>
        </form>
      )}

      {message && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{message}</p>}
      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">{error}</p>}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-[#10283f]">{view === "active" ? "Active products" : "Inactive products"}</h2>
              <p className="mt-1 text-sm text-slate-500">{total} products found · Page {page} of {totalPages}</p>
            </div>
            <div className="flex rounded-xl bg-slate-100 p-1">
              <button onClick={() => { setView("active"); setPage(1); }} className={`rounded-lg px-4 py-2 text-sm font-bold ${view === "active" ? "bg-white text-[#0e7490] shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>Active</button>
              <button onClick={() => { setView("inactive"); setPage(1); }} className={`rounded-lg px-4 py-2 text-sm font-bold ${view === "inactive" ? "bg-white text-[#0e7490] shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>Inactive</button>
            </div>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-[minmax(0,1fr)_240px_130px_auto]">
            <div className="relative">
              <Search size={17} className="absolute left-3 top-3.5 text-slate-400" />
              <input className="input pl-10" placeholder="Search name or description..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="relative">
              <Layers size={16} className="absolute left-3 top-3.5 text-slate-400" />
              <select className="input pl-9" value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                <option value="">All categories</option>
                {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
            <select className="input" value={limit} onChange={(e) => setLimit(Number(e.target.value))} aria-label="Products per page">
              <option value={10}>10 per page</option><option value={20}>20 per page</option><option value={50}>50 per page</option>
            </select>
            <button onClick={load} disabled={loading} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50">
              <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr><th className="px-5 py-3">Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th className="pr-5">Actions</th></tr>
            </thead>
            <tbody>
              {items.map((product) => (
                <tr key={product._id} className="border-t border-slate-100 transition hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={product.image || fallbackImage} onError={(e) => (e.currentTarget.src = fallbackImage)} alt={product.name} className="h-12 w-12 rounded-xl bg-slate-100 object-cover" />
                      <div><p className="font-bold text-slate-800">{product.name}</p><p className="mt-0.5 max-w-xs truncate text-xs text-slate-400">{product.description}</p></div>
                    </div>
                  </td>
                  <td className="text-slate-600">{product.category?.name || "—"}</td>
                  <td className="font-bold text-slate-800">{money(product.price)} <span className="font-normal text-slate-400">/ {product.unit}</span></td>
                  <td className="text-slate-600">{product.stock} {product.unit}</td>
                  <td><StatusBadge status={product.active ? "Active" : "Inactive"} /></td>
                  <td className="pr-5">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => setSelected(product)} className="rounded-lg bg-cyan-50 p-2 text-cyan-700 hover:bg-cyan-100" title="View details"><Eye size={16} /></button>
                      <button onClick={() => startEdit(product)} className="rounded-lg bg-amber-50 p-2 text-amber-700 hover:bg-amber-100" title="Edit product"><Package size={16} /></button>
                      <button disabled={actionId === product._id} onClick={() => changeProductStatus(product)} className={`rounded-lg p-2 disabled:opacity-50 ${product.active ? "bg-orange-50 text-orange-700 hover:bg-orange-100" : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"}`} title={product.active ? "Deactivate product" : "Activate product"}>
                        {product.active ? <ShieldCheck size={16} /> : <RefreshCw size={16} />}
                      </button>
                      <button disabled={actionId === product._id} onClick={() => deleteProduct(product)} className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100 disabled:opacity-50" title="Permanently delete product"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!loading && items.length === 0 && <div className="py-12 text-center"><Package className="mx-auto text-slate-300" size={32} /><p className="mt-3 font-bold text-slate-600">No products found</p><p className="mt-1 text-sm text-slate-400">Try changing the search or category filter.</p></div>}
        {loading && <div className="py-10 text-center text-sm font-semibold text-slate-500">Loading products…</div>}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
          <p className="text-sm text-slate-500">Showing {items.length ? (page - 1) * limit + 1 : 0}–{Math.min(page * limit, total)} of {total}</p>
          <div className="flex items-center gap-2">
            <button disabled={page <= 1 || loading} onClick={() => setPage((p) => Math.max(1, p - 1))} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft size={16} /> Previous</button>
            <span className="min-w-16 text-center text-sm font-bold text-slate-700">{page} / {totalPages}</span>
            <button disabled={page >= totalPages || loading} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">Next <ChevronRight size={16} /></button>
          </div>
        </div>
      </section>
      <ProductDetails product={selected} close={() => setSelected(null)} />
    </div>
  );
}

function Categories() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const response = await api.get("/categories");
    setItems(response.data.items || []);
  }

  useEffect(() => {
    load().catch((err) => setError(err.message));
  }, []);

  async function create(e) {
    e.preventDefault();

    try {
      await api.post("/categories", { name, description });
      setName("");
      setDescription("");
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Category creation failed.");
    }
  }

  async function deactivate(id) {
    if (!window.confirm("Delete this category?")) return;

    try {
      await api.delete(`/categories/${id}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to deactivate category.");
    }
  }

  return (
    <div className="panel">
      <h2 className="mb-5 text-xl font-black">Manage categories</h2>

      <form onSubmit={create} className="mb-6 grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Category name
          <input
            className="input"
            placeholder="e.g. Fresh fish"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-700">
          Description <span className="font-normal text-slate-500">(optional)</span>
          <input
            className="input"
            placeholder="Short category description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50">
          <Plus size={17} /> Add category
        </button>

      </form>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      {items.map((category) => (
        <div
          key={category._id}
          className="flex items-center justify-between border-b py-4"
        >
          <div>
            <p className="font-bold">{category.name}</p>
            <p className="mt-1 text-sm text-slate-500">
              {category.description}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Slug: {category.slug}
            </p>
          </div>

          <button
            onClick={() => deactivate(category._id)}
            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
            title="Deactivate category"
          >
            <Trash2 size={17} />
          </button>
        </div>
      ))}
    </div>
  );
}

function OrderDetails({ order, close, updateStatus }) {
  if (!order) return null;

  const address = order.address || {};
  const customer = order.user || {};

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-details-title"
        className="max-h-[92vh] w-full max-w-5xl overflow-auto rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl sm:p-7 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-600">
              Order details
            </p>
            <h2 id="order-details-title" className="mt-2 text-2xl font-black">{order.orderRef}</h2>
            <p className="mt-1 text-sm text-slate-500">
              Placed on {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>

          <button
            onClick={close}
            aria-label="Close order details"
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X />
          </button>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Order status</p>
            <div className="mt-2">
              <StatusBadge status={order.status} />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Payment status</p>
            <div className="mt-2">
              <StatusBadge status={order.paymentStatus} />
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Order total</p>
            <p className="mt-2 text-2xl font-black">{money(order.total)}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <section>
            <h3 className="flex items-center gap-2 font-black">
              <UserRound size={18} className="text-cyan-700" />
              Customer information
            </h3>

            <div className="mt-3 rounded-xl border border-slate-100 p-4 text-sm">
              <p className="font-bold">{customer.name || address.name || "Customer"}</p>
              <p className="mt-1 text-slate-500">{customer.email || "—"}</p>
              <p className="text-slate-500">
                {customer.phone || address.phone || "—"}
              </p>
              <p className="mt-2 break-all text-xs text-slate-400">
                Customer ID: {customer._id || "—"}
              </p>
            </div>
          </section>

          <section>
            <h3 className="flex items-center gap-2 font-black">
              <MapPin size={18} className="text-cyan-700" />
              Delivery address
            </h3>

            <div className="mt-3 rounded-xl border border-slate-100 p-4 text-sm">
              <p className="font-bold">{address.name || customer.name}</p>
              <p className="mt-1">{address.line1}</p>
              {address.line2 && <p>{address.line2}</p>}
              <p>
                {address.city}, {address.state}
              </p>
              <p>PIN: {address.pincode}</p>
              <p className="mt-2 text-slate-500">
                Phone: {address.phone || customer.phone || "—"}
              </p>
            </div>
          </section>
        </div>

        <section className="mt-7">
          <h3 className="font-black">
            Purchased products ({order.items?.length || 0})
          </h3>

          <div className="mt-3 space-y-3">
            {(order.items || []).map((item, index) => (
              <div
                key={item._id || index}
                className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-100 p-3 sm:flex-nowrap"
              >
                <img
                  src={item.image || fallbackImage}
                  onError={(e) => (e.currentTarget.src = fallbackImage)}
                  alt={item.name}
                  className="h-16 w-16 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="font-bold">{item.name}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {money(item.unitPrice)} / {item.unit}
                  </p>
                  <p className="text-sm text-slate-500">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-black">{money(item.lineTotal)}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="ml-auto mt-6 max-w-sm space-y-3 border-t pt-5 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Subtotal</span>
            <b>{money(order.subtotal)}</b>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">Delivery fee</span>
            <b>{money(order.deliveryFee)}</b>
          </div>

          <div className="flex justify-between border-t pt-3 text-lg">
            <b>Total</b>
            <b className="text-[#0e7490]">{money(order.total)}</b>
          </div>
        </div>

        <section className="mt-7 rounded-2xl bg-slate-50 p-5">
          <h3 className="flex items-center gap-2 font-black">
            <CreditCard size={18} className="text-cyan-700" />
            Payment information
          </h3>

          <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-500">Razorpay order ID</p>
              <p className="mt-1 break-all font-semibold">
                {order.razorpayOrderId || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Payment ID</p>
              <p className="mt-1 break-all font-semibold">
                {order.paymentId || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Payment status</p>
              <div className="mt-2">
                <StatusBadge status={order.paymentStatus} />
              </div>
            </div>

            <div>
              <p className="text-xs text-slate-500">Paid at</p>
              <p className="mt-1 font-semibold">
                {order.paidAt ? new Date(order.paidAt).toLocaleString() : "—"}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-6 flex flex-wrap items-center gap-3 border-t pt-5">
          <label className="text-sm font-bold">Update order status</label>

          <select
            className="input max-w-xs"
            value={order.status}
            onChange={(e) => updateStatus(order._id, e.target.value)}
          >
            {orderStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </section>
      </div>
    </div>
  );
}

function Orders() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [updatingIds, setUpdatingIds] = useState([]);

  async function load() {
    const response = await api.get("/admin/orders", {
      params: {
        status: statusFilter || undefined,
        page: 1,
        limit: 100,
      },
    });

    setItems(response.data.items || []);
    setError("");
  }

  useEffect(() => {
    load().catch((err) =>
      setError(err.response?.data?.message || "Failed to load orders")
    );
  }, [statusFilter]);

  async function updateStatus(id, status) {
    setError("");
    setUpdatingIds((current) => [...current, id]);
    try {
      await api.patch(`/admin/orders/${id}/status`, { status });
      setItems((current) =>
        current
          .map((order) => (order._id === id ? { ...order, status } : order))
          .filter((order) => !statusFilter || order.status === statusFilter),
      );
      setSelected((current) =>
        current?._id === id ? { ...current, status } : current,
      );
    } catch (err) {
      setError(err.response?.data?.message || "Status update failed");
    } finally {
      setUpdatingIds((current) => current.filter((orderId) => orderId !== id));
    }
  }

  const filtered = items.filter((order) => {
    const searchText = search.toLowerCase();

    return (
      order.orderRef?.toLowerCase().includes(searchText) ||
      order.user?.name?.toLowerCase().includes(searchText) ||
      order.user?.email?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="panel overflow-x-auto">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black">Customer orders</h2>
          <p className="mt-1 text-sm text-slate-500">
            View purchases, payment information, and delivery status.
          </p>
        </div>

        <button
          onClick={() => load()}
          className="rounded-xl bg-slate-100 p-3 hover:bg-cyan-50"
          title="Refresh orders"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="mb-5 flex flex-wrap gap-3">
        <div className="relative min-w-56 flex-1">
          <Search
            size={17}
            className="absolute left-3 top-3.5 text-slate-400"
          />
          <input
            className="input pl-10"
            placeholder="Search order or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="input max-w-xs"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All statuses</option>
          {orderStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <table className="w-full min-w-[850px] text-sm">
        <thead>
          <tr className="border-b text-left text-slate-500">
            <th className="p-3">Order reference</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total</th>
            <th>Payment</th>
            <th>Update status</th>
            <th>Details</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((order) => (
            <tr key={order._id} className="border-b hover:bg-slate-50">
              <td className="p-3 font-bold">{order.orderRef}</td>

              <td>
                <p className="font-semibold">{order.user?.name}</p>
                <p className="text-xs text-slate-400">{order.user?.email}</p>
              </td>

              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              <td className="font-bold">{money(order.total)}</td>
              <td>
                <StatusBadge status={order.paymentStatus} />
              </td>
              <td>
                <select
                  className="input min-w-36"
                  aria-label={`Update status for order ${order.orderRef}`}
                  value={order.status}
                  disabled={updatingIds.includes(order._id)}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                >
                  {orderStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                {updatingIds.includes(order._id) && (
                  <span className="mt-1 block text-xs text-slate-400">
                    Saving status…
                  </span>
                )}
              </td>

              <td>
                <button
                  onClick={() => setSelected(order)}
                  className="flex items-center gap-2 rounded-lg bg-cyan-50 px-3 py-2 font-bold text-cyan-700 hover:bg-cyan-100"
                >
                  <Eye size={16} />
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {!filtered.length && (
        <p className="py-10 text-center text-sm text-slate-500">
          No orders found.
        </p>
      )}

      <OrderDetails
        order={selected}
        close={() => setSelected(null)}
        updateStatus={updateStatus}
      />
    </div>
  );
}

function Payments() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/admin/payments")
      .then((response) => setItems(response.data.items || []))
      .catch((err) =>
        setError(err.response?.data?.message || "Unable to load payments")
      );
  }, []);

  return (
    <div className="panel overflow-x-auto">
      <h2 className="mb-5 text-xl font-black">Payment history</h2>

      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <table className="w-full min-w-[700px] text-sm">
        <thead>
          <tr className="border-b text-left text-slate-500">
            <th className="p-3">Order</th>
            <th>Gateway</th>
            <th>Amount</th>
            <th>Payment ID</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {items.map((payment) => (
            <tr key={payment._id} className="border-b hover:bg-slate-50">
              <td className="p-3 font-bold">
                {payment.order?.orderRef || payment.orderRef || "—"}
              </td>

              <td>{payment.gateway || "Razorpay"}</td>
              <td className="font-bold">{money(payment.amount)}</td>
              <td className="max-w-48 break-all text-xs">
                {payment.gatewayPaymentId || payment.paymentId || "—"}
              </td>
              <td>
                <StatusBadge status={payment.status} />
              </td>
              <td>
                {payment.createdAt
                  ? new Date(payment.createdAt).toLocaleString()
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {!items.length && !error && (
        <p className="py-10 text-center text-sm text-slate-500">
          No payment records found.
        </p>
      )}
    </div>
  );
}

export default function Admin({ logout }) {
  return (
    <AdminLayout logout={logout}>
      <Routes>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="categories" element={<Categories />} />
        <Route path="orders" element={<Orders />} />
        <Route path="payments" element={<Payments />} />
      </Routes>
    </AdminLayout>
  );
}
