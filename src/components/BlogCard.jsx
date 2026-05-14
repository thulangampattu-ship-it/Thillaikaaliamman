function BlogCard({ image, title, desc }) {
  return (

    <div className="blog-card">

      <img src={image} alt={title} />

      <div className="blog-content">

        <h2>{title}</h2>

        <p>{desc}</p>

        <button>
          Read More
        </button>

      </div>

    </div>

  );
}

export default BlogCard;