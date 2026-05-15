import { put } from '@vercel/blob';

/**
 * Uploads a file to Vercel Blob storage.
 * Requires BLOB_READ_WRITE_TOKEN to be set in environment variables.
 */
export async function uploadFile(file: File, path: string) {
  try {
    const blob = await put(path, file, {
      access: 'public',
      addRandomSuffix: true,
    });
    return blob.url;
  } catch (error) {
    console.error('Blob upload error:', error);
    throw new Error('Failed to upload file');
  }
}
