import blogIndex from '@/../public/blogs/index.json'
import ClientPage from './client-page'

export const dynamicParams = false

export function generateStaticParams() {
	const list = (blogIndex as { slug: string }[]).map(b => ({ id: b.slug }))
	return list.length ? list : [{ id: '_' }]
}

export default function Page() {
	return <ClientPage />
}
