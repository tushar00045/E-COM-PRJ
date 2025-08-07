import { renderProduct } from "./renderProducts.js";

export let products = [];


export async function loadproductsfromBackend() {
  try {
    const response = await fetch("http://localhost:3000/products");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    products = data;
    renderProduct(products);
  } catch (error) {
    console.log(error.message);
  }
}

window.addEventListener("DOMContentLoaded", () => {
  loadproductsfromBackend();
});




// export const products = [
//   {
//     productId: "P001",
//     name: "Wireless Headphones",
//     shortName: "Headphones",
//     price: 2999,
//     rating: 4.5,
//     image: "/Image/c-d-x-PDX_a_82obo-unsplash.jpg"
//   },
//   {
//     productId: "P002",
//     name: "Smart Watch",
//     shortName: "Watch",
//     price: 4999,
//     rating: 4.2,
//     image: "/Image/rachit-tank-2cFZ_FB08UM-unsplash.jpg"
//   },
//   {
//     productId: "P003",
//     name: "Multipurpose Cleaner Spray",
//     shortName: "Cleaner",
//     price: 399,
//     rating: 4.0,
//     image: "/Image/mitzie-organics-dnstpPqCBbw-unsplash.jpg"
//   },
//   {
//     productId: "P004",
//     name: "Ray-Ban Sunglasses",
//     shortName: "Sunglasses1",
//     price: 5999,
//     rating: 4.8,
//     image: "/Image/giorgio-trovato-K62u25Jk6vo-unsplash.jpg"
//   },
//   {
//     productId: "P005",
//     name: "Stylish Pink Sunglasses",
//     shortName: "Sunglasses2",
//     price: 1299,
//     rating: 4.4,
//     image: "/Image/tamara-bellis-LJqRUWr9V0w-unsplash.jpg"
//   },
//   {
//     productId: "P006",
//     name: "Vitality Shot Juice",
//     shortName: "Juice",
//     price: 199,
//     rating: 4.6,
//     image: "/Image/devin-avery-bMH8ub9z1_U-unsplash.jpg"
//   },
//   {
//     productId: "P007",
//     name: "Adventure Backpack",
//     shortName: "Backpack",
//     price: 1899,
//     rating: 4.7,
//     image: "/Image/jakob-owens-O_bhy3TnSYU-unsplash.jpg"
//   },
//   {
//     productId: "P008",
//     name: "Wireless Earbuds",
//     shortName: "Earbuds",
//     price: 2299,
//     rating: 4.3,
//     image: "/Image/kuiye-chen-NuOGFo4PudE-unsplash.jpg"
//   },
//   {
//     productId: "P009",
//     name: "Face Glow Serum Set",
//     shortName: "Serum",
//     price: 899,
//     rating: 4.1,
//     image: "/Image/nataliya-melnychuk-PdzMmdHqN2c-unsplash.jpg"
//   },
//   {
//     productId: "P010",
//     name: "Polaroid Instant Camera",
//     shortName: "Camera",
//     price: 7999,
//     rating: 4.9,
//     image: "/Image/eniko-kis-KsLPTsYaqIQ-unsplash.jpg"
//   }
// ];
