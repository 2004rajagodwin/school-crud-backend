const Student = require('../models/Student');

// Get all students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find().sort({ createdAt: -1 });
        res.json(students);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Get single student
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        
        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }
        
        res.json(student);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Student not found' });
        }
        res.status(500).send('Server error');
    }
};

// Create student
const createStudent = async (req, res) => {
    const { name, rollNumber, age, grade, section, address, parentName, parentContact, email } = req.body;
    
    try {
        let student = await Student.findOne({ rollNumber });
        
        if (student) {
            return res.status(400).json({ msg: 'Student with this roll number already exists' });
        }
        
        student = new Student({
            name,
            rollNumber,
            age,
            grade,
            section,
            address,
            parentName,
            parentContact,
            email
        });
        
        await student.save();
        res.json(student);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Update student
const updateStudent = async (req, res) => {
    const { name, rollNumber, age, grade, section, address, parentName, parentContact, email } = req.body;
    
    try {
        let student = await Student.findById(req.params.id);
        
        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }
        
        // Check if roll number is being changed to one that already exists
        if (rollNumber !== student.rollNumber) {
            const existingStudent = await Student.findOne({ rollNumber });
            if (existingStudent) {
                return res.status(400).json({ msg: 'Student with this roll number already exists' });
            }
        }
        
        student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, rollNumber, age, grade, section, address, parentName, parentContact, email },
            { new: true }
        );
        
        res.json(student);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// Delete student
// const deleteStudent = async (req, res) => {
//     try {
//         const student = await Student.findByIdAndDelete(req.params.id);
        
//         if (!student) {
//             return res.status(404).json({ msg: 'Student not found' });
//         }
        
//         await student.remove();
//         res.json({ msg: 'Student removed' });
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server error');
//     }
// };
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ msg: 'Student not found' });
        }

        res.status(200).json({ msg: 'Student deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ msg: 'Server error' });
    }
};



module.exports = {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};