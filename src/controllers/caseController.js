import Case from '../models/caseModel.js';

export const createCase = async (req, res) => {
    try {
        const newCase = await Case.create(req.body);
        res.status(201).json({message:`case created by ${req.loggedInUser.username} (${req.loggedInUser.role})`,newcase:newCase});
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
export const getCases = async (req, res) => {
    try {
        const cases = await Case.find().populate('customer_id').populate('assigned_to');
        res.status(200).json(cases);
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};
export const updateCase = async (req, res) => {
    try {
        const updated = await Case.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({message:`case updated by ${req.loggedInUser.username} (${req.loggedInUser.role})`,updated:updated});
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
}