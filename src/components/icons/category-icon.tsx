import type { Category } from "@/lib/types";
import {
  Car,
  Home,
  UtensilsCrossed,
  ShoppingCart,
  Ticket,
  Zap,
  ShoppingBag,
  MoreHorizontal,
  HelpCircle,
  type LucideProps,
} from "lucide-react";
import type { FC } from "react";

type CategoryIconProps = {
  category: Category;
} & LucideProps;

export const CategoryIcon: FC<CategoryIconProps> = ({ category, ...props }) => {
  switch (category) {
    case 'Groceries':
      return <ShoppingCart {...props} />;
    case 'Transport':
      return <Car {...props} />;
    case 'Entertainment':
      return <Ticket {...props} />;
    case 'Housing':
      return <Home {...props} />;
    case 'Utilities':
      return <Zap {...props} />;
    case 'Food':
      return <UtensilsCrossed {...props} />;
    case 'Shopping':
        return <ShoppingBag {...props} />;
    case 'Other':
      return <MoreHorizontal {...props} />;
    case 'Uncategorized':
      return <HelpCircle {...props} />;
    default:
      return <HelpCircle {...props} />;
  }
};
