import { useEffect, useState } from 'react';

export default function Profile() {
  const [profile, setProfile] = useState({ name: '', email: '', bio: '', role: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/users/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProfile(data);
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('http://localhost:5000/api/users/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(profile)
    });
    const data = await res.json();
    alert('Profile updated!');
    setProfile(data);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      <div className="space-y-4">
        <input name="name" value={profile.name} onChange={handleChange} className="w-full border p-2 rounded" placeholder="Name" />
        <input name="email" value={profile.email} readOnly className="w-full border p-2 rounded bg-gray-100" />
        <input name="role" value={profile.role} onChange={handleChange} className="w-full border p-2 rounded" placeholder="Role" />
        <textarea name="bio" value={profile.bio || ''} onChange={handleChange} className="w-full border p-2 rounded" placeholder="Bio"></textarea>
        <button onClick={handleSave} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
      </div>
    </div>
  );
}
