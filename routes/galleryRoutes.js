const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const {
    getGalleryItems,
    uploadGalleryItem,
    deleteGalleryItem
} = require('../controllers/galleryController');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: function(req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 1000000 }, // 1MB limit
    fileFilter: function(req, file, cb) {
        checkFileType(file, cb);
    }
});

function checkFileType(file, cb) {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    
    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Images only!');
    }
}

// @route   GET /api/gallery
// @desc    Get all gallery items
// @access  Public
router.get('/', getGalleryItems);

// @route   POST /api/gallery
// @desc    Upload gallery image
// @access  Private (Admin)
router.post('/', [auth, upload.single('image')], uploadGalleryItem);

// @route   DELETE /api/gallery/:id
// @desc    Delete gallery item
// @access  Private (Admin)
router.delete('/:id', auth, deleteGalleryItem);

module.exports = router;