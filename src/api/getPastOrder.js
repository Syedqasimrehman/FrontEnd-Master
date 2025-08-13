export default async function getPastOrder(order) {
  await new Promise((resoleve) => setTimeout(resoleve, 5000));
  const response = await fetch(`/api/past-order/${order}`);
  const jsonData = await response.json();
  return jsonData;
}
