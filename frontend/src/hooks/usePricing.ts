import { useEffect, useState } from "react";
import axios from "axios";
import { restaurantService } from "../main";

export interface Pricing {
  deliveryFee: number;
  freeDeliveryThreshold: number;
  platformFee: number;
}

export const usePricing = () => {
  const [pricing, setPricing] = useState<Pricing | null>(null);

  useEffect(() => {
    axios
      .get<Pricing>(`${restaurantService}/api/order/pricing`)
      .then(({ data }) => setPricing(data))
      .catch((error) => console.log(error));
  }, []);

  return pricing;
};
