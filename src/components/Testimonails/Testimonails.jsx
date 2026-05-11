import React from "react";
import { assets, testimonialsData } from "../../assets/assets";
// import { motion } from "motion/react";

export default function Testimonails() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden"
      id="Testimonials"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2">
        Customer
        <span className="underline underline-offset-4 decoration-gray-500 decoration-1 font-light ">
          Testimonails
        </span>
      </h1>
      <p className="text-gray-500 max-w-80 text-center mb-8">
        Real Stories From Those Who Found Home With Us
      </p>
      <div className="flex flex-wrap justify-center gap-8">
        {testimonialsData.map((testimonails, index) => (
          <div
            key={index}
            className="max-w-85  shadow-lg rounded px-8 py-12 text-center"
          >
            <img
              className="w-20 h-20 rounded-full mx-auto mb-4"
              src={testimonails.image}
              alt={testimonails.alt}
            />
            <h2 className="text-xl text-gray-700 font-medium">
              {testimonails.name}
            </h2>
            <p className="text-gray-500 mb-4 text-sm">{testimonails.title}</p>
            <div className="flex justify-center gap-1 text-red-500 mb-4">
              {Array.from({ length: testimonails.rating }, (item, index) => (
                <img key={index} src={assets.star_icon} alt="" />
              ))}
            </div>
            <p className="text-gray-600">{testimonails.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
