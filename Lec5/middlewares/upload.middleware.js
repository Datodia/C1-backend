const multer = require('multer')

// vercel serverless body limit is ~4.5MB total, keep files small
const MAX_FILES = 4
const MAX_SIZE = 2 * 1024 * 1024
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_SIZE, files: MAX_FILES },
    fileFilter: (req, file, cb) => {
        if (ALLOWED.includes(file.mimetype)) return cb(null, true)
        cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', 'images'))
    }
})

const messages = {
    LIMIT_FILE_SIZE: 'ფაილის მაქსიმალური ზომაა 2MB',
    LIMIT_FILE_COUNT: `მაქსიმუმ ${MAX_FILES} ფოტო`,
    LIMIT_UNEXPECTED_FILE: 'დაშვებულია მხოლოდ jpg, png, webp, gif'
}

// wraps multer so errors come back in the same { errors: [{ field: msg }] } shape as zod
const uploadImages = (req, res, next) => {
    upload.array('images', MAX_FILES)(req, res, (err) => {
        if (!err) return next()
        if (err instanceof multer.MulterError) {
            return res.status(400).json({
                success: false,
                errors: [{ images: messages[err.code] || err.message }]
            })
        }
        next(err)
    })
}

module.exports = uploadImages
