export async function resizeImageToJpegDataUrl(file, maxSize = 256) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
  const maxFileSize = 10 * 1024 * 1024

  if (!file) {
    throw new Error('Please select an image.')
  }

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Please choose a JPEG, PNG or WebP image.')
  }

  if (file.size > maxFileSize) {
    throw new Error('Image must be 10 MB or smaller.')
  }

  if (file.size === 0) {
    throw new Error('This image appears to be empty.')
  }

  const safeSize = Math.max(1, Math.floor(Number(maxSize) || 256))
  const objectUrl = URL.createObjectURL(file)

  try {
    const image = new Image()

    await new Promise((resolve, reject) => {
      image.onload = resolve
      image.onerror = () => reject(
        new Error('Could not read this image. Please try another one.')
      )
      image.src = objectUrl
    })

    const width = image.naturalWidth
    const height = image.naturalHeight

    if (!width || !height) {
      throw new Error('Could not read this image. Please try another one.')
    }

    const cropSize = Math.min(width, height)
    const sourceX = (width - cropSize) / 2
    const sourceY = (height - cropSize) / 2

    const canvas = document.createElement('canvas')
    canvas.width = safeSize
    canvas.height = safeSize

    const context = canvas.getContext('2d')

    if (!context) {
      throw new Error('Could not process this image. Please try again.')
    }

    context.fillStyle = '#FFFFFF'
    context.fillRect(0, 0, safeSize, safeSize)

    context.drawImage(
      image,
      sourceX,
      sourceY,
      cropSize,
      cropSize,
      0,
      0,
      safeSize,
      safeSize
    )

    const qualities = [0.8, 0.6, 0.5]

    for (const quality of qualities) {
      const dataUrl = canvas.toDataURL('image/jpeg', quality)

      if (
        dataUrl.startsWith('data:image/jpeg;base64,') &&
        dataUrl.length <= 100000
      ) {
        return dataUrl
      }
    }

    throw new Error(
      'This image is too large to save. Please choose another image.'
    )
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }

    throw new Error('Could not process this image. Please try again.')
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}
