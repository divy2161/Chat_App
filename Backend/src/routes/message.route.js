import express from "express";

const router = express.Router();

router.get("/Users", protectedRoute, getUsersForSidebar);

export default router;
