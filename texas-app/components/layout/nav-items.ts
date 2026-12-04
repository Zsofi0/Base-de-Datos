import {
  Beef,
  Boxes,
  LayoutDashboard,
  Receipt,
  ShoppingCart,
  Store,
  Tags,
  Truck,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavGroup = {
  title: string;
  items: { href: string; label: string; icon: LucideIcon }[];
};

export const HOME = { href: "/", label: "Inicio", icon: LayoutDashboard };

export const NAV_GROUPS: NavGroup[] = [
  {
    title: "Ventas",
    items: [
      { href: "/vender", label: "Nueva venta", icon: ShoppingCart },
      { href: "/ventas", label: "Historial", icon: Receipt },
    ],
  },
  {
    title: "Inventario",
    items: [
      { href: "/productos", label: "Productos", icon: Beef },
      { href: "/categorias", label: "Categorías", icon: Tags },
      { href: "/lotes", label: "Lotes", icon: Boxes },
    ],
  },
  {
    title: "Compras",
    items: [
      { href: "/compras", label: "Compras", icon: Truck },
      { href: "/proveedores", label: "Proveedores", icon: Store },
    ],
  },
  {
    title: "Personas",
    items: [
      { href: "/clientes", label: "Clientes", icon: Users },
      { href: "/empleados", label: "Empleados", icon: UserCog },
    ],
  },
];
