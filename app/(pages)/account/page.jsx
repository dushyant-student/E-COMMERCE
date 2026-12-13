
import { Suspense } from "react";
import OrderDetails from "./OrderDetails";

export const metadata = {
  title: "Order Details | My Account",
};

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading order...</div>}>
      <OrderDetails />
    </Suspense>
  );
}
