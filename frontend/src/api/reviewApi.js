import axios from './axios';

export const addReview = async (courseId, reviewData) => {
    const response = await axios.post(`/reviews/${courseId}`, reviewData);
    return response.data;
};

export const getCourseReviews = async (courseId) => {
    const response = await axios.get(`/reviews/${courseId}`);
    return response.data;
};

export const deleteReview = async (reviewId) => {
    const response = await axios.delete(`/reviews/${reviewId}`);
    return response.data;
};
