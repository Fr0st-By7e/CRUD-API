const studentModel = require('../models/student.model');

const getAllStudents = async (req, res) => {
    try {
        const students = await studentModel.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).send('Error getting students');
    }
}

const getStudentById = async (req, res) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if (!student) {
            return res.status(404).send('Student not found');
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).send('Error getting student');
    }
}

const createStudent = async (req, res) => {
    try {
        const student = await studentModel.create(req.body);
        res.status(201).json(student);
    } catch (error) {
        res.status(500).send('Error creating student');
    }
}

const updateStudent = async (req, res) => {
    try {
        const student = await studentModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!student) {
            return res.status(404).send('Student not found');
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).send('Error updating student');
    }
}

const deleteStudent = async (req, res) => {
    try {
        const student = await studentModel.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).send('Student not found');
        }
        res.status(200).send('Student deleted successfully');
    } catch (error) {
        res.status(500).send('Error deleting student'); 
}
}

module.exports = {
    getAllStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
}