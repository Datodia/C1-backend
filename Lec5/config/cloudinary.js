const cloudinary = require('cloudinary').v2
require('dotenv').config()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
})

const FOLDER = process.env.CLOUDINARY_FOLDER || 'lec5/posts'

// uploads a buffer (from multer memory storage) -> { url, publicId }
exports.uploadBuffer = (buffer) => new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
        {
            folder: FOLDER,
            resource_type: 'image',
            // incoming transformation: applied BEFORE storing, so only the
            // small webp is kept in cloudinary (original is never saved)
            format: 'webp',
            transformation: [{
                width: 1280,
                height: 1280,
                crop: 'limit',        // only shrink, never upscale
                quality: 'auto:low'   // smallest file cloudinary considers acceptable
            }]
        },
        (err, result) => {
            if (err) return reject(err)
            resolve({ url: result.secure_url, publicId: result.public_id })
        }
    )
    stream.end(buffer)
})

exports.deleteImages = async (publicIds = []) => {
    if (!publicIds.length) return
    await Promise.allSettled(publicIds.map(id => cloudinary.uploader.destroy(id)))
}
