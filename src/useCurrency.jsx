const intl = Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "PKR",
});

export const priceConvert = (price) => intl.format(price * 283.53);
export default function useCurrency(price ) {
  return priceConvert(price );
}
 