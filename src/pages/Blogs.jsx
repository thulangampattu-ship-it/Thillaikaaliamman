import BlogCard from "../components/BlogCard";

function Blogs() {

  const blogs = [
    {
      image: "/images/thillai1.png",
      title: "Temple Festival 2026",
      desc: "Grand village festival celebration with spiritual events and traditional poojas."
    },

    {
      image: "/images/thillai2.jpg",
      title: "Special Amavasai Pooja",
      desc: "Monthly Amavasai pooja for family peace, blessings, and spiritual protection."
    },

    {
      image: "/images/thillai3.jpg",
      title: "Arulvaaku Event",
      desc: "Special arulvaaku sessions conducted for devotees seeking divine guidance."
    },

    {
      image: "/images/thillai4.jpg",
      title: "Navaratri Celebration",
      desc: "9-day Navaratri festival with deepam, bhajans, and special alangaram."
    }
  ];

  return (
    <section className="blogs-page">

      <h1 className="blog-title">
        Temple Blogs
      </h1>

      <p className="blog-subtitle">
        Spiritual Events, Temple Festivals & Divine Updates
      </p>

      <div className="blog-grid">

        {blogs.map((blog, index) => (

          <BlogCard
            key={index}
            image={blog.image}
            title={blog.title}
            desc={blog.desc}
          />

        ))}

      </div>

    </section>
  );
}

export default Blogs;