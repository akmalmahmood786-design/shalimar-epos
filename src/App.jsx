import { useMemo, useState } from "react";

const MENU = [
  { name: "Chicken Korma", price: 9.95, category: "Curries" },
  { name: "Chicken Madras", price: 9.95, category: "Curries" },
  { name: "Chicken Bhuna", price: 9.95, category: "Curries" },
  { name: "Lamb Curry", price: 10.95, category: "Curries" },

  { name: "Pilau Rice", price: 3.5, category: "Rice" },
  { name: "Boiled Rice", price: 3.2, category: "Rice" },

  { name: "Plain Naan", price: 2.95, category: "Bread" },
  { name: "Garlic Naan", price: 3.5, category: "Bread" },

  { name: "Coke", price: 1.5, category: "Drinks" }
];

export default function App() {
  const [step, setStep] = useState(1);
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const [order, setOrder] = useState([]);
  const [deliveryCharge, setDeliveryCharge] = useState(2.5);

  const [showCustomItem, setShowCustomItem] = useState(false);
  const [customItem, setCustomItem] = useState({ name: "", price: "" });

  const [history, setHistory] = useState([]);

  // ================= SAVE ORDER =================
  const saveOrder = (order, customer, type, deliveryCharge) => {
    const existing = JSON.parse(localStorage.getItem("orders") || "[]");

    const subtotal = order.reduce((sum, i) => sum + i.price * i.qty, 0);
    const delivery = type === "delivery" ? Number(deliveryCharge) : 0;

    const newOrder = {
      id: Date.now(),
      customer,
      type,
      items: order,
      subtotal,
      delivery,
      total: subtotal + delivery,
      createdAt: new Date().toISOString()
    };

    existing.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(existing));

    return newOrder.id;
  };

  const loadHistory = () => {
    setHistory(JSON.parse(localStorage.getItem("orders") || "[]"));
    setStep(99);
  };

  // ================= ORDER LOGIC =================
  const addItem = (item) => {
    const existing = order.find((i) => i.name === item.name);

    if (existing) {
      setOrder(
        order.map((i) =>
          i.name === item.name ? { ...i, qty: i.qty + 1 } : i
        )
      );
    } else {
      setOrder([...order, { ...item, qty: 1 }]);
    }
  };

  const removeItem = (name) => {
    setOrder(order.filter((i) => i.name !== name));
  };

  const subtotal = order.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  const total = subtotal + (type === "delivery" ? Number(deliveryCharge) : 0);

  const categories = [...new Set(MENU.map((m) => m.category))];

  const filteredMenu = useMemo(() => {
    if (!search) return MENU;
    return MENU.filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const addCustomItem = () => {
    if (!customItem.name || !customItem.price) return;

    addItem({
      name: customItem.name,
      price: parseFloat(customItem.price),
      category: "Custom"
    });

    setCustomItem({ name: "", price: "" });
    setShowCustomItem(false);
  };

  // ================= HISTORY SCREEN =================
  if (step === 99) {
    return (
      <div style={{ padding: 20, fontFamily: "Arial" }}>
        <button onClick={() => setStep(1)}>← Back</button>
        <h2>📜 Order History</h2>

        {history.length === 0 && <p>No orders yet</p>}

        {history.map((o) => (
          <div
            key={o.id}
            style={{
              border: "1px solid #ddd",
              padding: 10,
              marginBottom: 10,
              borderRadius: 8
            }}
          >
            <b>{o.type.toUpperCase()}</b>
            <p>{o.customer.name} - {o.customer.phone}</p>
            <p>£{o.total.toFixed(2)}</p>
            <small>{new Date(o.createdAt).toLocaleString()}</small>
          </div>
        ))}
      </div>
    );
  }

  // ================= STEP 1 =================
  if (step === 1) {
    return (
      <div style={{ padding: 40, fontFamily: "Arial" }}>
        <h1 style={{ fontSize: 40 }}>The Shalimar</h1>

        <button onClick={() => { setType("collection"); setStep(2); }}
          style={{ padding: 15, marginRight: 10 }}>
          Collection
        </button>

        <button onClick={() => { setType("delivery"); setStep(2); }}
          style={{ padding: 15 }}>
          Delivery
        </button>
      </div>
    );
  }

  // ================= MAIN UI =================
  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Arial" }}>

      {/* LEFT */}
      <div style={{ width: "65%", padding: 20, background: "#f7f7f7", overflowY: "auto" }}>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button onClick={() => setStep(1)}>← Back</button>
          <button onClick={loadHistory}>📜 History</button>
        </div>

        <h2 style={{ marginTop: 10 }}>Order ({type})</h2>

        {/* CUSTOMER */}
        <div style={{ background: "white", padding: 10, borderRadius: 8 }}>
          <input placeholder="Name"
            value={customer.name}
            onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />

          <input placeholder="Phone"
            value={customer.phone}
            onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
            style={{ marginLeft: 10 }} />

          {type === "delivery" && (
            <input placeholder="Address"
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              style={{ marginLeft: 10 }} />
          )}
        </div>

        {/* SEARCH */}
        <input
          placeholder="🔍 Search menu (e.g. korma)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
            fontSize: 16
          }}
        />

        {/* CUSTOM ITEM */}
        <button onClick={() => setShowCustomItem(!showCustomItem)} style={{ marginTop: 10 }}>
          + Custom Item
        </button>

        {showCustomItem && (
          <div style={{ background: "white", padding: 10, marginTop: 10 }}>
            <input placeholder="Item name"
              value={customItem.name}
              onChange={(e) => setCustomItem({ ...customItem, name: e.target.value })} />

            <input placeholder="Price"
              value={customItem.price}
              onChange={(e) => setCustomItem({ ...customItem, price: e.target.value })}
              style={{ marginLeft: 10 }} />

            <button onClick={addCustomItem}>Add</button>
          </div>
        )}

        {/* DELIVERY */}
        {type === "delivery" && (
          <div style={{ background: "white", padding: 10, marginTop: 10 }}>
            <b>Delivery Charge</b>
            <input
              type="number"
              value={deliveryCharge}
              onChange={(e) => setDeliveryCharge(e.target.value)}
              style={{ marginLeft: 10 }}
            />
          </div>
        )}

        {/* MENU */}
        {categories.map((cat) => (
          <div key={cat}>
            <h3>{cat}</h3>

            {filteredMenu.filter(m => m.category === cat).map((item) => (
              <div key={item.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: 10,
                  background: "white",
                  marginBottom: 5,
                  borderRadius: 6
                }}>
                <span>{item.name} - £{item.price}</span>
                <button onClick={() => addItem(item)}>+</button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* RIGHT */}
      <div style={{ width: "35%", padding: 20, background: "#111", color: "white" }}>

        <h2>ORDER</h2>

        <p><b>{type.toUpperCase()}</b></p>
        <p>{customer.name}</p>
        <p>{customer.phone}</p>
        <p>{customer.address}</p>

        <hr />

        {order.map((item) => (
          <div key={item.name}
            style={{ display: "flex", justifyContent: "space-between" }}>
            <span>{item.qty}x {item.name}</span>
            <span>£{(item.qty * item.price).toFixed(2)}</span>
            <button onClick={() => removeItem(item.name)}>X</button>
          </div>
        ))}

        <hr />

        <p>Subtotal: £{subtotal.toFixed(2)}</p>

        {type === "delivery" && (
          <p>Delivery: £{Number(deliveryCharge).toFixed(2)}</p>
        )}

        <h2 style={{ color: "#00ff99" }}>
          TOTAL: £{total.toFixed(2)}
        </h2>

        <button
          style={{
            width: "100%",
            padding: 15,
            marginTop: 10,
            background: "#00ff99",
            border: "none",
            fontWeight: "bold"
          }}
          onClick={() => {
            const id = saveOrder(order, customer, type, deliveryCharge);

            alert("Order Saved #" + id);

            setOrder([]);
            setCustomer({ name: "", phone: "", address: "" });
            setStep(1);
          }}
        >
          FINISH ORDER
        </button>
      </div>
    </div>
  );
}