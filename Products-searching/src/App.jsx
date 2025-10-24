// Tasks:
// 1) Show all products by sorting on price (low high)
// 2) Show only those products whose price is greater than 45000, sorted by price (high to low)
// 3) Show all products after increasing their price by 10%.
// 4) Show all products whose name starts with 'a' or 'A'
// 5) Show top 3 most expensive products
// 6) Show all products with price labeled as (Below average or Above average)

let products = [
  {
    name: "Laptop",
    price: 8000,
    status: true,
  },
  {
    name: "Mobile",
    price: 5000,
    status: false,
  },
  {
    name: "AirPods",
    price: 15000,
    status: true,
  },
];

function average() {
  let sum = products.reduce((sum, acc) => sum + acc.price, 0);

  console.log(sum);

  return sum / products.length;
}

function App() {
  console.log(average());
  let avg = average();
  return (
    <div>
      {products.map((product, index) => (
        <ProductInfo
          key={index}
          product={product}
          isAboveAvg={product.price > avg}
        />
      ))}
    </div>
  );
}
export default App;
