import React, { useState } from "react";
import styles from "./hotel.module.css";

export default function HotelBooking() {
  const hotels = [
    {
      id: 1,
      name: "Taj Hotel",
      stars: 4,
      reviews: 124,
      overview: "5-star luxury hotel with premium facilities.",
      prices: { trip: "₹3000", agoda: "₹2600", mmt: "₹1800" },
      directPrice: "₹1500",
      photo:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=60",
      available: true,
    },
    {
      id: 2,
      name: "Palm Inn",
      stars: 3,
      reviews: 89,
      overview: "Comfort stay with budget-friendly rooms.",
      prices: { trip: "₹2500", agoda: "₹2000", mmt: "₹1500" },
      directPrice: "₹1400",
      photo:
        "https://images.unsplash.com/photo-1496412705862-e0088f16f791?auto=format&fit=crop&w=400&q=60",
      available: true,
    },
    {
      id: 3,
      name: "Sunrise",
      stars: 4,
      reviews: 67,
      overview: "Sea-facing hotel with free breakfast.",
      prices: { trip: "₹3200", agoda: "₹2800", mmt: "₹2100" },
      directPrice: "₹1700",
      photo:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=60",
      available: false,
    },
  ];

  const [query, setQuery] = useState("");

  const handleBook = (hotel) => {
    if (!hotel.available) {
      alert(`${hotel.name} is not available right now.`);
      return;
    }
    alert(`You booked: ${hotel.name}`);
  };

  const filteredHotels = hotels.filter((h) =>
    h.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      {/* NAVBAR */}
      <nav className={styles["hm-navbar"]}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <h2 className={styles["hm-logo"]}>Hotel Booking</h2>

        <ul className={styles["hm-navLinks"]}>
          <li>Home</li>
          <li>Hotels</li>
          <li>Offers</li>
          <li>Contact</li>
        </ul>
        </div>
        <div >
        <button style={{marginRight:"3%",width:"105px"}} className={styles["hm-createBtn"]}>Create A/C</button>
        </div>
      </nav>

      <div className={styles["hm-tableContainer"]}>
        <input
          type="text"
          placeholder="Search Hotel..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={styles["hm-searchBar"]}
        />

        <h2>Hotels</h2>

        <table className={styles["hm-hotelTable"]}>
          <thead>
            <tr>
              <th>SNO</th>
              <th>Hotel Name</th>
              <th>Star Rating</th>
              <th>Overview</th>
              <th>Photo</th>
              <th>Current Pricing</th>
              <th>Direct Price</th>
              <th>Book</th>
            </tr>
          </thead>

          <tbody>
            {filteredHotels.length === 0 && (
              <tr>
                <td colSpan="8">No Hotels Found</td>
              </tr>
            )}

            {filteredHotels.map((h, index) => (
              <tr key={h.id}>
                <td>{index + 1}</td>
                <td>{h.name}</td>
                <td>{"★".repeat(h.stars)}</td>
                <td>{h.overview}</td>

                <td>
                  <img
                    src={h.photo}
                    alt={h.name}
                    className={styles["hm-thumb"]}
                  />
                </td>

                <td className={styles["hm-priceColumn"]}>
                  <p>
                    TripAdvisor: <span>{h.prices.trip}</span>
                  </p>
                  <p>
                    Agoda: <span>{h.prices.agoda}</span>
                  </p>
                  <p>
                    MakeMyTrip: <span>{h.prices.mmt}</span>
                  </p>
                </td>

                <td className={styles["hm-directPriceCell"]}>
                  <span>{h.directPrice}</span>
                </td>

                <td>
                  <button
                    className={
                      h.available
                        ? `${styles["hm-bookBtn"]} ${styles["hm-active"]}`
                        : `${styles["hm-bookBtn"]} ${styles["hm-disabled"]}`
                    }
                    onClick={() => handleBook(h)}
                    disabled={!h.available}
                  >
                    Book
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* MOBILE VIEW */}
        <div className={styles["hm-hotelCardContainer"]}>
          {filteredHotels.map((h, index) => (
            <div key={h.id} className={styles["hm-hotelCard"]}>
              <h3>SNO: {index + 1}</h3>

              <img
                src={h.photo}
                alt={h.name}
                className={styles["hm-cardImg"]}
              />

              <h3 className={styles["hm-hotelTitle"]}>{h.name}</h3>
              <p className={styles["hm-hotelInfo"]}>⭐ {h.stars} Star</p>
              <p className={styles["hm-hotelInfo"]}>{h.overview}</p>

              <div className={styles["hm-mobilePriceBox"]}>
                <p>TripAdvisor: {h.prices.trip}</p>
                <p>Agoda: {h.prices.agoda}</p>
                <p>MakeMyTrip: {h.prices.mmt}</p>
              </div>

              <p className={styles["hm-directMobilePrice"]}>
                Direct Price: {h.directPrice}
              </p>

              <button
                className={
                  h.available
                    ? `${styles["hm-bookBtn"]} ${styles["hm-active"]}`
                    : `${styles["hm-bookBtn"]} ${styles["hm-disabled"]}`
                }
                disabled={!h.available}
                onClick={() => handleBook(h)}
              >
                Book
              </button>
            </div>
          ))}
        </div>
      </div>

      <footer className={styles["hm-footer"]}>
        © 2025 Hotel Booking. All Rights Reserved.
      </footer>
    </div>
  );
}
