import type { CameraInfo, LensInfo, PhotoManifestItem } from '@afilmory/builder'

const baseUrl: string = typeof import.meta !== 'undefined' ? import.meta.env.BASE_URL : '/'

class PhotoLoader {
  private photos: PhotoManifestItem[] = []
  private photoMap: Record<string, PhotoManifestItem> = {}
  private cameras: CameraInfo[] = []
  private lenses: LensInfo[] = []

  constructor() {
    this.getAllTags = this.getAllTags.bind(this)
    this.getAllCameras = this.getAllCameras.bind(this)
    this.getAllLenses = this.getAllLenses.bind(this)
    this.getPhotos = this.getPhotos.bind(this)
    this.getPhoto = this.getPhoto.bind(this)

    const manifest = typeof __MANIFEST__ !== 'undefined' ? __MANIFEST__ : { data: [], cameras: [], lenses: [] }
    this.photos = (manifest.data ?? []) as unknown as PhotoManifestItem[]
    this.cameras = (manifest.cameras ?? []) as unknown as CameraInfo[]
    this.lenses = (manifest.lenses ?? []) as unknown as LensInfo[]

    this.photos.forEach((photo) => {
      // 修正图片 URL：添加 base 路径
      if (baseUrl !== '/') {
        if (photo.originalUrl?.startsWith('/')) {
          photo.originalUrl = `${baseUrl}${photo.originalUrl.slice(1)}`
        }
      }

      // 缩略图 URL 带上由缩略图内容派生的版本号：缩略图文件名不变，
      // 但内容重建后 thumbHash 会变化，从而绕过浏览器的 30 天 immutable 缓存。
      if (photo.thumbnailUrl?.startsWith('/')) {
        const thumbnailPath = baseUrl !== '/'
          ? `${baseUrl}${photo.thumbnailUrl.slice(1)}`
          : photo.thumbnailUrl
        const version = photo.thumbHash ? `?v=${photo.thumbHash.slice(0, 8)}` : ''
        photo.thumbnailUrl = `${thumbnailPath}${version}`
      }

      this.photoMap[photo.id] = photo
    })
  }

  getPhotos() {
    return this.photos
  }

  getPhoto(id: string) {
    return this.photoMap[id]
  }

  getAllTags() {
    const tagSet = new Set<string>()
    this.photos.forEach((photo) => {
      photo.tags.forEach((tag) => tagSet.add(tag))
    })
    return Array.from(tagSet).sort()
  }

  getAllCameras() {
    return this.cameras
  }

  getAllLenses() {
    return this.lenses
  }
}
export const photoLoader = new PhotoLoader()
