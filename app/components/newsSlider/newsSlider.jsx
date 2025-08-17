// "use client";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
// import "swiper/css";
// import "swiper/css/effect-coverflow";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// import styles from "./newsSlider.module.css";
// import Link from "next/link";
// import Image from "next/image";

// export default function NewsSlider({ articles }) {
//   return (
//     <Swiper
//       effect="coverflow"
//       grabCursor={true}
//       centeredSlides={true}
//       slidesPerView="auto"
//       loop={true}
//       coverflowEffect={{
//         rotate: 0,
//         stretch: 0,
//         depth: 200,
//         modifier: 2.5,
//         slideShadows: false,
//       }}
//       pagination={{ clickable: true }}
//       navigation
//       modules={[EffectCoverflow, Pagination, Navigation]}
//       className={styles.sliderContainer}
//     >
//       {articles.map((article, index) => (
//         <SwiperSlide key={index} className={styles.swiperSlide}>
//           <div className={styles.slide}>
//             <div className={styles.imageWrapper}>
//               <Image
//                 src={article.urlToImage || "/placeholder.jpg"}
//                 alt={article.title}
//                 fill
//                 style={{ objectFit: "cover" }}
//                 sizes="(max-width: 768px) 100vw, 300px"
//                 unoptimized
//               />
//             </div>
//             <div className={styles.overlay}>
//               <h3 className={styles.title}>{article.title}</h3>
//               <p className={styles.description}>{article.description}</p>
//               <Link
//                 href={article.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className={styles.readMore}
//               >
//                 Read More
//               </Link>
//             </div>
//           </div>
//         </SwiperSlide>
//       ))}
//     </Swiper>
//   );
// }

"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./newsSlider.module.css";
import Link from "next/link";
import Image from "next/image";

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

export default function NewsSlider({ articles }) {
  return (
    <div className={styles.sliderWrapper}>
      <Swiper
        loop={true}
        pagination={{ clickable: true }}
        navigation={{
          nextEl: ".custom-swiper-button-next",
          prevEl: ".custom-swiper-button-prev",
        }}
        modules={[Pagination, Navigation]}
        className={styles.sliderContainer}
      >
        {articles.map((article, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <div className={styles.slide}>
              <Image
                src={article.urlToImage || "/placeholder.jpg"}
                alt={article.title}
                fill
                style={{ objectFit: "contain", width: "100%", height: "100%" }}
                unoptimized
              />
              <div className={styles.overlay}>
                <h3>{article.title}</h3>
                <Link
                  href={`/category/${slugify(article.title)}`}
                  className={styles.readMoreButton}
                >
                  Read More
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div
        className={`${styles.navButton} ${styles.prev} custom-swiper-button-prev`}
      >
        &#10094;
      </div>
      <div
        className={`${styles.navButton} ${styles.next} custom-swiper-button-next`}
      >
        &#10095;
      </div>
    </div>
  );
}
