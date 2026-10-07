import React from 'react';
import { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Investigation } from '../../types/investigation';
import { Link } from 'react-router-dom';

const InvestigationTable: React.FC = () => {
    const { investigations } = useContext(AppContext);

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-gray-800 text-white">
                <thead>
                    <tr>
                        <th className="py-2 px-4 border-b">Investigation ID</th>
                        <th className="py-2 px-4 border-b">Severity</th>
                        <th className="py-2 px-4 border-b">Status</th>
                        <th className="py-2 px-4 border-b">Primary Account</th>
                        <th className="py-2 px-4 border-b">Affected Assets</th>
                        <th className="py-2 px-4 border-b">Risk</th>
                        <th className="py-2 px-4 border-b">Created</th>
                        <th className="py-2 px-4 border-b">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {investigations.map((investigation: Investigation) => (
                        <tr key={investigation.id} className="hover:bg-gray-700">
                            <td className="py-2 px-4 border-b">{investigation.id}</td>
                            <td className="py-2 px-4 border-b">{investigation.severity}</td>
                            <td className="py-2 px-4 border-b">{investigation.status}</td>
                            <td className="py-2 px-4 border-b">{investigation.primaryAccount}</td>
                            <td className="py-2 px-4 border-b">{investigation.affectedAssets.join(', ')}</td>
                            <td className="py-2 px-4 border-b">{investigation.risk}</td>
                            <td className="py-2 px-4 border-b">{investigation.created}</td>
                            <td className="py-2 px-4 border-b">
                                <Link to={`/investigations/${investigation.id}`} className="text-blue-500 hover:underline">
                                    View
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default InvestigationTable;