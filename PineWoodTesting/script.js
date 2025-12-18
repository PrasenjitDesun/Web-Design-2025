document.addEventListener("DOMContentLoaded", function () {
        const items = document.querySelectorAll(".scroll-item");
        const pairs = document.querySelectorAll(".solid-pair");
        const indicator = document.querySelector(".scroll-indicator");

        // CLICK → image change + indicator move
        items.forEach((item, index) => {
          item.addEventListener("click", () => {
            // remove previous active
            items.forEach((i) => i.classList.remove("active"));
            pairs.forEach((p) => p.classList.remove("active", "fade-in"));

            // add active to clicked
            item.classList.add("active");

            // show matching image
            if (pairs[index]) {
              pairs[index].classList.add("active", "fade-in");
            }

            const topOffset = item.offsetTop;
            const height = item.offsetHeight;

            indicator.style.top = topOffset + "px";
            indicator.style.height = height + "px"; // ⭐ FULL HEIGHT OF CONTENT
          });
        });

        // HOVER → only heading color change
        items.forEach((item) => {
          const heading = item.querySelector("h6");

          item.addEventListener("mouseenter", () => {
            heading.classList.add("hover-color");
          });

          item.addEventListener("mouseleave", () => {
            heading.classList.remove("hover-color");
          });
        });
      });