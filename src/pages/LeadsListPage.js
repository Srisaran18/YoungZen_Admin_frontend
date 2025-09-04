import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DUMMY_API = 'https://example.com/dummy-leads-api'; // replace later

const LeadsListPage = () => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchLeads = async () => {
            setLoading(true);
            try {
                // Dummy fallback: simulate data if API fails
                const res = await axios.get(DUMMY_API);
                const data = Array.isArray(res.data) ? res.data : [];
                setLeads(data);
                setError('');
            } catch (err) {
                // Fallback mock data for now
                setLeads([
                    { _id: '1', name: 'John Doe', email: 'john@example.com', message: 'Interested in service A', phone: '+1 555-111-2222', createdAt: new Date().toISOString() },
                    { _id: '2', name: 'Jane Smith', email: 'jane@example.com', message: 'Request a callback', phone: '+1 555-333-4444', createdAt: new Date(Date.now() - 86400000).toISOString() },
                ]);
                setError('');
            } finally {
                setLoading(false);
            }
        };
        fetchLeads();
    }, []);

    const filteredLeads = Array.isArray(leads)
        ? leads.filter(lead => {
            const q = search.toLowerCase();
            return (
                (lead.name || '').toLowerCase().includes(q) ||
                (lead.email || '').toLowerCase().includes(q) ||
                (lead.phone || '').toLowerCase().includes(q) ||
                (lead.message || '').toLowerCase().includes(q)
            );
        })
        : [];

    if (loading) return <div className="p-6">Loading...</div>;

    return (
        <div className="max-w-6xl mx-auto mt-8 p-4">
            <div className="flex justify-between items-center mb-4">
                <div className="text-2xl font-bold">Leads</div>
            </div>

            <div className="flex flex-wrap gap-4 mb-4 items-end">
                <input
                    type="text"
                    placeholder="Search by name, email, phone, or message"
                    value={search}
                    onChange={e => { setSearch(e.target.value); }}
                    className="border border-gray-300 rounded px-3 py-2"
                />
            </div>

            <div className="overflow-x-auto bg-white rounded shadow">
                <table className="min-w-full">
                    <thead>
                        <tr>
                            <th className="px-4 py-2 border-b text-left">Name</th>
                            <th className="px-4 py-2 border-b text-left">Email</th>
                            <th className="px-4 py-2 border-b text-left">Message</th>
                            <th className="px-4 py-2 border-b text-left">Phone Number</th>
                            <th className="px-4 py-2 border-b text-left">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLeads.length === 0 ? (
                            <tr><td colSpan={5} className="text-center py-8">No leads found.</td></tr>
                        ) : filteredLeads.map(lead => (
                            <tr key={lead._id}>
                                <td className="px-4 py-2 border-b">{lead.name}</td>
                                <td className="px-4 py-2 border-b">{lead.email}</td>
                                <td className="px-4 py-2 border-b max-w-xl whitespace-pre-wrap">{lead.message}</td>
                                <td className="px-4 py-2 border-b">{lead.phone}</td>
                                <td className="px-4 py-2 border-b">{new Date(lead.createdAt).toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadsListPage; 