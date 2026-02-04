import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkHtml from 'remark-html'

export interface PostMeta {
  slug: string
  title: string
  description: string
  type: string
  date: string
  content: string
  targetKeywords?: string[]
  ideaName?: string
  status?: string
}

const typeDirectoryMap = {
  'blog-post': 'content/blog',
  'comparison': 'content/comparison',
  'faq': 'content/faq'
}

function getContentDirectory(type: string): string {
  return typeDirectoryMap[type as keyof typeof typeDirectoryMap] || 'content'
}

export async function getAllPosts(type: string): Promise<PostMeta[]> {
  const contentDirectory = getContentDirectory(type)
  
  try {
    if (!fs.existsSync(contentDirectory)) {
      return []
    }
    
    const fileNames = fs.readdirSync(contentDirectory)
    const posts = await Promise.all(
      fileNames
        .filter(fileName => fileName.endsWith('.md'))
        .map(async fileName => {
          const slug = fileName.replace(/\.md$/, '')
          return await getPostBySlug(type, slug)
        })
    )
    
    return posts
      .filter(post => post !== null)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  } catch (error) {
    console.warn(`Error reading content directory ${contentDirectory}:`, error)
    return []
  }
}

export async function getPostBySlug(type: string, slug: string): Promise<PostMeta | null> {
  const contentDirectory = getContentDirectory(type)
  const fullPath = path.join(contentDirectory, `${slug}.md`)
  
  try {
    if (!fs.existsSync(fullPath)) {
      return null
    }
    
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)
    
    const processedContent = await remark()
      .use(remarkHtml, { sanitize: false })
      .process(content)
    
    return {
      slug,
      title: data.title || '',
      description: data.description || '',
      type: data.type || type,
      date: data.date || new Date().toISOString(),
      content: processedContent.toString(),
      targetKeywords: data.targetKeywords,
      ideaName: data.ideaName,
      status: data.status
    }
  } catch (error) {
    console.warn(`Error reading post ${fullPath}:`, error)
    return null
  }
}

export async function getAllPostSlugs(type: string): Promise<string[]> {
  const posts = await getAllPosts(type)
  return posts.map(post => post.slug)
}