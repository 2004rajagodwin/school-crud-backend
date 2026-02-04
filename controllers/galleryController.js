const Gallery = require('../models/Gallery');
const path = require('path');
const fs = require('fs');

// Get all gallery items
const getGalleryItems = async (req, res) => {
    try {
        const galleryItems = await Gallery.find().sort({ uploadDate: -1 });
        res.json(galleryItems);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Upload gallery item
const uploadGalleryItem = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ msg: 'Please upload an image' });
        }
        
        const { title, description, category } = req.body;
        
        const galleryItem = new Gallery({
            title,
            description,
            imageUrl: `/uploads/${req.file.filename}`,
            category
        });
        
        await galleryItem.save();
        res.json(galleryItem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Delete gallery item
const deleteGalleryItem = async (req, res) => {
    try {
        const galleryItem = await Gallery.findByIdAndDelete(req.params.id);
        
        if (!galleryItem) {
            return res.status(404).json({ msg: 'Gallery item not found' });
        }
        
        // Remove image file
        const imagePath = path.join(__dirname, '..', galleryItem.imageUrl);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }
        
       

        res.status(200).json({ msg: 'Gallery item removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

module.exports = {
    getGalleryItems,
    uploadGalleryItem,
    deleteGalleryItem
};