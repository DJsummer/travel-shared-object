import client from './client'

export const uploadApi = {
  async uploadSingle(file: File) {
    const formData = new FormData()
    formData.append('photo', file)
    
    return client.post('/upload/single', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },

  async uploadMultiple(files: File[]) {
    const formData = new FormData()
    files.forEach(file => {
      formData.append('photos', file)
    })
    
    return client.post('/upload/multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },
}
