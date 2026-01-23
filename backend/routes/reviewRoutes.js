const express = require('express');
const router = express.Router();
const { addReview, getCourseReviews, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

router.route('/:courseId')
    .get(getCourseReviews)
    .post(protect, addReview);

router.route('/:id')
    .delete(protect, deleteReview);

module.exports = router;
