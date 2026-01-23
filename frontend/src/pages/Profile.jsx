import { useState, useEffect } from 'react';
import { getProfile, updateProfile } from '../api/userApi';
import { uploadImage } from '../api/uploadApi';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { FiUser, FiMail, FiCalendar, FiEdit3, FiSave, FiX, FiCamera, FiCheckCircle, FiBookOpen, FiAward, FiMessageSquare } from 'react-icons/fi';

const Profile = () => {
    const { user: authUser } = useAuth();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        bio: '',
        dob: '',
        profileImage: '',
        expertise: []
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await getProfile();
            const userData = response.data.user;
            setUser(userData);
            setFormData({
                name: userData.name || '',
                bio: userData.bio || '',
                dob: userData.dob ? new Date(userData.dob).toISOString().split('T')[0] : '',
                profileImage: userData.profileImage || '',
                expertise: userData.expertise || []
            });
        } catch (error) {
            console.error('Error fetching profile:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        try {
            const response = await uploadImage(file);
            setFormData(prev => ({ ...prev, profileImage: response.data.url }));
        } catch (error) {
            toast.error('Failed to upload image. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const response = await updateProfile(formData);
            setUser(response.data.user);
            setEditing(false);
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error('Failed to update profile. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-surface-50">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-surface-50 pt-28 pb-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Card */}
                <div className="bg-white rounded-[3rem] shadow-xl shadow-primary-900/5 border border-surface-100 overflow-hidden mb-12 animate-fade-in">
                    <div className="h-48 bg-gradient-to-r from-primary-600 to-secondary-600 relative">
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                    </div>
                    <div className="px-10 pb-10 relative">
                        <div className="flex flex-col md:flex-row items-end -translate-y-12 md:space-x-8">
                            <div className="relative group">
                                <img
                                    src={formData.profileImage || `https://i.pravatar.cc/150?u=${user?.email}`}
                                    alt="Profile"
                                    className="w-40 h-40 rounded-[2.5rem] border-8 border-white shadow-2xl object-cover bg-white"
                                />
                                {editing && (
                                    <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-[2.5rem] cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                        {uploading ? <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-white"></div> : <FiCamera className="text-white text-3xl" />}
                                    </label>
                                )}
                            </div>
                            <div className="flex-1 mt-6 md:mt-0 text-center md:text-left">
                                <div className="flex items-center justify-center md:justify-start space-x-4 mb-2">
                                    <h1 className="text-4xl font-bold text-surface-900">{user?.name}</h1>
                                    <span className="px-4 py-1 bg-primary-50 text-primary-600 rounded-full text-xs font-black uppercase tracking-widest border border-primary-100">
                                        {user?.role}
                                    </span>
                                </div>
                                <p className="text-surface-500 font-medium flex items-center justify-center md:justify-start">
                                    <FiMail className="mr-2" /> {user?.email}
                                </p>
                            </div>
                            <div className="mt-8 md:mt-0">
                                {!editing ? (
                                    <button
                                        onClick={() => setEditing(true)}
                                        className="flex items-center space-x-2 bg-surface-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-surface-800 transition-all shadow-lg"
                                    >
                                        <FiEdit3 />
                                        <span>Edit Profile</span>
                                    </button>
                                ) : (
                                    <div className="flex items-center space-x-3">
                                        <button
                                            onClick={() => setEditing(false)}
                                            className="px-6 py-4 text-surface-400 font-bold hover:text-surface-600 transition-all"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleSubmit}
                                            disabled={saving || uploading}
                                            className="flex items-center space-x-2 bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-primary-700 transition-all shadow-lg disabled:opacity-50"
                                        >
                                            {saving ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white"></div> : <FiSave />}
                                            <span>Save Changes</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Left Column: Details */}
                    <div className="lg:col-span-2 space-y-12 animate-slide-up">
                        <section className="bg-white rounded-[2.5rem] p-10 border border-surface-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <FiUser className="mr-3 text-primary-600" />
                                Personal Biography
                            </h2>
                            {editing ? (
                                <textarea
                                    value={formData.bio}
                                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                    placeholder="Tell us about yourself..."
                                    className="w-full bg-surface-50 border-2 border-surface-100 rounded-2xl p-6 focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-medium min-h-[150px]"
                                />
                            ) : (
                                <p className="text-lg text-surface-600 leading-relaxed italic">
                                    {user?.bio || "No biography provided yet. Click edit to add one!"}
                                </p>
                            )}
                        </section>

                        <section className="bg-white rounded-[2.5rem] p-10 border border-surface-100 shadow-sm">
                            <h2 className="text-2xl font-bold mb-8 flex items-center">
                                <FiCalendar className="mr-3 text-primary-600" />
                                Detailed Information
                            </h2>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-xs font-black text-surface-400 uppercase tracking-widest mb-3">Full Name</label>
                                    {editing ? (
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-surface-50 border-2 border-surface-100 rounded-xl py-3 px-4 focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-bold"
                                        />
                                    ) : (
                                        <p className="text-lg font-bold text-surface-900">{user?.name}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-surface-400 uppercase tracking-widest mb-3">Date of Birth</label>
                                    {editing ? (
                                        <input
                                            type="date"
                                            value={formData.dob}
                                            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                                            className="w-full bg-surface-50 border-2 border-surface-100 rounded-xl py-3 px-4 focus:bg-white focus:border-primary-500 focus:outline-none transition-all font-bold"
                                        />
                                    ) : (
                                        <p className="text-lg font-bold text-surface-900">
                                            {user?.dob ? new Date(user.dob).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'Not specified'}
                                        </p>
                                    )}
                                </div>
                                {user?.role === 'instructor' && (
                                    <div className="md:col-span-2">
                                        <label className="block text-xs font-black text-surface-400 uppercase tracking-widest mb-3">Expertise & Skills</label>
                                        <div className="flex flex-wrap gap-2">
                                            {user?.expertise?.map((skill, i) => (
                                                <span key={i} className="px-4 py-2 bg-surface-100 text-surface-600 rounded-xl text-sm font-bold">
                                                    {skill}
                                                </span>
                                            ))}
                                            {(!user?.expertise || user.expertise.length === 0) && (
                                                <p className="text-surface-400 italic font-medium text-sm text-[10px]">No expertise listed.</p>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Stats/Badges */}
                    <div className="space-y-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <div className="bg-surface-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 opacity-20 blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                            <h3 className="text-lg font-bold mb-6 flex items-center">
                                <FiAward className="mr-2 text-primary-400" />
                                Learning Stats
                            </h3>
                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-surface-400 text-sm font-bold">Enrolled Courses</span>
                                    <span className="text-2xl font-bold">{user?.enrolledCourses?.length || 0}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-surface-400 text-sm font-bold">Completed Lectures</span>
                                    <span className="text-2xl font-bold text-green-400">0</span>
                                </div>
                                <div className="pt-4 border-t border-white/10">
                                    <div className="flex items-center text-primary-400 space-x-2">
                                        <FiCheckCircle />
                                        <span className="text-xs font-black uppercase tracking-tighter">Verified Achievement</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-[2.5rem] p-8 border border-surface-100 shadow-sm">
                            <h3 className="text-lg font-bold mb-6 flex items-center text-surface-900">
                                <FiBookOpen className="mr-2 text-secondary-600" />
                                Recent Activity
                            </h3>
                            <div className="space-y-6">
                                <div className="text-center py-10">
                                    <FiMessageSquare className="text-4xl text-surface-100 mx-auto mb-4" />
                                    <p className="text-surface-400 text-sm font-medium">No recent activity detected.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
