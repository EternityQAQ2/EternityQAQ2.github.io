import crypto from 'node:crypto'
import path from 'node:path'

/**
 * 根据存储键（相对路径）生成照片 ID。
 *
 * digestSuffixLength > 0 时会在文件名后追加存储键的 SHA-256 摘要后缀，
 * 用于区分不同目录下的同名文件（如 a/DSC_0001.jpg 与 b/DSC_0001.jpg）。
 * 所有需要“由 s3Key 推导 photoId”的地方都必须走这里，保证 ID 一致。
 */
export function buildPhotoId(s3Key: string, digestSuffixLength?: number): string {
  const baseName = path.basename(s3Key, path.extname(s3Key))
  if (!digestSuffixLength || digestSuffixLength <= 0) {
    return baseName
  }

  const digestSuffix = crypto.createHash('sha256').update(s3Key).digest('hex').slice(0, digestSuffixLength)
  return `${baseName}_${digestSuffix}`
}
