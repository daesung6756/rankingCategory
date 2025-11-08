import { generateSEO, defaultMetadata } from '../seo'

describe('SEO Utils', () => {
  describe('generateSEO', () => {
    it('should generate basic SEO metadata', () => {
      const result = generateSEO({
        title: 'Test Page',
        description: 'Test description',
      })

      expect(result.title).toContain('Test Page')
      expect(result.description).toBe('Test description')
    })

    it('should include keywords', () => {
      const keywords = ['test', 'seo', 'meta']
      const result = generateSEO({
        title: 'Test',
        description: 'Test',
        keywords,
      })

      expect(result.keywords).toBe(keywords.join(', '))
    })

    it('should generate OpenGraph metadata', () => {
      const result = generateSEO({
        title: 'Test',
        description: 'Test description',
        ogImage: 'https://example.com/image.jpg',
      })

      expect(result.openGraph).toBeDefined()
      expect(result.openGraph?.title).toContain('Test')
      expect(result.openGraph?.description).toBe('Test description')
      expect(result.openGraph?.images).toHaveLength(1)
    })

    it('should use default OG image when not provided', () => {
      const result = generateSEO({
        title: 'Test',
        description: 'Test',
      })

      expect(result.openGraph?.images?.[0]?.url).toContain('/og-image.png')
    })

    it('should generate Twitter card metadata', () => {
      const result = generateSEO({
        title: 'Test',
        description: 'Test description',
      })

      expect(result.twitter).toBeDefined()
      expect(result.twitter?.card).toBe('summary_large_image')
      expect(result.twitter?.title).toContain('Test')
    })

    it('should set noIndex robots when specified', () => {
      const result = generateSEO({
        title: 'Test',
        description: 'Test',
        noIndex: true,
      })

      expect(result.robots).toEqual({
        index: false,
        follow: false,
      })
    })

    it('should allow indexing by default', () => {
      const result = generateSEO({
        title: 'Test',
        description: 'Test',
      })

      expect(result.robots).toHaveProperty('index', true)
      expect(result.robots).toHaveProperty('follow', true)
    })

    it('should use article type for ogType', () => {
      const result = generateSEO({
        title: 'Test Article',
        description: 'Test',
        ogType: 'article',
      })

      expect(result.openGraph?.type).toBe('article')
    })
  })

  describe('defaultMetadata', () => {
    it('should have title template', () => {
      expect(defaultMetadata.title).toHaveProperty('default')
      expect(defaultMetadata.title).toHaveProperty('template')
    })

    it('should have description', () => {
      expect(defaultMetadata.description).toBeDefined()
      expect(typeof defaultMetadata.description).toBe('string')
    })

    it('should have keywords', () => {
      expect(defaultMetadata.keywords).toBeDefined()
      expect(Array.isArray(defaultMetadata.keywords)).toBe(true)
    })

    it('should have icons configured', () => {
      expect(defaultMetadata.icons).toBeDefined()
      expect(defaultMetadata.icons).toHaveProperty('icon')
      expect(defaultMetadata.icons).toHaveProperty('apple')
    })

    it('should have manifest', () => {
      expect(defaultMetadata.manifest).toBe('/site.webmanifest')
    })
  })
})
