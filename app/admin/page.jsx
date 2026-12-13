import Link from "next/link";
import { Boxes, CircleUserRound, Folder, Package, PackageCheck, ShoppingBag, Tags, Users } from "lucide-react";

const sections = [
  { title: "Products", href: "/admin/products", description: "Create and manage products", icon: Package },
  { title: "Categories", href: "/admin/categories", description: "Organise your catalogue", icon: Folder },
  { title: "My Orders", href: "/admin/my-orders", description: "Your Orders Status...", icon: PackageCheck },
  { title: "Brands", href: "/admin/brands", description: "Manage product brands", icon: Tags },
  { title: "Collections", href: "/admin/collections", description: "Build product collections", icon: Boxes },
  { title: "Orders", href: "/admin/orders", description: "Review and update orders", icon: ShoppingBag },
  { title: "Customers", href: "/admin/customers", description: "View registered customers", icon: Users },
  { title: "Account", href: "/admin/account", description: "Your Account Status...", icon: CircleUserRound },

];

export default function AdminDashboardPage() {
  return <main className="p-5 md:p-8 flex flex-col gap-6">
    <div>
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <p className="text-sm text-gray-500 mt-1">Manage your store from one place.</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

      {
        sections?.map(({ title, href, description, icon: Icon }) =>
          <Link key={href} href={href} className="border rounded-xl p-5 hover:shadow-sm transition-shadow">
            <Icon size={24} />
            <h2 className="font-semibold mt-4">{title}</h2>
            <p className="text-sm text-gray-500 mt-1">{description}</p>
          </Link>)
      }

    </div>
  </main>;
}
