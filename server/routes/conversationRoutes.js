import express from "express";
import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE a conversation
router.post("/", authMiddleware, async (req, res) => {
  console.log("CREATE CONVERSATION ROUTE REACHED!");
  try {
    const { characterId, messages = [], title } = req.body;

    if (typeof characterId !== "string" || !characterId.trim()) {
      return res.status(400).json({
        success: false,
        message: "A philosopher is required.",
      });
    }

    if (!Array.isArray(messages)) {
      return res.status(400).json({
        success: false,
        message: "Messages must be an array.",
      });
    }

    const conversationTitle =
      (typeof title === "string" && title.trim()) ||
      messages.find((msg) => msg?.role === "user")?.text?.slice(0, 60) ||
      "New conversation";

    const conversation = await Conversation.create({
      user: req.userId,
      characterId,
      title: conversationTitle,
      messages,
    });

    res.status(201).json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("Create conversation error:", error);

    res.status(400).json({
      success: false,
      message: "Could not create conversation.",
    });
  }
});

// READ all conversations belonging to the logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const conversations = await Conversation.find({
      user: req.userId,
    }).sort({ updatedAt: -1 });

    res.json({
      success: true,
      conversations,
    });
  } catch (error) {
    console.error("Get conversations error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load conversations.",
    });
  }
});

// READ one conversation
router.get("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID.",
      });
    }

    const conversation = await Conversation.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("Get conversation error:", error);

    res.status(500).json({
      success: false,
      message: "Could not load conversation.",
    });
  }
});

// UPDATE a conversation
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID.",
      });
    }

    const { title, messages } = req.body;

    const updates = {};

    if (typeof title === "string" && title.trim()) {
      updates.title = title.trim();
    }

    if (Array.isArray(messages)) {
      updates.messages = messages;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid updates provided.",
      });
    }

    const conversation = await Conversation.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId,
      },
      updates,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    console.error("Update conversation error:", error);

    res.status(400).json({
      success: false,
      message: "Could not update conversation.",
    });
  }
});

// DELETE a conversation
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation ID.",
      });
    }

    const conversation = await Conversation.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!conversation) {
      return res.status(404).json({
        success: false,
        message: "Conversation not found.",
      });
    }

    res.json({
      success: true,
      message: "Conversation deleted successfully.",
    });
  } catch (error) {
    console.error("Delete conversation error:", error);

    res.status(500).json({
      success: false,
      message: "Could not delete conversation.",
    });
  }
});

export default router;
