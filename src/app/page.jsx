'use client'

import { useState } from 'react'
import recipes from '../data/recipes.json'
import styles from './page.module.css'
import RecipeList from '../components/RecipeList/RecipeList'

export default function Page() {
    const [orderedRecipes, setOrderedRecipes] = useState(recipes)
    const [search, setSearch] = useState('')

    function handleToggleOrder() {
        setOrderedRecipes((prev) => [...prev].reverse())
    }

    const filteredRecipes = orderedRecipes.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className={styles.app}>
            <div className={styles.headerRow}>
                <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className={styles.search}
                />

                <button className={styles.toggle} onClick={handleToggleOrder}>
                    Reverse order
                </button>
            </div>

            <RecipeList recipes={filteredRecipes} />
        </div>
    )
}