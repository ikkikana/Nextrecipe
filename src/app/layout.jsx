import './globals.css'
import Link from 'next/link'

export const metadata = {
    title: 'Recipe Book',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body>
        <header style={{
            padding: '1rem',
            borderBottom: '1px solid #ddd',
            marginBottom: '1rem'
        }}>
            <Link href="/">Recipe Book</Link>
        </header>

        {children}
        </body>
        </html>
    )
}