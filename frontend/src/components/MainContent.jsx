import React, { useEffect, useRef, forwardRef, useImperativeHandle } from "react";

const MainContent = forwardRef(({ categories, addToCart, setActiveCategory }, ref) => {
  const sectionRefs = useRef({});
  const mainRef = useRef();

  // Expose scrollToCategory method to parent
  useImperativeHandle(ref, () => ({
    scrollToCategory: (categoryName) => {
      const element = sectionRefs.current[categoryName];
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.dataset.category);
          }
        });
      },
      {
        root: mainRef.current,
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0.1,
      }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      Object.values(sectionRefs.current).forEach((el) => {
        if (el) observer.unobserve(el);
      });
      observer.disconnect();
    };
  }, [setActiveCategory]);

  return (
    <div
      ref={mainRef}
      className="flex-grow-1 bg-light p-3"
      style={{
        height: "100vh",
        overflowY: "scroll",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <style>
        {`
          .flex-grow-1::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>

      {categories.map((cat) => (
        <div
          key={cat.name}
          ref={(el) => (sectionRefs.current[cat.name] = el)}
          data-category={cat.name}
          style={{ marginBottom: "70px" }}
        >
          <h4 className="fw-bold mb-3">{cat.name}</h4>

          {cat.items.map((item) => (
            <div
              key={item.id}
              className="border rounded p-3 mb-2 bg-white d-flex justify-content-between align-items-center"
            >
              <span>
                {item.name} – ₹{item.price}
              </span>
              <button
                className="btn btn-warning btn-sm"
                onClick={() => addToCart(item)}
              >
                Add
              </button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
});

export default MainContent;