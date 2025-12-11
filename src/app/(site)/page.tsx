import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proud Mart | USA E-commerce Store",
  description: "Proud Mart is a premier online shopping destination in the USA, offering quality products, fast shipping, and a seamless shopping experience.",
  // other metadata
};


export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}
