import {allTags, newTag, tagDelete} from "../controllers/tags.controllers.js";
import { Router } from "express";

const router = Router();

router.get("/", allTags);



router.post("/", newTag);



router.delete("/:id",tagDelete);


export default router;
