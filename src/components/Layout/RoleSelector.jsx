import React from 'react';
import { Shield, ShieldOff } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setUserRole } from '../../store/actions';

export const RoleSelector = () => {
  const userRole = useSelector(state => state.userRole);
  const dispatch = useDispatch();

  const handleRoleChange = (e) => {
    dispatch(setUserRole(e.target.value));
  };

  return (
    <div className="bg-gray-surface p-4 rounded-xl shadow-card dark:bg-gray-800 mb-6">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          {userRole === 'admin' ? (
            <Shield className="w-5 h-5 text-primary-600" />
          ) : (
            <ShieldOff className="w-5 h-5 text-gray-400" />
          )}
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Current Role:
          </span>
        </div>
        
        <select
          value={userRole}
          onChange={handleRoleChange}
          className="px-3 py-1 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-100"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
        
        <div className="ml-auto text-xs text-gray-500 dark:text-gray-400">
          {userRole === 'admin' 
            ? 'Can add, edit, and delete transactions' 
            : 'Can only view transactions'
          }
        </div>
      </div>
    </div>
  );
};
