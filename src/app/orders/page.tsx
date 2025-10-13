import NewDish from "@/components/main/new-dish";
import { AdminLayout } from "@/app/_components/AdminLayout";

export default function ordersPage() {
  return (
   <div>
    <AdminLayout>
      <p> Orders 1</p>
    </AdminLayout>
    <NewDish></NewDish>
   </div>
  );
}
