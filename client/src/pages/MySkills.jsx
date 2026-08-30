import { useEffect, useState } from 'react';

export default function MySkills() {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const fetchMySkills = async () => {
      const token = localStorage.getItem('token');

      try {
        const res = await fetch('http://localhost:5000/api/skills/mine', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setSkills(data);
      } catch (error) {
        console.error('Failed to fetch user skills', error);
      }
    };

    fetchMySkills();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Skills</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {skills.length === 0 ? (
  <p className="text-gray-500">You haven’t added any skills yet.</p>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {skills.map(skill => (
      <div key={skill.id} className="border p-4 rounded shadow">
        <h2 className="text-xl font-semibold">{skill.title}</h2>
        <p>{skill.description}</p>
        <p><strong>Category:</strong> {skill.category}</p>
        <p><strong>Availability:</strong> {skill.availability}</p>
      </div>
    ))}
  </div>
)}

       
      </div>
    </div>
  );
}
