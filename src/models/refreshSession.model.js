import mongoose from "mongoose";

const refreshSessionSchema = new mongoose.Schema({
    _id: {
        type: String, // jti
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    expiresAt: {
        type: Date,
        required: true
    },
    revokedAt: {
        type: Date,
        default: null
    }
});

refreshSessionSchema.index(
    {expiresAt: 1},
    {expireAfterSeconds: 0}
);

const RefreshSession = mongoose.model("RefreshSession",refreshSessionSchema);

export {RefreshSession};
