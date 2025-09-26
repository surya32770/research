import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard,
  BookOpen,
  FileText,
  Users,
  UserCheck,
  Eye,
  BarChart3,
  Settings,
  Search,
  Bell,
  User,
  HelpCircle,
  BookOpenCheck
} from 'lucide-react';

interface SidebarProps {
  open: boolean;
  activeModule: string;
  onModuleChange: (module: string) => void;
}

const modules = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'journals', name: 'Journals', icon: BookOpen },
  { id: 'submissions', name: 'Submissions', icon: FileText },
  { id: 'authors', name: 'Authors', icon: Users },
  { id: 'reviewers', name: 'Reviewers', icon: UserCheck },
  { id: 'peer-review', name: 'Peer Review', icon: Eye },
  { id: 'reports', name: 'Reports', icon: BarChart3 },
  { id: 'admin', name: 'Admin', icon: Settings },
  { id: 'search', name: 'Search', icon: Search },
  { id: 'notifications', name: 'Notifications', icon: Bell },
  { id: 'profile', name: 'Profile', icon: User },
  { id: 'help', name: 'Help', icon: HelpCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({ open, activeModule, onModuleChange }) => {
  return (
    <motion.aside
      initial={false}
      animate={{
        width: open ? 256 : 80,
        transition: { duration: 0.3, ease: 'easeInOut' }
      }}
      className="bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-screen overflow-y-auto"
    >
      <div className="p-4">
        <motion.div
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          className="flex items-center space-x-3"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <BookOpenCheck className="w-6 h-6 text-white" />
          </div>
          {open && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">ResearchHub</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Journal Management</p>
            </motion.div>
          )}
        </motion.div>
      </div>

      <nav className="px-4 pb-4">
        <div className="space-y-2">
          {modules.map((module) => (
            <motion.button
              key={module.id}
              onClick={() => onModuleChange(module.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${activeModule === module.id
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'
                }
              `}
            >
              <module.icon size={20} className="flex-shrink-0" />
              {open && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {module.name}
                </motion.span>
              )}
            </motion.button>
          ))}
        </div>
      </nav>
    </motion.aside>
  );
};