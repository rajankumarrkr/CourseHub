const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
            required: true
        },
        rating: {
            type: Number,
            required: [true, 'Please provide a rating between 1 and 5'],
            min: 1,
            max: 5
        },
        comment: {
            type: String,
            required: [true, 'Please add a comment'],
            maxlength: [1000, 'Comment cannot exceed 1000 characters']
        }
    },
    {
        timestamps: true
    }
);

// Prevent student from leaving more than one review per course
reviewSchema.index({ student: 1, course: 1 }, { unique: true });

// Static method to get avg rating and save
reviewSchema.statics.getAverageRating = async function (courseId) {
    const obj = await this.aggregate([
        {
            $match: { course: courseId }
        },
        {
            $group: {
                _id: '$course',
                averageRating: { $avg: '$rating' },
                numReviews: { $sum: 1 }
            }
        }
    ]);

    try {
        if (obj.length > 0) {
            await mongoose.model('Course').findByIdAndUpdate(courseId, {
                rating: Math.round(obj[0].averageRating * 10) / 10,
                numReviews: obj[0].numReviews
            });
        } else {
            await mongoose.model('Course').findByIdAndUpdate(courseId, {
                rating: 0,
                numReviews: 0
            });
        }
    } catch (err) {
        console.error(err);
    }
};

// Call getAverageRating after save
reviewSchema.post('save', async function () {
    await this.constructor.getAverageRating(this.course);
});

// Call getAverageRating before remove
reviewSchema.pre('remove', async function () {
    await this.constructor.getAverageRating(this.course);
});

module.exports = mongoose.model('Review', reviewSchema);
