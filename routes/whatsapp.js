import express from "express";

const router = express.Router();

router.post("/", async(req, res) => {
    const message = req.body.Body;
    const from = req.body.From;
})