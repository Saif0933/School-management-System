// src/controllers/fee.controller.ts
import {} from "express";
import { Fee } from "../models/fee.model.js";
// ✅ Create a new fee record
export const createFee = async (req, res) => {
    try {
        const { studentName, academicYear, totalFeeAmount, paidAmount, pendingAmount, paymentDate, paymentMethod, remarks, } = req.body;
        const fee = new Fee({
            studentName,
            academicYear,
            totalFeeAmount,
            paidAmount,
            pendingAmount,
            paymentDate,
            paymentMethod,
            remarks,
        });
        const savedFee = await fee.save();
        res.status(201).json({
            success: true,
            message: "Fee record created successfully",
            data: savedFee,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create fee record",
            error,
        });
    }
};
// ✅ Get all fee records
export const getAllFees = async (req, res) => {
    try {
        const fees = await Fee.find().sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            data: fees,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch fee records",
            error,
        });
    }
};
// ✅ Get single fee record by ID
export const getFeeById = async (req, res) => {
    try {
        const fee = await Fee.findById(req.params.id);
        if (!fee) {
            return res.status(404).json({
                success: false,
                message: "Fee record not found",
            });
        }
        res.status(200).json({
            success: true,
            data: fee,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch fee record",
            error,
        });
    }
};
// ✅ Update fee record by ID
export const updateFee = async (req, res) => {
    try {
        const updatedFee = await Fee.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!updatedFee) {
            return res.status(404).json({
                success: false,
                message: "Fee record not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Fee record updated successfully",
            data: updatedFee,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update fee record",
            error,
        });
    }
};
// ✅ Delete fee record by ID
export const deleteFee = async (req, res) => {
    try {
        const deletedFee = await Fee.findByIdAndDelete(req.params.id);
        if (!deletedFee) {
            return res.status(404).json({
                success: false,
                message: "Fee record not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "Fee record deleted successfully",
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete fee record",
            error,
        });
    }
};
//# sourceMappingURL=fee.controller.js.map