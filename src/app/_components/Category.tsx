import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const Category = () =>{
    return(
        <div className="mx-6 mt-6 rounded bg-red-300">
            <h1 className="mb-4 text-2xl font-semibold">Dishes Category</h1>
            <Button className="flex gap-2 bg-secondary text-black hover:text-white">All dishes
                <Badge>112</Badge>
            </Button>
        </div>
    )
}