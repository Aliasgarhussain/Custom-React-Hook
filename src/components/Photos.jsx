import { useEffect, useState } from "react";
import useFetch from "../hooks/useFetch";

const Photos = () => {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/photos"
  );

  const [visibleCount, setVisibleCount] = useState(40);

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 300;

      if (nearBottom) {
        setVisibleCount((prev) => prev + 40);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return <h2 className="loading">Loading photos...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <>
      <h1 className="title">Photo Gallery</h1>

      <div className="grid">
        {data.slice(0, visibleCount).map((photo) => (
          <div className="card" key={photo.id}>
            <div className="bar"></div>

            <p className="card-title">
              {formatTitle(photo.title)}
            </p>

            <img
              loading="lazy"
              src={`https://picsum.photos/seed/${photo.id}/600/600`}
              alt={photo.title}
            />
          </div>
        ))}
      </div>

      {visibleCount < data.length && (
        <p className="loading">Loading more photos...</p>
      )}
    </>
  );
};

export default Photos;

const formatTitle = (title) => {
  return title.charAt(0).toUpperCase() + title.slice(1);
};
