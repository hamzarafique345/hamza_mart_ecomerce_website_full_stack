// // "use client";

// // import { Swiper, SwiperSlide } from "swiper/react";
// // import { Navigation, Pagination, Autoplay } from "swiper/modules";
// // import Image from "next/image";
// // import "swiper/css";
// // import "swiper/css/navigation";
// // import "swiper/css/pagination";

// // export default function Banner() {
// //   return (
// //     <Swiper
// //       modules={[Navigation, Pagination, Autoplay]}
// //       navigation
// //       pagination={{ clickable: true }}
// //       autoplay={{ delay: 3500 }}
// //       loop
// //       className="w-full h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] rounded-xl overflow-hidden"
// //     >
// //       {/* Slide 1 - Shoes */}
// //       <SwiperSlide>
// //         <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-blue-300 to-pink-300 pt-4 px-4 md:px-10 h-full">
// //           <div className="text-center md:text-left md:max-w-lg">
// //             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
// //               New Summer <br /> Trending Shoes
// //             </h2>
// //             <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
// //               Hot summer discount ending soon
// //             </p>
// //             <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
// //               Get Deal Now
// //             </button>
// //           </div>
// //           <div className="relative">
// //             {" "}
// //             <Image
// //               src="/images/HomeImages/shoes.png"
// //               alt="Banner Shoes"
// //               width={300}
// //               height={300}
// //               className=" relative object-contain top-10"
// //             />{" "}
// //             <Image
// //               src="/images/HomeImages/stand.png"
// //               alt="Winter Collection"
// //               width={300}
// //               height={300}
// //               className="object-contain "
// //             />{" "}
// //           </div>
// //         </div>
// //       </SwiperSlide>

// //       {/* Slide 2 - Jacket */}
// //       <SwiperSlide>
// //         <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-yellow-200 to-orange-200 pt-4 px-4 md:px-10 h-full">
// //           <div className="text-center md:text-left md:max-w-lg">
// //             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
// //               Winter Collection <br /> Stylish Jacket
// //             </h2>
// //             <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
// //               Get cozy styles now
// //             </p>
// //             <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
// //               Shop Now
// //             </button>
// //           </div>
// //           <div className="relative">
// //             {" "}
// //             <Image
// //               src="/images/HomeImages/shoes.png"
// //               alt="Banner Shoes"
// //               width={300}
// //               height={300}
// //               className=" relative object-contain top-10"
// //             />{" "}
// //             <Image
// //               src="/images/HomeImages/stand.png"
// //               alt="Winter Collection"
// //               width={300}
// //               height={300}
// //               className="object-contain "
// //             />{" "}
// //           </div>
// //         </div>
// //       </SwiperSlide>

// //       {/* Slide 3 - Phone */}
// //       <SwiperSlide>
// //         <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-green-200 to-teal-200 pt-4 px-4 md:px-10 h-full">
// //           <div className="text-center md:text-left md:max-w-lg">
// //             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
// //               Exclusive Gadget <br /> Sale
// //             </h2>
// //             <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
// //               Save up to 50% on electronics
// //             </p>
// //             <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
// //               Buy Now
// //             </button>
// //           </div>
// //           <div className="relative">
// //             {" "}
// //             <Image
// //               src="/images/HomeImages/shoes.png"
// //               alt="Banner Shoes"
// //               width={300}
// //               height={300}
// //               className=" relative object-contain top-10"
// //             />{" "}
// //             <Image
// //               src="/images/HomeImages/stand.png"
// //               alt="Winter Collection"
// //               width={300}
// //               height={300}
// //               className="object-contain "
// //             />{" "}
// //           </div>
// //         </div>
// //       </SwiperSlide>
// //     </Swiper>
// //   );
// // }
// "use client";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";
// import Image from "next/image";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// export default function Banner() {
//   return (
//     <Swiper
//       modules={[Navigation, Pagination, Autoplay]}
//       navigation
//       pagination={{ clickable: true }}
//       autoplay={{ delay: 3500 }}
//       loop
//       className="w-full h-full rounded-xl overflow-hidden"
//     >
//       {/* Slide 1 - Shoes */}
//       <SwiperSlide>
//         <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-blue-300 to-pink-300 pt-4 px-4 md:px-10 h-full">
//           <div className="py-10 text-center md:text-left md:max-w-lg">
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
//               New Summer <br /> Trending Shoes
//             </h2>
//             <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
//               Hot summer discount ending soon
//             </p>
//             <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
//               Get Deal Now
//             </button>
//           </div>

//           {/* Image container */}
//             <div className="relative h-]">
//              {" "}
//              <Image
//                src="/images/HomeImages/shoes.png"
//                alt="Banner Shoes"
//                width={300}
//                height={300}
//                className=" relative object-contain "
//              />{" "}
//              <Image
//                src="/images/HomeImages/stand.png"
//                alt="Winter Collection"
//                width={300}
//                height={300}
//                className="object-contain "
//              />{" "}
//            </div>
       
//         </div>
//       </SwiperSlide>
//       <SwiperSlide>
//         <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-yellow-200 to-orange-200 pt-4 px-4 md:px-10 h-full">
//           <div className="py-10 text-center md:text-left md:max-w-lg">
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
//                Winter Collection <br /> Stylish Jacket
//             </h2>
//             <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
//               Get cozy styles now
//             </p>
//             <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
//               Shop Now
//             </button>
//           </div>

//           {/* Image container */}
//             <div className="relative h-]">
//              {" "}
//              <Image
//                src="/images/HomeImages/jacket.png"
//                alt="Banner Shoes"
//                width={300}
//                height={300}
//                className=" relative object-contain "
//              />{" "}
//              <Image
//                src="/images/HomeImages/stand.png"
//                alt="Winter Collection"
//                width={300}
//                height={300}
//                className="object-contain "
//              />{" "}
//            </div>
       
//         </div>
//       </SwiperSlide>
//           <SwiperSlide>
//         <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-green-200 to-teal-200 pt-4 px-4 md:px-10 h-full">
//           <div className="py-10 text-center md:text-left md:max-w-lg">
//             <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
//               Exclusive Gadget <br /> Sale
//             </h2>
//             <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
//               Save up to 50% on electronics
//             </p>
//             <button className="mt-4 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
//               Buy Now
//             </button>
//           </div>

//           {/* Image container */}
//             <div className="relative h-]">
//              {" "}
//              <Image
//                src="/images/HomeImages/headphone.png"
//                alt="Banner Shoes"
//                width={300}
//                height={300}
//                className=" relative object-contain "
//              />{" "}
//              <Image
//                src="/images/HomeImages/stand.png"
//                alt="Winter Collection"
//                width={300}
//                height={300}
//                className="object-contain "
//              />{" "}
//            </div>
       
//         </div>
//       </SwiperSlide>
     
//     </Swiper>
//   );
// }
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FaAngleRight } from "react-icons/fa6";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Banner() {
  return (
    <Swiper
      modules={[Navigation, Pagination, Autoplay]}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 5500 }}
      loop
      className="w-full h-full rounded-xl overflow-hidden"
    >
      {/* Slide 1 - Shoes */}
      <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-blue-300 to-pink-300 pt-4 px-4 md:px-10 h-full">
          {/* Text */}
          <div className="py-10 text-center md:text-left md:max-w-lg">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              New Summer <br /> Trending Shoes
            </h2>
            <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
              Hot summer discount ending soon
            </p>
    
            <button className="flex items-center gap-3 mt-4 px-4 py-2 bg-white font-semibold text-black rounded-lg hover:bg-gray-800 transition">
              Get Deal Now <FaAngleRight />
            </button>
          </div>

          {/* Images - stacked column */}
          <div className="flex flex-col items-center justify-end gap-4 h-72 md:h-96 lg:h-[400px] relative">
            {/* Stand Image - bigger and same for all slides */}
           
            {/* Product Image */}
            <Image
              src="/images/HomeImages/shoes.png"
              alt="Banner Shoes"
              width={250}
              height={250}
              className="relative top-9 object-contain  -mt-16" // slightly overlapping stand
            /> <Image
              src="/images/HomeImages/stand.png"
              alt="Stand"
              width={200} // bigger than before
              height={200}
              className="object-contain w-1/1"
            />
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 2 - Jacket */}
      <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-yellow-200 to-orange-200 pt-4 px-4 md:px-10 h-full">
          {/* Text */}
          <div className="py-10 text-center md:text-left md:max-w-lg">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Winter Collection <br /> Stylish Jacket
            </h2>
            <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
              Get cozy styles now
            </p>
            <button className="flex items-center gap-3 mt-4 px-4 py-2 bg-white font-semibold text-black rounded-lg hover:bg-gray-800 transition">
              Shop Now  <FaAngleRight />
            </button>
          </div>

          {/* Images - stacked column */}
          <div className="flex flex-col items-center justify-end gap-4 h-72 md:h-96 lg:h-[400px] relative">
          
            <Image
              src="/images/HomeImages/jacket.png"
              alt="Jacket"
              width={250}
              height={250}
              className="relative top-32 object-contain -mt-16"
            />  <Image
              src="/images/HomeImages/stand.png"
              alt="Stand"
              width={200}
              height={200}
              className="object-contain w-1/1"
            />
          </div>
        </div>
      </SwiperSlide>

      {/* Slide 3 - Headphone */}
      <SwiperSlide>
        <div className="flex flex-col md:flex-row items-center justify-around bg-gradient-to-r from-green-200/80 to-teal-500 pt-4 px-4 md:px-10 h-full">
          {/* Text */}
          <div className="py-10 text-center md:text-left md:max-w-lg">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              Exclusive Gadget <br /> Sale
            </h2>
            <p className="mt-2 text-gray-700 text-sm sm:text-base md:text-lg">
              Save up to 50% on electronics
            </p>
            <button className="flex items-center gap-3 mt-4 px-4 py-2 bg-white font-semibold text-black rounded-lg hover:bg-gray-800 transition">
              Buy Now   <FaAngleRight />
            </button>
          </div>

          {/* Images - stacked column */}
          <div className="flex flex-col items-center justify-end gap-4 h-72 md:h-96 lg:h-[400px] relative">
          
            <Image
              src="/images/HomeImages/headphone.png"
              alt="Headphone"
              width={250}
              height={250}
              className="relative top-6 object-contain"
            />  <Image
              src="/images/HomeImages/stand.png"
              alt="Stand"
              width={200}
              height={200}
              className="object-contain w-1/1"
            />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
