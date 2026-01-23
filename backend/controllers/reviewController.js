const Review = require('../models/Review');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

// @desc    Add review
// @route   POST /api/reviews/:courseId
// @access  Private
exports.addReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const courseId = req.params.courseId;
        const studentId = req.user._id;

        // Check if student is enrolled in the course
        const enrolled = await Enrollment.findOne({ student: studentId, course: courseId });
        if (!enrolled) {
            return res.status(403).json({
                success: false,
                message: 'You must be enrolled in this course to leave a review'
            });
        }

        // Check if review already exists
        const existingReview = await Review.findOne({ student: studentId, course: courseId });
        if (existingReview) {
            return res.status(400).json({
                success: false,
                message: 'You have already reviewed this course'
            });
        }

        const review = await Review.create({
            student: studentId,
            course: courseId,
            rating,
            comment
        });

        res.status(201).json({
            success: true,
            data: review
        });
    } catch (error) {
        console.error('Add review error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error adding review',
            error: error.message
        });
    }
};

// @desc    Get reviews for a course
// @route   GET /api/reviews/:courseId
// @access  Public
exports.getCourseReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ course: req.params.courseId })
            .populate('student', 'name profileImage')
            .sort('-createdAt');

        res.status(200).json({
            success: true,
            count: reviews.length,
            data: reviews
        });
    } catch (error) {
        console.error('Get reviews error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error fetching reviews',
            error: error.message
        });
    }
};

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private
exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({
                success: false,
                message: 'Review not found'
            });
        }

        // Check ownership
        if (review.student.toString() !== req.user._id.toString()) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to delete this review'
            });
        }

        // Store course ID for avg calculation after removal
        const courseId = review.course;

        await review.deleteOne();

        // Manually trigger avg update if pre('remove') hook is finicky across mongoose versions
        await Review.getAverageRating(courseId);

        res.status(200).json({
            success: true,
            message: 'Review removed'
        });
    } catch (error) {
        console.error('Delete review error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error deleting review',
            error: error.message
        });
    }
};
