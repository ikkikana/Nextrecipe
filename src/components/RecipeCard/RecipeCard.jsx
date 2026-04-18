'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './RecipeCard.module.css'

export default function RecipeCard({ recipe }) {
    const [pinned, setPinned] = useState(false)
    const router = useRouter()

    return (
        <article
            className={`${styles.card} ${pinned ? styles.pinned : ''}`}
            onClick={() => router.push(`/recipe/${recipe.id}`)}
        >
            <img className={styles.image} src={recipe.image} alt="" />

            <div className={styles.body}>
                <h2 className={styles.name}>{recipe.name}</h2>
                <span className={styles.badge}>{recipe.category}</span>
                <p className={styles.duration}>{recipe.duration} min</p>

                <button
                    className={styles.pin}
                    onClick={(e) => {
                        e.stopPropagation()
                        setPinned((p) => !p)
                    }}
                >
                    {pinned ? 'Unpin' : 'Pin'}
                </button>
            </div>
        </article>
    )
}