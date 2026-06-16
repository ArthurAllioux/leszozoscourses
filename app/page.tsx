import Image from "next/image"
import dahl from "@/public/dahl-lentilles-corail-lait-coco.jpg"
import { Button } from "@/components/ui/button"
import { createRecipe, getAllRecipes } from "@/lib/recipes"

export default async function Home() {
  const newRecipe = await createRecipe({
    title: "COLIN QUI REGARDE",
    image: "test",
    servings: 4,
    ingredients: [{ name: "Riz", quantity: 1, unit: "g" }],
  })
  const recipes = await getAllRecipes()
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      {recipes.map((recipe) => (
        <div
          className="group relative flex flex-col items-center overflow-hidden rounded-2xl border p-2 text-center shadow-lg sm:items-start sm:text-left"
          key={recipe.id}
        >
          <div className="overflow-hidden rounded-xl border border-gray-400 shadow-md">
            <Image
              className="transition-transform duration-300 ease-out group-hover:scale-105"
              src={dahl}
              alt="Dahl"
              width={500}
              height={200}
              priority
            />
          </div>
          <div className="flex w-full flex-col gap-4 p-4">
            <div>
              <h2 className="text-2xl font-semibold">Dahl</h2>
              <p>Dahl</p>
            </div>
            <div className="flex flex-row flex-wrap items-center gap-2">
              <div className="flex flex-row items-center gap-2 rounded-md bg-gray-200 p-2">
                <div className="relative aspect-square h-full">
                  <Image
                    className="rounded-sm border border-black object-cover"
                    fill
                    src={dahl}
                    alt="Dahl"
                    priority
                  ></Image>
                </div>
                <div>
                  <h3 className="font-semibold">{recipe.title}</h3>
                  <div className="flex flex-row text-sm text-gray-500">
                    <p>{recipe.ingredients[0].ingredient.name}</p>
                    <p>{recipe.ingredients[0].unit}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid w-full grid-cols-2 gap-2">
              <Button className="group-hover:bg-red-500">Ajouter</Button>
              <Button>Modifier</Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
