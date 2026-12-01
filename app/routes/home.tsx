import type { Route } from "./+types/home";
import { TesloShopApp } from "../../src/assets/TesloShopApp";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Teslo Shop" },
    { name: "description", content: "Teslo Shop" },
  ];
}

export default function Home() {
  return <TesloShopApp />;
}
