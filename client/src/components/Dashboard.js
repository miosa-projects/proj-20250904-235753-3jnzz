import React, { useState, useEffect } from 'react';
import { authService } from '../services/api';

const Dashboard = ({ user }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await authService.getProfile();
      setProfile(response.data);
    } catch (err) {
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading profile...</div>;

  return (
    <div className="dashboard">
      <h1>Welcome, {profile?.name || user?.name}!</h1>
      <div className="profile-card">
        <h2>Your Profile</h2>
        {error && <div className="error">{error}</div>}
        <div className="profile-info">
          <p><strong>Name:</strong> {profile?.name}</p>
          <p><strong>Email:</strong> {profile?.email}</p>
          <p><strong>Member since:</strong> {new Date(profile?.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;