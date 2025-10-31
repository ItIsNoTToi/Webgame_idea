import Express, { Router } from "express";

const router = Express.Router();

router.get('/', (req, res) => {
    return res.status(200).json({ message: "hello"});
})

export default router;