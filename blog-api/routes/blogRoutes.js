const express = require("express");
const router = express.Router();

const Blog = require("../models/Blog");


// CREATE BLOG
router.post("/", async (req, res) => {

    try {

        const blog = new Blog(req.body);

        await blog.save();

        res.status(201).json(blog);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// GET ALL BLOGS
router.get("/", async (req, res) => {

    try {

        const blogs = await Blog.find();

        res.json(blogs);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// GET SINGLE BLOG
router.get("/:id", async (req, res) => {

    try {

        const blog = await Blog.findById(req.params.id);

        res.json(blog);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// UPDATE BLOG
router.put("/:id", async (req, res) => {

    try {

        const updatedBlog = await Blog.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updatedBlog);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});


// DELETE BLOG
router.delete("/:id", async (req, res) => {

    try {

        await Blog.findByIdAndDelete(req.params.id);

        res.json({
            message: "Blog Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

});

module.exports = router;