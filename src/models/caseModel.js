import mongoose from "mongoose";

const caseSchema = new mongoose.Schema({
    customer_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    assigned_to: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    priority: { type: String, default: 'medium' },
    status: { type: String, default: 'open' },
    created_at: { type: Date, default: Date.now }   
})


export default mongoose.model('Case',caseSchema);  