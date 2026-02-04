const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

const {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');
const { check } = require('express-validator');

// @route   GET /api/students
// @desc    Get all students
// @access  Private (Admin)
router.get('/', auth, getStudents);

// @route   GET /api/students/:id
// @desc    Get student by ID
// @access  Private (Admin)
router.get('/:id', auth, getStudentById);

// @route   POST /api/students
// @desc    Create a student
// @access  Private (Admin)
router.post('/', [
    auth,
    [
        check('name', 'Name is required').not().isEmpty(),
        check('rollNumber', 'Roll number is required').not().isEmpty(),
        check('age', 'Age is required').isNumeric(),
        check('grade', 'Grade is required').not().isEmpty(),
        check('section', 'Section is required').not().isEmpty(),
        check('parentName', 'Parent name is required').not().isEmpty(),
        check('parentContact', 'Parent contact is required').not().isEmpty()
    ]
], createStudent);

// @route   PUT /api/students/:id
// @desc    Update a student
// @access  Private (Admin)
router.put('/:id', [
    auth,
    [
        check('name', 'Name is required').not().isEmpty(),
        check('rollNumber', 'Roll number is required').not().isEmpty(),
        check('age', 'Age is required').isNumeric(),
        check('grade', 'Grade is required').not().isEmpty(),
        check('section', 'Section is required').not().isEmpty(),
        check('parentName', 'Parent name is required').not().isEmpty(),
        check('parentContact', 'Parent contact is required').not().isEmpty()
    ]
], updateStudent);

// @route   DELETE /api/students/:id
// @desc    Delete a student
// @access  Private (Admin)
router.delete('/:id', auth, deleteStudent);

module.exports = router;