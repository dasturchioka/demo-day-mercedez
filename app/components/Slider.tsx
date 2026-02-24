"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

export default function Slider() {

  const images = [
    "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/about2.webp",
    "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/about4.webp",
    "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/about3.webp",
  ]

  const [[index, direction], setIndex] = useState<[number, number]>([0, 0])

  const paginate = (newDirection: number) => {
    setIndex(([prevIndex]) => {
      const newIndex =
        newDirection === 1
          ? (prevIndex + 1) % images.length
          : (prevIndex - 1 + images.length) % images.length

      return [newIndex, newDirection]
    })
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
    }),
  }

  return (
    <div style={{ width: "600px", margin: "auto", overflow: "hidden", position: "relative" }}>
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4 }}
          style={{ position: "absolute", width: "100%" }}
        >
          <Image
            src={images[index]}
            width={600}
            height={400}
            alt="slide"
          />
        </motion.div>
      </AnimatePresence>

      <div style={{ marginTop: "420px", textAlign: "center" }}>
        <button onClick={() => paginate(-1)}>⬅</button>
        <button onClick={() => paginate(1)} style={{ marginLeft: "10px" }}>
          ➡
        </button>
      </div>
    </div>
  )
}