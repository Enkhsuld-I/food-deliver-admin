import NewDish from "@/components/main/new-dish";
import { AdminLayout } from "./_components/AdminLayout";

export default function Home() {
  return (
   <div>
    <AdminLayout>
      <p> Number 1</p>
      <NewDish></NewDish>
    </AdminLayout>
    
   </div>
  );
}
