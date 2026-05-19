import HomeMain from "@/pages/homes/home/HomeMain";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apro IT Solutions",
};

export default function Home() {
  return (
    <HomeMain />
  );
}
