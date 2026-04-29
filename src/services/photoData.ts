export interface Photo {
  _id: string
  //userId?: string  // ObjectId reference to User, may be populated with full user object
  originalname: string
  mimetype: string
  imageUrl: string
  description?: string
  title?: string
  size: string
  createdAt: string
  updatedAt?: string
  userId?: {  // populated user object (if endpoint uses .populate('userId'))
    _id: string
    googleId?: string
    name: string
    email?: string
    createdAt: string
    updatedAt?: string
  }
  [key: string]: any
}

const apiBaseURL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

export async function listPhotos(): Promise<Photo[]> {
  const response = await fetch(`${apiBaseURL}/api/photos`, {
    credentials: 'include',  // send cookies with the request
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch photos: ${response.status}`)
  }

  return response.json()
}

export async function createPhoto(
	title: string,
	file: File,
	description?: string
): Promise<Photo> {
	const formData = new FormData()
	formData.append('title', title)
	formData.append('image', file)

	if (description) {
		formData.append('description', description)
	}

	const response = await fetch(`${apiBaseURL}/api/photos/`, {
		method: 'POST',
		credentials: 'include',  // send cookies with the request
		body: formData,
	})

	if (!response.ok) {
		throw new Error(`Failed to create photo: ${response.status}`)
	}

	return response.json()
}

export async function getPhoto(id: string): Promise<Photo | undefined> {
	const response = await fetch(`${apiBaseURL}/api/photos/${id}`, {
		credentials: 'include',  // send cookies with the request
	})

	if (response.status === 404) {
		return undefined
	}

	if (!response.ok) {
		throw new Error(`Failed to fetch photo: ${response.status}`)
	}

	return response.json()
}

export async function updatePhoto(photo: Photo): Promise<Photo | undefined> {
	const response = await fetch(`${apiBaseURL}/api/photos/${photo._id}`, {
		method: 'PUT',
		credentials: 'include',  // send cookies with the request
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify(photo),
	})

	if (response.status === 404) {
		return undefined
	}

	if (!response.ok) {
		throw new Error(`Failed to update photo: ${response.status}`)
	}

	return response.json()
}

export async function deletePhoto(id: string): Promise<boolean | undefined> {
	const response = await fetch(`${apiBaseURL}/api/photos/${id}`, {
		method: 'DELETE',
		credentials: 'include',  // send cookies with the request
	})

	if (response.status === 404) {
		return undefined
	}

	if (!response.ok) {
		throw new Error(`Failed to delete photo: ${response.status}`)
	}

	return true
}
