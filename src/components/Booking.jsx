import { useState } from "react";

function ArulvaakuBooking() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    date: "",
    prayer: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const adminNumber = "917639318936";

    const message = `🙏 New Arulvaaku Booking

👤 Name: ${form.name}
📱 Mobile: ${form.mobile}
📅 Date: ${form.date}
🪔 Prayer: ${form.prayer}`;

    const url = `https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="booking">
      <h2>Pre Booking</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          type="text"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          name="mobile"
          type="tel"
          placeholder="Mobile Number"
          onChange={handleChange}
          required
        />

        <input
          name="date"
          type="date"
          onChange={handleChange}
          required
        />

        <textarea
          name="prayer"
          placeholder="Your Prayer"
          onChange={handleChange}
          required
        />

        <button type="submit">Book Now</button>
      </form>
    </section>
  );
}

export default ArulvaakuBooking;