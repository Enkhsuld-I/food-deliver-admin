import NewDish from "@/components/main/new-dish";

import { AdminLayout } from "@/app/_components/AdminLayout";

export default function productsPage() {
  return (
   <div>
    <AdminLayout>
      <p> Products 1</p>
      <NewDish></NewDish>
    </AdminLayout>
    
   </div>
  );
}
