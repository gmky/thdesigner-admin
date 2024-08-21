import axios from 'axios';

export function fileToBlob(file: File | any): Blob | undefined {
  if (file) {
    return new Blob([file], { type: file.type });
  }

  return undefined;
}

export async function urlToBlob(url: string): Promise<Blob> {
  try {
    const response = await axios.get(url, {
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Axios error:', error.message);
    } else {
      console.error('Unexpected error:', error);
    }
    throw error;
  }
}

// Example usage:
// urlToBlob('https://example.com/image.jpg')
//   .then((blob) => {
//     console.log('Blob:', blob);
//   })
//   .catch((error) => {
//     console.error('Error:', error);
//   });
