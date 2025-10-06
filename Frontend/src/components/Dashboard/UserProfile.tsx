"use client";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

interface UserData {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  role: string;
  projectType: string;
  budget: string;
  timeline: string;
  createdAt: string;
}

const UserProfile = () => {
  const { data: session, status } = useSession();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.email) {
      fetchUserData();
    }
  }, [session]);

  const fetchUserData = async () => {
    try {
      const response = await fetch('/api/user/profile');
      const data = await response.json();
      setUserData(data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-dark dark:text-white mb-4">
            Please Sign In
          </h2>
          <p className="text-body-color dark:text-dark-6 mb-6">
            You need to be signed in to view your profile.
          </p>
          <a
            href="/signin"
            className="inline-block bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-1 dark:bg-dark-2 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-dark dark:text-white mb-2">
              Welcome to Bitika, {userData?.name || session.user?.name}!
            </h1>
            <p className="text-body-color dark:text-dark-6">
              Manage your digital solutions project and account information.
            </p>
          </div>

          {/* Profile Information */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Personal Information */}
            <div className="bg-white dark:bg-dark rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-dark dark:text-white mb-4">
                Personal Information
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Full Name
                  </label>
                  <p className="text-dark dark:text-white">{userData?.name || 'Not provided'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Email Address
                  </label>
                  <p className="text-dark dark:text-white">{userData?.email || 'Not provided'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Phone Number
                  </label>
                  <p className="text-dark dark:text-white">{userData?.phone || 'Not provided'}</p>
                </div>
              </div>
            </div>

            {/* Business Information */}
            <div className="bg-white dark:bg-dark rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-dark dark:text-white mb-4">
                Business Information
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Company
                  </label>
                  <p className="text-dark dark:text-white">{userData?.company || 'Not provided'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Role
                  </label>
                  <p className="text-dark dark:text-white capitalize">{userData?.role || 'client'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Member Since
                  </label>
                  <p className="text-dark dark:text-white">
                    {userData?.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'Unknown'}
                  </p>
                </div>
              </div>
            </div>

            {/* Project Requirements */}
            <div className="bg-white dark:bg-dark rounded-xl p-6 shadow-lg lg:col-span-2">
              <h3 className="text-xl font-semibold text-dark dark:text-white mb-4">
                Project Requirements
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Project Type
                  </label>
                  <p className="text-dark dark:text-white capitalize">
                    {userData?.projectType?.replace('-', ' ') || 'Not specified'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Budget Range
                  </label>
                  <p className="text-dark dark:text-white capitalize">
                    {userData?.budget || 'Not specified'}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-body-color dark:text-dark-6">
                    Timeline
                  </label>
                  <p className="text-dark dark:text-white capitalize">
                    {userData?.timeline || 'Not specified'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-primary text-white px-6 py-3 rounded-md hover:bg-primary/90 transition-colors">
              Update Profile
            </button>
            <button className="bg-secondary text-white px-6 py-3 rounded-md hover:bg-secondary/90 transition-colors">
              Contact Support
            </button>
            <button className="border border-primary text-primary px-6 py-3 rounded-md hover:bg-primary hover:text-white transition-colors">
              View Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;

