import { prisma } from './prisma'

// ─── Types ───────────────────────────────────────────────────────────────────

export type IngredientInput = {
    name: string
    quantity: number
    unit?: string
}

export type RecipeInput = {
    title: string
    image?: string
    servings?: number
    ingredients: IngredientInput[]
}

// ─── Read ────────────────────────────────────────────────────────────────────

export async function getAllRecipes() {
    return prisma.recipe.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            ingredients: { include: { ingredient: true } },
        },
    })
}

export async function getRecipeById(id: number) {
    return prisma.recipe.findUnique({
        where: { id },
        include: {
            ingredients: { include: { ingredient: true } },
        },
    })
}

// ─── Create ──────────────────────────────────────────────────────────────────

export async function createRecipe(data: RecipeInput) {
    return prisma.recipe.create({
        data: {
            title: data.title,
            image: data.image,
            servings: data.servings ?? 4,
            ingredients: {
                create: await resolveIngredients(data.ingredients),
            },
        },
        include: {
            ingredients: { include: { ingredient: true } },
        },
    })
}

// ─── Update ──────────────────────────────────────────────────────────────────

export async function updateRecipe(id: number, data: RecipeInput) {
    await prisma.recipeIngredient.deleteMany({ where: { recipeId: id } })

    return prisma.recipe.update({
        where: { id },
        data: {
            title: data.title,
            image: data.image,
            servings: data.servings ?? 4,
            ingredients: {
                create: await resolveIngredients(data.ingredients),
            },
        },
        include: {
            ingredients: { include: { ingredient: true } },
        },
    })
}

// ─── Delete ──────────────────────────────────────────────────────────────────

export async function deleteRecipe(id: number) {
    return prisma.recipe.delete({ where: { id } })
}

// ─── Helper : upsert ingrédients ─────────────────────────────────────────────

async function resolveIngredients(inputs: IngredientInput[]) {
    return Promise.all(
        inputs.map(async (input) => {
            const ingredient = await prisma.ingredient.upsert({
                where: { name: input.name.trim().toLowerCase() },
                update: {},
                create: { name: input.name.trim().toLowerCase() },
            })
            return {
                ingredientId: ingredient.id,
                quantity: input.quantity,
                unit: input.unit ?? null,
            }
        })
    )
}