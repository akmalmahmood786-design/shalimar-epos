import { useMemo, useState } from "react";
import { jsPDF } from "jspdf";

// ================= FULL MENU =================
// Traditional curries come in 7 styles, each available with 4 protein options
// at fixed prices per protein (same price regardless of style).
const CURRY_STYLES = [
  "Curry",
  "Madras",
  "Vindaloo",
  "Dupiaza",
  "Rogan Josh",
  "Bhuna",
  "Korma"
];

const CURRY_PROTEINS = [
  { label: "Chicken", price: 8.95 },
  { label: "Lamb", price: 10.95 },
  { label: "King Prawn", price: 11.95 },
  { label: "Vegetable", price: 8.5 }
];

const TRADITIONAL_CURRIES = CURRY_PROTEINS.flatMap(({ label, price }) =>
  CURRY_STYLES.map((style) => ({
    name: `${label} ${style}`,
    price,
    category: "Traditional Curries"
  }))
);

// ================= FULL MENU =================
// Traditional curries come in 7 styles, each available with 4 protein options
// at fixed prices per protein (same price regardless of style).
const CURRY_STYLES = [
  "Curry",
  "Madras",
  "Vindaloo",
  "Dupiaza",
  "Rogan Josh",
  "Bhuna",
  "Korma"
];

const CURRY_PROTEINS = [
  { label: "Chicken", price: 8.95 },
  { label: "Lamb", price: 10.95 },
  { label: "King Prawn", price: 11.95 },
  { label: "Vegetable", price: 8.5 }
];

const TRADITIONAL_CURRIES = CURRY_PROTEINS.flatMap(({ label, price }) =>
  CURRY_STYLES.map((style) => ({
    name: `${label} ${style}`,
    price,
    category: "Traditional Curries"
  }))
);

const MENU = [
  // ---- Starters: Vegetarian ----
  { name: "Plain Poppadom", price: 0.7, category: "Starters - Vegetarian" },
  { name: "Pickle Tray", price: 2.75, category: "Starters - Vegetarian" },
  { name: "Vegetable Samosa (portion)", price: 3.95, category: "Starters - Vegetarian" },
  { name: "Onion Bhajee", price: 3.95, category: "Starters - Vegetarian" },
  { name: "Garlic & Mushroom Puri", price: 4.5, category: "Starters - Vegetarian" },
  { name: "Vegetable Pakora", price: 3.95, category: "Starters - Vegetarian" },
  { name: "Vegetarian Mix Platter for 2", price: 10.95, category: "Starters - Vegetarian" },

  // ---- Starters: Non-Vegetarian ----
  { name: "Chicken Tikka Puri", price: 4.5, category: "Starters - Non-Vegetarian" },
  { name: "Meat Puri", price: 4.5, category: "Starters - Non-Vegetarian" },
  { name: "Meat Samosa (portion)", price: 4.5, category: "Starters - Non-Vegetarian" },
  { name: "Tandoori Chicken (Starter)", price: 4.5, category: "Starters - Non-Vegetarian" },
  { name: "Chicken Tikka (Starter)", price: 4.5, category: "Starters - Non-Vegetarian" },
  { name: "Seekh Kebab", price: 4.5, category: "Starters - Non-Vegetarian" },
  { name: "Chicken Pakora", price: 4.5, category: "Starters - Non-Vegetarian" },
  { name: "Mixed Tikka Kebab", price: 5.95, category: "Starters - Non-Vegetarian" },
  { name: "Shaslik Kebab", price: 4.95, category: "Starters - Non-Vegetarian" },
  { name: "Non-Veg Mix Platter for 2", price: 12.95, category: "Starters - Non-Vegetarian" },

  // ---- Starters: Seafood ----
  { name: "Fish Pakora", price: 4.95, category: "Starters - Seafood" },
  { name: "King Prawn Puri", price: 5.95, category: "Starters - Seafood" },

  // ---- Traditional Curries (Curry/Madras/Vindaloo/Dupiaza/Rogan Josh/Bhuna/Korma) ----
  ...TRADITIONAL_CURRIES,

  // ---- Masala ----
  { name: "Chicken Tikka Masala", price: 9.95, category: "Masala" },
  { name: "King Prawn Masala", price: 10.95, category: "Masala" },
  { name: "Mixed Vegetable Masala", price: 8.5, category: "Masala" },

  // ---- Balti's ----
  { name: "Chicken Kanghan Balti", price: 9.5, category: "Balti" },
  { name: "Lamb Kanghan Balti", price: 10.95, category: "Balti" },
  { name: "Chicken Rezzela Balti (Hot)", price: 9.5, category: "Balti" },
  { name: "Lamb Rezzela Balti (Hot)", price: 10.95, category: "Balti" },
  { name: "Chicken Rajpoot Balti", price: 9.5, category: "Balti" },
  { name: "Lamb Rajpoot Balti", price: 10.95, category: "Balti" },
  { name: "Chicken Jalladhri Balti", price: 9.5, category: "Balti" },
  { name: "Lamb Jalladhri Balti", price: 10.95, category: "Balti" },
  { name: "Chicken Wine Massala Balti", price: 9.5, category: "Balti" },
  { name: "Lamb Wine Massala Balti", price: 10.95, category: "Balti" },
  { name: "Chicken Balti", price: 9.5, category: "Balti" },
  { name: "Lamb Balti", price: 10.95, category: "Balti" },

  // ---- Biriani Dishes ----
  { name: "Chicken Biriani", price: 10.95, category: "Biriani" },
  { name: "Lamb Biriani", price: 11.95, category: "Biriani" },
  { name: "King Prawn Biriani", price: 12.95, category: "Biriani" },
  { name: "Vegetable Biriani", price: 9.95, category: "Biriani" },

  // ---- Vegetarian Sides ----
  { name: "Mixed Veg Bhajee", price: 4.95, category: "Vegetarian Sides" },
  { name: "Spinach or Cauliflower Bhajee", price: 4.95, category: "Vegetarian Sides" },
  { name: "Mushroom or Bhindi Bhajee", price: 4.95, category: "Vegetarian Sides" },
  { name: "Tarka Daal", price: 4.95, category: "Vegetarian Sides" },
  { name: "Saag Aloo", price: 4.95, category: "Vegetarian Sides" },
  { name: "Bombay Potatoes", price: 4.95, category: "Vegetarian Sides" },
  { name: "Methi or Saag Paneer", price: 4.95, category: "Vegetarian Sides" },
  { name: "Masala Sauce", price: 3.95, category: "Vegetarian Sides" },
  { name: "Fried Mushroom", price: 2.95, category: "Vegetarian Sides" },
  { name: "Green Salad", price: 2.5, category: "Vegetarian Sides" },

  // ---- Rice ----
  { name: "Pillau Rice", price: 2.95, category: "Rice" },
  { name: "Fried Rice", price: 3.95, category: "Rice" },
  { name: "Garlic Rice", price: 3.95, category: "Rice" },
  { name: "Vegetable or Peas Pillau", price: 3.95, category: "Rice" },
  { name: "Mushroom or Egg Pillau", price: 3.95, category: "Rice" },
  { name: "Keema Pillau", price: 3.95, category: "Rice" },
  { name: "Shalimar Special Rice", price: 4.95, category: "Rice" },
  { name: "Lemon Cashew Rice", price: 3.95, category: "Rice" },

  // ---- Naan & Breads ----
  { name: "Naan", price: 2.75, category: "Naan & Breads" },
  { name: "Stuffed Vegetable Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Peshwari Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Garlic & Tomato Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Keema Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Cheese Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Cheese & Chilli Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Coriander Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Garlic & Cheese Naan", price: 2.95, category: "Naan & Breads" },
  { name: "Special Naan", price: 4.25, category: "Naan & Breads" },
  { name: "Paratha", price: 3.75, category: "Naan & Breads" },
  { name: "Chapati", price: 1.95, category: "Naan & Breads" },
  { name: "Tandoori Roti", price: 2.25, category: "Naan & Breads" },
  { name: "Chips", price: 2.95, category: "Naan & Breads" },
  { name: "Cucumber Raiter", price: 2.75, category: "Naan & Breads" },

  // ---- Tandoori Specialities ----
  { name: "Half Tandoori Chicken", price: 9.95, category: "Tandoori Specialities" },
  { name: "Chicken Tikka (Tandoori)", price: 9.95, category: "Tandoori Specialities" },
  { name: "Tandoori Mixed Grill", price: 12.95, category: "Tandoori Specialities" },
  { name: "Chicken Shashlik", price: 10.95, category: "Tandoori Specialities" },
  { name: "Lamb Shashlik", price: 11.95, category: "Tandoori Specialities" },

  // ---- House Specialities ----
  { name: "Chicken Garlic Chilli", price: 9.5, category: "House Specialities" },
  { name: "Lamb Garlic Chilli", price: 10.95, category: "House Specialities" },
  { name: "Chicken Jalfrezy", price: 9.5, category: "House Specialities" },
  { name: "Lamb Jalfrezy", price: 10.95, category: "House Specialities" },
  { name: "Chicken Saag Ghosht", price: 9.5, category: "House Specialities" },
  { name: "Lamb Saag Ghosht", price: 10.95, category: "House Specialities" },
  { name: "Chicken Malai Butter", price: 9.5, category: "House Specialities" },
  { name: "Lamb Malai Butter", price: 10.95, category: "House Specialities" },
  { name: "Chicken Macken Tikka", price: 9.5, category: "House Specialities" },
  { name: "Lamb Macken Tikka", price: 10.95, category: "House Specialities" },
  { name: "Chicken Desi", price: 9.95, category: "House Specialities" },
  { name: "Lamb Desi", price: 10.95, category: "House Specialities" },

  // ---- Chef's Recommendations ----
  { name: "Chicken Karahi", price: 9.5, category: "Chef's Recommendations" },
  { name: "Lamb Karahi", price: 10.95, category: "Chef's Recommendations" },
  { name: "Chicken Shraab", price: 9.5, category: "Chef's Recommendations" },
  { name: "Lamb Shraab", price: 10.95, category: "Chef's Recommendations" },
  { name: "Chicken Achari Mazah Special", price: 9.5, category: "Chef's Recommendations" },
  { name: "Lamb Achari Mazah Special", price: 10.95, category: "Chef's Recommendations" },
  { name: "Moti Special", price: 10.95, category: "Chef's Recommendations" },

  // ---- Seafood Mains ----
  { name: "Desi Fish Curry", price: 11.95, category: "Seafood Mains" },

  // ---- European Dishes ----
  { name: "Fried Scampi", price: 9.95, category: "European Dishes" },
  { name: "Chicken Nuggets", price: 9.5, category: "European Dishes" },
  { name: "Chicken Omelette", price: 9.5, category: "European Dishes" },
  { name: "Cheese Omelette", price: 9.5, category: "European Dishes" },
  { name: "Special Omelette", price: 9.5, category: "European Dishes" },

  // ---- Set Meals ----
  { name: "Set Meal A - Vegetarian (For 2)", price: 34.95, category: "Set Meals" },
  { name: "Set Meal B (For 2 Persons)", price: 39.95, category: "Set Meals" },
  { name: "Set Meal C (For 4 Persons)", price: 79.95, category: "Set Meals" },

  // ---- Drinks ----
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

  // ================= PDF SLIP =================
  const downloadOrderPdf = () => {
    if (order.length === 0) {
      alert("Add items to the order before creating a slip.");
      return;
    }

    // 80mm receipt width in points (1mm ≈ 2.83pt), tall enough to fit any order
    const pageWidthMm = 80;
    const pageHeightMm = 200 + order.length * 8;

    const doc = new jsPDF({
      unit: "mm",
      format: [pageWidthMm, pageHeightMm]
    });

    const marginX = 5;
    let y = 10;
    const lineHeight = 6;
    const rightEdge = pageWidthMm - marginX;

    const addLine = (text, opts = {}) => {
      const { bold = false, size = 10, align = "left", gap = lineHeight } = opts;
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);

      if (align === "right") {
        doc.text(text, rightEdge, y, { align: "right" });
      } else if (align === "center") {
        doc.text(text, pageWidthMm / 2, y, { align: "center" });
      } else {
        doc.text(text, marginX, y);
      }
      y += gap;
    };

    const addDivider = () => {
      doc.setLineWidth(0.2);
      doc.line(marginX, y, rightEdge, y);
      y += 4;
    };

    addLine("The Shalimar", { bold: true, size: 16, align: "center", gap: 8 });
    addLine(type.toUpperCase(), { bold: true, size: 12, align: "center", gap: 7 });
    addDivider();

    addLine(`Name: ${customer.name || "-"}`);
    addLine(`Phone: ${customer.phone || "-"}`);
    if (type === "delivery") {
      addLine(`Address: ${customer.address || "-"}`);
    }
    addLine(`Date: ${new Date().toLocaleString()}`, { size: 9, gap: 7 });
    addDivider();

    order.forEach((item) => {
      addLine(`${item.qty}x ${item.name}`);
      addLine(`£${(item.qty * item.price).toFixed(2)}`, { align: "right", gap: 2 });
      y += 3;
    });

    addDivider();

    addLine(`Subtotal: £${subtotal.toFixed(2)}`, { align: "right" });

    if (type === "delivery") {
      addLine(`Delivery: £${Number(deliveryCharge).toFixed(2)}`, { align: "right" });
    }

    addLine(`TOTAL: £${total.toFixed(2)}`, { bold: true, size: 13, align: "right", gap: 8 });

    const blobUrl = doc.output("bloburl");
    window.open(blobUrl, "_blank");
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
            padding: 12,
            marginTop: 10,
            background: "#fff",
            border: "none",
            fontWeight: "bold",
            borderRadius: 4
          }}
          onClick={downloadOrderPdf}
        >
          📄 Download Slip (PDF)
        </button>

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