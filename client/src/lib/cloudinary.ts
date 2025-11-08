import { v2 as cloudinary } from 'cloudinary';

// Cloudinary 설정
if (process.env.CLOUDINARY_API_KEY) {
  cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

export default cloudinary;

// 이미지 업로드 옵션
export const uploadOptions = {
  folder: 'ranking-category',
  allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
  max_file_size: 5 * 1024 * 1024, // 5MB
  resource_type: 'image' as const,
};

// 프로필 이미지 업로드 옵션
export const profileUploadOptions = {
  ...uploadOptions,
  folder: 'ranking-category/profiles',
  transformation: [
    {
      width: 400,
      height: 400,
      crop: 'fill',
      gravity: 'face',
    },
  ],
};

// 게시글 이미지 업로드 옵션
export const postUploadOptions = {
  ...uploadOptions,
  folder: 'ranking-category/posts',
  transformation: [
    {
      width: 1200,
      height: 800,
      crop: 'limit',
      quality: 'auto',
      fetch_format: 'auto',
    },
  ],
};
