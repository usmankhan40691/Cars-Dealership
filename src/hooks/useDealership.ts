import { useContext } from "react";
import { DealershipContext } from "../context/DealershipContext";

export function useDealership() {
  const context = useContext(DealershipContext);
  if (!context) {
    throw new Error("useDealership must be used inside DealershipProvider");
  }
  return context;
}
