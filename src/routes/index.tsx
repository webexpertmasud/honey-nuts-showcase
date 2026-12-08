import { createFileRoute } from "@tanstack/react-router";
import { HoneyNutsPage } from "@/components/HoneyNutsPage";
import product from "@/assets/honey-nuts.asset.json";
import almonds from "@/assets/almonds.asset.json";
import walnuts from "@/assets/walnuts.asset.json";
import cashews from "@/assets/cashews.asset.json";
import peanuts from "@/assets/peanuts.asset.json";
import sesame from "@/assets/white-sesame.asset.json";
import sunflower from "@/assets/sunflower-seeds.asset.json";
import pistachios from "@/assets/pistachios.asset.json";
import dates from "@/assets/dates.asset.json";
import figs from "@/assets/figs.asset.json";
import apricots from "@/assets/apricots.asset.json";

const ingredients = [["Almonds", almonds], ["Walnuts", walnuts], ["Cashews", cashews], ["Peanuts", peanuts], ["White Sesame", sesame], ["Sunflower Seeds", sunflower], ["Pistachios", pistachios], ["Dates", dates], ["Figs", figs], ["Apricots", apricots]].map(([name, asset]) => ({ name: name as string, image: (asset as { url: string }).url }));
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ghorerbazar Honey Nuts — Natural Honey & Premium Nuts" },
    { name: "description", content: "Natural honey blended with carefully selected premium nuts, seeds and dried fruits." },
    { property: "og:title", content: "Ghorerbazar Honey Nuts" },
    { property: "og:description", content: "Nature's goodness, deliciously combined in every jar." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:image", content: product.url },
    { name: "twitter:image", content: product.url },
  ] }),
  component: () => <HoneyNutsPage productImage={product.url} ingredients={ingredients} />,
});
