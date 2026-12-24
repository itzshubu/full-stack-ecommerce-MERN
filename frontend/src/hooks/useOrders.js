import { useEffect, useState } from "react";
import apiClient from "../config/apiClient.js";

export const useOrders = () => {
  const [state, setState] = useState({ orders: [], status: "loading" });

  useEffect(() => {
    let ignore = false;
    apiClient
      .get("/user/orders")
      .then(({ data }) => !ignore && setState({ orders: data.orders, status: "succeeded" }))
      .catch(() => !ignore && setState({ orders: [], status: "failed" }));
    return () => {
      ignore = true;
    };
  }, []);

  return state;
};
